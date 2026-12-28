-- =====================================================================
-- Gestão CS  ·  Atualização 13: Vagas e Movimentações Internas
-- Rode este arquivo UMA vez, inteiro, no SQL Editor do Supabase.
-- Cria a tabela dos cards de vaga/movimentação. Só o administrador lê e altera
-- (o salário e o motivo da vaga ficam apenas aqui; não vão para nenhuma outra tabela).
-- Não contém dados de pessoas.
-- =====================================================================

create table if not exists public.vagas_movimentacoes (
  id                bigint generated always as identity primary key,
  tipo              text   not null check (tipo in ('vaga','movimentacao')),
  status            text   not null default 'pendente' check (status in ('pendente','aprovado','negado')),
  funcionario_id    bigint references public.funcionarios(id) on delete set null,   -- quem será movimentado
  funcionario_nome  text,
  dados             jsonb  not null default '{}'::jsonb,   -- nova posição (todas as colunas de Colaboradores e Organização)
  origem            jsonb,                                 -- posição que o colaborador ocupava (movimentação)
  salario           text,                                  -- restrito ao card, só administradores
  motivo            text,                                  -- "Motivo da vaga", restrito ao card
  motivo_recusa     text,
  criado_por        bigint references public.perfis(id) on delete set null,
  criado_por_nome   text,
  criado_em         timestamptz not null default now(),
  decidido_por      bigint references public.perfis(id) on delete set null,
  decidido_por_nome text,
  decidido_em       timestamptz,
  resultado_ids     jsonb                                  -- ids criados/alterados em Colaboradores ao aprovar
);

alter table public.vagas_movimentacoes enable row level security;
revoke all on public.vagas_movimentacoes from anon, authenticated;
grant select, insert, update, delete on public.vagas_movimentacoes to authenticated;

drop policy if exists vagas_mov_admin on public.vagas_movimentacoes;
create policy vagas_mov_admin on public.vagas_movimentacoes for all to authenticated
  using (public.sou_admin()) with check (public.sou_admin());

create index if not exists vagas_mov_status_idx on public.vagas_movimentacoes (status, criado_em desc);
