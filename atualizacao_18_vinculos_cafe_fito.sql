-- =====================================================================
-- Gestão CS  ·  Atualização 18: Perfis vinculados, Horário de café e Fito Responde
-- Rode este arquivo inteiro no SQL Editor do Supabase (pode rodar mais de uma vez).
-- Só ACRESCENTA tabelas, coluna, funções e políticas; não altera as regras que já existem.
-- Não contém dados de pessoas.
-- =====================================================================

-- ---------- 1. Horário de café ----------
alter table public.funcionarios add column if not exists horario_cafe text;

-- ---------- 2. Perfis vinculados (mão única: perfil_id passa a acessar o time de vinculado_id) ----------
create table if not exists public.perfil_vinculos (
  perfil_id     bigint not null references public.perfis(id) on delete cascade,
  vinculado_id  bigint not null references public.perfis(id) on delete cascade,
  criado_em     timestamptz not null default now(),
  primary key (perfil_id, vinculado_id),
  check (perfil_id <> vinculado_id)
);
alter table public.perfil_vinculos enable row level security;
revoke all on public.perfil_vinculos from anon, authenticated;
grant select on public.perfil_vinculos to authenticated;
drop policy if exists vinculos_ler on public.perfil_vinculos;
create policy vinculos_ler on public.perfil_vinculos for select to authenticated
  using (public.sou_admin() or perfil_id = public.meu_perfil_id());

create or replace function public.definir_vinculos(p_perfil_id bigint, p_vinculados bigint[])
returns void language plpgsql security definer set search_path = public as
$$
begin
  if not public.sou_admin() then raise exception 'Somente o administrador pode vincular perfis'; end if;
  delete from public.perfil_vinculos where perfil_id = p_perfil_id;
  insert into public.perfil_vinculos (perfil_id, vinculado_id)
  select distinct p_perfil_id, p.id from public.perfis p
   where p.id = any(coalesce(p_vinculados, '{}')) and p.id <> p_perfil_id;
end $$;

-- ---------- Funções de apoio ----------
-- o perfil é um dos que estão vinculados a mim?
create or replace function public.eh_perfil_vinculado(p_id bigint) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.perfil_vinculos where perfil_id = public.meu_perfil_id() and vinculado_id = p_id) $$;

-- a pessoa é liderada direta do perfil?
create or replace function public._lidera(p_perfil bigint, p_func bigint) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (
     select 1 from public.funcionarios f, public.perfis p
      where f.id = p_func and p.id = p_perfil
        and (f.gestor_id = p.id or (p.funcionario_id is not null and f.superior_id = p.funcionario_id))) $$;

-- a pessoa é de um time vinculado a mim?
create or replace function public.eh_time_vinculado(p_func bigint) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.perfil_vinculos v
                   where v.perfil_id = public.meu_perfil_id() and public._lidera(v.vinculado_id, p_func)) $$;

-- permissão do meu perfil de acesso (usa o padrão informado quando o perfil não define)
create or replace function public._minha_perm(p_chave text, p_padrao_supervisor boolean) returns boolean
language plpgsql stable security definer set search_path = public as
$$
declare v_papel text; v_val text;
begin
  select papel into v_papel from public.perfis where id = public.meu_perfil_id();
  if v_papel is null then return false; end if;
  if v_papel = 'admin' then return true; end if;
  if to_regclass('public.papeis') is not null then
    execute 'select permissoes->>$1 from public.papeis where chave = $2' into v_val using p_chave, v_papel;
  end if;
  return coalesce(v_val::boolean, p_padrao_supervisor and v_papel = 'supervisor');
end $$;

-- ---------- Horário de café: quem grava ----------
create or replace function public.definir_horario_cafe(p_funcionario_id bigint, p_horario text)
returns void language plpgsql security definer set search_path = public as
$$
declare v_eu public.perfis; v_h text := nullif(trim(coalesce(p_horario, '')), '');
begin
  select * into v_eu from public.perfis where id = public.meu_perfil_id();
  if not found then raise exception 'Você não tem permissão para esta ação'; end if;
  if not (public._minha_perm('org.editar', false)
          or (v_eu.papel <> 'colaborador'
              and (public._lidera(v_eu.id, p_funcionario_id) or public.eh_time_vinculado(p_funcionario_id)))) then
    raise exception 'Você só pode informar o café dos seus liderados';
  end if;
  if v_h is not null and v_h <> '-' then
    if v_h !~ '^([01][0-9]|2[0-3]):[0-5][0-9] às ([01][0-9]|2[0-3]):[0-5][0-9]$' then
      raise exception 'Horário de café inválido';
    end if;
    if split_part(v_h, ' às ', 2)::time <> split_part(v_h, ' às ', 1)::time + interval '15 minutes' then
      raise exception 'O intervalo de café é de 15 minutos';
    end if;
  end if;
  update public.funcionarios set horario_cafe = v_h where id = p_funcionario_id;
end $$;

-- ---------- Escala do time vinculado ----------
create or replace function public.salvar_escala_vinculado(p_itens jsonb)
returns integer language plpgsql security definer set search_path = public as
$$
declare it jsonb; v_func bigint; v_dia date; v_cod text; n integer := 0;
begin
  if not public._minha_perm('escala.editar', true) then raise exception 'Seu perfil não lança escala'; end if;
  for it in select * from jsonb_array_elements(p_itens) loop
    v_func := (it->>'funcionario_id')::bigint; v_dia := (it->>'dia')::date; v_cod := upper(nullif(it->>'codigo', ''));
    if not public.eh_time_vinculado(v_func) then raise exception 'Você não pode alterar a escala desta pessoa'; end if;
    if not exists (select 1 from public.funcionarios where id = v_func
                    and lower(trim(regime)) in ('5x2 (escala)', '12x36 diurno', '12x36 noturno')) then
      raise exception 'Esta pessoa não está em um regime com escala';
    end if;
    if v_cod is null then
      delete from public.escala_dias where funcionario_id = v_func and dia = v_dia;
    else
      if v_cod not in ('T', 'F', 'FE', 'AF') then raise exception 'Código de escala inválido: %', v_cod; end if;
      update public.escala_dias set codigo = v_cod where funcionario_id = v_func and dia = v_dia;
      if not found then insert into public.escala_dias (funcionario_id, dia, codigo) values (v_func, v_dia, v_cod); end if;
    end if;
    n := n + 1;
  end loop;
  return n;
end $$;

-- ---------- Metas do time vinculado (resultados e metas individuais) ----------
create or replace function public.salvar_resultados_vinculado(p_itens jsonb)
returns integer language plpgsql security definer set search_path = public as
$$
declare it jsonb; r public.meta_resultados; n integer := 0;
begin
  if not public._minha_perm('metas.acesso', true) then raise exception 'Seu perfil não acessa as metas'; end if;
  for it in select * from jsonb_array_elements(p_itens) loop
    r := jsonb_populate_record(null::public.meta_resultados, it);
    if not public.eh_time_vinculado(r.funcionario_id) then raise exception 'Você não pode lançar resultados desta pessoa'; end if;
    if r.valor is null then
      delete from public.meta_resultados where funcionario_id = r.funcionario_id and indicador_id = r.indicador_id and mes = r.mes;
    else
      update public.meta_resultados set valor = r.valor
       where funcionario_id = r.funcionario_id and indicador_id = r.indicador_id and mes = r.mes;
      if not found then
        insert into public.meta_resultados (funcionario_id, indicador_id, mes, valor)
        values (r.funcionario_id, r.indicador_id, r.mes, r.valor);
      end if;
    end if;
    n := n + 1;
  end loop;
  return n;
end $$;

create or replace function public._meta_individual_vinculada(p_plano bigint) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.meta_planos where id = p_plano and escopo = 'colaborador' and public.eh_time_vinculado(funcionario_id)) $$;

create or replace function public.salvar_meta_vinculado(p jsonb)
returns bigint language plpgsql security definer set search_path = public as
$$
declare m public.meta_planos; i public.meta_indicadores; f public.meta_faixas;
        v_id bigint; v_ind bigint; v_manter bigint[] := '{}'; ind jsonb; fx jsonb; v_ordem integer := 0; v_soma numeric := 0;
begin
  if not public._minha_perm('metas.acesso', true) then raise exception 'Seu perfil não acessa as metas'; end if;
  m := jsonb_populate_record(null::public.meta_planos, p - 'id' - 'indicadores');
  v_id := nullif(p->>'id', '')::bigint;
  if m.escopo is distinct from 'colaborador' or not public.eh_time_vinculado(m.funcionario_id) then
    raise exception 'Você só pode criar metas individuais do time vinculado';
  end if;
  if v_id is not null and not public._meta_individual_vinculada(v_id) then raise exception 'Você não pode alterar esta meta'; end if;
  if coalesce(trim(m.nome), '') = '' then raise exception 'Informe o nome da meta'; end if;
  select coalesce(sum((x->>'peso')::numeric), 0) into v_soma from jsonb_array_elements(p->'indicadores') x;
  if abs(v_soma - 100) >= 0.01 then raise exception 'A soma dos pesos precisa ser 100%%'; end if;

  if v_id is null then
    insert into public.meta_planos (nome, escopo, funcionario_id, tipo_remuneracao, valor_remuneracao, vigencia_inicio, vigencia_fim, observacao)
    values (trim(m.nome), 'colaborador', m.funcionario_id, m.tipo_remuneracao, m.valor_remuneracao, m.vigencia_inicio, m.vigencia_fim, m.observacao)
    returning id into v_id;
  else
    update public.meta_planos set nome = trim(m.nome), funcionario_id = m.funcionario_id, tipo_remuneracao = m.tipo_remuneracao,
      valor_remuneracao = m.valor_remuneracao, vigencia_inicio = m.vigencia_inicio, vigencia_fim = m.vigencia_fim, observacao = m.observacao
     where id = v_id;
  end if;

  for ind in select * from jsonb_array_elements(p->'indicadores') loop
    v_ordem := v_ordem + 1;
    i := jsonb_populate_record(null::public.meta_indicadores, ind - 'id' - 'faixas');
    v_ind := nullif(ind->>'id', '')::bigint;
    if v_ind is not null and exists (select 1 from public.meta_indicadores where id = v_ind and plano_id = v_id) then
      update public.meta_indicadores set nome = i.nome, unidade = i.unidade, casas = i.casas, direcao = i.direcao, base = i.base, peso = i.peso, ordem = v_ordem where id = v_ind;
    else
      insert into public.meta_indicadores (plano_id, nome, unidade, casas, direcao, base, peso, ordem)
      values (v_id, i.nome, i.unidade, i.casas, i.direcao, i.base, i.peso, v_ordem) returning id into v_ind;
    end if;
    v_manter := v_manter || v_ind;
    delete from public.meta_faixas where indicador_id = v_ind;
    for fx in select * from jsonb_array_elements(coalesce(ind->'faixas', '[]'::jsonb)) loop
      f := jsonb_populate_record(null::public.meta_faixas, fx);
      insert into public.meta_faixas (indicador_id, limite, atingimento) values (v_ind, f.limite, f.atingimento);
    end loop;
  end loop;

  delete from public.meta_resultados where indicador_id in (select id from public.meta_indicadores where plano_id = v_id and id <> all(v_manter));
  delete from public.meta_faixas where indicador_id in (select id from public.meta_indicadores where plano_id = v_id and id <> all(v_manter));
  delete from public.meta_indicadores where plano_id = v_id and id <> all(v_manter);
  return v_id;
end $$;

create or replace function public.excluir_meta_vinculado(p_id bigint)
returns void language plpgsql security definer set search_path = public as
$$
begin
  if not (public._minha_perm('metas.acesso', true) and public._meta_individual_vinculada(p_id)) then
    raise exception 'Você não pode excluir esta meta';
  end if;
  delete from public.meta_resultados where indicador_id in (select id from public.meta_indicadores where plano_id = p_id);
  delete from public.meta_faixas where indicador_id in (select id from public.meta_indicadores where plano_id = p_id);
  delete from public.meta_indicadores where plano_id = p_id;
  delete from public.meta_planos where id = p_id;
end $$;

-- ---------- Leitura do time vinculado (políticas adicionais; somam-se às que já existem) ----------
create or replace function public._aviso_vinculado(p_id bigint) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.avisos a where a.id = p_id
     and (public.eh_perfil_vinculado(a.gestor_id) or public.eh_perfil_vinculado(a.criado_por) or public.eh_time_vinculado(a.funcionario_id))) $$;

create or replace function public._comunicado_vinculado(p_id bigint) returns boolean
language plpgsql stable security definer set search_path = public as
$$
declare c jsonb;
begin
  select to_jsonb(x) into c from public.comunicados x where x.id = p_id;
  if c is null then return false; end if;
  if public.eh_perfil_vinculado((c->>'criado_por')::bigint) then return true; end if;
  return exists (select 1 from public.funcionarios f
    where public.eh_time_vinculado(f.id) and (
      (c->>'alcance' = 'subsetor' and lower(f.subsetor) = lower(c->>'subsetor')
         and (coalesce(c->>'nivel', '') = '' or lower(f.nivel) = lower(c->>'nivel')))
      or (c->>'alcance' = 'pessoas' and coalesce(c->'destinatarios', '[]'::jsonb) @> to_jsonb(f.id))));
end $$;

do $$
declare r record;
begin
  for r in select * from (values
    -- tabela, nome da política, comando, condição
    ('avisos',                 'vinc_ler', 'select', 'public._aviso_vinculado(id)'),
    ('aviso_comentarios',      'vinc_ler', 'select', 'public._aviso_vinculado(aviso_id)'),
    ('aviso_anexos',           'vinc_ler', 'select', 'public._aviso_vinculado(aviso_id)'),
    ('comunicados',            'vinc_ler', 'select', 'public._comunicado_vinculado(id)'),
    ('comunicado_comentarios', 'vinc_ler', 'select', 'public._comunicado_vinculado(comunicado_id)'),
    ('comunicado_anexos',      'vinc_ler', 'select', 'public._comunicado_vinculado(comunicado_id)'),
    ('analises',               'vinc_ler', 'select', 'public.eh_perfil_vinculado(gestor_id)'),
    ('escala_dias',            'vinc_ler', 'select', 'public.eh_time_vinculado(funcionario_id)'),
    ('meta_planos',            'vinc_ler', 'select', '(funcionario_id is not null and public.eh_time_vinculado(funcionario_id)) or (escopo = ''subsetor'' and exists (select 1 from public.funcionarios f where lower(f.subsetor) = lower(meta_planos.subsetor) and public.eh_time_vinculado(f.id)))'),
    ('meta_indicadores',       'vinc_ler', 'select', 'exists (select 1 from public.meta_planos p where p.id = plano_id)'),
    ('meta_faixas',            'vinc_ler', 'select', 'exists (select 1 from public.meta_indicadores i where i.id = indicador_id)'),
    ('meta_resultados',        'vinc_ler', 'select', 'public.eh_time_vinculado(funcionario_id)'),
    ('feedback_registros',     'vinc_ler', 'select', 'public.eh_time_vinculado(funcionario_id)'),
    ('feedback_registros',     'vinc_criar', 'insert', 'public.eh_time_vinculado(funcionario_id) and public._minha_perm(''feedbacks.registrar'', true)'),
    ('nine_box',               'vinc_ler', 'select', 'public.eh_time_vinculado(funcionario_id)'),
    ('nine_box',               'vinc_criar', 'insert', 'public.eh_time_vinculado(funcionario_id) and public._minha_perm(''feedbacks.registrar'', true)')
  ) as t(tabela, politica, comando, cond)
  loop
    if to_regclass('public.' || r.tabela) is null then
      raise notice 'Tabela % não existe; política ignorada.', r.tabela; continue;
    end if;
    execute format('drop policy if exists %I on public.%I', r.politica, r.tabela);
    execute format('create policy %I on public.%I for %s to authenticated %s (%s)',
      r.politica, r.tabela, r.comando, case when r.comando = 'insert' then 'with check' else 'using' end, r.cond);
  end loop;
end $$;

-- anexos (arquivos) dos avisos, tópicos e análises visíveis pelo vínculo
drop policy if exists vinc_anexos_ler on storage.objects;
create policy vinc_anexos_ler on storage.objects for select to authenticated using (
     (bucket_id = 'avisos-anexos'       and exists (select 1 from public.aviso_anexos a      where a.caminho = name and public._aviso_vinculado(a.aviso_id)))
  or (bucket_id = 'comunicados-anexos'  and exists (select 1 from public.comunicado_anexos a where a.caminho = name and public._comunicado_vinculado(a.comunicado_id)))
  or (bucket_id = 'analises-anexos'     and exists (select 1 from public.analise_anexos a    where a.caminho = name and exists (select 1 from public.analises n where n.id = a.analise_id and public.eh_perfil_vinculado(n.gestor_id)))));
drop policy if exists vinc_ler on public.analise_anexos;
create policy vinc_ler on public.analise_anexos for select to authenticated
  using (exists (select 1 from public.analises n where n.id = analise_id and public.eh_perfil_vinculado(n.gestor_id)));

-- ---------- 3. Fito Responde ----------
create table if not exists public.fito_itens (
  id          bigint generated always as identity primary key,
  tipo        text not null check (tipo in ('pergunta', 'status')),
  grupo       text,
  titulo      text not null,
  resposta    text not null default '',
  orientacao  text,
  ordem       integer not null default 0,
  atualizado_em timestamptz not null default now()
);
alter table public.fito_itens enable row level security;
revoke all on public.fito_itens from anon, authenticated;
grant select, delete on public.fito_itens to authenticated;
drop policy if exists fito_ler on public.fito_itens;
create policy fito_ler on public.fito_itens for select to authenticated using (public.meu_perfil_id() is not null);
drop policy if exists fito_excluir on public.fito_itens;
create policy fito_excluir on public.fito_itens for delete to authenticated using (public.sou_admin());

create or replace function public.salvar_fito(p_itens jsonb, p_substituir text[] default '{}')
returns integer language plpgsql security definer set search_path = public as
$$
declare it public.fito_itens; j jsonb; n integer := 0;
begin
  if not public.sou_admin() then raise exception 'Somente o administrador edita o Fito Responde'; end if;
  if coalesce(array_length(p_substituir, 1), 0) > 0 then delete from public.fito_itens where tipo = any(p_substituir); end if;
  for j in select * from jsonb_array_elements(p_itens) loop
    it := jsonb_populate_record(null::public.fito_itens, j);
    if it.id is null then
      insert into public.fito_itens (tipo, grupo, titulo, resposta, orientacao, ordem)
      values (it.tipo, it.grupo, it.titulo, coalesce(it.resposta, ''), it.orientacao, coalesce(it.ordem, 0));
    else
      update public.fito_itens set tipo = it.tipo, grupo = it.grupo, titulo = it.titulo, resposta = coalesce(it.resposta, ''),
        orientacao = it.orientacao, ordem = coalesce(it.ordem, ordem), atualizado_em = now() where id = it.id;
    end if;
    n := n + 1;
  end loop;
  return n;
end $$;

-- ---------- Permissões das funções ----------
revoke all on function public.definir_vinculos(bigint, bigint[]), public.eh_perfil_vinculado(bigint), public._lidera(bigint, bigint),
  public.eh_time_vinculado(bigint), public._minha_perm(text, boolean), public.definir_horario_cafe(bigint, text),
  public.salvar_escala_vinculado(jsonb), public.salvar_resultados_vinculado(jsonb), public._meta_individual_vinculada(bigint),
  public.salvar_meta_vinculado(jsonb), public.excluir_meta_vinculado(bigint), public._aviso_vinculado(bigint),
  public._comunicado_vinculado(bigint), public.salvar_fito(jsonb, text[]) from public, anon, authenticated;
grant execute on function public.definir_vinculos(bigint, bigint[]), public.eh_perfil_vinculado(bigint),
  public.eh_time_vinculado(bigint), public._minha_perm(text, boolean), public.definir_horario_cafe(bigint, text),
  public.salvar_escala_vinculado(jsonb), public.salvar_resultados_vinculado(jsonb),
  public.salvar_meta_vinculado(jsonb), public.excluir_meta_vinculado(bigint), public._aviso_vinculado(bigint),
  public._comunicado_vinculado(bigint), public.salvar_fito(jsonb, text[]) to authenticated;
