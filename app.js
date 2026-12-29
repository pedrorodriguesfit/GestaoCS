/* Sucesso do Cliente: avisos, comunicação, metas e gestão do time.
   Dois modos: "supabase" (dados reais, quando config.js está preenchido)
   e "demo" (dados fictícios no navegador, para conhecer a tela). */
(() => {
'use strict';

const CFG = window.GESTAO_CS_CONFIG || {};
const SUPABASE_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.118.0/dist/umd/supabase.js';
const MODO = (CFG.supabaseUrl && CFG.supabaseAnonKey) ? 'supabase' : 'demo';
const LOGO_FIT = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQsAAABQCAYAAAAOa1DSAAAze0lEQVR42u2deZgcVbn/P++p7pmezEwm+84ewhIg7CCIgCg7CBEREBRl8aKggBd+Lrih1wtueK8igrIoiFfRq6CooKKiIKuyCSFsCQGSkD2zd1ed9/dHvTVzptOdmUlmyMTb53n6mZruqlOnqs77rff9vssRhripqgAR4EXEB9+3ALsAewC7ArOAaeDHAQ1AHR6PowvcWmApsBD4J/Ao8JiIvFzhPImIKLVWa7U2rE2GGiREJA6+2x44HHg7sBfojI045WrgSeB3wJ0i8vfgPBk41UCj1mptpDZVFVXNBf83q+p7VfX3qklR122xfRJV9aqJ90mnJkm7JkmHqhZ9+r0mwb6+Qj/3q+rZqtpcBhq1Vmu1NtI0C1WNRCSx7YmQfBCis4Gtgt1iQPCJK5UWSLH7GYpd8ygVF1IqLSFJ1uB9F4pHEZB6nBuNy00gX7cl9fXb09Awm/r67dS5Bg8okAv6fwn4b+BaEemsaRm1VmsjCCzM5HAikqhqATgfuBiYarskAPhu19nxoHS0/Z6u9gcpFl8kSVrx6oEIlRxKlG4jqAqK4tWj6vF4VAVxjeTrZtDYuDdjRr+N0c0H4FwhA45Mm3gauExEfl4OZLVWa7W2CcBCVV1GXKrqEcBXSAnLTItwcfFl17rmp7StuYNi93N4XwIpgCsAORSHKviePsHbUBSx38W2BVVPoiXTQCIKhZmMH3sck8fPpS4/yZN2lWkbPwL+XUReq2kZtVZrmwgsVDUnIrGqjgKuNI0iA4moVHxJVi+/jrY1t1OKlyNuFEiDCb+iBgwpCNjfnv+l93uttO0AhwKJ7yb2XdTlpzB14ilsMekMoqjRQ6IQRcBi4AIR+ZlpQRJ6Zmqt1mptGMEiAIrZwM3AHt7H3rkc3re5VcuuZvXK7xPHKxE3GqTOTAnKAKEXACDVKFJ5zrQLCTSNcsDIQMYBEYkvUUraaGyYxXbTz2fy2MMy4Mq0jK8Bl4qIr5kltVZrbwBYBEBxNPBDYIz3PnbO5dpb/8jriz9PV9c8XNSCUpeSlUqv9rCOBlFNewj3X4/2Yf+DQyUiTjrxWmLq+GPZecuLqMuN9d7H6lwuInW1nioiK2qAUWu1NoxgEQDFmcANoAKSQBK9vuQKViy7DiWHuMaUmEQBwWugGfT8PwjtoRxAVKqAD6QEqaM7XkNj/ZbM2faTTBy9N4mP48jlcqTk5/Ei8kINMGqt1oYBLAKg+DfgGog95Ijj5e6Vlz9Ka+sfcdH4HhJyYNxDNe1B1q+JBPtQcX8ByRH7Lrwqu2z5YWZNfTceHztcDngFOFJE/jncgJHxJAxh0Fu1U5VzMZmnaqD7D+CY4Ww18vlfASwCoDg95SjiBHKuu/slWbDgbLq6nsdF4/CaylyoPSiSag1VTY/Bag/r27+vuYJEqEJXvJZZU97F3tteiPeaOOciYAlwiIg8OxyAoaqOlEzdJJqLqspgha+madXaRoFFNoFU9TDgrjRsInJd3c/LCy+8j2JpKS5qwWu8wdoDgM+ITonMdFFUNTBVZD2ek+qAoTiQiM7iKraZeDhvnvVJEJc4XAQsAA4016obKi9JWYDaWGBroHm4cME0gWUi8nQIFKYl7AuMtv3C/ZeKyBPhvvZ3MrAdfYPd3oj2qIi018RwMwWLTIBUdWvgkTTRy2l3cZGb//xpFEuvI64Z1WQQb/8q4AFAjlLSQeJjoqgRkXwKGgM63rSJTJMJAQhA8nQUV7HNhEN5646XkeatuFx6XbwFKA6FKhyA627ApaS5MJPegOd3h4i8Q1XzpF6gGcCPgTdV2f83InK0xZ+oPedPkwbUjdkE829PEfnHUIJ2rQ1fy1WytW0y3QqMB5IkWRM99+J5dBZfx7kWEh+nsRNVAKCSuZEKtGkVmm6L5OkqrWLK2EOZ1HIAz772fbqKK4iiRnwGRhW1h/WZK8H/6qnLT+C5Zffi3FUcusO/57xPYueivYHrROQMy2uJhwAozgKuBupDm3yYnlvmHu4u0xz+x4AiLuMgEtJI147suYtIt6qeDVw+zGNdL2dRE8HNFCzoDeH+HPAmTxI7otzzCz/J2o5nyeXGE2uMEvVDTvbPPYjk6SyuZNr4w9l75hdwkmds8xzum3cpHcXl5KJGkow0DbQHTWm6PhGfIVeyzvlUqctP4KnFd9NQP5n9tz4j50lKjuh0Vf2LiFy3oXZ7ABRzge+Z0MYmmMNJGrqwb+OW3g4cAJSAfBWzxQXgAXCeCazfBCZIjdjczJoLJz7gVXUX4JOeJHFE0atLr+f1VXch0URK3hNrROwdibp0Wx0x2Xbv/4lGJJrulxBsa4SnjrbiaqaNP5p9Zn4JJ3m8lmgZNZODdvoG9XVT6Yy78OR7jo+D49P+e8+fEIxFHTFRn/9LXqnLj+NvC37M/GX34YhyHp8AX1fVmXbdbpBAIXbcWOAam/yZ0Mkb/fyAQ2wMAzm3N41qTDnwvMEmsKuJ4GYIFvaGUuAqIO+IaO+cJy+9djUSTSD2vo/wxz1gEKUfXPC/CW0owLbtqaO9tIYtJx7LPttfjkiaPOYkj2pCc8OWHLLzVRTqptEVd+Gp6zk+BJy+29G625SPxeGiRn43/1rWdC0Vl156I3C1XfdgBTyy4042fiJT9d8o9V2BtcF3EzbgGjbF213tXnnSGiW1tjmBRaBOHwm8LX2YGj236KsUfUJCPnh7mwBSSWiD7TLwSHA9GsVWE9/BvjM/2zOzxbZEohQwCtN42+yvUKibRmepE6WuryZTQXuIWReY4uD8JRWgntZiO3fPvwEg8t4nwOGqOteuP9oAQTtsgEKXDOGnzoDhRs1i5TdOcNf3iQfJLWSmWLX+vIHqnSLyUo3c3Pw0i2yyf0ZTgoClK3/HsjUPIm4MsdcUJAL1f33aQ892jwCnpkd7cQ3bTn4n+838ZHDKvnM9BIwjdrmSUYUZdJQ6Ualbr/ZQWeNwgVYSUfKQj1p4ZtmjPLXkrzjnxAbyJVWtM/VcBgkWUxlYAFY0hJ8VwLki8pcK/MRgWrP1l1/PuXI2TwaqhYgds77x/xY4y+51jbvYXAjOQKs4CHhT6k4rRS8uuQkvDcQKqq5/zwNU9VyIRLR3r2aHae9iv20vIo2kqC5fKWB4RhemcswuX+KOJz/Nqs7F1OWaSHxS0dOi5m2hH08JCk5Gcc+L/8usiXu7uqiQADsAp4jIDzbAO+IGACoCXAf8OjAhNkQLEKALeEJEXjeeZUPeymJv+dOAUVW4juz/ScBHgN364USy39aQli14smxs2TUvzkoiDiaILAPxWsTnJgSLYPtDmT28dPVf3cq2eeRyY4i9NzdpFc8HYRap4M1z0SOcRHQUVzN72rvZd9sLUPWI9P8iFnGmYUzmuF2/yM+f+AyrOpdUBYyqgFUhaMu5Bha3LeaRV//MAVsekU3kj6nqD+n1FAxFy3iM20Tkg0Nq+PeC/AaRhCZ09wzwXLeRFk3ezgDArcekmSsi9wy14NdAYgSYITbhJgLHZOrywtdvJ9F8oOqXE5mVScU48FykZGae1uJadp52yqCAYl0NYxIn7nY5zYXptJe6UCM9KxOcrh/uJKKkQuRGcf+iP1FKipFN9N2At1hE41ARldkEv09VnaoWVDUags+QhJQP8FwFEVkL3GYPzlcBRQc8JSL3qGrOPpX6cyKig9UoVHULVR0Tfldrm4azOMrs16St62V5fe0T4JooeYx7cOvwEj1uzErbRD1AseuM09hv2w8NGij6ahgpYJw057OMLkyjPe4FjL6u275cSVI23p59vOBcA6+1LeHpZY+H3oUzh+k+543Ei0UkGYLPkLxlB3IuIDbh7BpAl+22byIi1a51sGZTBtwXAm8eoOlXa8MIFseYsOhrq+6jM+7AU1fZJdkT19DrbcjAJDFvidcUKHabcSr7bXPuBgNFCBhePS2FSbx790/TXJjaBzCqEZxxH1dv3ziNWB1eczz82kPZhBTv/VGqOtq0raF8e23WKrSB00AE1G+gG3ogbbBemVobarBQ1UZgf3vAbvHqRyy2QXoEL15HGKN1BDDbV8nRWmxlzoxT2X+bczYaKHrtpRQwxhQm8p7dP0VLYSrtcTdKvqJHZh1zib7mSkmFKGrguVUvsbprtQDeOTeRNApyyN9eBj65QEUf8GeEzBUdoEAPG2bVxHXTaxa7eu+3AOgqrXYr2l8CGUWs0sft2GuK9I1hCNV/Tx2txTZ2mX4CB2x79pABRTlgjG2YyHv3+DhNdRPpjGM8uXXAIFZXxaXb+1HqWNXdznMrnw9NkbcOw+TM7PQuU88H9dkMNdVa+xdsOWBvizdIVne8FLUX1xBFjVZgtzzPonqGKRLRHXcwfczevGW7fxtyoKgEGKfv/lG+/dAVlLwiRFbvc+DFgEVS0Ji38kX2mbZ3Ntj9M5V6CIfdaUWO3w1sQxo52t+NydT5VcB/Wv6HbEKvwEBI31pdjH9xsNg9+2dl+wKKiafe5Uh6UtDDGhRiKeDpi9eHSV5eiaLRHDbrgh5Scrg0xxQwEqY1b8nxO57OLU9ez6h8E4lqv0ltGGB4BFEH1LNwzeLwrThLVZtEpG0IhDO7AeNJA5EO2oA+1pLGLWxqDWMgwV+lkWgyhOvcBN/VlonYALVxVvaAV3e+FngS1nVJxoErNe6TGJanPe5irxlzaWmYjNcEkeHVSJ1EePXsO/0Adp64J63FbpRcBa6iL6cS+9A7IojLs7RjDa3FnhosE0nrQgzFpM/exv9mQJGFTw/kU7S/yxkZBKkOAhxHVDMTMCn7rrag9gZoFtOz+7e2ewU+i6/QSgVmwnoUWVq4I0kSmgvT2X36USg67EBR3o7Z/nieWj6fkpeeBYw0KIijwXi9jb/XVHG0dnexuqtVmusas4CjGcC8IZz8U+i7etpAWjaWkUJwygDHPKI0CoubmQrMEZHfBt+9jXTpyxftuWRmny/jX5KgApmzfbRSnEu2OHjZcdkxEphqffopq4EqpvH48tqoQRCeC8dQdl4fLALmyq9jYzWLcdk/HcU2PPk+npC+bshonRRxT46OuMiOkw6iPjcKVe1JDBv4KytdsrC3OvjAzRFVZYvRWzB74m60lYp4cuvGVhD1jtc7EhUSL2mSuhe6SiXWdreFk33SEL8ph8ud+Ea2ugHsM9LI2ExQ9iJdDzfU9q4AjjKtI4sJiUXE2ycjmDXUTrJ9y13rGQhVOM4Hx8WV+gm+6xlDhe+TLOkuO7ZMc4rDY+34da5jYzWLUdnFdiVFEnKgUS/BST8FblQQ18AOE/cbtHRpWtEXETEy1KBRPW6A2kk6SmG/afvywGtPWuSorkN0kq1jEmyjacZrnHjai31ijsYM01t5MA8s887EI1AIN7dWYt10+FZgjdUf3R9oAuaQLqDVCZwFvAZcG3Ax7wd2Bu4RkV9XqWX6IXt2V4vIclU9xABqH+N9vklae+RA4HcicreqTgP2JCW+9wJ+LiJ/s/72AyYDJRG5SVX3B+YC84HrbVyNpIWMxgM/EpHHTaZ3Ad4DtAHXiMjKjeHhXPbGUDwlr+vUgFi3wE0QkEVEd5LQUpjK5KatDOXcICQoBYkVncuZt/xpXlj1AsWk2KMxDNAeBWCH8TMZUxhPd+JJfNRHe/DePgm9/wfbSQwl30erLAzDhE0CdXQgnyxz88YsfX4zsLFHatCUVDABc6RRqdsCvwBm2jP6M2l5xDXGNX3V7vvPgBNIE+SuVtVTDCByJpiTSRe0Kprw/sa0jwuAGw3w3ww8Bhxh4PUzVZ1jL6dfkhZa7gR+p6p7WD+323lLqno48ANgIWkdlavsWn5O6mVbDjygqrtav783U2sq8Esb6wZruLlQRfZGbqKuwrKD62aYikZ0J91MaNyKyOXMXdo/WGTaQFfcxc/m3cbfF/+drqQbcIwtjOf4Wcex77S9U5NGpF/AUVUa8w3MaJ7G35c8Q0Muj/dKhjfl2oTaJ0NL72W4KcSMr+i2SdJfanZW2OYW4D9M/dzUbsncAMjPkaoBaWDbl3+fBx4Rkc/bPscB14vIT1T1GeCTtu8XTRgLwF+BQ0lrnmZLZpxjz/Yae9ZnmJawCviOiHxVVe8A7hWR8+xc+5AGAd4FzBeRj9n3Y01T+CywQESOse//ZnPiR8AzwE9tfDsDt4rIjap6l82dTtLC0Wts35OA8SKydEO1i5whYb3gesKnIbKy/OtmmPaSm4IQUfTC2FFTBmeYK3g8Nz3xfR569SFG148hHzWiCiu61nLN328kkjx7TZ0zIJPEo0QI0xun8GD8FAWXagyVQCL9K73fiaAectJHFrqGcKJmROV3gC+T1qLQAZgknQFAjASNIsfm23KkeTlqUbGZVyqrlerNlSpAO9Bhb+E6kw/srf8+0yx2Av5Udo5pwFgT5Ah4wuZR3gQ9B7QAK1S1QF/PVw5IrEp7duyRpMWfiwFJ2mAgdZDNiT+biXSgaTsXAL8XkUtVdYrNt1YDDz8UN7EdqBcRzUWjpKSpxuB7iuVWr6wtkpKIo/ItA5ccE/6nlj3Nw4sfY3RhIrFPevp1roBzjv+dfxdzJs8mcgN3IIxrGNPHvOirWUjP+qsEmoWgiI9orGsIu1ozhKZHBPwxe5sMks0fSQsA6QCBccRpFMDrpOu4ICJddm+3J12lrt48CJlnwXaTWNN/uk1YvwrsICKvquqXzUQI20rgBRE5wfopiEiXqjaYJyLW3uAjDfrP7ludiJTM3NgTWBZwJc72L5lZ+gM7R70B0KGB9jFfVR83s6pLRE42oHpuY186OXvTjQMo5MdQ8hA5h9e+rseKEZA4YnI4N/hiTc+ueIFEcz1h5SFx6qSexe2rWdq+gunNkwdkjgA0RAV8D08h6wCDKuuaJqrkJEdLfVPIni8dojd6dvyvTQXOBxNgIHzMSIqIHIjSWBpJSGGeAUdai+M+Vb2PNDjuzcCzwP2kUbVNwWGjA89PHhhn/TwGXKOq84FzjSfANAIx4vKvqnqdEaNH2SJdBdMIMk9M+GZtst87gemq+g3TBE4182QMfReq+hzwPVXdBtjK5Pc84FLjM/5hc3ieyfV5qvoVI0+3DsaxQRXKsjVAtwe0uTBRSl7Ia9Rbhn89Yd7OOI7uZPCmaqIEOSZBlKi9/b3XQV+NV/CJ4COpzFmUaRaCUEoSWgqNjG1oBnDee3XOvTrE6r+aCrw5RwzmN9NxZ7Uz5qrqyWZC/MC8BmoA8tFg/wtIF9IG+Evw4jgGOMc8C2/FvIgZT2NcwH6kZQ4KwHstCvhKE1zs7X5WAKpfBBabt2O+mTa7ki6x+Yyqjgc+EIT636mqRwDvAB62a2g3MvT9pAGF7xaRR03LOIN0HZnPAFfSu27MBs3BnKHQoYBOGDUtKBjT/9of3uItVnetHfSJtx+3HbH+EdWIRJMeAXbi6I6LTGmcwOTG8X08Hv219mIXSeD9CEGij2ahvfxKdylm4rixNNU3KCDOueUGoCOFK9isBHPEuUECcBaRn1T4fRGwKPj/98H2K9lcEJE1ZopU7N+EeSXw9bLf7wu2V5lm0+c3c6+OE5FfmGcm629Ftn8W4CUiTxinEZ6jy4hVQiJXRH5nHpqq92SwYPFY1sfkpi0QV6Dkpc8ygD5bpTzbzmpr4lDyLG5f1uOZ6K9lbtE5k3Ziz0m78LdXHmdMYXQqugpdcYmOYpG5e76dvMsNKubi9dZV63IW5V6QYDsSoVhK2GbctMxujIDnRKR1Eydtba5tROaGBALkAhXch5GZAWcRVfotiJLMyGkpD4yqFEmZlT0MIzLLz0UaRfq1gGT1lfYP+qsUXVopgrOnv6DfDZ7T2bqfCRBNapxKU9141nSvJXI5fD/FeFFBXD0vr11CV9xNIVc/MI+IQITjw3udxqjcKB585Um64iKoMK6hhbN3P4kDt9gdVR0QUDg740srlyDqUu1C+9csANQLu0zZhmASPBTYl7VgqN5WtzkP3oQk6e/7cgDIfrPteADniMt5kwGc62XgGwMZs/Xn+zvvcHBeObPPFgLbFnINftrord3SJf+g4Ap4tG8B3orLEOZY0r6a51a9xC4TdzAy0vWDFalwN+YbOH/vU5m7w9t4rXUZ9VEd242bwah8YcCkZpqLIqztaufF5YvJS54k8esCQwVys6gJLfVNGVhkwVB/qpkgG0xw1u7ZRmg9I4zQrmAVpPbO/ZlqtuOEXSh6wQf5IFUX8rGMzpIX7l306AblhKgq05onsve0ndl18kxG5Qv4nloYAyA1UzTjH689z9LWNThyqWZRHrlp29lvqo6OriI7TdqKCU2js6CpNaQBN1Ar4bYhrVi7BRum9Yx0oCCwfX6VvVlnT5zNqLoWuhOtUjU72PaO2CuFqIEHX32KRWuXWK2JAYZqW7i3at9EMjeYkHEDlbvnPQJeUq6iQnh3XwAR1AulWDl01hxM1VPgTyKyYjMJrd5Uc+Vf7q1eqxY+uAnwO9JQ1WhsYYzuMH4n2uJSmsEZlNNLyjI2M4FU7+gqlrj1qV/3aAyDRFacOJy4QWknKfkp/HPJAh5eOJ+GqEAc+745IN7cqYlYDEYKFF3dJaaNnsCB2+4cmiC3jFSCbqhkYyOOyf0r3pDBLEvwfx4s7C26kjSRBSA5eMsD0rqWKiTepUJWQaXPhDJOPA1RAw8seoq7X3iASByJDr8Wn3Ioynfv/y1xrD1jSkx76AUJ0zZsvKjQ2tXNETvvSWN9IQvHfpXe4KlkiAVURgBIhAspD9d4NhszJFiPZEdV3c00jFoN0QGqlpmf1u08YSbbj9mW9u7uHtW+Vwip8OaGOFEaXAPXP3oHz61YNOyAEfuEyDlu+8dfeGThczTkGojjECQqZ5uqF7qLMeNHtTB39zdl3IQA3xWRDnpXRx9KoGgdAWAhwAPDeA7P5qWR5QwwTgC+OZglDDLT5f+a+eKCohp/Iw1XdYIkx888lDj2aGByaEYO9hHCVL1PEkAdcey54s83s7x9NZEV1x3qlnhPzkX8fdELfOfe39CYG2VjXTcNPQvSSux/QVjT3sXJex3I+KZm9d5nxOZ37OEPdsDVSuWVSKMeu0mzCmF4SVNP9fJ8edJcg59uhOaUo3oJwGxdkYc3o7mfFYRZAbxFVQ/NSgH0AxRRZrqEAVmbm0a1MZpF1sEXMsJwjyk7scfk2azt6khT1nuEMFDvEykzR5S81PF662ou/8NNtHZ3DIrwHChQRM7x7NJXueyOm8E7VKWyB6SsdgVeaO8ssu2EKZyy75sBEqts/k0RWWpaxWAFeqwJUr39zT5544HOEJEFWZWjYZwHzXbeQtk46kjTpN9jEYEbGmw2pkr/2bXeBtxqqvzmUOW7xYrO3EmaHfpNS7jS9QlUEFDVoqrNGe8xhMIcDedFb8zynBIM0lmE2O+Bw4DklbVLo0vu+q+eFc9VqyVjBRyCQiSOtV0dzJ68LV848gPmDlWcyJAAxTNLFvGxn95Ae3c3dVGexPuq4wnjLJw41nR08N/v+QAHzdrJJ95L5NxS0nyBtfTmEQwIoe3Gn0xaXKRcjV1NWlFp0XACRfDcDgN2KRuHkuYD3C0iL2/IOILrPJZ0YeTy61RgnojcHe4/hNeX1Yv4Mqm36tcbk41rgOCBY4EPiciRqnoZ8AXgwyLy7eycVd7IlwDnA1sYKC4GzrKKV1lEZrkwhvU4XTmXZM9vGvBr0lIG37UXVzEAkD73vKx2Z/ibD59xsI+z8/3Yjj/JxlNeGzYJNKY+55Uy9SqxCjuPeu9xzrk75t0r33noF4wpNBMnSb9CmQFGTiJWd7axx/Tt+cJRH6CQq9sowOgBisWLuOi2G2jv7qI+V5cGYAUUXp+Qbnq/y7mI5a2tnLr/gXzquLkk3seRcznShJ+bhysd/A3QKDarcWxKsCgL5T6BNHP0LcblvEiadj7NUsvzljIeysYppPUq7ietnJUjLXv3dRG5rxLIDGJsO5DmaV0kIt8oB+sNfIGsc6yqLgBWisie1cZb7Zy5UL2ym/K4qn7VOff/Eu/j43d8S+6JxS9y/4InGV1oIk6SfrM5IY2ObK5r4pGXn+PTd97EF44+k0J+wwAjA4onX13Ix267kY7uIvW5Okol34PPlapghZrO6vZOdp62JRcfcSze+8SA4jcbCxQVUJ9qKD/cYED1WIiNHkc/1znig4qyledVtVFVtyYN6+8krWI1W1U/agDwflW9QUS6A6HJrvtw46IOrqR5GKhNAI4GdjS+6FnS8nbLSVPFdyctgZcAj9sc7Ax4p52s8ngM/NmAbX/gYDMFlwCPishfVXUcaVbpzqRlJpaS1k55PNAII9JCOvvZOeszwt3GO4W0pucM4CnS+p+dqlpHmsq/G2l1+g6poGpl5ecfJC1gmrR2d0SX3PltFq1+nVH5ArH364BEJdDI3uirOtrYZ8sd+I9jBw8YGVA8/soCLv7xjXQWSxRy+T5jCIGhHDicCN2lhIZ8HTf/24fYeuJEb1rTKru+18yOr0Vs/gtqFkEGpqrqecClBp7bqepngM8D54rId1X1aTNJ5xuP9a1sjVoRKanqxcDXgI+bNlEq+/0A0pqZE0yo643TusD6Wma/LbbfxgF/I8363oa0/F3WnjYQu5a0fkYnaYGd6UC7iDSp6pmk9T1b7TPNjn0/8H3SAr4/N6FfbmAx2e7joaq6O/AHG8drdvzDNp4x9GZfLwbWuHLyw94S3cBpQHvivTTXj/KfPuxMWuqbae8u9iZrBR6Sym5KKJYSRtc38cCLz/KpX/6AYhzjRAZEemZA8Y+XX+Kjt95AZ3eJOpenlAVeVYr9CLwgqFAsKUmifPXU97D1xIkaJ4l3zjng/SLyqnmEakDxr9sEEFX9AfBt0iIwW6nqQaTLAbwKXGkVrZ60V98sIzxvtZdnlu35XdMSrgCeUdUPA6MMKOpMQHPAHiIy1YQ0CQjfOuBnIjLNQOMTphnsayQ0wJdsjIdYPdBzSQvrTBCRGWYG5QJNJAEOEpHppgG8ClxmsvwpG8OpIjJRRKYAz9Nbi+NbxmnV2fGHkVYhP9W8RB74jIhME5GdXAW21BtyPw2cGTnnEp/46S0T9ItHns2oXAMdBhiVci76RE369FMseVrqm7nv+XlcdsctlJKkX8DwmgLFwwte4CO33kB3MSYvZUBRqVp3T+CVI46ho7vElaecxn4zZxInSZyLopzdgF/aW6u2Pue/rlaSebfmkhbQLdknMs2hCFxkb///IK0+JfS6nE8FTrI54kSklbQy93tJi+B8C3hIVbc0QZ0J/LeIPBYAVUgeurIX8+9MICcEgLJMRBaKyDLgRBvLZRYDlPUZym1GqmIevSdJq30BHA88KSL/ExC0Slq6z5EWFH4FOFNVzzetCjNZNCRPVTXnqrmHTJB+CnwsclEuTpJk2/FT9T+POZtRuUIPYJTnXFRyqfoEinGa4fnHeU/xiZ/fvF4Nw1tq+gMvzOfCH95IqeTJZRpFVddoLzipAdnajm6+eNK7OHzXXYiTpJSLojxwg4h8YWPIqFrbrLQKzO7OhDFv23NU9RwRuc24g4vsrZpxeVk8ypxyXkhEbhaR3YHTjS+4wswKD7ysqnXGFeSqjcmEtyHwUmStTlXz5rUZZ+DWHXxXye3pgvHlgmsdDbxqx9UHSwFkHpuSXd9VpOvpXmEmx8LgPLIO0lUAjNgE6uvA53JRChjbT5yuVxx3Dk11o8wkifpGTSbVozyLpYSWQhP3PPMUl9z2A7rj0jqAkfEZC5Yv45If/5BSrEQSUSr5sn57cz18EGWqZv6sauvks3NP5MR99gqB4n+Bs+1BJkP09nKqGgV/pb/9BtJXP0RmH5t8PecU6y9aX+xAhT7desa3vnONtOCkzLz8pU3+sAaqB75klbZ/bwKbJRTGtm8E3BGQuD58wYjID41n2Mc4AwfsLiJF00aW07tYFOG2aRY++C4rytMlIiU7z8sZtxF81x7e9rI+s/6y57cE2NFWJOuy44sZx2Lbj4lIk4g0iEizmRxfNM4iHPv6MwkDwPi8h89ngDFr0nT9ygnn0FzXSHvXuiaJL4uaDH8rlhLGFJr487ynuehHN9FVKvYFDPu7uqOd5WvbyLscSawWnSkBSKybUaoWzr1ybQeXnXA8px24fwgUd5IWZ93oikHlZpstL+crLbZbtpRcElRAqqgyB/tUFMyw+lI26Spdi7nPwuXvtBoIlHM21TgcG59W+W3EJWRl90pEHgY+YCRhPlDdJ5hGMZrecPVsgacuIz4fMDdqoqoXqupVqnqiqh6jql8z1f2vIrKEtGbn+ar6QeNEPmUylr2lG+hbRCjzYBVI43zETIKjrdbmj+z3/1HVg1X1naRrgSSBBlQeZ1EXcBLfA7ZW1W+r6oFG8O4QyP1VwJtU9TpVPVxVj1LVK62WaLvtlx8QWISAEYl8DrgsF0W5xCfJzIlT9aqTzmFMoYm2zm4cZSZJFeIzIz3HNDTx12ef5YJbbqSj2N0DGM6lEZ+7b7k1F7ztSJataUfVod712y9eWNnawSdOOJYzD3lzCBR3m90aVj3aaFec/d1eVQ9R1beq6mGq2lJJiFR1f1U9SVW3DUqhlbv1dlDVd6rqXpUE01TRrTNeyb6bYathhWPK/OyjVfUdqnpkBkYV1ujMqeqMsuOnG2FXfq3bqeroSmBoLslxI03DCADjRrPRv2Nv7FxAKJ5jAp2z364D9jYPiaPvGrgfMQ31V8DFpAsN/bvtdwZp8aTvmLYyjjR+I9MGnjOvQ9Y67XxFcyp8nLR49p2k8RZ/Iy0gvKv1ezlpZbsX7Pi1dnx30OcrwHx7Blfb54OkdVrmGqBlY7iCNBjt3aQpCb8mXRtlpWkUC+ktNjzwxJ/AhfVJ4D9in8Q5F0ULV7wuH/mf61m6Zg2NdfW9Ls3AfbnOOqP2f04iVra3se+2M/nvM86kudAb6ZlVyvreH//Elb+8k5aGUaj2FrtZZ81ScaxsbeMTJx7LeYcfQilO4nwuytlDO958x0Pm+QgE8kGbZEtswl0oIvNMmJU00Oc2m2iLzH6+3FaPiuiN4LuKNKpwnrHhz5pHKg4mfYP9fpaI/N4mxHXAKyLy+Sw60fY9xlj0502VnWCs+BNZ5J6B1nSb/AfbpItsQr1HRF4sq0P5R+C/ROQXQaBSNi8uB3YRkblDGeA2VEFZ4TGqOso0gm3MvYgJxUuk0ajt5ccE/TSTRuzmgCWWsd0nkMnuaUlEXjfQzRY2rrPnEwcgXGemUfY8xpAuF7DY+lAb7yQRWWDHZWuSZG/+YnDuvIUCFIMxjwOaRORl+7/ewCn7vc6uqSQirwWmaJ40hyYZFFiUPbhLgC/HSZLkosgtWrlcLrj1el5dtZKm+gKluG+w1PpqYeZcxMr2Dvbaehu+/f4zGd3Q0AMYmev05r/cz+U/u53G+noE6V0moGehIGFFawcfP/Eozj/yrZTiOM7ncsMGFOHkUNVHgNNEZH6lyamqtxhQHGH7TwMKJojZ/fyAqaz72WK6mTb0mIhcFOxXb2AxFniLCf4NpEvcXW7HxfbgHwdOF5G7bDznk4YpzzFbNQOAPUnX1ZhLWln6COA3wAG2OG8UkN5/MC/CL4LQZkztfZg0BHpXeyMNSezKEEdwOsoK7VYDlgzEKz3zCn1qYOaFCWaDmnOV9i+/1sFGdIZ9Vhl/JUCseA43SJUu4zC+Alyci6IoThK/xbgJ+u3Tz2HGmAmsae9Kk8eSMs6izHOhxj10lzwthUYeeuElzvnuDazp6EhNEq9EzpF4zxkHHcCXTjmJts5iCkQaLCTkheVrO/jU3GMMKJIMKP40XEBRppWVgK+o6tWqeklWF8GEq0C6YvZHbDLVichrIvJiQFBhGsTHDSgajHz6EPC2sizROvOj/ztwh5k8a4LnmKXXn0C6puZdxsznRORbRsLtb/tkdvRepHVYT7HvTzWtZq8BaJ/Z+c41YP504OMfcbUhMk4oe0ZmgoUfl5mEleZLZj7afi7gojTkdMLfys3NCmaglJlMEvJVZeOVSibs+ojmsM9g/FLm+Sy/porZtG4DbngGGFcBF+aiKIp94qeNGafXvPdctho/idVtnTjcej0XIb/RXUoX+nn0xYW8/5obWNnWjnOCN80i9p537b8P33jfqXR1J3SXPDmJwMOKtR1c9s5jOe+IPqbHvcBxwwgUoaCLCfAL9Ea8hfu4siCaan3lyvqt5CJLTG3+vtnadxhrXargBciVMebZ8/ZlIPBm4L9IV9b6qB33NdL1M/trib1NzyONRPwLcJwtjpOM1NRt45G8eQnCT7/Ed3Ds+sjeEEB0fSRwpf/L+y7/rvy3/ojm7Pj+fq903o0CiwAw8iLyX8CHcy7VMKa0tOi1Z57DzIlTWdXWSUQULCdYLXirl/RsKTTy2Esvc+bV17N8bSvONIucAcaxe83hmnNOxyfK4pWtrFjbwedOPo7zjji4HCiOsdWg3ojozDzwLRH5uoj8KLvxpt51G1n1PVVttvs2W1V3K7v/N5FGEW5ptuho0mjBX9kDy5UBxhYich1wD+kKWCsC4RXSEN/9VPWd5nLzqvoJ00weMAHPAGZH0tD+20jL0d9Bmig1KzhfqE1lAJCzsZ1ogHUq6cpX7aTZnFoF8GptMw9a2VB7Mm+hrucC1yZpgpZb1toqH7z+Bv656DXGjBpFKU76chVUWQBIIRdFrGrrYOcZU/n++WcxqaW5h7voyRNZ8Ao/ue8R3rzT9hy15+wwMvNPplEMO1AEBOdfzfW13ITjoyLydEBw1gE3my2/1MjLTwJZKHEGLpebObLAOIeHgLPpTWNWIzjvJ43Me9WO+xnwsIhcUUZwHmqs/OsGaDkjOJ8L+JRm0ozLQ8xV+BDpGpsK3Ae8WURWBbzB3QaMdwSp3vcBV4jI7XZfZpMmZO1Lb8KSbsR9HtIU9VrbRGBR9jA/AFwfJ4nPRZGsaGuTc6+7kcdfXsSYUY09gFHVQ0Lf5LPV7R3MmjaFH154FlPGjMZ7TU2TsiQ0733JpSsz32NA0fFGpmMb8z0peIvOE5G2CvvtbCDwhIgsK7cNA8/ETsDL5YRpYENOBxYH9QxywFhj3iVY5s4by30A0G1uuHLWPg9MDVjySSLyum1vaWx/Meh3KrAmCz02DWXrwGuS2fVbAUuzFcuHaH5daWDxmxpYbKZgUfZA3wfclHjvI+dkdXuHnH3tjTz64kLGNhpgVHGjlntLcs6xpr2L7aZM5IcXn8WM8WN6gMKrpkFcqplGcQ9w7DBzFBvsNSn3DAyQ9d6o66hyjmG/N8NY/OYbwB8sp6cGFpsrWJSZJO8Bbk6818g51nZ2urOuuYkH57/E2KYAMPoxRzKTZHVbJ7OmTea2/3c2k1qaMs4EUhdhblNpFKEABvdRq50/KGXWY1ZUAZbQNJEKbHwfV1g5GVWBzc4+vhJxFRZKsf20/DzVmPdK+1UCx6EAH1WdRVq0ZXltHdpN04bMvWVAkbd4+VMi5yROEhnd0OBv/NAHeNP2M1m+ui0lPZNqywr0ekzSKtyesY2NPPr8K/zqoacQEZI0KGtEAEXAfCf2pqta3zAIu+4vZDopZ65DBrvC2plV2fGA5U7K+wnHX864B+XW1pkvYT9BVmdF5n2oPBf2d76ILN9YDqTWRgBYlAHGT4CTclHkE++lqVDvbzz/TA7aaRbLVrcRSQgYvZmqSVk9ClGhvbNEc6HAbttMz941GVDcvamBwt589ao6VlXHZsJeKQcjCIceZ1F6g+k7Oy4q/z3M+TB/eV0lrcYKzGb9FMrf3qraZL+NrhJqHq7+vaXFgyQVzlXX3/obG+JSXV8SW61thmARAEZORP4XeGfkXJx4L6Pq6/yNF5zJW3fdiaWr2okkR1JpfQ/bFhVKJU9HV8w1553MPttvSeJ9yTiKu0kDrjYZUAQC8WPTcH6lqg+q6nHliWAWtfkP0vj7u4CbLRqTKkll2Xc/J/Xw3EkaVTkzE0j7/XJVvTRILptD6onIACBzuV5MGmF5u927U8r62Rf4J/Bb4C+qequqFirkmsxV1SfsHH+3Qrc92bLW183AUaHpFfx9n6p+eUMqTA8kBqLWNjOwsAebxWHcDsyNnCt5711DXd7fcMF7efucnVi6yjSMCrUp0gpXns7uhO9ecAonHjCHUpzEUer1uBt4h9VI3JRkZjZxtyR1hR5FWkDlFlU92MaVCUSz2fH7iMg+2firqdTBdzOAM0XkTcD+pIlIBPxDRBqfcZydr4U05Lqck9oe+ImIHCQie9O7TGOmGUwkTUp6K2m1pO2A84KoU28l435Ib/Wl99GbkBRew3Sgqcq9+jDwEYs89TVNoQYW5SbJr4B3OOe6vaor1OX8TReewVF7zub1lSlgJGVAUSp5uroTbrjwVE48YDdKSVKygKvfmKB1jSCvR5HUnbhWRO6gt0ZjKKwxkFfV01T13aSBUANRx7uBI+2YgyqQnvWkwVtfUNV9TXgreQnaSAvBvktVT6JCqXq7jsRAI6soFc6RS4CrReSXItItIg+JyA0VAK8YjiHIdj2RNM7k+8CltaCtGlhUM0l+CxznzLVZn8/5my46naP2ns2SlW3kXIR6weEolTztnSW+d+EpHL//LpTipJRP08x/DZwwwoAiA4R6Sx8X0iSqlrJ9vGkXJ5AmbM1e3/0PAEHsbT8XOCjwWGStCXiMtMzbT4C96VscJRTgHYF3AsfRW+9AAlCaaebFQtLckGvNtMmKvYwlrQIlqjpFVW9X1e9arEb5/ZAKWsXFBmyfBU6xTMqkpl3UWvnkz9nfw1S13XtVVU26iiU9+Us3aXT0xTrh5Mu06YSP6+gTP6E/ufcxVVUtluKipu1OI85GzOK1gT3/N1XdJSAS/6mql4acgNWpeHQDzvGQpRdXu5/XqurnbPvdqpqo6r0BZ5G37W+r6gWViE/7e7TxLaNU9Req+tnsPME+F6rqgqDPo1R1WVa/IxjTH0x7Ca9/d1XtVNXfGsisscrUBLxKrY3w9oY8qCD57A+qerQId6rSWJ/PJbdccno0a/rd/Py+p5g8polPn/Z2DpkzM9UoclGetCTaSaYWywjTKNTe7v+pqq+QVmp+Cvha2Vs5Bmar6vdMy1hBWjS4VA2ITE1vAW5S1VftfF8UkVcCjaQRiEzT+rEtVHNmhS5j4DyLVWgAbrPU9ay8YB5oMML4YtLK1bdZ2Lqza/km6YI8T9qqdRPtOuIy7aCZoBqU/fYN4HOkOTAO2AP4lqreBnTU4iY2j/aGqoBBNN7BpAx/o03kqKtYkkJdXgGNk4RcFDnSpKZ32oSWkRaZaQTgW0mTrhzwlIjcW2GfgpkgE+hdVf2WagWDg+PebuZBFvj1YwsVj4JaFB1WbCfzWBxMmp4ehn3vRBr2XWcA8YCIPBL0M5m08Oyf7LgjgIXWr4S8hKoeTVpzchlwu4i8WhbqfTDwvC2zkHmNjgXuKiu4cpyNc00NLGqtP5NkH1PZq7VrTA0eMabHAK/PbUoAG84+Nrb/oARfjaeotQFPmswOblHVz6vq04lqu6quUNW7bBHeIROA4b6WoHhKtD6QDD8b0HeuQqETV6Eyd1QJwMqLvFQQ4qjsvG4AY3JVfpcN+a7WRnb7/ybzx2SMRq06AAAAAElFTkSuQmCC'; // logo FIT Energia (versão para fundo escuro), embutido para não depender de outro arquivo
const VERSAO = '2026.12.29-c';   // aparece no rodapé: serve para conferir se a versão nova está no ar
const CANAIS = ['Hubspot', 'BlipDesk', '3CX'];
/* Aba "Gerência & Coordenação" (só administradores): temas dos tópicos e limites dos anexos */
const TEMAS = [
  { nome: 'Gestão de pessoas', cor: '#0e7490' },
  { nome: 'Inteligência', cor: '#7e3ff2' },
  { nome: 'Metas', cor: '#c2410c' },
  { nome: 'Estratégia', cor: '#4d7c0f' }
];
const BUCKET_GERENCIA = 'gerencia-anexos';
const BUCKET_VAGAS = 'vagas-anexos';        // anexos dos cards de vagas e movimentações (atualizacao_13)
const BUCKET_AVISOS = 'avisos-anexos';      // anexos e comentários dos avisos (atualizacao_09)
const BUCKET_ANALISES = 'analises-anexos';  // anexos das avaliações de atendimento (atualizacao_09)
const MAX_ARQUIVO = 10 * 1024 * 1024;   // 10 MB por arquivo (o mesmo limite está no bucket do Supabase)
const MAX_ARQUIVOS = 10;                // arquivos por envio
const MAX_ARQUIVO_DEMO = 400 * 1024;    // no modo demonstração os arquivos ficam no navegador, que tem pouco espaço
const POLL_MS = 60000;
/* Gestão de Demandas, Notificações e avisos por horário */
const BUCKET_DEMANDAS = 'demandas-anexos';
const LISTAS_DEM = { time: 'Time', status: 'Status', prioridade: 'Prioridade', setor: 'Setores envolvidos' };
const COR_PADRAO_DEM = {
  status: { 'A iniciar': '#64748b', 'Em andamento': '#2563eb', 'Concluída': '#16a34a', 'Rejeitada': '#dc2626' },
  prioridade: { 'Baixa': '#4d7c0f', 'Média': '#d97706', 'Alta': '#ea580c' }
};
const TABELA_AUSENTE = /does not exist|Could not find the table|schema cache|42P01/i;
function filtrosDemVazios() { return { demanda: '', time: '', responsavel: '', status: '', prioridade: '', ini_de: '', ini_ate: '', fim_de: '', fim_ate: '', dur_min: '', dur_max: '', prev_de: '', prev_ate: '', setor: '', andamento: '', anexo: '', links: '' }; }
function estadoDemNotif() {
  return { demandas: [], demOpcoes: [], demAndamento: [], demAnexos: [], demIndisponivel: false, notifs: [], notifIndisponivel: false, dem: { f: filtrosDemVazios() }, notif: { filtro: 'todas' }, avComentarios: [], avAnexos: [], anAnexos: [], avExtraIndisponivel: false };
}
const hhmm = t => String(t || '').slice(0, 5);
const diaInteiro = a => a.dia_inteiro !== false;
const textoHorario = a => diaInteiro(a) ? 'Dia inteiro' : `${hhmm(a.hora_inicio)} às ${hhmm(a.hora_fim)}`;
/* Dois avisos só "batem" se algum deles for de dia inteiro ou se os horários se cruzarem */
function horariosConflitam(a, b) { if (diaInteiro(a) || diaInteiro(b)) return true; return hhmm(a.hora_inicio) < hhmm(b.hora_fim) && hhmm(b.hora_inicio) < hhmm(a.hora_fim); }
/* Só manda as colunas de horário quando precisam mudar (assim o site continua funcionando antes da atualização do banco) */
function horarioAviso(d, anterior) {
  if (d.dia_inteiro === false) return { dia_inteiro: false, hora_inicio: d.hora_inicio, hora_fim: d.hora_fim };
  if (anterior && anterior.dia_inteiro === false) return { dia_inteiro: true, hora_inicio: null, hora_fim: null };
  return {};
}

/* ================= utilidades ================= */
const pad = n => String(n).padStart(2, '0');
const hojeISO = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const fmtData = iso => iso ? iso.split('-').reverse().join('/') : '';
const fmtCurta = iso => iso ? iso.split('-').reverse().slice(0, 2).join('/') : '';
const diaSemana = iso => new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
const diasEntre = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000) + 1;
const fmtDataHora = ts => { const d = new Date(ts); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const distinct = (a, b) => (a ?? null) !== (b ?? null);
const fmtCodigo = c => (c || '').replace(/(.{4})(?=.)/g, '$1-');

function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  let value;
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k === 'value') value = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'checked' || k === 'disabled' || k === 'selected' || k === 'required') el[k] = !!v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(Infinity)) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  if (value !== undefined) el.value = value;
  return el;
}
const $ = (sel, root = document) => root.querySelector(sel);

/* Troca os filhos de um elemento ignorando null/false. Importante: replaceChildren(null) escreve a palavra "null" na tela. */
function subst(el, ...kids) { el.replaceChildren(...kids.flat(Infinity).filter(k => k != null && k !== false)); }

function toast(msg, erro = false) {
  const t = h('div', { class: 'toast' + (erro ? ' erro' : ''), text: msg });
  $('#toasts').append(t);
  setTimeout(() => t.remove(), erro ? 7000 : 3800);
}

const PALETA = ['#0e7490', '#be185d', '#4d7c0f', '#9333ea', '#c2410c', '#0369a1', '#a16207', '#047857'];
const CORES = { 'Férias': '#16a34a', 'Atestado': '#dc2626', 'Ausência Temporária': '#d97706', 'Folga': '#2563eb', 'Day Off': '#7c3aed' };
function corNatureza(nome) {
  if (CORES[nome]) return CORES[nome];
  let x = 0; for (const c of String(nome)) x = (x * 31 + c.charCodeAt(0)) >>> 0;
  return PALETA[x % PALETA.length];
}

function erroAmigavel(e) {
  const m = String((e && (e.message || e.error_description)) || e || '');
  if (/destinatarios|visivel_gestores|comunicados_alcance/i.test(m) && /column|coluna|constraint|check/i.test(m)) return 'O banco ainda não tem os campos de público por pessoa e de visibilidade para gestores. Peça ao administrador para rodar o arquivo atualizacao_17_cs_comunica_publico.sql no Supabase.';
  if (/row-level security|violates row-level/i.test(m) && /comunicados/i.test(m)) return 'O banco recusou a publicação deste tópico para o seu perfil. Peça ao administrador para rodar o arquivo atualizacao_14_cs_comunica_supervisor.sql no Supabase.';
  if (/Invalid login credentials/i.test(m)) return 'E-mail ou senha incorretos.';
  if (/Email not confirmed/i.test(m)) return 'O e-mail ainda não foi confirmado. Peça ao administrador para conferir a configuração do Supabase (veja o README).';
  if (/User already registered/i.test(m)) return 'Este e-mail já tem acesso. Use a aba "Entrar" (ou "Esqueci minha senha").';
  if (/Database error saving new user|convite_invalido/i.test(m)) return 'Não foi possível criar o acesso. Confira se o e-mail é o mesmo que o administrador cadastrou e se o código está correto e dentro do prazo (7 dias).';
  if (/dia_inteiro|hora_inicio|hora_fim/i.test(m) && !/avisos_horario_ck/.test(m)) return 'O banco de dados ainda não tem as colunas de horário do aviso. Rode o arquivo atualizacao_08_demandas_notificacoes.sql no Supabase e recarregue a página.';
  if (/avisos_horario_ck/.test(m)) return 'Informe a hora inicial e a final (a final precisa ser depois da inicial) ou marque "Dia inteiro".';
  if (/duplicate key|unique constraint/i.test(m)) return 'Essa opção já existe.';
  if (/(teams_config|convites_enviar_teams|comunicado_leituras|marcar_comunicado_lido|teams_testar)/i.test(m) && /function|schema cache|does not exist|relation/i.test(m)) return 'O banco de dados ainda não tem a atualização do Teams e do CS Comunica. Rode o arquivo atualizacao_13_teams_leituras_colaborador.sql no Supabase e recarregue a página.';
  if (/'nivel' column of 'comunicados'|comunicados\.nivel/i.test(m)) return 'O banco de dados ainda não tem o campo Nível nos tópicos. Rode o arquivo atualizacao_13_teams_leituras_colaborador.sql no Supabase e recarregue a página.';
  if (/Could not find the .* column|column .* does not exist/i.test(m)) return 'O banco de dados ainda não tem as colunas novas. Rode a atualização do Supabase indicada no README (atualizacao_05_colaboradores.sql) e recarregue a página.';
  if (/exceeded the maximum allowed size|payload too large|entity too large/i.test(m)) return 'O arquivo é maior que 10 MB.';
  if (/Bucket not found/i.test(m)) return 'O espaço de arquivos ainda não foi criado. Rode no Supabase o arquivo atualizacao_07_gerencia.sql (Gerência & Coordenação) ou atualizacao_08_demandas_notificacoes.sql (Gestão de Demandas) e recarregue a página.';
  if (/avisos_gestor_id_fkey|violates foreign key constraint/i.test(m)) return 'O banco recusou a exclusão por uma ligação com outro registro. Detalhe técnico: ' + m;
  if (/Could not find the function|function .* does not exist/i.test(m)) return 'O banco de dados ainda não tem a atualização mais recente. Rode o arquivo atualizacao_09_perfis_comentarios_anexos.sql no Supabase e recarregue a página.';
  if (/aviso_comentarios|aviso_anexos|analise_anexos/i.test(m) && TABELA_AUSENTE.test(m)) return 'O banco ainda não tem as tabelas de comentários e anexos. Rode o arquivo atualizacao_09_perfis_comentarios_anexos.sql no Supabase e recarregue a página.';
  if (/row-level security|permission denied|insufficient/i.test(m)) return 'Você não tem permissão para esta ação.';
  if (/Password should be at least/i.test(m)) return 'A senha precisa ter pelo menos 8 caracteres.';
  if (/rate limit|too many/i.test(m)) return 'Muitas tentativas seguidas. Aguarde alguns minutos e tente de novo.';
  if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return 'Sem conexão com o servidor. Verifique a internet e tente de novo.';
  return m || 'Ocorreu um erro inesperado.';
}

/* ================= mapa de lugares: catálogo (6 ilhas, 12 lugares em cada, 72 no total) ================= */
const ILHAS = [
  { id: 1, orient: 'v', x: 58, y: 200, rot: [109, 162] }, { id: 2, orient: 'v', x: 303, y: 200, rot: [354, 162] },
  { id: 3, orient: 'h', x: 577, y: 140, rot: [883, 54] }, { id: 4, orient: 'h', x: 577, y: 570, rot: [883, 772] },
  { id: 5, orient: 'v', x: 1365, y: 200, rot: [1417, 162] }, { id: 6, orient: 'v', x: 1610, y: 200, rot: [1660, 162] }
];
const DESK = { v: { w: 104, h: 460, cols: 2, rows: 6 }, h: { w: 612, h: 110, cols: 6, rows: 2 } };
const LUGARES = [];
ILHAS.forEach(il => {
  const d = DESK[il.orient];
  if (il.orient === 'v') {
    const rh = d.h / d.rows;
    for (let r = 0; r < d.rows; r++) {
      const y = il.y + r * rh + (rh - 54) / 2;
      LUGARES.push({ id: `I${il.id}-${pad(2 * r + 1)}`, ilha: il.id, n: 2 * r + 1, x: il.x - 52, y, w: 46, h: 54 });
      LUGARES.push({ id: `I${il.id}-${pad(2 * r + 2)}`, ilha: il.id, n: 2 * r + 2, x: il.x + d.w + 6, y, w: 46, h: 54 });
    }
  } else {
    const cw = d.w / d.cols;
    for (let c = 0; c < d.cols; c++) {
      const x = il.x + c * cw + (cw - 58) / 2;
      LUGARES.push({ id: `I${il.id}-${pad(c + 1)}`, ilha: il.id, n: c + 1, x, y: il.y - 54, w: 58, h: 44 });
      LUGARES.push({ id: `I${il.id}-${pad(c + 7)}`, ilha: il.id, n: c + 7, x, y: il.y + d.h + 10, w: 58, h: 44 });
    }
  }
});
const LUGAR_POR_ID = Object.fromEntries(LUGARES.map(l => [l.id, l]));
const lugarValido = id => !!LUGAR_POR_ID[id];

/* ================= camada de dados: DEMO ================= */
function criarApiDemo() {
  const KEY = 'gestaocs_demo_v2';
  const SESS = 'gestaocs_demo_sessao';
  const hoje = new Date();
  const dia = n => { const d = new Date(hoje); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };

  function seedGerencia() {
    const agora = n => new Date(hoje.getTime() - n * 3600000).toISOString();
    const T = (id, titulo, tema, descricao, h0, h1) => ({ id, titulo, tema, descricao, concluido: false, concluido_em: null, concluido_por: null, concluido_por_nome: null, criado_por: 1, criado_por_nome: 'Admin Demo', criado_em: agora(h0), atualizado_em: agora(h1) });
    const topicos = [
      T(1, 'Plano de metas do próximo trimestre', 'Metas', 'Definir as metas de TMA e CSAT por subsetor e o que entra na remuneração variável.', 72, 5),
      T(2, 'Reorganização dos turnos do N1', 'Gestão de pessoas', 'Avaliar a cobertura nos horários de pico e a possibilidade de escala 5x2.', 48, 30),
      T(3, 'Painel de indicadores semanais', 'Inteligência', 'Alinhar quais indicadores entram no painel da gerência.', 120, 100),
      T(4, 'Revisão do fluxo de inadimplência', 'Estratégia', 'Mapear gargalos entre N3 e Inadimplência.', 200, 150)
    ];
    topicos[3].concluido = true; topicos[3].concluido_em = agora(150); topicos[3].concluido_por = 1; topicos[3].concluido_por_nome = 'Admin Demo';
    const comentarios = [
      { id: 1, topico_id: 1, texto: 'Sugiro partir do histórico dos últimos 3 meses antes de fechar os números.', criado_por: 1, criado_por_nome: 'Admin Demo', criado_em: agora(5) },
      { id: 2, topico_id: 2, texto: 'Levantamento de demanda por faixa de horário fica pronto até sexta.', criado_por: 1, criado_por_nome: 'Admin Demo', criado_em: agora(30) }
    ];
    return { topicos, comentarios, anexos: [], seqGer: { topico: 4, comentario: 2, anexo: 0 } };
  }

  function seedDemandas() {
    const O = (id, lista, nome, ordem, cor = null) => ({ id, lista, nome, ordem, cor });
    const demOpcoes = [
      ...['Atendimento', 'Ativação', 'BackOffice', 'Estratégicos', 'Gestão', 'Inadimplência', 'Melhoria Contínua', 'Qualidade'].map((n, i) => O(1 + i, 'time', n, i + 1)),
      O(11, 'status', 'A iniciar', 1, '#64748b'), O(12, 'status', 'Em andamento', 2, '#2563eb'), O(13, 'status', 'Concluída', 3, '#16a34a'), O(14, 'status', 'Rejeitada', 4, '#dc2626'),
      O(21, 'prioridade', 'Baixa', 1, '#4d7c0f'), O(22, 'prioridade', 'Média', 2, '#d97706'), O(23, 'prioridade', 'Alta', 3, '#ea580c'),
      ...['RC', 'Jurídico', 'Regulatório', 'Financeiro', 'Faturamento', 'Geradores', 'Balanço', 'Tech', 'Dados'].map((n, i) => O(31 + i, 'setor', n, i + 1))
    ];
    const agora = n => new Date(hoje.getTime() - n * 3600000).toISOString();
    const D = (id, demanda, time_nome, resp, respNome, status, prioridade, ini, fim, prev, setores, links, h0) => ({ id, demanda, time_nome, responsavel_id: resp, responsavel_nome: respNome, status, prioridade, data_inicio: ini, data_conclusao: fim, previsao_atualizacao: prev, setores, links, criado_por: 1, criado_por_nome: 'Admin Demo', criado_em: agora(h0), atualizado_em: agora(h0 - 2) });
    const demandas = [
      D(1, 'Mapeamento da jornada do associado', 'Qualidade', 2, 'Ana Souza', 'Em andamento', 'Alta', dia(-20), dia(60), dia(7), ['Tech', 'Dados'], 'https://exemplo.com/jornada', 120),
      D(2, 'Revisão do fluxo de cobrança', 'Inadimplência', 3, 'Bruno Lima', 'A iniciar', 'Média', dia(5), dia(40), null, ['Financeiro', 'Faturamento'], null, 60),
      D(3, 'Plano de capacitação do N1', 'Gestão', 1, 'Admin Demo', 'Concluída', 'Baixa', dia(-60), dia(-10), null, [], null, 300)
    ];
    const demAndamento = [
      { id: 1, demanda_id: 1, texto: 'Levantamento inicial das etapas concluído.', marco: true, criado_por: 1, criado_por_nome: 'Admin Demo', criado_em: agora(100) },
      { id: 2, demanda_id: 1, texto: 'Entrevistas com o N1 agendadas para a próxima semana.', marco: false, criado_por: 2, criado_por_nome: 'Ana Souza', criado_em: agora(30) }
    ];
    return { demOpcoes, demandas, demAndamento, demAnexos: [], notificacoes: [] };
  }

  function seed() {
    const gerSeed = seedGerencia();
    const F = (id, nome, cargo, subsetor, nivel, adm, sup, hor, alm, reg, extra = {}) => ({ id, matricula: String(1000 + id), nome, cargo, subsetor, nivel, admissao: adm,
      superior_id: sup, gestor_id: sup && sup <= 3 ? sup : null, gestor_nome: null, apelido: null, cor_equipe: null, horario_trabalho: hor, horario_almoco: alm, regime: reg, vaga: false, ...extra });
    const funcionarios = [
      F(1, 'Admin Demo', 'Gerente De Sucesso Do Cliente', 'Gestão', 'Head', '2023-07-11', null, '-', '-', '-', { gestor_nome: 'Diretoria Demo', apelido: 'Admin Demo', cor_equipe: '#E97132' }),
      F(2, 'Ana Souza', 'Supervisor De Sucesso Do Cliente I', 'Gestão', 'Supervisão', '2023-10-16', 1, '-', '-', '-', { apelido: 'Ana Souza', cor_equipe: '#CCECFF' }),
      F(3, 'Bruno Lima', 'Supervisor De Sucesso Do Cliente I', 'Gestão', 'Supervisão', '2024-03-18', 1, '-', '-', '-', { apelido: 'Bruno Lima', cor_equipe: '#FF99CC' }),
      F(4, 'Carla Mendes', 'Auxiliar De Sucesso Do Cliente I', 'Atendimento N1', 'N1', '2025-02-10', 2, '08:00 às 18:00', '12:00 às 13:12', 'Segunda a Sexta'),
      F(5, 'Diego Alves', 'Auxiliar De Sucesso Do Cliente I', 'Atendimento N1', 'N1', '2025-03-03', 2, '10:00 às 20:00', '14:18 às 15:30', '5x2 (escala)'),
      F(6, 'Elisa Rocha', 'Auxiliar De Sucesso Do Cliente I', 'Atendimento N1', 'N1', '2025-06-16', 2, '11:30 às 21:30', '15:30 às 16:42', '5x2 (escala)'),
      F(7, 'Fábio Nunes', 'Analista De Sucesso Do Cliente Júnior I', 'Atendimento N3', 'N3', '2024-11-11', 3, '09:00 às 19:00', '13:00 às 14:12', 'Segunda a Sexta'),
      F(8, 'Gabi Torres', 'Analista De Sucesso Do Cliente Júnior I', 'Atendimento N3', 'N3', '2025-01-20', 3, '07:00 às 17:00', '11:42 às 12:54', 'Segunda a Sexta'),
      F(9, 'Heitor Dias', 'Analista De Sucesso Do Cliente Júnior I', 'Inadimplência', 'N3', '2025-08-04', 3, '08:00 às 18:00', '12:12 às 13:24', 'Segunda a Sexta'),
      F(10, 'Vaga aberta', 'Auxiliar De Sucesso Do Cliente I', 'Atendimento N1', 'N1', null, 2, '12:00 às 22:00', '15:30 às 16:42', '5x2 (escala)', { matricula: null, vaga: true }),
      F(11, 'Vaga aberta', 'Analista De Sucesso Do Cliente Júnior II', 'Inadimplência', 'N3', null, 3, '08:00 às 18:00', '12:00 às 13:12', 'Segunda a Sexta', { matricula: null, vaga: true })
    ];
    const perfis = [
      { id: 1, user_id: 'u1', email: 'admin@demo.com', nome: 'Admin Demo', papel: 'admin', funcionario_id: 1 },
      { id: 2, user_id: 'u2', email: 'ana@demo.com', nome: 'Ana Souza', papel: 'supervisor', funcionario_id: 2 },
      { id: 3, user_id: 'u3', email: 'bruno@demo.com', nome: 'Bruno Lima', papel: 'supervisor', funcionario_id: 3 }
    ];
    const mk = (id, fid, natureza, i, f, obs, status, por) => {
      const fu = funcionarios.find(x => x.id === fid); const p = perfis.find(x => x.id === por);
      return { id, funcionario_id: fid, funcionario_nome: fu.nome, setor: fu.subsetor, gestor_id: p.papel === 'admin' ? fu.gestor_id : p.id,
        natureza, data_inicio: dia(i), data_fim: dia(f), observacao: obs, status, motivo_recusa: null, criado_por: p.id, criado_por_nome: p.nome,
        criado_em: new Date(hoje.getTime() - id * 3600000).toISOString(), decidido_por: status === 'aprovado' ? 1 : null, decidido_em: null };
    };
    return {
      seq: { aviso: 20, analise: 10, func: 30, perfil: 10, nat: 10, ...gerSeed.seqGer },
      perfis, funcionarios,
      naturezas: ['Férias', 'Atestado', 'Ausência Temporária', 'Folga', 'Day Off'].map((nome, i) => ({ id: i + 1, nome, ordem: i + 1 })),
      avisos: [
        mk(1, 4, 'Atestado', 0, 1, 'Consulta médica, retorna na quinta.', 'aprovado', 2),
        mk(2, 7, 'Férias', -2, 8, '', 'aprovado', 3),
        mk(3, 5, 'Folga', 2, 2, 'Compensação de banco de horas.', 'aprovado', 2),
        mk(4, 8, 'Ausência Temporária', 0, 0, 'Saída às 15h para resolver pendência pessoal.', 'aprovado', 3),
        mk(5, 6, 'Day Off', 5, 5, 'Aniversário.', 'pendente', 2),
        mk(6, 9, 'Atestado', -9, -7, '', 'aprovado', 1),
        mk(7, 2, 'Atestado', 1, 1, '', 'pendente', 2)
      ],
      analises: [
        { id: 1, gestor_id: 2, gestor_nome: 'Ana Souza', id_atendimento: '84521', resumo: 'Cliente pediu segunda via da fatura e questionou a cobrança.', avaliacao: 'Boa condução, explicou o cálculo com clareza.', pontos_melhoria: 'Confirmar o e-mail do cliente antes de encerrar.', canal: 'BlipDesk', atendente: 'Carla Mendes', data_atendimento: dia(-1), criado_em: new Date().toISOString() },
        { id: 2, gestor_id: 3, gestor_nome: 'Bruno Lima', id_atendimento: 'HS-3391', resumo: 'Dúvida sobre troca de titularidade.', avaliacao: 'Atendimento correto, porém demorado.', pontos_melhoria: 'Usar a resposta pronta de documentos.', canal: 'Hubspot', atendente: 'Fábio Nunes', data_atendimento: dia(-2), criado_em: new Date().toISOString() }
      ],
      lugares: [
        ...Array.from({ length: 12 }, (_, i) => ({ lugar: 'I1-' + pad(i + 1), tipo: 'setor', setor: 'Atendimento N1', funcionario_id: null, funcionario_nome: null })),
        ...Array.from({ length: 6 }, (_, i) => ({ lugar: 'I3-' + pad(i + 1), tipo: 'setor', setor: 'Atendimento N3', funcionario_id: null, funcionario_nome: null })),
        { lugar: 'I3-12', tipo: 'pessoa', setor: 'Inadimplência', funcionario_id: 9, funcionario_nome: 'Heitor Dias' }
      ],
      topicos: gerSeed.topicos, comentarios: gerSeed.comentarios, anexos: gerSeed.anexos,
      convites: [], contas: { 'admin@demo.com': 'demo', 'ana@demo.com': 'demo', 'bruno@demo.com': 'demo' }
    };
  }
  let db;
  function completarDemo() {
    if (db.demOpcoes) return;
    Object.assign(db, seedDemandas());
    db.seq = Object.assign(db.seq || {}, { notif: 0, dem: 3, opc: 100, and: 2, danx: 0 });
  }
  function completarV10() {
    if (db.papeis) return;
    const agora = n => new Date(hoje.getTime() - n * 3600000).toISOString();
    db.papeis = JSON.parse(JSON.stringify(PAPEIS_PADRAO));
    db.pdis = [{ id: 1, perfil_id: 2, titulo: 'Desenvolvimento de liderança', objetivo: 'Assumir a coordenação do time N1 até o fim do ano, com foco em feedback e gestão de indicadores.', jornada: 'semestral', data_inicio: dia(-30), data_fim: dia(150), criado_por: 1, criado_por_nome: 'Admin Demo', criado_em: agora(720), atualizado_em: agora(10) }];
    db.pdiTopicos = [
      { id: 1, pdi_id: 1, titulo: 'Concluir curso de feedback', descricao: 'Curso on-line de 12h com certificado.', data_inicio: dia(-30), data_fim: dia(-5), concluido: true, concluido_em: agora(100), concluido_por: 2, concluido_por_nome: 'Ana Souza', criado_por: 1, criado_por_nome: 'Admin Demo', criado_em: agora(720), atualizado_em: agora(100) },
      { id: 2, pdi_id: 1, titulo: 'Conduzir 3 reuniões 1:1 com o time', descricao: 'Registrar os pontos combinados em cada conversa.', data_inicio: dia(-10), data_fim: dia(30), concluido: false, concluido_em: null, concluido_por: null, concluido_por_nome: null, criado_por: 1, criado_por_nome: 'Admin Demo', criado_em: agora(700), atualizado_em: agora(20) }
    ];
    db.pdiComent = [{ id: 1, topico_id: 2, texto: 'Já agendei a primeira conversa para a próxima semana.', criado_por: 2, criado_por_nome: 'Ana Souza', criado_em: agora(20) }];
    db.pdiAnexos = []; db.fbReg = []; db.nineBox = []; db.fotos = {};
    db.seq = Object.assign(db.seq || {}, { pdi: 1, pdit: 2, pdic: 1, pdia: 0, fbr: 0, nbx: 0 });
  }
  /* ATUALIZAÇÃO 11 (demo): perfil Colaborador, modalidade de trabalho, comunicados e metas de exemplo */
  function completarV11() {
    if (!db.papeis.some(r => r.chave === 'colaborador')) db.papeis.push({ id: -3, chave: 'colaborador', nome: 'Colaborador', sistema: true, permissoes: { ...PERMS_COLABORADOR } });
    const sup = db.papeis.find(r => r.chave === 'supervisor');
    if (sup) ['comunicados.acesso', 'comunicados.criar', 'metas.acesso'].forEach(k => { if (!(k in sup.permissoes)) sup.permissoes[k] = true; });
    if (sup && !('comunicados.criar_amplo' in sup.permissoes)) sup.permissoes['comunicados.criar_amplo'] = false;
    db.funcionarios.forEach(f => { if (!('modalidade' in f)) f.modalidade = f.vaga ? null : 'Presencial'; });
    if (db.comunicados) return;
    const agora = n => new Date(hoje.getTime() - n * 3600000).toISOString();
    const colab = { id: ++db.seq.perfil, user_id: 'u' + db.seq.perfil, email: 'colab@demo.com', nome: 'Carla Mendes', papel: 'colaborador', funcionario_id: 4 };
    if (!db.perfis.some(p => p.email === colab.email)) { db.perfis.push(colab); db.contas[colab.email] = 'demo'; }
    const f5 = db.funcionarios.find(f => f.id === 5); if (f5) f5.modalidade = 'Híbrido';
    const f6 = db.funcionarios.find(f => f.id === 6); if (f6) f6.modalidade = 'Home Office';
    db.comunicados = [
      { id: 1, titulo: 'Novo fluxo de troca de titularidade', corpo: 'A partir da próxima semana, toda troca de titularidade passa a ser registrada no formulário novo.\nDúvidas? Comente aqui.', natureza: 'Novo Processo', fixo: false, vigencia_inicio: dia(-3), vigencia_fim: dia(20), alcance: 'todos', subsetor: null, criado_por: 1, criado_por_nome: 'Admin Demo', criado_em: agora(70), atualizado_em: agora(70) },
      { id: 2, titulo: 'Regras de uso do banco de horas', corpo: 'Tópico fixo com as regras vigentes do banco de horas do setor.', natureza: 'Comunicado', fixo: true, vigencia_inicio: null, vigencia_fim: null, alcance: 'todos', subsetor: null, criado_por: 1, criado_por_nome: 'Admin Demo', criado_em: agora(200), atualizado_em: agora(200) },
      { id: 3, titulo: 'Alinhamento do time N1 sobre o SLA', corpo: 'Vamos reforçar o tempo de primeira resposta nos horários de pico.', natureza: 'Alinhamento', fixo: false, vigencia_inicio: dia(-1), vigencia_fim: dia(10), alcance: 'time', subsetor: null, criado_por: 2, criado_por_nome: 'Ana Souza', criado_em: agora(30), atualizado_em: agora(30) },
      { id: 4, titulo: 'Campanha de ativação de outubro', corpo: 'Encerrada. Ficou no histórico para consulta.', natureza: 'Comunicado', fixo: false, vigencia_inicio: dia(-60), vigencia_fim: dia(-20), alcance: 'subsetor', subsetor: 'Atendimento N1', criado_por: 1, criado_por_nome: 'Admin Demo', criado_em: agora(1500), atualizado_em: agora(1500) }
    ];
    db.comComentarios = [{ id: 1, comunicado_id: 1, texto: 'O formulário já está disponível no portal?', criado_por: 4, criado_por_nome: 'Carla Mendes', criado_em: agora(20) }];
    db.comAnexos = [];
    const mesAtual = dia(0).slice(0, 7) + '-01', mesAnt = somaMeses(mesAtual, -1);
    db.metaPlanos = [{ id: 1, nome: 'Meta Atendimento N1', escopo: 'subsetor', subsetor: 'Atendimento N1', nivel: null, funcionario_id: null, tipo_remuneracao: 'valor', valor_remuneracao: 500, vigencia_inicio: null, vigencia_fim: null, observacao: 'Pagamento mensal conforme o atingimento de cada indicador.', criado_por_nome: 'Admin Demo', criado_em: agora(100), atualizado_em: agora(100) }];
    const FX = (i, l) => l.map(([limite, atingimento], k) => ({ id: i * 100 + k, indicador_id: i, limite, atingimento }));
    db.metaInd = [
      { id: 1, plano_id: 1, nome: 'CSAT', unidade: 'numero', casas: 1, direcao: 'maior', base: 'proprio', peso: 30, ordem: 1 },
      { id: 2, plano_id: 1, nome: 'SLA (1ª resposta)', unidade: 'tempo', casas: 0, direcao: 'menor', base: 'proprio', peso: 40, ordem: 2 },
      { id: 3, plano_id: 1, nome: 'TMA', unidade: 'tempo', casas: 0, direcao: 'menor', base: 'proprio', peso: 30, ordem: 3 }
    ];
    db.metaFaixas = [...FX(1, [[4.1, 10], [4.2, 20], [4.3, 40], [4.4, 60], [4.5, 80], [4.6, 100]]), ...FX(2, [[20, 100], [30, 70], [45, 40], [60, 20]]), ...FX(3, [[120, 100], [180, 70], [240, 40]])];
    db.metaRes = [];
    [[4, 4.5, 20, 120], [5, 4.3, 35, 170], [6, 4.7, 25, 130]].forEach(([fid, c, s, t]) => [mesAnt, mesAtual].forEach((mes, k) => [[1, c], [2, s + k * 5], [3, t]].forEach(([ind, valor]) => db.metaRes.push({ id: db.metaRes.length + 1, funcionario_id: fid, indicador_id: ind, mes, valor }))));
    db.seq = Object.assign(db.seq || {}, { com: 4, comc: 1, coma: 0, mplano: 1, mind: 3, mfaixa: 1000, mres: 100 });
  }
  /* ATUALIZAÇÃO 12 (demo): permissões da escala, equipes dos supervisores e escala de exemplo */
  function completarV12() {
    const sup = (db.papeis || []).find(r => r.chave === 'supervisor');
    if (sup) ['escala.acesso', 'escala.editar'].forEach(k => { if (!(k in sup.permissoes)) sup.permissoes[k] = true; });
    const col = (db.papeis || []).find(r => r.chave === 'colaborador'); if (col && !('escala.acesso' in col.permissoes)) col.permissoes['escala.acesso'] = true;
    if (col && !('org.acesso' in col.permissoes)) { col.permissoes['org.acesso'] = true; col.permissoes['org.editar'] = false; }
    if (!db.comLeituras) db.comLeituras = [];
    const ana = db.perfis.find(p => p.id === 2), bru = db.perfis.find(p => p.id === 3);
    db.perfis.forEach(p => { if (!('subsetor' in p)) { p.subsetor = null; p.nivel = null; } });
    if (db.escala) return;
    db.escala = [];
    const d = new Date(), mes = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`, n = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    [5, 6].forEach(fid => { for (let i = 1; i <= n; i++) { const dow = new Date(d.getFullYear(), d.getMonth(), i).getDay(); db.escala.push({ funcionario_id: fid, dia: `${mes}-${String(i).padStart(2, '0')}`, codigo: dow >= 1 && dow <= 5 ? 'T' : 'F' }); } });
  }
  const salvar = () => localStorage.setItem(KEY, JSON.stringify(db));
  const carregar = () => {
    try { db = JSON.parse(localStorage.getItem(KEY)); } catch { db = null; }
    if (!db) { db = seed(); }
    completarDemo(); completarV10(); completarV11(); completarV12(); try { salvar(); } catch { /* ok */ }
    if (!db.avComentarios) { db.avComentarios = []; db.avAnexos = []; db.anAnexos = []; }
    db.seq = Object.assign({ avcom: 0, avanx: 0, anx: 0 }, db.seq || {});
    if (!db.topicos) { const g = seedGerencia(); db.topicos = g.topicos; db.comentarios = g.comentarios; db.anexos = g.anexos; Object.assign(db.seq, { topico: g.seqGer.topico, comentario: g.seqGer.comentario, anexo: g.seqGer.anexo }); try { salvar(); } catch { /* sem espaço */ } }
  };
  carregar();
  const clone = x => JSON.parse(JSON.stringify(x));
  const eu = () => { const u = sessionStorage.getItem(SESS); return db.perfis.find(p => p.user_id === u) || null; };
  const exigir = () => { const p = eu(); if (!p) throw new Error('Sem acesso'); return p; };
  const admin = () => { const p = exigir(); if (p.papel !== 'admin') throw new Error('Você não tem permissão para esta ação.'); return p; };
  const podeCriarPara = fid => { const p = exigir(); if (p.papel === 'admin') return true; const fu = db.funcionarios.find(f => f.id === fid); return !!fu && (fu.gestor_id === p.id || fu.id === p.funcionario_id); };
  const subordinados = id => { const out = new Set(); const vai = x => db.funcionarios.filter(f => f.superior_id === x).forEach(f => { if (!out.has(f.id)) { out.add(f.id); vai(f.id); } }); vai(id); return out; };
  const gestorDoSite = superiorId => { const p = db.perfis.find(x => x.funcionario_id === superiorId); return p ? p.id : null; };
  function validarFuncionario(f, patch) {
    if ('superior_id' in patch && patch.superior_id != null) {
      if (patch.superior_id === f.id) throw new Error('Uma pessoa não pode ser gestora de si mesma');
      if (subordinados(f.id).has(patch.superior_id)) throw new Error('Não é possível: o novo gestor já é subordinado desta pessoa (formaria um ciclo)');
    }
  }
  const gerarCodigo = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), b => b.toString(16).padStart(2, '0')).join('').toUpperCase().slice(0, 12);
  const limpaCod = c => String(c || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  const wait = async v => { await new Promise(r => setTimeout(r, 40)); return v; };
  const lerDataUrl = f => new Promise((ok, falha) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => falha(new Error('Não foi possível ler o arquivo.')); r.readAsDataURL(f); });
  const permD = (p, k) => { if (!p) return false; if (p.papel === 'admin') return true; const r = (db.papeis || []).find(x => x.chave === p.papel); return !!r && r.permissoes[k] === true; };
  const escD = (p, k) => { if (!p) return ''; if (p.papel === 'admin') return 'todos'; const r = (db.papeis || []).find(x => x.chave === p.papel); return (r && r.permissoes[k]) || ''; };
  const fbPodeVer = (p, fid) => { const f = db.funcionarios.find(x => x.id === fid); return permD(p, 'feedbacks.acesso') && (escD(p, 'feedbacks.escopo') === 'todos' || (!!f && meusDemo(p).includes(f.gestor_id))); };
  async function anexarPdi(topico_id, comentario_id, arquivos, p) {
    const falhas = [];
    for (const f of (arquivos || [])) {
      if (f.size > MAX_ARQUIVO_DEMO) { falhas.push(`${f.name}: na demonstração só cabem arquivos de até 400 KB`); continue; }
      let novo = null;
      try {
        const dados = await lerDataUrl(f);
        novo = { id: ++db.seq.pdia, topico_id, comentario_id, nome: f.name, caminho: 'demo/pdi/' + db.seq.pdia, tamanho: f.size, tipo: f.type || null, dados, criado_por: p.id, criado_por_nome: p.nome, criado_em: new Date().toISOString() };
        db.pdiAnexos.push(novo); salvar();
      } catch (e) { if (novo) db.pdiAnexos = db.pdiAnexos.filter(x => x !== novo); falhas.push(`${f.name}: não foi possível guardar o arquivo no navegador`); }
    }
    return falhas;
  }
  const orgEd = () => { const p = exigir(); if (!permD(p, 'org.editar')) throw new Error('Você não tem permissão para esta ação.'); return p; };
  async function anexarDemo(topico_id, comentario_id, arquivos, p) {
    const falhas = [];
    for (const f of (arquivos || [])) {
      if (f.size > MAX_ARQUIVO_DEMO) { falhas.push(`${f.name}: na demonstração só cabem arquivos de até 400 KB`); continue; }
      let novo = null;
      try {
        const dados = await lerDataUrl(f);
        novo = { id: ++db.seq.anexo, topico_id, comentario_id, nome: f.name, caminho: 'demo/' + db.seq.anexo, tamanho: f.size, tipo: f.type || null, dados, criado_por: p.id, criado_por_nome: p.nome, criado_em: new Date().toISOString() };
        db.anexos.push(novo); salvar();
      } catch (e) { if (novo) db.anexos = db.anexos.filter(x => x !== novo); falhas.push(`${f.name}: não foi possível guardar o arquivo no navegador`); }
    }
    const t = db.topicos.find(x => x.id === topico_id); if (t) { t.atualizado_em = new Date().toISOString(); try { salvar(); } catch { /* ok */ } }
    return falhas;
  }

  /* ----- notificações e regras novas (demo) ----- */
  const notificar = (perfil_id, tipo, titulo, mensagem, dados = {}) => {
    const p = eu();
    if (perfil_id == null || (p && p.id === perfil_id) || !db.perfis.some(x => x.id === perfil_id)) return;
    db.notificacoes.push({ id: ++db.seq.notif, perfil_id, tipo, titulo, mensagem, dados, lida: false, criada_em: new Date().toISOString() });
  };
  const excerto = t => { const x = textoPlano(t).replace(/\s+/g, ' ').trim(); return x.length > 140 ? x.slice(0, 137) + '...' : x; };
  const mencionados = texto => [...new Set([...String(texto || '').matchAll(/@\[([^\]|]+)\|(\d+)\]/g)].map(m => Number(m[2])))];
  const validarHorario = d => { if (d && d.dia_inteiro === false && !(d.hora_inicio && d.hora_fim && d.hora_fim > d.hora_inicio)) throw new Error('Informe a hora inicial e a final (a final precisa ser depois da inicial) ou marque "Dia inteiro".'); };
  const podeVerDem = (p, dm) => !!dm && (p.papel === 'admin' || (dm.responsavel_id != null && dm.responsavel_id === p.id));
  /* novo colaborador na gestão / gestor alterado */
  function notificarGestao(f, gAntes, eraVaga, atualizacao) {
    if (f.vaga) return;
    const mudou = atualizacao && f.gestor_id !== gAntes;
    if (f.gestor_id != null && (!atualizacao || mudou || eraVaga)) notificar(f.gestor_id, 'colaborador_novo', 'Novo colaborador na sua gestão', `${f.nome} foi adicionado(a) à sua gestão.`, { funcionario_id: f.id });
    if (mudou) {
      const pessoa = db.perfis.find(x => x.funcionario_id === f.id);
      if (pessoa) {
        const g = db.perfis.find(x => x.id === f.gestor_id), nomeG = g ? g.nome : (f.gestor_nome || null);
        notificar(pessoa.id, 'gestor_alterado', 'Seu gestor foi alterado', nomeG ? `Seu novo gestor é ${nomeG}.` : 'Você ficou sem gestor definido.', { funcionario_id: f.id });
      }
    }
  }
  /* comentários e anexos dos avisos / anexos das análises (demo) */
  const participaAviso = (p, a) => !!a && (p.papel === 'admin' || [p.id, ...(db.vinculos || []).filter(v => v.perfil_id === p.id).map(v => v.vinculado_id)].some(id => a.criado_por === id || a.gestor_id === id));
  const avisoParticipado = id => { const p = exigir(); const a = db.avisos.find(x => x.id === id); if (!participaAviso(p, a)) throw new Error('Você não tem permissão para esta ação.'); return { p, a }; };
  const analiseParticipada = id => { const p = exigir(); const a = db.analises.find(x => x.id === id); if (!a || !(p.papel === 'admin' || a.gestor_id === p.id)) throw new Error('Você não tem permissão para esta ação.'); return { p, a }; };
  async function anexarGenDemo(lista, base, seqKey, arquivos, p) {
    const falhas = [];
    for (const f of (arquivos || [])) {
      if (f.size > MAX_ARQUIVO_DEMO) { falhas.push(`${f.name}: na demonstração só cabem arquivos de até 400 KB`); continue; }
      let novo = null;
      try {
        const dados = await lerDataUrl(f);
        novo = { id: ++db.seq[seqKey], ...base, nome: f.name, caminho: 'demo/' + seqKey + '/' + db.seq[seqKey], tamanho: f.size, tipo: f.type || null, dados, criado_por: p.id, criado_por_nome: p.nome, criado_em: new Date().toISOString() };
        db[lista].push(novo); salvar();
      } catch (e) { if (novo) db[lista] = db[lista].filter(x => x !== novo); falhas.push(`${f.name}: não foi possível guardar o arquivo no navegador`); }
    }
    return falhas;
  }
  const podeApagarDemo = (p, x) => p.papel === 'admin' || (x.criado_por != null && x.criado_por === p.id);
  async function anexarDemandaDemo(demanda_id, arquivos, p) {
    const falhas = [];
    for (const f of (arquivos || [])) {
      if (f.size > MAX_ARQUIVO_DEMO) { falhas.push(`${f.name}: na demonstração só cabem arquivos de até 400 KB`); continue; }
      let novo = null;
      try {
        const dados = await lerDataUrl(f);
        novo = { id: ++db.seq.danx, demanda_id, nome: f.name, caminho: 'demo/dem/' + db.seq.danx, tamanho: f.size, tipo: f.type || null, dados, criado_por: p.id, criado_por_nome: p.nome, criado_em: new Date().toISOString() };
        db.demAnexos.push(novo); salvar();
      } catch (e) { if (novo) db.demAnexos = db.demAnexos.filter(x => x !== novo); falhas.push(`${f.name}: não foi possível guardar o arquivo no navegador`); }
    }
    return falhas;
  }

  /* regras de visibilidade e validação da atualização 11 (iguais às do banco) */
  const audienciaComDemo = c => db.funcionarios.filter(f => !f.vaga && (c.alcance === 'todos' || (c.alcance === 'subsetor' && f.subsetor === c.subsetor && (!c.nivel || f.nivel === c.nivel)) || (c.alcance === 'time' && f.gestor_id === c.criado_por) || (c.alcance === 'pessoas' && (c.destinatarios || []).includes(f.id)))).map(f => f.id);
  const ehGestorDemo = p => p.papel === 'supervisor' || db.funcionarios.some(f => f.gestor_id === p.id);
  const perfilVeComDemo = (p, c) => p.papel === 'admin' || meusDemo(p).includes(c.criado_por) || audienciaComDemo(c).includes(p.funcionario_id) || db.funcionarios.some(f => meusDemo(p).includes(f.gestor_id) && audienciaComDemo(c).includes(f.id)) || (!!c.visivel_gestores && c.alcance !== 'todos' && ehGestorDemo(p));
  const veComDemo = (p, c) => permD(p, 'comunicados.acesso') && perfilVeComDemo(p, c);
  const meusDemo = p => [p.id, ...(db.vinculos || []).filter(v => v.perfil_id === p.id).map(v => v.vinculado_id)];
  const vincDemo = (p, fid) => { const f = db.funcionarios.find(x => x.id === fid); return !!f && f.gestor_id != null && f.gestor_id !== p.id && meusDemo(p).includes(f.gestor_id); };
  const podeVerFDemo = (p, fid) => p.papel === 'admin' || fid === p.funcionario_id || meusDemo(p).includes((db.funcionarios.find(f => f.id === fid) || {}).gestor_id);
  const veMetaDemo = (p, pl) => permD(p, 'metas.acesso') && (p.papel === 'admin' || (pl.escopo === 'colaborador' ? podeVerFDemo(p, pl.funcionario_id)
    : db.funcionarios.some(f => !f.vaga && f.subsetor === pl.subsetor && (!pl.nivel || f.nivel === pl.nivel) && podeVerFDemo(p, f.id))));
  function validarComDemo(d) {
    if (!String(d.titulo || '').trim()) throw new Error('Informe o título do tópico');
    if (!d.fixo && !(d.vigencia_inicio && d.vigencia_fim && d.vigencia_fim >= d.vigencia_inicio)) throw new Error('Informe o período de vigência (a data final não pode ser anterior à inicial) ou marque "Tópico fixo".');
  }
  /* mesmas regras do banco: quem tem "criar para todos" escolhe qualquer público; os demais só o próprio time ou pessoas do próprio time */
  function aplicarAlcanceDemo(p, c, d) {
    const amplo = permD(p, 'comunicados.criar_amplo'), al = d.alcance || 'time';
    if (!['todos', 'subsetor', 'time', 'pessoas'].includes(al)) throw new Error('Público inválido');
    if ((al === 'todos' || al === 'subsetor') && !amplo) throw new Error('Você só pode publicar para o seu time ou para pessoas do seu time.');
    c.alcance = al; c.subsetor = al === 'subsetor' ? d.subsetor : null; c.nivel = al === 'subsetor' ? (d.nivel || null) : null;
    if (al === 'subsetor' && !c.subsetor) throw new Error('Escolha o subsetor do tópico');
    c.destinatarios = al === 'pessoas' ? [...new Set((d.destinatarios || []).map(Number))] : [];
    if (al === 'pessoas') {
      if (!c.destinatarios.length) throw new Error('Escolha ao menos uma pessoa');
      if (!amplo && c.destinatarios.some(id => (db.funcionarios.find(f => f.id === id) || {}).gestor_id !== p.id)) throw new Error('Você só pode escolher pessoas do seu time.');
    }
    c.visivel_gestores = al !== 'todos' && !!d.visivel_gestores;
  }
  function validarPlanoDemo(d) {
    if (!String(d.nome || '').trim()) throw new Error('Informe o nome da meta');
    if (d.escopo === 'subsetor' && !d.subsetor) throw new Error('Escolha o subsetor da meta');
    if (d.escopo === 'colaborador' && !d.funcionario_id) throw new Error('Escolha o colaborador da meta');
    if (!d.indicadores || !d.indicadores.length) throw new Error('Inclua ao menos um indicador');
    const soma = d.indicadores.reduce((s, i) => s + (Number(i.peso) || 0), 0);
    if (Math.abs(soma - 100) > 0.01) throw new Error(`A soma dos pesos dos indicadores precisa ser 100% (hoje está em ${String(soma).replace('.', ',')}%)`);
  }
  /* ATUALIZAÇÃO 12 (demo): equipes dos supervisores e escala de trabalho */
  const regimeEscalaDemo = r => ['5x2 (escala)', '12x36 diurno', '12x36 noturno'].includes(norm(r));
  const ehLiderDemo = p => !!p && p.papel !== 'admin' && p.papel !== 'colaborador';
  const nivelVazioD = n => !String(n == null ? '' : n).trim();
  const supsGrupoDemo = (sub, niv) => {
    const doSub = db.perfis.filter(p => ehLiderDemo(p) && p.subsetor && norm(p.subsetor) === norm(sub));
    if (nivelVazioD(niv)) return doSub.filter(p => nivelVazioD(p.nivel));
    const ex = doSub.filter(p => !nivelVazioD(p.nivel) && norm(p.nivel) === norm(niv));
    return ex.length ? ex : doSub.filter(p => nivelVazioD(p.nivel));
  };
  const noGrupoDemo = (f, sub, niv) => !f.vaga && f.subsetor && norm(f.subsetor) === norm(sub) && (nivelVazioD(niv) || (f.nivel && norm(f.nivel) === norm(niv)));
  function reatribuirGrupoDemo(sub, niv) {
    if (!sub) return 0;
    let pend = 0;
    db.funcionarios.filter(f => noGrupoDemo(f, sub, niv)).forEach(f => {
      const sups = supsGrupoDemo(f.subsetor, f.nivel); if (!sups.length || sups.some(s => s.funcionario_id === f.id)) return;
      if (sups.length === 1) f.gestor_id = sups[0].id; else if (!sups.some(s => s.id === f.gestor_id)) pend++;
    });
    return pend;
  }
  function autoEquipeDemo(f) {
    if (!f || f.vaga || !f.subsetor) return;
    const sups = supsGrupoDemo(f.subsetor, f.nivel);
    if (sups.length === 1 && f.id !== sups[0].funcionario_id) f.gestor_id = sups[0].id;
  }

  return {
    modo: 'demo',
    async init(onRecovery) { carregar(); },
    async sessao() { return !!eu(); },
    async entrar(email, senha) {
      const e = String(email).trim().toLowerCase();
      if (db.contas[e] === undefined || db.contas[e] !== senha) throw new Error('Invalid login credentials');
      const p = db.perfis.find(x => x.email === e); if (!p) throw new Error('Sem acesso');
      sessionStorage.setItem(SESS, p.user_id);
    },
    async primeiroAcesso(email, senha, codigo) {
      const e = String(email).trim().toLowerCase();
      const p = db.perfis.find(x => x.email === e && !x.user_id);
      const cv = p && db.convites.find(c => c.perfil_id === p.id);
      if (!cv || cv.hash !== limpaCod(codigo) || new Date(cv.expira) < new Date()) throw new Error('convite_invalido');
      if (String(senha).length < 8) throw new Error('Password should be at least 8 characters');
      p.user_id = 'u' + p.id + Date.now(); db.contas[e] = senha;
      db.convites = db.convites.filter(c => c !== cv); salvar();
      sessionStorage.setItem(SESS, p.user_id);
    },
    async sair() { sessionStorage.removeItem(SESS); },
    async esqueciSenha() { throw new Error('No modo demonstração a recuperação de senha não está disponível. Use as senhas "demo".'); },
    async novaSenha() { throw new Error('Indisponível na demonstração.'); },
    async meuPerfil() { return clone(eu()); },
    async carregarTudo() {
      const p = exigir();
      const avisos = db.avisos.filter(a => p.papel === 'admin' || a.status === 'aprovado' || a.criado_por === p.id);
      const analises = db.analises.filter(a => p.papel === 'admin' || meusDemo(p).includes(a.gestor_id) || escD(p, 'analises.ver') === 'todos');
      if (!db.lugares) db.lugares = [];
      const adm = p.papel === 'admin';
      const demandas = db.demandas.filter(x => podeVerDem(p, x)), idsDem = new Set(demandas.map(x => x.id));
      const idsAv = new Set(avisos.filter(a => participaAviso(p, a)).map(a => a.id)), idsAn = new Set(analises.map(a => a.id));
      return clone({ avComentarios: db.avComentarios.filter(c => idsAv.has(c.aviso_id)), avAnexos: db.avAnexos.filter(x => idsAv.has(x.aviso_id)).map(({ dados, ...resto }) => resto), anAnexos: db.anAnexos.filter(x => idsAn.has(x.analise_id)).map(({ dados, ...resto }) => resto), perfis: db.perfis, funcionarios: db.funcionarios, naturezas: db.naturezas, avisos, analises, lugares: db.lugares,
        deslig: (db.deslig || []).filter(x => adm || x.criado_por === p.id), vagas: adm ? (db.vagas || []) : [], vagasAnexos: adm ? (db.vagasAnexos || []).map(({ dados, ...resto }) => resto) : [], topicos: adm ? db.topicos : [], comentarios: adm ? db.comentarios : [], anexos: adm ? db.anexos.map(({ dados, ...resto }) => resto) : [],
        demandas, demOpcoes: db.demOpcoes, demAndamento: db.demAndamento.filter(a => idsDem.has(a.demanda_id)),
        demAnexos: db.demAnexos.filter(a => idsDem.has(a.demanda_id)).map(({ dados, ...resto }) => resto),
        notificacoes: db.notificacoes.filter(n => n.perfil_id === p.id).sort((a, b) => b.criada_em.localeCompare(a.criada_em) || b.id - a.id).slice(0, 300) });
    },
    async criarAviso(d, arquivos) {
      validarHorario(d); const p = exigir();
      if (!podeCriarPara(d.funcionario_id)) throw new Error('Você não tem permissão para esta ação.');
      const fu = db.funcionarios.find(f => f.id === d.funcionario_id);
      if (!fu) throw new Error('Funcionário não encontrado');
      if (d.data_fim < d.data_inicio) throw new Error('A data final não pode ser anterior à inicial.');
      const adm = p.papel === 'admin';
      const novoId = db.seq.aviso + 1;
      db.avisos.push({ id: ++db.seq.aviso, funcionario_id: fu.id, funcionario_nome: fu.nome, setor: fu.subsetor,
        gestor_id: adm ? fu.gestor_id : p.id, natureza: d.natureza, data_inicio: d.data_inicio, data_fim: d.data_fim,
        observacao: d.observacao || null, dia_inteiro: d.dia_inteiro !== false, hora_inicio: d.dia_inteiro === false ? d.hora_inicio : null, hora_fim: d.dia_inteiro === false ? d.hora_fim : null, status: adm ? 'aprovado' : 'pendente', motivo_recusa: null,
        criado_por: p.id, criado_por_nome: p.nome, criado_em: new Date().toISOString(), decidido_por: adm ? p.id : null, decidido_em: null });
      salvar();
      const falhas = (arquivos && arquivos.length) ? await anexarGenDemo('avAnexos', { aviso_id: novoId, comentario_id: null }, 'avanx', arquivos, p) : [];
      return wait({ id: novoId, falhas });
    },
    async decidirAviso(id, status, motivo) {
      admin(); const a = db.avisos.find(x => x.id === id); if (!a) throw new Error('Aviso não encontrado');
      const antes = a.status;
      a.status = status; a.motivo_recusa = status === 'recusado' ? (motivo || null) : null;
      if (status !== antes && (status === 'aprovado' || status === 'recusado') && a.criado_por != null) {
        const quando = a.data_inicio === a.data_fim ? fmtData(a.data_inicio) : `${fmtCurta(a.data_inicio)} a ${fmtData(a.data_fim)}`;
        const txt = `Aviso de ${a.funcionario_nome} (${a.natureza}, ${quando})`;
        if (status === 'aprovado') notificar(a.criado_por, 'aviso_aprovado', 'Seu aviso foi aprovado', `${txt} foi aprovado e já aparece no quadro.`, { aviso_id: a.id });
        else notificar(a.criado_por, 'aviso_recusado', 'Seu aviso foi reprovado', `${txt} foi reprovado.${a.motivo_recusa ? ' Motivo: ' + a.motivo_recusa : ''}`, { aviso_id: a.id });
      }
      salvar(); return wait();
    },
    async editarAviso(id, d) {
      validarHorario(d); const p = exigir(); const a = db.avisos.find(x => x.id === id);
      const visivel = a && (p.papel === 'admin' || a.status === 'aprovado' || a.criado_por === p.id);
      if (!visivel || !(p.papel === 'admin' || a.criado_por === p.id)) throw new Error('Você não tem permissão para esta ação.');
      if (d.data_fim < d.data_inicio) throw new Error('A data final não pode ser anterior à inicial.');
      if (d.funcionario_id !== a.funcionario_id) {
        if (!podeCriarPara(d.funcionario_id)) throw new Error('Você não tem permissão para criar avisos para este funcionário');
        const fu = db.funcionarios.find(f => f.id === d.funcionario_id); if (!fu) throw new Error('Funcionário não encontrado');
        const criador = db.perfis.find(x => x.id === a.criado_por);
        a.funcionario_id = fu.id; a.funcionario_nome = fu.nome; a.setor = fu.subsetor;
        if (criador && criador.papel === 'admin') a.gestor_id = fu.gestor_id;
      }
      Object.assign(a, { natureza: d.natureza, data_inicio: d.data_inicio, data_fim: d.data_fim, observacao: d.observacao || null, dia_inteiro: d.dia_inteiro !== false, hora_inicio: d.dia_inteiro === false ? d.hora_inicio : null, hora_fim: d.dia_inteiro === false ? d.hora_fim : null });
      if (p.papel !== 'admin') { a.status = 'pendente'; a.motivo_recusa = null; a.decidido_por = null; a.decidido_em = null; }
      salvar(); return wait();
    },
    async excluirAviso(id) {
      const p = exigir(); const a = db.avisos.find(x => x.id === id);
      const visivel = a && (p.papel === 'admin' || a.status === 'aprovado' || a.criado_por === p.id);
      const pode = visivel && (p.papel === 'admin' || (a.gestor_id === p.id && distinct(a.funcionario_id, p.funcionario_id)));
      if (!pode) throw new Error('Você não tem permissão para esta ação.');
      db.avisos = db.avisos.filter(x => x.id !== id); db.avComentarios = db.avComentarios.filter(c => c.aviso_id !== id); db.avAnexos = db.avAnexos.filter(x => x.aviso_id !== id); salvar(); return wait();
    },
    /* ----- comentários e anexos dos avisos (demo): admin, quem criou o aviso e o gestor do aviso ----- */
    async criarComentarioAviso(aviso_id, texto, arquivos) {
      const { p, a } = avisoParticipado(aviso_id);
      texto = String(texto || '').trim(); if (!texto && !(arquivos && arquivos.length)) throw new Error('Escreva um comentário ou anexe um arquivo.');
      const id = ++db.seq.avcom;
      db.avComentarios.push({ id, aviso_id, texto: texto || null, criado_por: p.id, criado_por_nome: p.nome, criado_em: new Date().toISOString() });
      const titulo = `${a.funcionario_nome} (${a.natureza})`;
      const avisados = new Set();
      mencionados(texto).forEach(mid => { const alvo = db.perfis.find(x => x.id === mid); if (alvo && (alvo.papel === 'admin' || alvo.id === a.criado_por) && alvo.id !== p.id) { avisados.add(mid); notificar(mid, 'mencao_aviso', 'Você foi mencionado(a) em um aviso', `${p.nome} em "${titulo}": ${excerto(texto)}`, { aviso_id, comentario_id: id }); } });
      if (a.criado_por != null && a.criado_por !== p.id && !avisados.has(a.criado_por)) notificar(a.criado_por, 'comentario_aviso', 'Novo comentário no seu aviso', `${p.nome} comentou no aviso "${titulo}": ${excerto(texto || 'enviou um anexo')}`, { aviso_id, comentario_id: id });
      salvar();
      return { id, falhas: await anexarGenDemo('avAnexos', { aviso_id, comentario_id: id }, 'avanx', arquivos, p) };
    },
    async excluirComentarioAviso(id) {
      const p = exigir(); const c = db.avComentarios.find(x => x.id === id); if (!c) throw new Error('Comentário não encontrado.');
      avisoParticipado(c.aviso_id); if (!podeApagarDemo(p, c)) throw new Error('Você não tem permissão para esta ação.');
      db.avComentarios = db.avComentarios.filter(x => x.id !== id); db.avAnexos = db.avAnexos.filter(x => x.comentario_id !== id); salvar(); return wait();
    },
    async anexarAoAviso(aviso_id, arquivos) { const { p } = avisoParticipado(aviso_id); return anexarGenDemo('avAnexos', { aviso_id, comentario_id: null }, 'avanx', arquivos, p); },
    async excluirAnexoAviso(a) {
      const p = exigir(); const x = db.avAnexos.find(y => y.id === a.id); if (!x) throw new Error('Anexo não encontrado.');
      avisoParticipado(x.aviso_id); if (!podeApagarDemo(p, x)) throw new Error('Você não tem permissão para esta ação.');
      db.avAnexos = db.avAnexos.filter(y => y.id !== a.id); salvar(); return wait();
    },
    async urlAnexoAviso(a) { const x = db.avAnexos.find(y => y.id === a.id); if (!x) throw new Error('Anexo não encontrado.'); avisoParticipado(x.aviso_id); return URL.createObjectURL(await (await fetch(x.dados)).blob()); },
    async vincularAvisoGestor(aviso_id, gestor_id) {
      admin(); const a = db.avisos.find(x => x.id === aviso_id); if (!a) throw new Error('Aviso não encontrado');
      if (gestor_id != null && !db.perfis.some(x => x.id === gestor_id)) throw new Error('Gestor não encontrado');
      a.gestor_id = gestor_id ?? null; salvar(); return wait();
    },
    /* ----- anexos das avaliações de atendimento (demo) ----- */
    async anexarAAnalise(analise_id, arquivos) { const { p } = analiseParticipada(analise_id); return anexarGenDemo('anAnexos', { analise_id }, 'anx', arquivos, p); },
    async excluirAnexoAnalise(a) {
      const p = exigir(); const x = db.anAnexos.find(y => y.id === a.id); if (!x) throw new Error('Anexo não encontrado.');
      analiseParticipada(x.analise_id); if (!podeApagarDemo(p, x) && p.papel !== 'admin') throw new Error('Você não tem permissão para esta ação.');
      db.anAnexos = db.anAnexos.filter(y => y.id !== a.id); salvar(); return wait();
    },
    async urlAnexoAnalise(a) { const x = db.anAnexos.find(y => y.id === a.id); if (!x) throw new Error('Anexo não encontrado.'); analiseParticipada(x.analise_id); return URL.createObjectURL(await (await fetch(x.dados)).blob()); },
    async criarAnalise(d, arquivos) {
      const p = exigir();
      if (!CANAIS.includes(d.canal)) throw new Error('Canal inválido');
      if (!String(d.atendente || '').trim()) throw new Error('Informe o atendente.');
      const novoId = db.seq.analise + 1;
      db.analises.push({ id: ++db.seq.analise, gestor_id: p.id, gestor_nome: p.nome, ...d, criado_em: new Date().toISOString() });
      salvar();
      const falhas = (arquivos && arquivos.length) ? await anexarGenDemo('anAnexos', { analise_id: novoId }, 'anx', arquivos, p) : [];
      return wait({ id: novoId, falhas });
    },
    async editarAnalise(id, d) {
      const p = exigir(); const a = db.analises.find(x => x.id === id);
      if (!a || !(p.papel === 'admin' || a.gestor_id === p.id)) throw new Error('Você não tem permissão para esta ação.');
      if (!CANAIS.includes(d.canal)) throw new Error('Canal inválido');
      if (!String(d.atendente || '').trim()) throw new Error('Informe o atendente.');
      Object.assign(a, { atendente: d.atendente, id_atendimento: d.id_atendimento, resumo: d.resumo, avaliacao: d.avaliacao, pontos_melhoria: d.pontos_melhoria, canal: d.canal, data_atendimento: d.data_atendimento });
      if (p.papel === 'admin' && a.gestor_id != null) notificar(a.gestor_id, 'analise_editada', 'Uma análise sua foi editada', `Um administrador editou o registro do atendimento ${a.id_atendimento}${a.atendente ? ' (' + a.atendente + ')' : ''}.`, { analise_id: a.id });
      salvar(); return wait();
    },
    async excluirAnalise(id) {
      if (!permD(exigir(), 'analises.excluir')) throw new Error('Você não tem permissão para esta ação.'); const a = db.analises.find(x => x.id === id);
      if (a && a.gestor_id != null) notificar(a.gestor_id, 'analise_excluida', 'Uma análise sua foi excluída', `Um administrador excluiu o registro do atendimento ${a.id_atendimento}${a.atendente ? ' (' + a.atendente + ')' : ''}.`, { id_atendimento: a.id_atendimento });
      db.analises = db.analises.filter(x => x.id !== id); db.anAnexos = db.anAnexos.filter(x => x.analise_id !== id); salvar(); return wait();
    },
    async criarNatureza(nome) {
      admin(); nome = String(nome).trim(); if (!nome) throw new Error('Informe o nome da opção.');
      if (db.naturezas.some(n => norm(n.nome) === norm(nome))) throw new Error('Essa opção já existe.');
      db.naturezas.push({ id: ++db.seq.nat, nome, ordem: 100 }); salvar(); return wait();
    },
    async salvarLugares(itens) {
      admin(); if (!db.lugares) db.lugares = [];
      if (!Array.isArray(itens) || itens.length > 100) throw new Error('Formato inválido');
      const copia = clone(db.lugares);
      for (const it of itens) {
        if (!lugarValido(it.lugar)) throw new Error('Lugar inexistente: ' + it.lugar);
        const tipo = it.tipo || 'livre';
        if (tipo === 'livre') { copia.splice(0, copia.length, ...copia.filter(l => l.lugar !== it.lugar)); }
        else if (tipo === 'setor') {
          const setor = String(it.setor || '').trim(); if (!setor) throw new Error('Informe o setor');
          const novo = { lugar: it.lugar, tipo: 'setor', setor, funcionario_id: null, funcionario_nome: null };
          const i = copia.findIndex(l => l.lugar === it.lugar); if (i >= 0) copia[i] = novo; else copia.push(novo);
        } else if (tipo === 'pessoa') {
          const fu = db.funcionarios.find(f => f.id === it.funcionario_id); if (!fu) throw new Error('Funcionário não encontrado');
          const sem = copia.filter(l => !(l.funcionario_id === fu.id && l.lugar !== it.lugar));
          copia.splice(0, copia.length, ...sem);
          const novo = { lugar: it.lugar, tipo: 'pessoa', setor: fu.subsetor, funcionario_id: fu.id, funcionario_nome: fu.nome };
          const i = copia.findIndex(l => l.lugar === it.lugar); if (i >= 0) copia[i] = novo; else copia.push(novo);
        } else throw new Error('Tipo inválido');
      }
      const posicao = lista => { const m = {}; lista.forEach(l => { if (l.funcionario_id != null) m[l.funcionario_id] = l.lugar; }); return m; };
      const antes = posicao(db.lugares), depois = posicao(copia);
      new Set([...Object.keys(antes), ...Object.keys(depois)]).forEach(fid => {
        if (antes[fid] === depois[fid]) return;
        const perf = db.perfis.find(x => x.funcionario_id === Number(fid)); if (!perf) return;
        notificar(perf.id, 'lugar', 'Seu lugar no mapa mudou', depois[fid] ? 'Você foi designado a um novo lugar no mapa.' : 'Você deixou o seu lugar anterior no mapa.',
          { acao: depois[fid] ? 'novo' : 'liberado', lugar: depois[fid] || antes[fid], de: depois[fid] ? (antes[fid] || null) : null });
      });
      db.lugares = copia; salvar(); return wait(itens.length);
    },
    /* ----- Gerência & Coordenação (demo): só administrador ----- */
    async criarTopico(d, arquivos) {
      const p = admin(); const titulo = String(d.titulo || '').trim();
      if (!titulo) throw new Error('Informe o título do tópico.');
      if (!TEMAS.some(t => t.nome === d.tema)) throw new Error('Escolha o tema do tópico.');
      const agora = new Date().toISOString(); const id = ++db.seq.topico;
      db.topicos.push({ id, titulo, tema: d.tema, descricao: String(d.descricao || '').trim() || null, concluido: false, concluido_em: null, concluido_por: null, concluido_por_nome: null, criado_por: p.id, criado_por_nome: p.nome, criado_em: agora, atualizado_em: agora });
      salvar();
      return { id, falhas: await anexarDemo(id, null, arquivos, p) };
    },
    async editarTopico(id, d) {
      const p = admin(); const t = db.topicos.find(x => x.id === id); if (!t) throw new Error('Tópico não encontrado.');
      if (t.criado_por != null && t.criado_por !== p.id) throw new Error('Só quem criou o tópico pode editá-lo');
      const titulo = String(d.titulo || '').trim(); if (!titulo) throw new Error('Informe o título do tópico.');
      if (!TEMAS.some(x => x.nome === d.tema)) throw new Error('Escolha o tema do tópico.');
      Object.assign(t, { titulo, tema: d.tema, descricao: String(d.descricao || '').trim() || null, atualizado_em: new Date().toISOString() });
      salvar(); return wait();
    },
    async concluirTopico(id, concluido) {
      const p = admin(); const t = db.topicos.find(x => x.id === id); if (!t) throw new Error('Tópico não encontrado.');
      Object.assign(t, concluido ? { concluido: true, concluido_em: new Date().toISOString(), concluido_por: p.id, concluido_por_nome: p.nome } : { concluido: false, concluido_em: null, concluido_por: null, concluido_por_nome: null });
      t.atualizado_em = new Date().toISOString(); salvar(); return wait();
    },
    async excluirTopico(id) {
      const p = admin(); const t = db.topicos.find(x => x.id === id); if (!t) throw new Error('Tópico não encontrado.');
      if (t.criado_por != null && t.criado_por !== p.id) throw new Error('Só quem criou o tópico pode excluí-lo.');
      db.topicos = db.topicos.filter(x => x.id !== id); db.comentarios = db.comentarios.filter(c => c.topico_id !== id); db.anexos = db.anexos.filter(a => a.topico_id !== id);
      salvar(); return wait();
    },
    async criarComentario(topico_id, texto, arquivos) {
      const p = admin(); const t = db.topicos.find(x => x.id === topico_id); if (!t) throw new Error('Tópico não encontrado.');
      texto = String(texto || '').trim(); if (!texto && !(arquivos && arquivos.length)) throw new Error('Escreva um comentário ou anexe um arquivo.');
      const id = ++db.seq.comentario;
      db.comentarios.push({ id, topico_id, texto: texto || null, criado_por: p.id, criado_por_nome: p.nome, criado_em: new Date().toISOString() });
      mencionados(texto).forEach(mid => { const alvo = db.perfis.find(x => x.id === mid); if (alvo && alvo.papel === 'admin') notificar(mid, 'mencao_topico', 'Você foi mencionado(a) em um tópico', `${p.nome} em "${t.titulo}": ${excerto(texto)}`, { topico_id, comentario_id: id }); });
      t.atualizado_em = new Date().toISOString(); salvar();
      return { id, falhas: await anexarDemo(topico_id, id, arquivos, p) };
    },
    async excluirComentario(id) {
      const p = admin(); const c = db.comentarios.find(x => x.id === id); if (!c) throw new Error('Comentário não encontrado.');
      if (c.criado_por != null && c.criado_por !== p.id) throw new Error('Você não tem permissão para esta ação.');
      db.comentarios = db.comentarios.filter(x => x.id !== id); db.anexos = db.anexos.filter(a => a.comentario_id !== id); salvar(); return wait();
    },
    async anexarAoTopico(topico_id, arquivos) { const p = admin(); if (!db.topicos.some(t => t.id === topico_id)) throw new Error('Tópico não encontrado.'); return anexarDemo(topico_id, null, arquivos, p); },
    async excluirAnexo(a) {
      const p = admin(); const x = db.anexos.find(y => y.id === a.id); if (!x) throw new Error('Anexo não encontrado.');
      if (x.criado_por != null && x.criado_por !== p.id) throw new Error('Você não tem permissão para esta ação.');
      db.anexos = db.anexos.filter(y => y.id !== a.id); salvar(); return wait();
    },
    async urlAnexo(a) { admin(); const x = db.anexos.find(y => y.id === a.id); if (!x) throw new Error('Anexo não encontrado.'); return URL.createObjectURL(await (await fetch(x.dados)).blob()); },
    async excluirNatureza(id) { admin(); db.naturezas = db.naturezas.filter(n => n.id !== id); salvar(); return wait(); },
    async criarGestor(nome, email, papel, funcionario_id) {
      admin(); email = String(email).trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('E-mail inválido');
      if (!String(nome).trim()) throw new Error('Informe o nome');
      if (db.perfis.some(p => p.email === email)) throw new Error('Já existe um perfil com este e-mail');
      const id = ++db.seq.perfil;
      if (db.contas[email] !== undefined) { db.perfis.push({ id, user_id: 'u' + id, email, nome: nome.trim(), papel, funcionario_id: funcionario_id || null }); salvar(); return { perfil_id: id, reativado: true, codigo: null }; }
      db.perfis.push({ id, user_id: null, email, nome: nome.trim(), papel, funcionario_id: funcionario_id || null });
      const cod = gerarCodigo(); db.convites.push({ perfil_id: id, hash: cod, expira: new Date(Date.now() + 7 * 864e5).toISOString() });
      salvar(); return { perfil_id: id, reativado: false, codigo: cod };
    },
    async novoCodigo(perfil_id) {
      admin(); const p = db.perfis.find(x => x.id === perfil_id);
      if (!p || p.user_id) throw new Error('Este gestor já fez o primeiro acesso');
      db.convites = db.convites.filter(c => c.perfil_id !== perfil_id);
      const cod = gerarCodigo(); db.convites.push({ perfil_id, hash: cod, expira: new Date(Date.now() + 7 * 864e5).toISOString() }); salvar(); return cod;
    },
    async excluirGestor(id) {
      const eu_ = admin(); const alvo = db.perfis.find(p => p.id === id); if (!alvo) throw new Error('Gestor não encontrado');
      if (alvo.id === eu_.id) throw new Error('Você não pode excluir o seu próprio perfil');
      if (alvo.papel === 'admin' && db.perfis.filter(p => p.papel === 'admin').length <= 1) throw new Error('Não é possível excluir o único administrador');
      /* os avisos NÃO mudam: status, datas e o nome de quem criou continuam como estavam (só o vínculo com o perfil some).
         O gestor mostrado é sempre o atual do colaborador. */
      let nAvisos = 0, nLiderados = 0;
      db.avisos.forEach(a => {
        if (a.criado_por === id) { a.criado_por_nome = a.criado_por_nome || alvo.nome; a.criado_por = null; nAvisos++; }
        if (a.gestor_id === id) a.gestor_id = null;
      });
      /* as pessoas lideradas ficam sem gestor */
      db.funcionarios.forEach(f => {
        if (f.gestor_id === id || (alvo.funcionario_id != null && f.superior_id === alvo.funcionario_id)) { f.gestor_id = null; f.superior_id = null; f.gestor_nome = null; nLiderados++; }
      });
      db.analises.forEach(a => { if (a.gestor_id === id) a.gestor_id = null; });
      db.perfis = db.perfis.filter(p => p.id !== id);
      db.convites = db.convites.filter(c => c.perfil_id !== id);
      if (nLiderados) db.perfis.filter(p => p.papel === 'admin').forEach(ad => notificar(ad.id, 'gestor_removido', 'Perfil de gestor excluído', `O perfil de ${alvo.nome} foi excluído: ${nLiderados} ${nLiderados === 1 ? 'pessoa ficou sem gestor' : 'pessoas ficaram sem gestor'}. Vincule a um novo gestor. Os avisos criados por ele continuam como estavam.`, { avisos: nAvisos, liderados: nLiderados }));
      salvar(); return wait({ avisos_mantidos: nAvisos, avisos_pendentes: 0, liderados_sem_gestor: nLiderados });
    },
    async editarGestor(id, d) {
      const eu_ = admin(); const p = db.perfis.find(x => x.id === id); if (!p) throw new Error('Gestor não encontrado');
      const nome = String(d.nome || '').trim(); if (!nome) throw new Error('Informe o nome');
      if (!db.papeis.some(r => r.chave === d.papel)) throw new Error('Perfil inválido');
      if (p.papel === 'admin' && d.papel !== 'admin' && db.perfis.filter(x => x.papel === 'admin').length <= 1) throw new Error('Não é possível rebaixar o único administrador');
      if (d.email != null) {
        const email = String(d.email).trim().toLowerCase();
        if (email !== p.email) {
          if (p.user_id) throw new Error('O e-mail de quem já fez o primeiro acesso não pode ser alterado aqui.');
          if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('E-mail inválido');
          if (db.perfis.some(x => x.id !== id && x.email === email)) throw new Error('Já existe um perfil com este e-mail');
          p.email = email;
        }
      }
      Object.assign(p, { nome, papel: d.papel, funcionario_id: d.funcionario_id || null });
      void eu_; salvar(); return wait();
    },
    async atualizarFuncionario(id, patch) {
      orgEd(); const f = db.funcionarios.find(x => x.id === id); if (!f) throw new Error('Funcionário não encontrado');
      validarFuncionario(f, patch);
      const nomeAntes = f.nome, setorAntes = f.subsetor, supAntes = f.superior_id, gAntes = f.gestor_id, eraVaga = f.vaga;
      Object.assign(f, patch);
      if ('superior_id' in patch && patch.superior_id !== supAntes) f.gestor_id = gestorDoSite(f.superior_id);
      notificarGestao(f, gAntes, eraVaga, true);
      if (f.nome !== nomeAntes || f.subsetor !== setorAntes) {
        db.avisos.forEach(a => { if (a.funcionario_id === f.id) { a.funcionario_nome = f.nome; a.setor = f.subsetor; } });
        (db.lugares || []).forEach(l => { if (l.funcionario_id === f.id) { l.funcionario_nome = f.nome; l.setor = f.subsetor; } });
      }
      salvar(); return wait();
    },
    /* ----- Vagas e movimentações internas (demo): só o administrador ----- */
    async criarVagaMov(d) {
      admin(); db.vagas = db.vagas || []; db.seq.vaga = (db.seq.vaga || 0) + 1;
      const linha = { motivo_recusa: null, decidido_por: null, decidido_por_nome: null, decidido_em: null, resultado_ids: null, ...clone(d), id: db.seq.vaga };
      db.vagas.push(linha); salvar(); return wait(linha.id);
    },
    async atualizarVagaMov(id, patch) {
      admin(); const v = (db.vagas || []).find(x => x.id === id); if (!v) throw new Error('Card não encontrado.');
      Object.assign(v, clone(patch)); salvar(); return wait();
    },
    async excluirVagaMov(id) { admin(); db.vagas = (db.vagas || []).filter(x => x.id !== id); db.vagasAnexos = (db.vagasAnexos || []).filter(x => x.vaga_id !== id); salvar(); return wait(); },
    async anexarVagaMov(vaga_id, arquivos) {
      const p = admin(); db.vagasAnexos = db.vagasAnexos || []; db.seq.vagax = db.seq.vagax || 0; const falhas = [];
      for (const f of (arquivos || [])) {
        if (f.size > MAX_ARQUIVO_DEMO) { falhas.push(`${f.name}: na demonstração só cabem arquivos de até 400 KB`); continue; }
        let novo = null;
        try { const dados = await lerDataUrl(f); novo = { id: ++db.seq.vagax, vaga_id, nome: f.name, caminho: 'demo/vagas/' + db.seq.vagax, tamanho: f.size, tipo: f.type || null, dados, criado_por: p.id, criado_por_nome: p.nome, criado_em: new Date().toISOString() }; db.vagasAnexos.push(novo); salvar(); }
        catch (e) { if (novo) db.vagasAnexos = db.vagasAnexos.filter(x => x !== novo); falhas.push(`${f.name}: não foi possível guardar o arquivo no navegador`); }
      }
      return falhas;
    },
    async excluirAnexoVaga(a) { admin(); db.vagasAnexos = (db.vagasAnexos || []).filter(x => x.id !== a.id); salvar(); return wait(); },
    /* ----- Desligamentos (demo): supervisor pede para o próprio time; só o admin decide ----- */
    async criarDeslig(d) {
      const p = exigir(); db.deslig = db.deslig || [];
      const f = db.funcionarios.find(x => x.id === d.funcionario_id); if (!f || f.vaga) throw new Error('Colaborador não encontrado.');
      if (p.papel !== 'admin' && f.gestor_id !== p.id) throw new Error('Você não tem permissão para esta ação.');
      if (db.deslig.some(x => x.funcionario_id === f.id && x.status === 'pendente')) throw new Error('Já existe um desligamento deste colaborador aguardando aprovação.');
      db.seq.deslig = (db.seq.deslig || 0) + 1;
      const linha = { motivo_recusa: null, decidido_por: null, decidido_por_nome: null, decidido_em: null, ...clone(d), status: 'pendente', criado_por: p.id, criado_por_nome: p.nome, id: db.seq.deslig };
      db.deslig.push(linha); salvar(); return wait(linha.id);
    },
    async decidirDeslig(id, patch) {
      admin(); const c = (db.deslig || []).find(x => x.id === id); if (!c) throw new Error('Card não encontrado.');
      const antes = c.status; Object.assign(c, clone(patch));
      if (antes === 'pendente' && (c.status === 'aprovado' || c.status === 'negado') && c.criado_por != null) {
        const txt = `O desligamento de ${c.funcionario_nome} (${fmtData(c.data_desligamento)})`;
        if (c.status === 'aprovado') notificar(c.criado_por, 'desligamento_aprovado', 'Desligamento aprovado', `${txt} foi aprovado.`, { desligamento_id: c.id, funcionario_id: c.funcionario_id });
        else notificar(c.criado_por, 'desligamento_recusado', 'Desligamento reprovado', `${txt} foi reprovado.${c.motivo_recusa ? ' Motivo: ' + c.motivo_recusa : ''}`, { desligamento_id: c.id, funcionario_id: c.funcionario_id });
      }
      salvar(); return wait();
    },
    async excluirDeslig(id) { admin(); db.deslig = (db.deslig || []).filter(x => x.id !== id); salvar(); return wait(); },
    async urlAnexoVaga(a) { admin(); const x = (db.vagasAnexos || []).find(y => y.id === a.id); if (!x) throw new Error('Anexo não encontrado.'); return URL.createObjectURL(await (await fetch(x.dados)).blob()); },
    async criarFuncionario(d) {
      if (!permD(exigir(), 'org.incluir')) orgEd(); if (!String(d.nome || '').trim()) throw new Error('Informe o nome');
      const novo = { matricula: null, cargo: null, subsetor: null, nivel: null, admissao: null, horario_trabalho: null, horario_almoco: null, regime: null, vaga: false, superior_id: null, gestor_id: null, gestor_nome: null, apelido: null, cor_equipe: null, ...d, id: ++db.seq.func, nome: d.nome.trim() };
      if (novo.superior_id != null) novo.gestor_id = gestorDoSite(novo.superior_id);
      notificarGestao(novo, null, false, false);
      db.funcionarios.push(novo); salvar(); return wait(novo.id);
    },
    async excluirFuncionario(id) {
      if (!permD(exigir(), 'org.excluir')) orgEd(); db.funcionarios.forEach(f => { if (f.superior_id === id) { f.superior_id = null; f.gestor_id = null; } });
      db.funcionarios = db.funcionarios.filter(f => f.id !== id);
      db.perfis.forEach(p => { if (p.funcionario_id === id) p.funcionario_id = null; });
      db.avisos.forEach(a => { if (a.funcionario_id === id) a.funcionario_id = null; });
      db.lugares = (db.lugares || []).filter(l => l.funcionario_id !== id); salvar(); return wait();
    },
    /* ----- Gestão de Demandas (demo): o admin altera; o gestor só consulta e registra andamento ----- */
    async criarDemanda(d, arquivos) {
      const p = admin(); const dm = String(d.demanda || '').trim();
      if (!dm) throw new Error('Informe a demanda.');
      if (d.data_inicio && d.data_conclusao && d.data_conclusao < d.data_inicio) throw new Error('A data de conclusão não pode ser anterior à de início.');
      const resp = db.perfis.find(x => x.id === d.responsavel_id), agora = new Date().toISOString(), id = ++db.seq.dem;
      db.demandas.push({ id, demanda: dm, time_nome: d.time_nome || null, responsavel_id: resp ? resp.id : null, responsavel_nome: resp ? resp.nome : null, status: d.status || 'A iniciar', prioridade: d.prioridade || 'Média',
        data_inicio: d.data_inicio || null, data_conclusao: d.data_conclusao || null, previsao_atualizacao: d.previsao_atualizacao || null, setores: d.setores || [], links: String(d.links || '').trim() || null,
        criado_por: p.id, criado_por_nome: p.nome, criado_em: agora, atualizado_em: agora });
      salvar(); return { id, falhas: await anexarDemandaDemo(id, arquivos, p) };
    },
    async editarDemanda(id, d) {
      admin(); const x = db.demandas.find(y => y.id === id); if (!x) throw new Error('Você não tem permissão para esta ação.');
      if (!String(d.demanda || '').trim()) throw new Error('Informe a demanda.');
      if (d.data_inicio && d.data_conclusao && d.data_conclusao < d.data_inicio) throw new Error('A data de conclusão não pode ser anterior à de início.');
      const resp = db.perfis.find(y => y.id === d.responsavel_id);
      Object.assign(x, { demanda: String(d.demanda).trim(), time_nome: d.time_nome || null, responsavel_id: resp ? resp.id : null, responsavel_nome: resp ? resp.nome : null, status: d.status, prioridade: d.prioridade,
        data_inicio: d.data_inicio || null, data_conclusao: d.data_conclusao || null, previsao_atualizacao: d.previsao_atualizacao || null, setores: d.setores || [], links: String(d.links || '').trim() || null, atualizado_em: new Date().toISOString() });
      salvar(); return wait();
    },
    async excluirDemanda(id) {
      admin(); if (!db.demandas.some(x => x.id === id)) throw new Error('Você não tem permissão para esta ação.');
      db.demandas = db.demandas.filter(x => x.id !== id); db.demAndamento = db.demAndamento.filter(a => a.demanda_id !== id); db.demAnexos = db.demAnexos.filter(a => a.demanda_id !== id);
      salvar(); return wait();
    },
    async criarOpcao(lista, nome) {
      admin(); nome = String(nome || '').trim();
      if (!LISTAS_DEM[lista]) throw new Error('Lista inválida.');
      if (!nome) throw new Error('Informe o nome da opção.');
      if (db.demOpcoes.some(o => o.lista === lista && norm(o.nome) === norm(nome))) throw new Error('Essa opção já existe.');
      db.demOpcoes.push({ id: ++db.seq.opc, lista, nome, ordem: 100, cor: (lista === 'status' || lista === 'prioridade') ? corNatureza(nome) : null }); salvar(); return wait();
    },
    async atualizarOpcao(id, patch) {
      admin(); const o = db.demOpcoes.find(x => x.id === id); if (!o) throw new Error('Você não tem permissão para esta ação.');
      if ('cor' in patch) o.cor = patch.cor || null; salvar(); return wait();
    },
    async excluirOpcao(id) { admin(); db.demOpcoes = db.demOpcoes.filter(o => o.id !== id); salvar(); return wait(); },
    async criarAndamento(demanda_id, texto, marco) {
      const p = exigir(); const dm = db.demandas.find(x => x.id === demanda_id);
      if (!podeVerDem(p, dm)) throw new Error('Você não tem permissão para esta ação.');
      texto = String(texto || '').trim(); if (!texto) throw new Error('Escreva o tópico do andamento.');
      const id = ++db.seq.and;
      db.demAndamento.push({ id, demanda_id, texto, marco: !!marco, criado_por: p.id, criado_por_nome: p.nome, criado_em: new Date().toISOString() });
      dm.atualizado_em = new Date().toISOString();
      mencionados(texto).forEach(mid => { const alvo = db.perfis.find(x => x.id === mid); if (alvo && (alvo.papel === 'admin' || alvo.id === dm.responsavel_id)) notificar(mid, 'mencao_demanda', 'Você foi mencionado(a) em uma demanda', `${p.nome} em "${dm.demanda}": ${excerto(texto)}`, { demanda_id, andamento_id: id }); });
      salvar(); return wait();
    },
    async excluirAndamento(id) {
      const p = exigir(); const a = db.demAndamento.find(x => x.id === id);
      if (!a || !podeVerDem(p, db.demandas.find(x => x.id === a.demanda_id)) || !(p.papel === 'admin' || a.criado_por === p.id)) throw new Error('Você não tem permissão para esta ação.');
      db.demAndamento = db.demAndamento.filter(x => x.id !== id); salvar(); return wait();
    },
    async anexarADemanda(id, arquivos) { const p = admin(); if (!db.demandas.some(x => x.id === id)) throw new Error('Demanda não encontrada.'); return anexarDemandaDemo(id, arquivos, p); },
    async excluirAnexoDemanda(a) { admin(); db.demAnexos = db.demAnexos.filter(x => x.id !== a.id); salvar(); return wait(); },
    async urlAnexoDemanda(a) {
      const p = exigir(); const x = db.demAnexos.find(y => y.id === a.id);
      if (!x || !podeVerDem(p, db.demandas.find(d => d.id === x.demanda_id))) throw new Error('Anexo não encontrado.');
      return URL.createObjectURL(await (await fetch(x.dados)).blob());
    },
    /* ----- Notificações (demo) ----- */
    async marcarNotificacao(id) { const p = exigir(); const n = db.notificacoes.find(x => x.id === id && x.perfil_id === p.id); if (n) { n.lida = true; salvar(); } return wait(); },
    async marcarTodasNotificacoes() { const p = exigir(); db.notificacoes.forEach(n => { if (n.perfil_id === p.id) n.lida = true; }); salvar(); return wait(); },
    async limparNotificacoes() { const p = exigir(); db.notificacoes = db.notificacoes.filter(n => !(n.perfil_id === p.id && n.lida)); salvar(); return wait(); },
    /* ----- ATUALIZAÇÃO 10: PDI, feedbacks, perfis e fotos (demo) ----- */
    async carregarV10() {
      const p = exigir(), D = k => permD(p, k);
      const pdis = db.pdis.filter(x => D('pdi.acesso') && (D('pdi.ver_todos') || x.perfil_id === p.id)), ids = new Set(pdis.map(x => x.id));
      const tops = db.pdiTopicos.filter(t => ids.has(t.pdi_id)), tid = new Set(tops.map(t => t.id));
      const fbVer = r => D('feedbacks.acesso') && (escD(p, 'feedbacks.escopo') === 'todos' || r.gestor_id === p.id || meusDemo(p).includes((db.funcionarios.find(f => f.id === r.funcionario_id) || {}).gestor_id));
      return clone({ papeis: db.papeis, pdis, pdiTopicos: tops, pdiComent: db.pdiComent.filter(c => tid.has(c.topico_id)), pdiAnexos: db.pdiAnexos.filter(a => tid.has(a.topico_id)).map(({ dados, ...r }) => r),
        fbReg: db.fbReg.filter(fbVer), nineBox: db.nineBox.filter(fbVer), v10Indisponivel: false });
    },
    async criarPdi(d) {
      const p = exigir(); if (!permD(p, 'pdi.criar')) throw new Error('Você não tem permissão para esta ação.');
      if (!db.perfis.some(x => x.id === d.perfil_id)) throw new Error('Pessoa não encontrada');
      const id = ++db.seq.pdi, agora = new Date().toISOString();
      db.pdis.push({ id, perfil_id: d.perfil_id, titulo: d.titulo, objetivo: d.objetivo || null, jornada: d.jornada, data_inicio: d.data_inicio, data_fim: d.data_fim, criado_por: p.id, criado_por_nome: p.nome, criado_em: agora, atualizado_em: agora });
      notificar(d.perfil_id, 'pdi_novo', 'Você recebeu um novo PDI', `${p.nome} criou o plano "${d.titulo}" para você.`, { pdi_id: id }); salvar(); return wait(id);
    },
    async editarPdi(id, d) {
      const p = exigir(); if (!permD(p, 'pdi.criar')) throw new Error('Você não tem permissão para esta ação.');
      const x = db.pdis.find(y => y.id === id); if (!x) throw new Error('Plano não encontrado');
      Object.assign(x, { titulo: d.titulo, objetivo: d.objetivo || null, jornada: d.jornada, data_inicio: d.data_inicio, data_fim: d.data_fim, atualizado_em: new Date().toISOString() }); salvar();
    },
    async excluirPdi(id) {
      const p = exigir(); if (!permD(p, 'pdi.criar')) throw new Error('Você não tem permissão para esta ação.');
      const ts = db.pdiTopicos.filter(t => t.pdi_id === id).map(t => t.id);
      db.pdiAnexos = db.pdiAnexos.filter(a => !ts.includes(a.topico_id)); db.pdiComent = db.pdiComent.filter(c => !ts.includes(c.topico_id));
      db.pdiTopicos = db.pdiTopicos.filter(t => t.pdi_id !== id); db.pdis = db.pdis.filter(x => x.id !== id); salvar();
    },
    async criarPdiTopico(pdi_id, d, arquivos) {
      const p = exigir(), pd = db.pdis.find(x => x.id === pdi_id);
      if (!pd || !permD(p, 'pdi.acesso') || !(permD(p, 'pdi.ver_todos') || pd.perfil_id === p.id)) throw new Error('Você não tem permissão para esta ação.');
      const id = ++db.seq.pdit, agora = new Date().toISOString();
      db.pdiTopicos.push({ id, pdi_id, titulo: d.titulo, descricao: d.descricao || null, data_inicio: d.data_inicio, data_fim: d.data_fim, concluido: false, concluido_em: null, concluido_por: null, concluido_por_nome: null, criado_por: p.id, criado_por_nome: p.nome, criado_em: agora, atualizado_em: agora });
      salvar(); return { id, falhas: await anexarPdi(id, null, arquivos, p) };
    },
    async editarPdiTopico(id, d) {
      const t = db.pdiTopicos.find(x => x.id === id); if (!t) throw new Error('Tópico não encontrado');
      Object.assign(t, { titulo: d.titulo, descricao: d.descricao || null, data_inicio: d.data_inicio, data_fim: d.data_fim, atualizado_em: new Date().toISOString() }); salvar();
    },
    async excluirPdiTopico(id) {
      db.pdiAnexos = db.pdiAnexos.filter(a => a.topico_id !== id); db.pdiComent = db.pdiComent.filter(c => c.topico_id !== id); db.pdiTopicos = db.pdiTopicos.filter(t => t.id !== id); salvar();
    },
    async concluirPdiTopico(id, concluir) {
      const p = exigir(), t = db.pdiTopicos.find(x => x.id === id); if (!t) throw new Error('Tópico não encontrado');
      t.concluido = !!concluir; t.concluido_em = concluir ? new Date().toISOString() : null; t.concluido_por = concluir ? p.id : null; t.concluido_por_nome = concluir ? p.nome : null; t.atualizado_em = new Date().toISOString(); salvar();
    },
    async criarPdiComentario(topico_id, texto, arquivos) {
      const p = exigir(), t = db.pdiTopicos.find(x => x.id === topico_id); if (!t) throw new Error('Tópico não encontrado');
      const pd = db.pdis.find(x => x.id === t.pdi_id), id = ++db.seq.pdic;
      db.pdiComent.push({ id, topico_id, texto: texto || null, criado_por: p.id, criado_por_nome: p.nome, criado_em: new Date().toISOString() });
      const ms = mencionados(texto); ms.forEach(m => notificar(m, 'mencao_pdi', 'Você foi mencionado(a) em um PDI', `${p.nome} em "${t.titulo}"`, { pdi_id: pd.id, topico_id }));
      if (!ms.includes(pd.perfil_id)) notificar(pd.perfil_id, 'comentario_pdi', 'Novo comentário no seu PDI', `${p.nome} comentou em "${t.titulo}"`, { pdi_id: pd.id, topico_id });
      salvar(); return { id, falhas: await anexarPdi(topico_id, id, arquivos, p) };
    },
    async excluirPdiComentario(id) { db.pdiAnexos = db.pdiAnexos.filter(a => a.comentario_id !== id); db.pdiComent = db.pdiComent.filter(c => c.id !== id); salvar(); },
    async anexarAoPdiTopico(topico_id, arquivos) { return anexarPdi(topico_id, null, arquivos, exigir()); },
    async excluirPdiAnexo(a) { db.pdiAnexos = db.pdiAnexos.filter(x => x.id !== a.id); salvar(); },
    async urlPdiAnexo(a) { const x = db.pdiAnexos.find(y => y.id === a.id); if (!x) throw new Error('Anexo não encontrado.'); return URL.createObjectURL(await (await fetch(x.dados)).blob()); },
    async criarFbRegistro(funcionario_id, d) {
      const p = exigir(); if (!permD(p, 'feedbacks.registrar') || !fbPodeVer(p, funcionario_id)) throw new Error('Você não tem permissão para esta ação.');
      db.fbReg.push({ id: ++db.seq.fbr, funcionario_id, tipo: d.tipo, data: d.data, ciclo: d.ciclo || null, texto: d.texto, gestor_id: p.id, gestor_nome: p.nome, criado_em: new Date().toISOString() }); salvar();
    },
    async excluirFbRegistro(id) { db.fbReg = db.fbReg.filter(r => r.id !== id); salvar(); },
    async salvarNineBox(funcionario_id, d) {
      const p = exigir(); if (!permD(p, 'feedbacks.registrar') || !fbPodeVer(p, funcionario_id)) throw new Error('Você não tem permissão para esta ação.');
      db.nineBox.push({ id: ++db.seq.nbx, funcionario_id, data: d.data, ciclo: d.ciclo || null, desempenho: d.desempenho, potencial: d.potencial, observacao: d.observacao || null, gestor_id: p.id, gestor_nome: p.nome, criado_em: new Date().toISOString() }); salvar();
    },
    async criarPapel(chave, nome, permissoes) { admin(); if (db.papeis.some(r => r.chave === chave)) throw new Error('Já existe um tipo de perfil com esse nome.'); db.papeis.push({ chave, nome, sistema: false, permissoes }); salvar(); },
    async salvarPapel(chave, d) {
      admin(); const r = db.papeis.find(x => x.chave === chave); if (!r || chave === 'admin') throw new Error('Tipo de perfil não encontrado');
      if (!r.sistema) r.nome = d.nome; r.permissoes = d.permissoes; salvar();
    },
    async excluirPapel(chave) {
      admin(); const r = db.papeis.find(x => x.chave === chave); if (!r || r.sistema) throw new Error('Este tipo de perfil não pode ser excluído');
      if (db.perfis.some(p => p.papel === chave)) throw new Error('Há pessoas usando este tipo de perfil'); db.papeis = db.papeis.filter(x => x.chave !== chave); salvar();
    },
    async enviarFoto(funcionario_id, blob) {
      if (!permD(exigir(), 'org.editar')) throw new Error('Você não tem permissão para esta ação.');
      const f = db.funcionarios.find(x => x.id === funcionario_id); if (!f) throw new Error('Colaborador não encontrado');
      db.fotos[funcionario_id] = await lerDataUrl(blob); f.foto_path = `demo/foto/${funcionario_id}/${Date.now()}`; salvar();
    },
    async removerFoto(funcionario_id) { const f = db.funcionarios.find(x => x.id === funcionario_id); if (f) f.foto_path = null; delete db.fotos[funcionario_id]; salvar(); },
    async urlsFotos(caminhos) { const m = {}; caminhos.forEach(c => { const id = (c.match(/^demo\/foto\/(\d+)\//) || [])[1]; if (id && db.fotos[id]) m[c] = db.fotos[id]; }); return m; },
    /* ----- ATUALIZAÇÃO 11: CS Comunica, Metas e indicadores, convites em lote (demo) ----- */
    async carregarV11() {
      const p = exigir();
      const comunicados = db.comunicados.filter(c => veComDemo(p, c)), ids = new Set(comunicados.map(c => c.id));
      const planos = db.metaPlanos.filter(pl => veMetaDemo(p, pl)), idsPl = new Set(planos.map(x => x.id));
      const inds = db.metaInd.filter(i => idsPl.has(i.plano_id)), idsI = new Set(inds.map(i => i.id));
      return clone({ comunicados, comComentarios: db.comComentarios.filter(c => ids.has(c.comunicado_id)), comAnexos: db.comAnexos.filter(a => ids.has(a.comunicado_id)).map(({ dados, ...r }) => r),
        metaPlanos: planos, metaInd: inds, metaFaixas: db.metaFaixas.filter(f => idsI.has(f.indicador_id)), metaRes: db.metaRes.filter(r => idsI.has(r.indicador_id) && podeVerFDemo(p, r.funcionario_id)), v11Indisponivel: false });
    },
    async criarComunicado(d, arquivos) {
      const p = exigir(); if (!permD(p, 'comunicados.criar')) throw new Error('Você não tem permissão para criar tópicos');
      validarComDemo(d);
      const adm = p.papel === 'admin', id = ++db.seq.com, agora = new Date().toISOString();
      const c = { id, titulo: d.titulo.trim(), corpo: d.corpo || null, natureza: d.natureza, fixo: !!d.fixo, vigencia_inicio: d.fixo ? null : d.vigencia_inicio, vigencia_fim: d.fixo ? null : d.vigencia_fim,
        alcance: 'time', subsetor: null, nivel: null, destinatarios: [], visivel_gestores: false, criado_por: p.id, criado_por_nome: p.nome, criado_em: agora, atualizado_em: agora };
      aplicarAlcanceDemo(p, c, d);
      db.comunicados.push(c);
      const aud = new Set(audienciaComDemo(c));
      db.perfis.forEach(pf => { if (pf.id !== p.id && aud.has(pf.funcionario_id)) notificar(pf.id, 'comunicado_novo', 'Novo tópico em CS Comunica', `${p.nome} publicou "${c.titulo}" (${c.natureza}).`, { comunicado_id: id }); });
      salvar(); const falhas = (arquivos && arquivos.length) ? await anexarGenDemo('comAnexos', { comunicado_id: id, comentario_id: null }, 'coma', arquivos, p) : [];
      return wait({ id, falhas });
    },
    async editarComunicado(id, d) {
      const p = exigir(), c = db.comunicados.find(x => x.id === id); if (!c || !(p.papel === 'admin' || c.criado_por === p.id)) throw new Error('Você não tem permissão para esta ação.');
      validarComDemo(d); const adm = p.papel === 'admin';
      Object.assign(c, { titulo: d.titulo.trim(), corpo: d.corpo || null, natureza: d.natureza, fixo: !!d.fixo, vigencia_inicio: d.fixo ? null : d.vigencia_inicio, vigencia_fim: d.fixo ? null : d.vigencia_fim, atualizado_em: new Date().toISOString() });
      if (d.alcance) aplicarAlcanceDemo(p, c, d);
      salvar(); return wait();
    },
    async excluirComunicado(id) {
      const p = exigir(), c = db.comunicados.find(x => x.id === id); if (!c || !(p.papel === 'admin' || c.criado_por === p.id)) throw new Error('Você não tem permissão para esta ação.');
      db.comAnexos = db.comAnexos.filter(a => a.comunicado_id !== id); db.comComentarios = db.comComentarios.filter(k => k.comunicado_id !== id); db.comLeituras = (db.comLeituras || []).filter(l => l.comunicado_id !== id); db.comunicados = db.comunicados.filter(x => x.id !== id); salvar(); return wait();
    },
    async pessoasComunicado(id) {
      const p = exigir(), c = db.comunicados.find(x => x.id === id); if (!c || !veComDemo(p, c)) return [];
      return clone(db.perfis.filter(pf => pf.id !== p.id && perfilVeComDemo(pf, c)).map(pf => ({ id: pf.id, nome: pf.nome, papel: pf.papel })));
    },
    async criarComentarioCom(comunicado_id, texto, arquivos) {
      const p = exigir(), c = db.comunicados.find(x => x.id === comunicado_id); if (!c || !veComDemo(p, c)) throw new Error('Você não tem permissão para esta ação.');
      const id = ++db.seq.comc; db.comComentarios.push({ id, comunicado_id, texto: texto || null, criado_por: p.id, criado_por_nome: p.nome, criado_em: new Date().toISOString() });
      const ms = mencionados(texto).filter(m => { const pf = db.perfis.find(x => x.id === m); return pf && perfilVeComDemo(pf, c); });
      ms.forEach(m => notificar(m, 'mencao_comunicado', 'Você foi mencionado(a) em um tópico', `${p.nome} em "${c.titulo}": ${excerto(texto)}`, { comunicado_id, comentario_id: id }));
      if (c.criado_por != null && !ms.includes(c.criado_por)) notificar(c.criado_por, 'comentario_comunicado', 'Novo comentário no seu tópico', `${p.nome} comentou em "${c.titulo}".`, { comunicado_id, comentario_id: id });
      salvar(); return { id, falhas: (arquivos && arquivos.length) ? await anexarGenDemo('comAnexos', { comunicado_id, comentario_id: id }, 'coma', arquivos, p) : [] };
    },
    async excluirComentarioCom(id) {
      const p = exigir(), k = db.comComentarios.find(x => x.id === id); if (!k || !podeApagarDemo(p, k)) throw new Error('Você não tem permissão para esta ação.');
      db.comAnexos = db.comAnexos.filter(a => a.comentario_id !== id); db.comComentarios = db.comComentarios.filter(x => x.id !== id); salvar(); return wait();
    },
    async anexarAoComunicado(id, arquivos) {
      const p = exigir(), c = db.comunicados.find(x => x.id === id); if (!c || !(p.papel === 'admin' || c.criado_por === p.id)) throw new Error('Você não tem permissão para esta ação.');
      return anexarGenDemo('comAnexos', { comunicado_id: id, comentario_id: null }, 'coma', arquivos, p);
    },
    async excluirAnexoCom(a) { const p = exigir(), x = db.comAnexos.find(y => y.id === a.id); if (x && podeApagarDemo(p, x)) { db.comAnexos = db.comAnexos.filter(y => y.id !== a.id); salvar(); } return wait(); },
    async urlAnexoCom(a) { const x = db.comAnexos.find(y => y.id === a.id); if (!x) throw new Error('Anexo não encontrado.'); return URL.createObjectURL(await (await fetch(x.dados)).blob()); },
    async salvarMetaPlano(d) { admin(); return this._gravarMeta(d); },
    async _gravarMeta(d) {
      validarPlanoDemo(d);
      const agora = new Date().toISOString(); let pl = d.id ? db.metaPlanos.find(x => x.id === d.id) : null;
      const campos = { nome: d.nome.trim(), escopo: d.escopo, subsetor: d.escopo === 'subsetor' ? d.subsetor : null, nivel: d.escopo === 'subsetor' ? (d.nivel || null) : null, funcionario_id: d.escopo === 'colaborador' ? d.funcionario_id : null,
        tipo_remuneracao: d.tipo_remuneracao, valor_remuneracao: Number(d.valor_remuneracao) || 0, vigencia_inicio: d.vigencia_inicio || null, vigencia_fim: d.vigencia_fim || null, observacao: d.observacao || null, atualizado_em: agora };
      if (pl) Object.assign(pl, campos); else { pl = { id: ++db.seq.mplano, criado_por_nome: exigir().nome, criado_em: agora, ...campos }; db.metaPlanos.push(pl); }
      const manter = new Set();
      d.indicadores.forEach((ind, i) => {
        let x = ind.id ? db.metaInd.find(y => y.id === ind.id && y.plano_id === pl.id) : null;
        const c = { nome: ind.nome.trim(), unidade: ind.unidade, casas: Number(ind.casas) || 0, direcao: ind.direcao, base: ind.base || 'proprio', peso: Number(ind.peso), ordem: i + 1 };
        if (x) Object.assign(x, c); else { x = { id: ++db.seq.mind, plano_id: pl.id, ...c }; db.metaInd.push(x); }
        manter.add(x.id); db.metaFaixas = db.metaFaixas.filter(f => f.indicador_id !== x.id);
        (ind.faixas || []).forEach(f => db.metaFaixas.push({ id: ++db.seq.mfaixa, indicador_id: x.id, limite: Number(f.limite), atingimento: Number(f.atingimento) }));
      });
      const fora = db.metaInd.filter(i => i.plano_id === pl.id && !manter.has(i.id)).map(i => i.id);
      db.metaInd = db.metaInd.filter(i => !fora.includes(i.id)); db.metaFaixas = db.metaFaixas.filter(f => !fora.includes(f.indicador_id)); db.metaRes = db.metaRes.filter(r => !fora.includes(r.indicador_id));
      salvar(); return wait(pl.id);
    },
    async excluirMetaPlano(id) { admin(); return this._apagarMeta(id); },
    async _apagarMeta(id) {
      const ids = db.metaInd.filter(i => i.plano_id === id).map(i => i.id);
      db.metaRes = db.metaRes.filter(r => !ids.includes(r.indicador_id)); db.metaFaixas = db.metaFaixas.filter(f => !ids.includes(f.indicador_id));
      db.metaInd = db.metaInd.filter(i => i.plano_id !== id); db.metaPlanos = db.metaPlanos.filter(x => x.id !== id); salvar(); return wait();
    },
    async salvarResultados(itens) { admin(); return this._gravarResultados(itens); },
    async _gravarResultados(itens) {
      let n = 0; const mud = {};
      (itens || []).forEach(it => {
        const ind = db.metaInd.find(i => i.id === it.indicador_id); if (!ind) throw new Error('Indicador não encontrado');
        const mes = String(it.mes).slice(0, 7) + '-01', i0 = db.metaRes.findIndex(r => r.funcionario_id === it.funcionario_id && r.indicador_id === ind.id && r.mes === mes);
        const v = it.valor === null || it.valor === '' || it.valor === undefined ? null : Number(it.valor);
        if (v === null) { if (i0 >= 0) db.metaRes.splice(i0, 1); return; }
        if (i0 >= 0 && db.metaRes[i0].valor === v) return;
        if (i0 >= 0) db.metaRes[i0].valor = v; else db.metaRes.push({ id: ++db.seq.mres, funcionario_id: it.funcionario_id, indicador_id: ind.id, mes, valor: v });
        n++; (mud[it.funcionario_id + '|' + mes] = mud[it.funcionario_id + '|' + mes] || []).push(`${ind.nome}: ${fmtValor(ind.unidade, ind.casas, v)}`);
      });
      Object.entries(mud).forEach(([k, txt]) => { const [fid, mes] = k.split('|'), pf = db.perfis.find(x => x.funcionario_id === Number(fid));
        if (pf) notificar(pf.id, 'meta_resultado', `Seus resultados de ${rotuloMes(mes)} foram registrados`, txt.join(' · '), { mes: mes.slice(0, 7), funcionario_id: Number(fid) }); });
      salvar(); return wait(n);
    },
    async teamsStatus() { admin(); return { ativo: false, configurado: false, site_url: '', ultimos: [], demo: true }; },
    async teamsSalvar() { throw new Error('O envio pelo Teams só funciona com o Supabase conectado (veja o README).'); },
    async teamsTestar() { throw new Error('O envio pelo Teams só funciona com o Supabase conectado (veja o README).'); },
    async marcarComunicadoLido(id) {
      const p = exigir(), c = db.comunicados.find(x => x.id === id); if (!c || !veComDemo(p, c)) return wait();
      if (!db.comLeituras) db.comLeituras = [];
      if (!db.comLeituras.some(l => l.comunicado_id === id && l.perfil_id === p.id)) { db.comLeituras.push({ comunicado_id: id, perfil_id: p.id, lida_em: new Date().toISOString() }); salvar(); }
      return wait();
    },
    async leiturasComunicado(id) {
      const p = exigir(), c = db.comunicados.find(x => x.id === id); if (!c) return wait([]);
      if (!(p.papel === 'admin' || c.criado_por === p.id)) throw new Error('Somente o administrador ou o autor do tópico vê quem leu');
      const aud = new Set(audienciaComDemo(c)), lei = db.comLeituras || [];
      const lista = db.perfis.filter(pf => pf.id !== c.criado_por && pf.papel !== 'admin' && (c.alcance === 'todos' || aud.has(pf.funcionario_id))).map(pf => {
        const f = db.funcionarios.find(x => x.id === pf.funcionario_id) || {}, l = lei.find(x => x.comunicado_id === id && x.perfil_id === pf.id);
        return { perfil_id: pf.id, nome: pf.nome, papel: pf.papel, subsetor: f.subsetor || null, nivel: f.nivel || null, acessou: !!pf.user_id, lida_em: l ? l.lida_em : null };
      });
      lista.sort((a, b) => (a.lida_em ? 0 : 1) - (b.lida_em ? 0 : 1) || String(a.lida_em || '').localeCompare(String(b.lida_em || '')) || a.nome.localeCompare(b.nome, 'pt-BR'));
      return wait(clone(lista));
    },
    async convitesLote(ids) {
      admin(); const out = [];
      ids.forEach(id => { const p = db.perfis.find(x => x.id === id); if (!p) return;
        if (p.user_id) { out.push({ perfil_id: p.id, nome: p.nome, email: p.email, codigo: null, enviado: false, ja_tem_acesso: true }); return; }
        db.convites = db.convites.filter(c => c.perfil_id !== id); const cod = gerarCodigo(); db.convites.push({ perfil_id: id, hash: cod, expira: new Date(Date.now() + 7 * 864e5).toISOString() });
        out.push({ perfil_id: p.id, nome: p.nome, email: p.email, codigo: cod, enviado: false, ja_tem_acesso: false }); });
      salvar(); return wait(out);
    },
    /* ----- ATUALIZAÇÃO 12: equipes dos supervisores e escala de trabalho (demo) ----- */
    async definirEquipeGestor(perfil_id, sub, niv) {
      admin(); const p = db.perfis.find(x => x.id === perfil_id); if (!p) throw new Error('Perfil não encontrado');
      if (!ehLiderDemo(p)) { p.subsetor = null; p.nivel = null; salvar(); return wait({ multiplos: false, pendentes: 0 }); }
      sub = String(sub || '').trim(); niv = String(niv || '').trim() || null;
      if (!sub) throw new Error('Informe o subsetor do supervisor');
      const mudou = p.subsetor && (norm(p.subsetor) !== norm(sub) || norm(p.nivel) !== norm(niv)), velho = [p.subsetor, p.nivel];
      if (mudou) db.funcionarios.forEach(f => { if (f.gestor_id === p.id && noGrupoDemo(f, velho[0], velho[1])) f.gestor_id = null; });
      p.subsetor = sub; p.nivel = niv;
      if (mudou) reatribuirGrupoDemo(velho[0], velho[1]);
      const pendentes = reatribuirGrupoDemo(sub, niv);
      salvar(); return wait({ multiplos: supsGrupoDemo(sub, niv).length > 1, pendentes });
    },
    async atribuirLiderados(itens) {
      admin(); let n = 0;
      (itens || []).forEach(it => {
        const f = db.funcionarios.find(x => x.id === it.funcionario_id); if (!f) throw new Error('Colaborador não encontrado');
        const g = it.gestor_id == null ? null : it.gestor_id; if (g != null && !db.perfis.some(p => p.id === g)) throw new Error('Supervisor não encontrado');
        if (f.gestor_id !== g) { f.gestor_id = g; n++; }
      });
      salvar(); return wait(n);
    },
    async carregarEscala(mes) {
      const p = exigir(); if (!permD(p, 'escala.acesso')) return wait({ linhas: [], indisponivel: false });
      return wait(clone({ linhas: (db.escala || []).filter(x => String(x.dia).startsWith(mes) && podeVerFDemo(p, x.funcionario_id)), indisponivel: false }));
    },
    async salvarEscala(itens) {
      const p = exigir(); db.escala = db.escala || [];
      (itens || []).forEach(it => {
        const f = db.funcionarios.find(x => x.id === it.funcionario_id); if (!f) throw new Error('Colaborador não encontrado');
        if (!(p.papel === 'admin' || (permD(p, 'escala.editar') && meusDemo(p).includes(f.gestor_id)))) throw new Error('Você não pode alterar a escala desta pessoa');
        if (f.vaga || !regimeEscalaDemo(f.regime)) throw new Error('Esta pessoa não está em um regime com escala (5x2 (escala), 12x36 Diurno ou 12x36 Noturno)');
        const cod = it.codigo ? String(it.codigo).toUpperCase() : null; if (cod && !['T', 'F', 'FE', 'AF'].includes(cod)) throw new Error('Código de escala inválido: ' + cod);
        const i = db.escala.findIndex(x => x.funcionario_id === it.funcionario_id && x.dia === it.dia);
        if (!cod) { if (i >= 0) db.escala.splice(i, 1); } else if (i >= 0) db.escala[i].codigo = cod; else db.escala.push({ funcionario_id: it.funcionario_id, dia: it.dia, codigo: cod });
      });
      salvar(); return wait((itens || []).length);
    },
    async carregarExtras() {
      const p = exigir(); db.vinculos = db.vinculos || []; db.fito = db.fito || [];
      return clone({ vinculos: db.vinculos.filter(v => p.papel === 'admin' || v.perfil_id === p.id), fito: db.fito, vincIndisponivel: false, fitoIndisponivel: false });
    },
    async definirVinculos(perfil_id, ids) {
      admin(); db.vinculos = (db.vinculos || []).filter(v => v.perfil_id !== perfil_id);
      [...new Set(ids)].filter(i => i !== perfil_id).forEach(i => db.vinculos.push({ perfil_id, vinculado_id: i })); salvar(); return wait();
    },
    async definirCafe(funcionario_id, horario) { return this.definirCampos(funcionario_id, { horario_cafe: horario }); },
    async definirCampos(funcionario_id, patch) {
      const p = exigir(), f = db.funcionarios.find(x => x.id === funcionario_id), perms = papelDe(p.papel).permissoes;
      const preenche = f && f.vaga && permD(p, 'org.incluir');
      const ok = f && p.papel !== 'colaborador' && (permD(p, 'org.editar') || preenche || Object.keys(patch).every(k => k !== 'vaga' && k !== 'cor_equipe'
        && perms['org.col.' + (k === 'superior_id' || k === 'gestor_nome' ? 'gestor' : k)] === true && (perms['org.escopo_edicao'] === 'todos' || meusDemo(p).includes(f.gestor_id))));
      if (!ok) throw new Error('Você não tem permissão para esta ação.');
      Object.assign(f, patch); if ('superior_id' in patch) f.gestor_id = gestorDoSite(f.superior_id); salvar(); return wait();
    },
    async salvarEscalaVinculada(itens) { return this.salvarEscala(itens); },
    async salvarResultadosVinculado(itens) {
      const p = exigir(); if ((itens || []).some(it => !vincDemo(p, it.funcionario_id))) throw new Error('Você não tem permissão para esta ação.');
      return this._gravarResultados(itens);
    },
    async salvarMetaVinculada(d) {
      const p = exigir(), ant = d.id ? db.metaPlanos.find(x => x.id === d.id) : null;
      if (d.escopo !== 'colaborador' || !vincDemo(p, d.funcionario_id) || (d.id && (!ant || ant.escopo !== 'colaborador' || !vincDemo(p, ant.funcionario_id)))) throw new Error('Você não tem permissão para esta ação.');
      return this._gravarMeta(d);
    },
    async excluirMetaVinculada(id) {
      const p = exigir(), ant = db.metaPlanos.find(x => x.id === id);
      if (!ant || ant.escopo !== 'colaborador' || !vincDemo(p, ant.funcionario_id)) throw new Error('Você não tem permissão para esta ação.');
      return this._apagarMeta(id);
    },
    async salvarFito(itens, substituirTipos) {
      const p = exigir(); if (substituirTipos && substituirTipos.length) admin();
      if (itens.some(it => !permD(p, it.id ? 'fito.editar' : 'fito.criar'))) throw new Error('Você não tem permissão para esta ação.');
      db.fito = db.fito || []; db.seq.fito = db.seq.fito || 0;
      if (substituirTipos && substituirTipos.length) db.fito = db.fito.filter(x => !substituirTipos.includes(x.tipo));
      itens.forEach(it => { const x = it.id ? db.fito.find(y => y.id === it.id) : null; if (x) Object.assign(x, it); else db.fito.push({ ...it, id: ++db.seq.fito }); }); salvar(); return wait(itens.length);
    },
    async excluirFito(id) { if (!permD(exigir(), 'fito.excluir')) throw new Error('Você não tem permissão para esta ação.'); db.fito = (db.fito || []).filter(x => x.id !== id); salvar(); return wait(); },
    resetarDemo() { db = seed(); completarDemo(); completarV10(); completarV11(); completarV12(); salvar(); sessionStorage.removeItem(SESS); },
    contasDemo: [['Administrador', 'admin@demo.com'], ['Supervisora Ana', 'ana@demo.com'], ['Supervisor Bruno', 'bruno@demo.com'], ['Colaboradora Carla', 'colab@demo.com']]
  };
}

/* ================= camada de dados: SUPABASE ================= */
function criarApiSupabase(sb) {
  const ok = ({ error, data }) => { if (error) throw error; return data; };
  async function paginado(montar) {
    const out = []; const TAM = 1000;
    for (let i = 0; ; i += TAM) {
      const dados = ok(await montar().range(i, i + TAM - 1));
      out.push(...dados); if (dados.length < TAM) break;
    }
    return out;
  }
  async function removido(q, msg = 'Você não tem permissão para esta ação.') {
    const dados = ok(await q.select('id'));
    if (!dados || dados.length === 0) throw new Error(msg);
  }
  /* Envia cada arquivo ao espaço privado e registra o anexo. Devolve a lista de falhas (vazia se tudo certo). */
  async function enviarArquivos(topico_id, comentario_id, arquivos) {
    const falhas = [];
    for (const f of (arquivos || [])) {
      const ext = (f.name.match(/\.[A-Za-z0-9]{1,8}$/) || [''])[0].toLowerCase();
      const caminho = `topicos/${topico_id}/${crypto.randomUUID()}${ext}`;
      try {
        if (f.size > MAX_ARQUIVO) throw new Error('O arquivo é maior que 10 MB.');
        const up = await sb.storage.from(BUCKET_GERENCIA).upload(caminho, f, { contentType: f.type || 'application/octet-stream', upsert: false });
        if (up.error) throw up.error;
        const ins = await sb.from('topico_anexos').insert({ topico_id, comentario_id, nome: f.name, caminho, tamanho: f.size, tipo: f.type || null });
        if (ins.error) { try { await sb.storage.from(BUCKET_GERENCIA).remove([caminho]); } catch { /* ok */ } throw ins.error; }
      } catch (e) { falhas.push(`${f.name}: ${erroAmigavel(e)}`); }
    }
    return falhas;
  }
  async function enviarArquivosDemanda(demanda_id, arquivos) {
    const falhas = [];
    for (const f of (arquivos || [])) {
      const ext = (f.name.match(/\.[A-Za-z0-9]{1,8}$/) || [''])[0].toLowerCase();
      const caminho = `demandas/${demanda_id}/${crypto.randomUUID()}${ext}`;
      try {
        if (f.size > MAX_ARQUIVO) throw new Error('O arquivo é maior que 10 MB.');
        const up = await sb.storage.from(BUCKET_DEMANDAS).upload(caminho, f, { contentType: f.type || 'application/octet-stream', upsert: false });
        if (up.error) throw up.error;
        const ins = await sb.from('demanda_anexos').insert({ demanda_id, nome: f.name, caminho, tamanho: f.size, tipo: f.type || null });
        if (ins.error) { try { await sb.storage.from(BUCKET_DEMANDAS).remove([caminho]); } catch { /* ok */ } throw ins.error; }
      } catch (e) { falhas.push(`${f.name}: ${erroAmigavel(e)}`); }
    }
    return falhas;
  }
  /* Envio genérico (avisos e análises): sobe cada arquivo ao espaço privado e registra o anexo */
  async function enviarGen(cfg, arquivos) {
    const falhas = [];
    for (const f of (arquivos || [])) {
      const ext = (f.name.match(/\.[A-Za-z0-9]{1,8}$/) || [''])[0].toLowerCase();
      const caminho = `${cfg.pasta}/${cfg.id}/${crypto.randomUUID()}${ext}`;
      try {
        if (f.size > MAX_ARQUIVO) throw new Error('O arquivo é maior que 10 MB.');
        const up = await sb.storage.from(cfg.bucket).upload(caminho, f, { contentType: f.type || 'application/octet-stream', upsert: false });
        if (up.error) throw up.error;
        const ins = await sb.from(cfg.tabela).insert({ ...cfg.campos, nome: f.name, caminho, tamanho: f.size, tipo: f.type || null });
        if (ins.error) { try { await sb.storage.from(cfg.bucket).remove([caminho]); } catch { /* ok */ } throw ins.error; }
      } catch (e) { falhas.push(`${f.name}: ${erroAmigavel(e)}`); }
    }
    return falhas;
  }
  const cfgAviso = (aviso_id, comentario_id) => ({ bucket: BUCKET_AVISOS, pasta: 'avisos', id: aviso_id, tabela: 'aviso_anexos', campos: { aviso_id, comentario_id } });
  const cfgAnalise = analise_id => ({ bucket: BUCKET_ANALISES, pasta: 'analises', id: analise_id, tabela: 'analise_anexos', campos: { analise_id } });
  const urlAssinada = async (bucket, a, baixar) => {
    const r = await sb.storage.from(bucket).createSignedUrl(a.caminho, 120, baixar ? { download: a.nome } : undefined);
    if (r.error) throw r.error; return r.data.signedUrl;
  };
  const registroDemanda = d => ({ demanda: String(d.demanda).trim(), time_nome: d.time_nome || null, responsavel_id: d.responsavel_id, status: d.status, prioridade: d.prioridade,
    data_inicio: d.data_inicio || null, data_conclusao: d.data_conclusao || null, previsao_atualizacao: d.previsao_atualizacao || null, setores: d.setores || [], links: String(d.links || '').trim() || null });
  const cfgCom = (comunicado_id, comentario_id) => ({ bucket: 'comunicados-anexos', pasta: 'com', id: comunicado_id, tabela: 'comunicado_anexos', campos: { comunicado_id, comentario_id } });
  const registroComunicado = (d, edicao) => {
    const r = { titulo: String(d.titulo || '').trim(), corpo: d.corpo || null, natureza: d.natureza, fixo: !!d.fixo, vigencia_inicio: d.fixo ? null : (d.vigencia_inicio || null), vigencia_fim: d.fixo ? null : (d.vigencia_fim || null) };
    if (!edicao && !d.alcance) r.alcance = 'time';
    if (d.alcance) { r.alcance = d.alcance; r.subsetor = d.alcance === 'subsetor' ? (d.subsetor || null) : null; if (d.nivel || d.limparNivel) r.nivel = d.nivel || null; }
    /* campos novos (atualização 17): só vão ao banco quando usados, para o resto continuar funcionando antes de rodar o SQL */
    if (d.alcance === 'pessoas') r.destinatarios = [...new Set((d.destinatarios || []).map(Number))]; else if (d.limparDest) r.destinatarios = [];
    if (d.alcance && d.alcance !== 'todos' && d.visivel_gestores) r.visivel_gestores = true; else if (d.limparVis) r.visivel_gestores = false;
    return r;
  };
  const COL_PERFIL = 'id,user_id,email,nome,papel,funcionario_id';
  const COL_PERFIL_EQ = COL_PERFIL + ',subsetor,nivel';
  return {
    modo: 'supabase',
    async init(onRecovery) {
      sb.auth.onAuthStateChange((evento) => { if (evento === 'PASSWORD_RECOVERY') onRecovery(); });
    },
    async sessao() { const { data } = await sb.auth.getSession(); return !!data.session; },
    async entrar(email, senha) { ok(await sb.auth.signInWithPassword({ email: String(email).trim().toLowerCase(), password: senha })); },
    async primeiroAcesso(email, senha, codigo) {
      const r = ok(await sb.auth.signUp({ email: String(email).trim().toLowerCase(), password: senha, options: { data: { codigo: String(codigo).trim() } } }));
      if (!r.session) throw new Error('O Supabase está exigindo confirmação de e-mail. Peça ao administrador para desativar "Confirm email" (veja o README).');
    },
    async sair() { await sb.auth.signOut(); },
    async esqueciSenha(email) {
      ok(await sb.auth.resetPasswordForEmail(String(email).trim().toLowerCase(), { redirectTo: location.origin + location.pathname }));
    },
    async novaSenha(senha) { ok(await sb.auth.updateUser({ password: senha })); },
    async meuPerfil() {
      const { data: s } = await sb.auth.getSession(); const uid = s.session && s.session.user.id; if (!uid) return null;
      return ok(await sb.from('perfis').select(COL_PERFIL).eq('user_id', uid).maybeSingle());
    },
    async carregarTudo(adm) {
      let lugaresIndisponivel = false;
      /* Gerência & Coordenação: só o administrador carrega (o banco também recusa para os demais) */
      const gerP = adm ? Promise.all([
        paginado(() => sb.from('topicos').select('*').order('atualizado_em', { ascending: false }).order('id', { ascending: false })),
        paginado(() => sb.from('topico_comentarios').select('*').order('criado_em').order('id')),
        paginado(() => sb.from('topico_anexos').select('*').order('criado_em').order('id'))
      ]).catch(e => ({ erro: e })) : Promise.resolve([[], [], []]);
      /* Vagas e movimentações internas: só o administrador carrega (salário e motivo ficam só nesta tabela, que só o admin lê) */
      const vagasP = adm ? Promise.all([
        paginado(() => sb.from('vagas_movimentacoes').select('*').order('criado_em', { ascending: false }).order('id', { ascending: false })),
        paginado(() => sb.from('vagas_anexos').select('*').order('criado_em').order('id'))
      ]).catch(e => ({ erro: e })) : Promise.resolve([[], []]);
      const desligP = paginado(() => sb.from('desligamentos').select('*').order('criado_em', { ascending: false }).order('id', { ascending: false })).catch(e => ({ erro: e }));
      const lugaresP = paginado(() => sb.from('lugares').select('*').order('lugar')).catch(() => { lugaresIndisponivel = true; return []; });
      /* Gestão de Demandas (o banco só entrega ao gestor as demandas dele) e Notificações (só as do próprio perfil) */
      const demP = Promise.all([
        paginado(() => sb.from('demandas').select('*').order('id', { ascending: false })),
        paginado(() => sb.from('demanda_opcoes').select('*').order('lista').order('ordem').order('nome')),
        paginado(() => sb.from('demanda_andamento').select('*').order('criado_em').order('id')),
        paginado(() => sb.from('demanda_anexos').select('*').order('criado_em').order('id'))
      ]).catch(e => ({ erro: e }));
      /* Comentários e anexos dos avisos e anexos das análises (o banco só entrega o que a pessoa pode ver) */
      const extraP = Promise.all([
        paginado(() => sb.from('aviso_comentarios').select('*').order('criado_em').order('id')),
        paginado(() => sb.from('aviso_anexos').select('*').order('criado_em').order('id')),
        paginado(() => sb.from('analise_anexos').select('*').order('criado_em').order('id'))
      ]).catch(e => ({ erro: e }));
      const notP = Promise.resolve(sb.from('notificacoes').select('*').order('criada_em', { ascending: false }).limit(300)).catch(e => ({ error: e }));
      const [perfis, funcionarios, naturezas, avisos, analises] = await Promise.all([
        paginado(() => sb.from('perfis').select(COL_PERFIL_EQ).order('nome')).catch(() => paginado(() => sb.from('perfis').select(COL_PERFIL).order('nome'))),
        paginado(() => sb.from('funcionarios').select('*').order('nome')),
        paginado(() => sb.from('naturezas').select('*').order('ordem').order('nome')),
        paginado(() => sb.from('avisos').select('*').order('data_inicio', { ascending: false }).order('id', { ascending: false })),
        paginado(() => sb.from('analises').select('*').order('data_atendimento', { ascending: false }).order('id', { ascending: false }))
      ]);
      const lugares = await lugaresP;
      const dl = await desligP; let deslig = [], desligIndisponivel = false;
      if (dl && dl.erro) { if (TABELA_AUSENTE.test(String(dl.erro.message || dl.erro))) desligIndisponivel = true; else throw dl.erro; } else deslig = dl || [];
      const vg = await vagasP; let vagas = [], vagasAnexos = [], vagasIndisponivel = false;
      if (vg && vg.erro) { if (TABELA_AUSENTE.test(String(vg.erro.message || vg.erro))) vagasIndisponivel = true; else throw vg.erro; } else [vagas, vagasAnexos] = vg;
      const ger = await gerP; let gerIndisponivel = false, topicos = [], comentarios = [], anexos = [];
      if (ger.erro) { if (/does not exist|Could not find the table|schema cache|42P01/i.test(String(ger.erro.message || ger.erro))) gerIndisponivel = true; else throw ger.erro; }
      else [topicos, comentarios, anexos] = ger;
      const dem = await demP; let demIndisponivel = false, demandas = [], demOpcoes = [], demAndamento = [], demAnexos = [];
      if (dem.erro) { if (TABELA_AUSENTE.test(String(dem.erro.message || dem.erro))) demIndisponivel = true; else throw dem.erro; }
      else [demandas, demOpcoes, demAndamento, demAnexos] = dem;
      const extra = await extraP; let avComentarios = [], avAnexos = [], anAnexos = [], avExtraIndisponivel = false;
      if (extra.erro) { if (TABELA_AUSENTE.test(String(extra.erro.message || extra.erro))) avExtraIndisponivel = true; else throw extra.erro; }
      else [avComentarios, avAnexos, anAnexos] = extra;
      const nt = await notP; let notificacoes = [], notifIndisponivel = false;
      if (nt.error) { if (TABELA_AUSENTE.test(String(nt.error.message || nt.error))) notifIndisponivel = true; else throw nt.error; }
      else notificacoes = nt.data || [];
      return { perfis, funcionarios, naturezas, avisos, analises, lugares, lugaresIndisponivel, deslig, desligIndisponivel, vagas, vagasAnexos, vagasIndisponivel, topicos, comentarios, anexos, gerIndisponivel, demandas, demOpcoes, demAndamento, demAnexos, demIndisponivel, notificacoes, notifIndisponivel, avComentarios, avAnexos, anAnexos, avExtraIndisponivel };
    },
    async criarAviso(d, arquivos) {
      const linha = { funcionario_id: d.funcionario_id, natureza: d.natureza, data_inicio: d.data_inicio, data_fim: d.data_fim, observacao: d.observacao || null, ...horarioAviso(d) };
      if (!arquivos || !arquivos.length) { ok(await sb.from('avisos').insert(linha)); return { id: null, falhas: [] }; }
      const r = ok(await sb.from('avisos').insert(linha).select('id'));
      const id = r && r[0] ? r[0].id : null;
      return { id, falhas: id ? await enviarGen(cfgAviso(id, null), arquivos) : arquivos.map(f => `${f.name}: não foi possível localizar o aviso criado`) };
    },
    async decidirAviso(id, status, motivo) {
      const dados = ok(await sb.from('avisos').update({ status, motivo_recusa: status === 'recusado' ? (motivo || null) : null }).eq('id', id).select('id'));
      if (!dados.length) throw new Error('Você não tem permissão para esta ação.');
    },
    async editarAviso(id, d) {
      const dados = ok(await sb.from('avisos').update({ funcionario_id: d.funcionario_id, natureza: d.natureza, data_inicio: d.data_inicio, data_fim: d.data_fim, observacao: d.observacao || null, ...horarioAviso(d, S.avisos.find(x => x.id === id)) }).eq('id', id).select('id'));
      if (!dados || !dados.length) throw new Error('Você não tem permissão para esta ação.');
    },
    async excluirAviso(id) {
      let caminhos = []; try { caminhos = (await sb.from('aviso_anexos').select('caminho').eq('aviso_id', id)).data?.map(a => a.caminho) || []; } catch { /* tabela ainda não existe */ }
      await removido(sb.from('avisos').delete().eq('id', id));
      if (caminhos.length) { try { await sb.storage.from(BUCKET_AVISOS).remove(caminhos); } catch { /* arquivo órfão não aparece para ninguém */ } }
    },
    /* ----- comentários e anexos dos avisos (as regras estão no banco) ----- */
    async criarComentarioAviso(aviso_id, texto, arquivos) {
      const r = ok(await sb.from('aviso_comentarios').insert({ aviso_id, texto: String(texto || '').trim() || null }).select('id'));
      const id = r && r[0] ? r[0].id : null; if (!id) throw new Error('Você não tem permissão para esta ação.');
      return { id, falhas: await enviarGen(cfgAviso(aviso_id, id), arquivos) };
    },
    async excluirComentarioAviso(id) {
      const caminhos = ok(await sb.from('aviso_anexos').select('caminho').eq('comentario_id', id)).map(a => a.caminho);
      await removido(sb.from('aviso_comentarios').delete().eq('id', id));
      if (caminhos.length) { try { await sb.storage.from(BUCKET_AVISOS).remove(caminhos); } catch { /* idem */ } }
    },
    async anexarAoAviso(aviso_id, arquivos) { return enviarGen(cfgAviso(aviso_id, null), arquivos); },
    async excluirAnexoAviso(a) {
      await removido(sb.from('aviso_anexos').delete().eq('id', a.id));
      try { await sb.storage.from(BUCKET_AVISOS).remove([a.caminho]); } catch { /* idem */ }
    },
    async urlAnexoAviso(a, baixar) { return urlAssinada(BUCKET_AVISOS, a, baixar); },
    async vincularAvisoGestor(aviso_id, gestor_id) { ok(await sb.rpc('vincular_aviso_gestor', { p_aviso_id: aviso_id, p_gestor_id: gestor_id ?? null })); },
    /* ----- anexos das avaliações de atendimento ----- */
    async anexarAAnalise(analise_id, arquivos) { return enviarGen(cfgAnalise(analise_id), arquivos); },
    async excluirAnexoAnalise(a) {
      await removido(sb.from('analise_anexos').delete().eq('id', a.id));
      try { await sb.storage.from(BUCKET_ANALISES).remove([a.caminho]); } catch { /* idem */ }
    },
    async urlAnexoAnalise(a, baixar) { return urlAssinada(BUCKET_ANALISES, a, baixar); },
    async criarAnalise(d, arquivos) {
      const linha = { atendente: d.atendente, id_atendimento: d.id_atendimento, resumo: d.resumo, avaliacao: d.avaliacao, pontos_melhoria: d.pontos_melhoria, canal: d.canal, data_atendimento: d.data_atendimento };
      if (!arquivos || !arquivos.length) { ok(await sb.from('analises').insert(linha)); return { id: null, falhas: [] }; }
      const r = ok(await sb.from('analises').insert(linha).select('id'));
      const id = r && r[0] ? r[0].id : null;
      return { id, falhas: id ? await enviarGen(cfgAnalise(id), arquivos) : arquivos.map(f => `${f.name}: não foi possível localizar o registro criado`) };
    },
    async editarAnalise(id, d) {
      const dados = ok(await sb.from('analises').update({ atendente: d.atendente, id_atendimento: d.id_atendimento, resumo: d.resumo, avaliacao: d.avaliacao, pontos_melhoria: d.pontos_melhoria, canal: d.canal, data_atendimento: d.data_atendimento }).eq('id', id).select('id'));
      if (!dados || !dados.length) throw new Error('Você não tem permissão para esta ação.');
    },
    async excluirAnalise(id) {
      let caminhos = []; try { caminhos = (await sb.from('analise_anexos').select('caminho').eq('analise_id', id)).data?.map(a => a.caminho) || []; } catch { /* tabela ainda não existe */ }
      await removido(sb.from('analises').delete().eq('id', id));
      if (caminhos.length) { try { await sb.storage.from(BUCKET_ANALISES).remove(caminhos); } catch { /* idem */ } }
    },
    async criarNatureza(nome) { ok(await sb.from('naturezas').insert({ nome: String(nome).trim(), ordem: 100 })); },
    async excluirNatureza(id) { await removido(sb.from('naturezas').delete().eq('id', id)); },
    /* ----- Gerência & Coordenação: só administrador (as regras estão no banco) ----- */
    async criarTopico(d, arquivos) {
      const r = ok(await sb.from('topicos').insert({ titulo: String(d.titulo).trim(), descricao: String(d.descricao || '').trim() || null, tema: d.tema }).select('id'));
      const id = r && r[0] ? r[0].id : null; if (!id) throw new Error('Você não tem permissão para esta ação.');
      return { id, falhas: await enviarArquivos(id, null, arquivos) };
    },
    async editarTopico(id, d) {
      const dados = ok(await sb.from('topicos').update({ titulo: String(d.titulo).trim(), descricao: String(d.descricao || '').trim() || null, tema: d.tema }).eq('id', id).select('id'));
      if (!dados || !dados.length) throw new Error('Você não tem permissão para esta ação.');
    },
    async concluirTopico(id, concluido) {
      const dados = ok(await sb.from('topicos').update({ concluido: !!concluido }).eq('id', id).select('id'));
      if (!dados || !dados.length) throw new Error('Você não tem permissão para esta ação.');
    },
    async excluirTopico(id) {
      const caminhos = ok(await sb.from('topico_anexos').select('caminho').eq('topico_id', id)).map(a => a.caminho);
      await removido(sb.from('topicos').delete().eq('id', id), 'Só quem criou o tópico pode excluí-lo.');
      if (caminhos.length) { try { await sb.storage.from(BUCKET_GERENCIA).remove(caminhos); } catch { /* arquivo órfão não aparece para ninguém */ } }
    },
    async criarComentario(topico_id, texto, arquivos) {
      const r = ok(await sb.from('topico_comentarios').insert({ topico_id, texto: String(texto || '').trim() || null }).select('id'));
      const id = r && r[0] ? r[0].id : null; if (!id) throw new Error('Você não tem permissão para esta ação.');
      return { id, falhas: await enviarArquivos(topico_id, id, arquivos) };
    },
    async excluirComentario(id) {
      const caminhos = ok(await sb.from('topico_anexos').select('caminho').eq('comentario_id', id)).map(a => a.caminho);
      await removido(sb.from('topico_comentarios').delete().eq('id', id));
      if (caminhos.length) { try { await sb.storage.from(BUCKET_GERENCIA).remove(caminhos); } catch { /* idem */ } }
    },
    async anexarAoTopico(topico_id, arquivos) { return enviarArquivos(topico_id, null, arquivos); },
    async excluirAnexo(a) {
      await removido(sb.from('topico_anexos').delete().eq('id', a.id));
      try { await sb.storage.from(BUCKET_GERENCIA).remove([a.caminho]); } catch { /* idem */ }
    },
    async urlAnexo(a, baixar) {
      const r = await sb.storage.from(BUCKET_GERENCIA).createSignedUrl(a.caminho, 120, baixar ? { download: a.nome } : undefined);
      if (r.error) throw r.error; return r.data.signedUrl;
    },
    /* ----- Gestão de Demandas: o admin altera; o gestor só consulta e registra andamento (as regras estão no banco) ----- */
    async criarDemanda(d, arquivos) {
      const r = ok(await sb.from('demandas').insert(registroDemanda(d)).select('id'));
      const id = r && r[0] ? r[0].id : null; if (!id) throw new Error('Você não tem permissão para esta ação.');
      return { id, falhas: await enviarArquivosDemanda(id, arquivos) };
    },
    async editarDemanda(id, d) {
      const dados = ok(await sb.from('demandas').update(registroDemanda(d)).eq('id', id).select('id'));
      if (!dados || !dados.length) throw new Error('Você não tem permissão para esta ação.');
    },
    async excluirDemanda(id) {
      const caminhos = ok(await sb.from('demanda_anexos').select('caminho').eq('demanda_id', id)).map(a => a.caminho);
      await removido(sb.from('demandas').delete().eq('id', id));
      if (caminhos.length) { try { await sb.storage.from(BUCKET_DEMANDAS).remove(caminhos); } catch { /* arquivo órfão não aparece para ninguém */ } }
    },
    async criarOpcao(lista, nome) {
      const n = String(nome).trim();
      ok(await sb.from('demanda_opcoes').insert({ lista, nome: n, cor: (lista === 'status' || lista === 'prioridade') ? corNatureza(n) : null, ordem: 100 }));
    },
    async atualizarOpcao(id, patch) {
      const dados = ok(await sb.from('demanda_opcoes').update(patch).eq('id', id).select('id'));
      if (!dados || !dados.length) throw new Error('Você não tem permissão para esta ação.');
    },
    async excluirOpcao(id) { await removido(sb.from('demanda_opcoes').delete().eq('id', id)); },
    async criarAndamento(demanda_id, texto, marco) { ok(await sb.from('demanda_andamento').insert({ demanda_id, texto: String(texto).trim(), marco: !!marco })); },
    async excluirAndamento(id) { await removido(sb.from('demanda_andamento').delete().eq('id', id)); },
    async anexarADemanda(id, arquivos) { return enviarArquivosDemanda(id, arquivos); },
    async excluirAnexoDemanda(a) {
      await removido(sb.from('demanda_anexos').delete().eq('id', a.id));
      try { await sb.storage.from(BUCKET_DEMANDAS).remove([a.caminho]); } catch { /* idem */ }
    },
    async urlAnexoDemanda(a, baixar) {
      const r = await sb.storage.from(BUCKET_DEMANDAS).createSignedUrl(a.caminho, 120, baixar ? { download: a.nome } : undefined);
      if (r.error) throw r.error; return r.data.signedUrl;
    },
    /* ----- Notificações: cada perfil só enxerga as suas ----- */
    async marcarNotificacao(id) { ok(await sb.from('notificacoes').update({ lida: true }).eq('id', id)); },
    async marcarTodasNotificacoes() { ok(await sb.from('notificacoes').update({ lida: true }).eq('lida', false)); },
    async limparNotificacoes() { ok(await sb.from('notificacoes').delete().eq('lida', true)); },
    async salvarLugares(itens) { return ok(await sb.rpc('salvar_lugares', { p_itens: itens })); },
    async criarGestor(nome, email, papel, funcionario_id) {
      return ok(await sb.rpc('criar_gestor', { p_nome: nome, p_email: email, p_papel: papel, p_funcionario_id: funcionario_id || null }));
    },
    async novoCodigo(perfil_id) { return ok(await sb.rpc('novo_codigo_gestor', { p_perfil_id: perfil_id })); },
    async excluirGestor(id) { const r = ok(await sb.rpc('excluir_gestor', { p_perfil_id: id })); return (r && typeof r === 'object') ? r : {}; },
    async editarGestor(id, d) { ok(await sb.rpc('editar_gestor', { p_perfil_id: id, p_nome: d.nome, p_email: d.email ?? null, p_papel: d.papel, p_funcionario_id: d.funcionario_id || null })); },
    /* ----- ATUALIZAÇÃO 18: perfis vinculados, horário de café e Fito Responde ----- */
    async carregarExtras() {
      const ler = async q => { try { return { d: await paginado(q), ind: false }; } catch (e) { if (TABELA_AUSENTE.test(String(e && e.message || e))) return { d: [], ind: true }; throw e; } };
      const [v, f] = await Promise.all([
        ler(() => sb.from('perfil_vinculos').select('perfil_id,vinculado_id').order('perfil_id').order('vinculado_id')),
        ler(() => sb.from('fito_itens').select('id,tipo,grupo,titulo,resposta,orientacao,ordem').order('ordem').order('id'))
      ]);
      return { vinculos: v.d, fito: f.d, vincIndisponivel: v.ind, fitoIndisponivel: f.ind };
    },
    async definirVinculos(perfil_id, ids) { ok(await sb.rpc('definir_vinculos', { p_perfil_id: perfil_id, p_vinculados: ids })); },
    async definirCafe(funcionario_id, horario) { ok(await sb.rpc('definir_horario_cafe', { p_funcionario_id: funcionario_id, p_horario: horario })); },
    async definirCampos(funcionario_id, patch) { ok(await sb.rpc('editar_colaborador', { p_funcionario_id: funcionario_id, p_patch: patch })); },
    async salvarEscalaVinculada(itens) { let n = 0; for (let i = 0; i < itens.length; i += 500) n += Number(ok(await sb.rpc('salvar_escala_vinculado', { p_itens: itens.slice(i, i + 500) }))) || 0; return n; },
    async salvarResultadosVinculado(itens) { return ok(await sb.rpc('salvar_resultados_vinculado', { p_itens: itens })); },
    async salvarMetaVinculada(d) { return ok(await sb.rpc('salvar_meta_vinculado', { p: d })); },
    async excluirMetaVinculada(id) { ok(await sb.rpc('excluir_meta_vinculado', { p_id: id })); },
    async salvarFito(itens, substituirTipos) { return ok(await sb.rpc('salvar_fito', { p_itens: itens, p_substituir: substituirTipos || [] })); },
    async excluirFito(id) { await removido(sb.from('fito_itens').delete().eq('id', id)); },
    /* ----- ATUALIZAÇÃO 10: PDI, feedbacks, perfis e fotos (Supabase) ----- */
    async carregarV10() {
      try {
        const [papeis, pdis, pdiTopicos, pdiComent, pdiAnexos, fbReg, nineBox] = await Promise.all([
          paginado(() => sb.from('papeis').select('chave,nome,sistema,permissoes').order('nome')),
          paginado(() => sb.from('pdis').select('*').order('id', { ascending: false })),
          paginado(() => sb.from('pdi_topicos').select('*').order('id')),
          paginado(() => sb.from('pdi_comentarios').select('*').order('criado_em').order('id')),
          paginado(() => sb.from('pdi_anexos').select('*').order('criado_em').order('id')),
          paginado(() => sb.from('feedback_registros').select('*').order('data', { ascending: false }).order('id', { ascending: false })),
          paginado(() => sb.from('nine_box').select('*').order('data', { ascending: false }).order('id', { ascending: false }))
        ]);
        return { papeis, pdis, pdiTopicos, pdiComent, pdiAnexos, fbReg, nineBox, v10Indisponivel: false };
      } catch (e) {
        if (TABELA_AUSENTE.test(String(e && e.message || e))) return { papeis: [], pdis: [], pdiTopicos: [], pdiComent: [], pdiAnexos: [], fbReg: [], nineBox: [], v10Indisponivel: true };
        throw e;
      }
    },
    async criarPdi(d) { const r = ok(await sb.from('pdis').insert({ perfil_id: d.perfil_id, titulo: d.titulo, objetivo: d.objetivo || null, jornada: d.jornada, data_inicio: d.data_inicio, data_fim: d.data_fim }).select('id')); return r && r[0] ? r[0].id : null; },
    async editarPdi(id, d) { const r = ok(await sb.from('pdis').update({ titulo: d.titulo, objetivo: d.objetivo || null, jornada: d.jornada, data_inicio: d.data_inicio, data_fim: d.data_fim }).eq('id', id).select('id')); if (!r.length) throw new Error('Você não tem permissão para esta ação.'); },
    async excluirPdi(id) {
      const ax = ok(await sb.from('pdi_anexos').select('caminho,topico_id').in('topico_id', (await paginado(() => sb.from('pdi_topicos').select('id').eq('pdi_id', id))).map(t => t.id)));
      await removido(sb.from('pdis').delete().eq('id', id));
      if (ax && ax.length) { try { await sb.storage.from('pdi-anexos').remove(ax.map(a => a.caminho)); } catch { /* ok */ } }
    },
    async criarPdiTopico(pdi_id, d, arquivos) {
      const r = ok(await sb.from('pdi_topicos').insert({ pdi_id, titulo: d.titulo, descricao: d.descricao || null, data_inicio: d.data_inicio, data_fim: d.data_fim }).select('id'));
      const id = r && r[0] ? r[0].id : null;
      return { id, falhas: id ? await enviarGen({ bucket: 'pdi-anexos', pasta: 'pdi', id, tabela: 'pdi_anexos', campos: { topico_id: id, comentario_id: null } }, arquivos) : (arquivos || []).map(f => `${f.name}: não foi possível localizar o tópico criado`) };
    },
    async editarPdiTopico(id, d) { const r = ok(await sb.from('pdi_topicos').update({ titulo: d.titulo, descricao: d.descricao || null, data_inicio: d.data_inicio, data_fim: d.data_fim }).eq('id', id).select('id')); if (!r.length) throw new Error('Você não tem permissão para esta ação.'); },
    async excluirPdiTopico(id) {
      const ax = ok(await sb.from('pdi_anexos').select('caminho').eq('topico_id', id));
      await removido(sb.from('pdi_topicos').delete().eq('id', id));
      if (ax && ax.length) { try { await sb.storage.from('pdi-anexos').remove(ax.map(a => a.caminho)); } catch { /* ok */ } }
    },
    async concluirPdiTopico(id, concluir) { const r = ok(await sb.from('pdi_topicos').update({ concluido: !!concluir }).eq('id', id).select('id')); if (!r.length) throw new Error('Você não tem permissão para esta ação.'); },
    async criarPdiComentario(topico_id, texto, arquivos) {
      const r = ok(await sb.from('pdi_comentarios').insert({ topico_id, texto: texto || null }).select('id')); const id = r && r[0] ? r[0].id : null;
      return { id, falhas: id ? await enviarGen({ bucket: 'pdi-anexos', pasta: 'pdi', id: topico_id, tabela: 'pdi_anexos', campos: { topico_id, comentario_id: id } }, arquivos) : (arquivos || []).map(f => `${f.name}: não foi possível localizar o comentário criado`) };
    },
    async excluirPdiComentario(id) {
      const ax = ok(await sb.from('pdi_anexos').select('caminho').eq('comentario_id', id));
      await removido(sb.from('pdi_comentarios').delete().eq('id', id));
      if (ax && ax.length) { try { await sb.storage.from('pdi-anexos').remove(ax.map(a => a.caminho)); } catch { /* ok */ } }
    },
    async anexarAoPdiTopico(topico_id, arquivos) { return enviarGen({ bucket: 'pdi-anexos', pasta: 'pdi', id: topico_id, tabela: 'pdi_anexos', campos: { topico_id, comentario_id: null } }, arquivos); },
    async excluirPdiAnexo(a) { await removido(sb.from('pdi_anexos').delete().eq('id', a.id)); try { await sb.storage.from('pdi-anexos').remove([a.caminho]); } catch { /* ok */ } },
    async urlPdiAnexo(a, baixar) { return urlAssinada('pdi-anexos', a, baixar); },
    async criarFbRegistro(funcionario_id, d) { ok(await sb.from('feedback_registros').insert({ funcionario_id, tipo: d.tipo, data: d.data, ciclo: d.ciclo || null, texto: d.texto })); },
    async excluirFbRegistro(id) { await removido(sb.from('feedback_registros').delete().eq('id', id)); },
    async salvarNineBox(funcionario_id, d) { ok(await sb.from('nine_box').insert({ funcionario_id, data: d.data, ciclo: d.ciclo || null, desempenho: d.desempenho, potencial: d.potencial, observacao: d.observacao || null })); },
    async criarPapel(chave, nome, permissoes) { ok(await sb.from('papeis').insert({ chave, nome, permissoes })); },
    async salvarPapel(chave, d) { const r = ok(await sb.from('papeis').update({ nome: d.nome, permissoes: d.permissoes }).eq('chave', chave).select('chave')); if (!r.length) throw new Error('Você não tem permissão para esta ação.'); },
    async excluirPapel(chave) { await removido(sb.from('papeis').delete().eq('chave', chave)); },
    async enviarFoto(funcionario_id, blob) {
      const antigo = ok(await sb.from('funcionarios').select('foto_path').eq('id', funcionario_id).maybeSingle());
      const caminho = `${funcionario_id}/${crypto.randomUUID()}.jpg`;
      const up = await sb.storage.from('fotos-colaboradores').upload(caminho, blob, { contentType: 'image/jpeg', upsert: false }); if (up.error) throw up.error;
      const r = await sb.from('funcionarios').update({ foto_path: caminho }).eq('id', funcionario_id).select('id');
      if (r.error || !r.data.length) { try { await sb.storage.from('fotos-colaboradores').remove([caminho]); } catch { /* ok */ } if (r.error) throw r.error; throw new Error('Você não tem permissão para esta ação.'); }
      if (antigo && antigo.foto_path) { try { await sb.storage.from('fotos-colaboradores').remove([antigo.foto_path]); } catch { /* ok */ } }
    },
    async removerFoto(funcionario_id) {
      const antigo = ok(await sb.from('funcionarios').select('foto_path').eq('id', funcionario_id).maybeSingle());
      const r = ok(await sb.from('funcionarios').update({ foto_path: null }).eq('id', funcionario_id).select('id')); if (!r.length) throw new Error('Você não tem permissão para esta ação.');
      if (antigo && antigo.foto_path) { try { await sb.storage.from('fotos-colaboradores').remove([antigo.foto_path]); } catch { /* ok */ } }
    },
    async urlsFotos(caminhos) {
      const r = await sb.storage.from('fotos-colaboradores').createSignedUrls(caminhos, 3600); if (r.error) throw r.error;
      const m = {}; (r.data || []).forEach(x => { if (x.signedUrl && x.path) m[x.path] = x.signedUrl; }); return m;
    },
    /* ----- ATUALIZAÇÃO 11: CS Comunica, Metas e indicadores, e-mail e convites em lote ----- */
    async carregarV11() {
      const vazio = { comunicados: [], comComentarios: [], comAnexos: [], metaPlanos: [], metaInd: [], metaFaixas: [], metaRes: [] };
      try {
        const [comunicados, comComentarios, comAnexos, metaPlanos, metaInd, metaFaixas, metaRes] = await Promise.all([
          paginado(() => sb.from('comunicados').select('*').order('id', { ascending: false })),
          paginado(() => sb.from('comunicado_comentarios').select('*').order('criado_em').order('id')),
          paginado(() => sb.from('comunicado_anexos').select('*').order('criado_em').order('id')),
          paginado(() => sb.from('meta_planos').select('*').order('id')),
          paginado(() => sb.from('meta_indicadores').select('*').order('plano_id').order('ordem')),
          paginado(() => sb.from('meta_faixas').select('*').order('indicador_id').order('limite')),
          paginado(() => sb.from('meta_resultados').select('*').order('id'))
        ]);
        return { comunicados, comComentarios, comAnexos, metaPlanos, metaInd, metaFaixas, metaRes, v11Indisponivel: false };
      } catch (e) {
        if (TABELA_AUSENTE.test(String(e && e.message || e))) return { ...vazio, v11Indisponivel: true };
        throw e;
      }
    },
    async criarComunicado(d, arquivos) {
      const r = ok(await sb.from('comunicados').insert(registroComunicado(d)).select('id')); const id = r && r[0] ? r[0].id : null;
      return { id, falhas: id ? await enviarGen(cfgCom(id, null), arquivos) : (arquivos || []).map(f => `${f.name}: não foi possível localizar o tópico criado`) };
    },
    async editarComunicado(id, d) { const r = ok(await sb.from('comunicados').update(registroComunicado(d, true)).eq('id', id).select('id')); if (!r.length) throw new Error('Você não tem permissão para esta ação.'); },
    async excluirComunicado(id) {
      const ax = ok(await sb.from('comunicado_anexos').select('caminho').eq('comunicado_id', id));
      await removido(sb.from('comunicados').delete().eq('id', id));
      if (ax && ax.length) { try { await sb.storage.from('comunicados-anexos').remove(ax.map(a => a.caminho)); } catch { /* ok */ } }
    },
    async pessoasComunicado(id) { return (ok(await sb.rpc('pessoas_do_comunicado', { p_com: id })) || []).map(x => ({ id: x.perfil_id, nome: x.nome, papel: x.papel })); },
    async criarComentarioCom(comunicado_id, texto, arquivos) {
      const r = ok(await sb.from('comunicado_comentarios').insert({ comunicado_id, texto: texto || null }).select('id')); const id = r && r[0] ? r[0].id : null;
      return { id, falhas: id ? await enviarGen(cfgCom(comunicado_id, id), arquivos) : (arquivos || []).map(f => `${f.name}: não foi possível localizar o comentário criado`) };
    },
    async excluirComentarioCom(id) {
      const ax = ok(await sb.from('comunicado_anexos').select('caminho').eq('comentario_id', id));
      await removido(sb.from('comunicado_comentarios').delete().eq('id', id));
      if (ax && ax.length) { try { await sb.storage.from('comunicados-anexos').remove(ax.map(a => a.caminho)); } catch { /* ok */ } }
    },
    async anexarAoComunicado(id, arquivos) { return enviarGen(cfgCom(id, null), arquivos); },
    async excluirAnexoCom(a) { await removido(sb.from('comunicado_anexos').delete().eq('id', a.id)); try { await sb.storage.from('comunicados-anexos').remove([a.caminho]); } catch { /* ok */ } },
    async urlAnexoCom(a, baixar) { return urlAssinada('comunicados-anexos', a, baixar); },
    async salvarMetaPlano(d) { return ok(await sb.rpc('salvar_meta_plano', { p: d })); },
    async excluirMetaPlano(id) { await removido(sb.from('meta_planos').delete().eq('id', id)); },
    async salvarResultados(itens) { return ok(await sb.rpc('salvar_resultados', { p_itens: itens })); },
    async teamsStatus() { return ok(await sb.rpc('teams_config_status')); },
    async teamsSalvar(url, ativo, site) { ok(await sb.rpc('teams_config_salvar', { p_url: url, p_ativo: !!ativo, p_site: site || '' })); },
    async teamsTestar() { return ok(await sb.rpc('teams_testar')); },
    /* enviar = true: gera o código novo e manda pelo Teams · enviar = false: só gera o código (para copiar e enviar à mão) */
    async convitesLote(ids, site, enviar) {
      const r = enviar ? await sb.rpc('convites_enviar_teams', { p_perfil_ids: ids, p_site: site || '' }) : await sb.rpc('convites_gerar_lote', { p_perfil_ids: ids, p_site: site || '', p_enviar: false });
      return ok(r) || [];
    },
    async marcarComunicadoLido(id) { try { await sb.rpc('marcar_comunicado_lido', { p_id: id }); } catch { /* a leitura não é essencial */ } },
    async leiturasComunicado(id) { return ok(await sb.rpc('comunicado_leituras_status', { p_id: id })) || []; },
    /* ----- ATUALIZAÇÃO 12: equipes dos supervisores e escala de trabalho ----- */
    async definirEquipeGestor(perfil_id, sub, niv) { return ok(await sb.rpc('definir_equipe_gestor', { p_perfil_id: perfil_id, p_subsetor: sub, p_nivel: niv })) || {}; },
    async atribuirLiderados(itens) { return ok(await sb.rpc('atribuir_liderados', { p_itens: itens })); },
    async carregarEscala(mes) {
      const ini = `${mes}-01`, fim = `${somaMes7(mes, 1)}-01`;
      try { return { linhas: await paginado(() => sb.from('escala_dias').select('funcionario_id,dia,codigo').gte('dia', ini).lt('dia', fim).order('funcionario_id').order('dia')), indisponivel: false }; }
      catch (e) { if (TABELA_AUSENTE.test(String(e && e.message || e))) return { linhas: [], indisponivel: true }; throw e; }
    },
    async salvarEscala(itens) { let n = 0; for (let i = 0; i < itens.length; i += 500) n += Number(ok(await sb.rpc('salvar_escala', { p_itens: itens.slice(i, i + 500) }))) || 0; return n; },
    async atualizarFuncionario(id, patch) {
      const dados = ok(await sb.from('funcionarios').update(patch).eq('id', id).select('id'));
      if (!dados.length) throw new Error('Você não tem permissão para esta ação.');
    },
    async criarFuncionario(d) {
      const linha = { nome: String(d.nome || '').trim(), matricula: d.matricula || null, cargo: d.cargo || null, subsetor: d.subsetor || null, nivel: d.nivel || null, admissao: d.admissao || null,
        horario_trabalho: d.horario_trabalho || null, horario_almoco: d.horario_almoco || null, regime: d.regime || null, modalidade: d.modalidade || null, vaga: !!d.vaga, superior_id: d.superior_id ?? null, gestor_nome: d.gestor_nome || null, cor_equipe: d.cor_equipe || null };
      const r = ok(await sb.from('funcionarios').insert(linha).select('id'));
      return r && r[0] ? r[0].id : null;
    },
    async excluirFuncionario(id) { await removido(sb.from('funcionarios').delete().eq('id', id)); },
    /* ----- Vagas e movimentações internas ----- */
    async criarVagaMov(d) { const r = ok(await sb.from('vagas_movimentacoes').insert(d).select('id')); return r && r[0] ? r[0].id : null; },
    async atualizarVagaMov(id, patch) {
      const r = ok(await sb.from('vagas_movimentacoes').update(patch).eq('id', id).select('id'));
      if (!r.length) throw new Error('Você não tem permissão para esta ação.');
    },
    async excluirVagaMov(id) {
      let caminhos = []; try { caminhos = ok(await sb.from('vagas_anexos').select('caminho').eq('vaga_id', id)).map(a => a.caminho); } catch { /* ok */ }
      await removido(sb.from('vagas_movimentacoes').delete().eq('id', id));
      if (caminhos.length) { try { await sb.storage.from(BUCKET_VAGAS).remove(caminhos); } catch { /* arquivo órfão não aparece para ninguém */ } }
    },
    async anexarVagaMov(vaga_id, arquivos) {
      const falhas = [];
      for (const f of (arquivos || [])) {
        const ext = (f.name.match(/\.[A-Za-z0-9]{1,8}$/) || [''])[0].toLowerCase(), caminho = `vagas/${vaga_id}/${crypto.randomUUID()}${ext}`;
        try {
          if (f.size > MAX_ARQUIVO) throw new Error('O arquivo é maior que 10 MB.');
          const up = await sb.storage.from(BUCKET_VAGAS).upload(caminho, f, { contentType: f.type || 'application/octet-stream', upsert: false });
          if (up.error) throw up.error;
          const ins = await sb.from('vagas_anexos').insert({ vaga_id, nome: f.name, caminho, tamanho: f.size, tipo: f.type || null, criado_por: S.perfil.id, criado_por_nome: S.perfil.nome });
          if (ins.error) { try { await sb.storage.from(BUCKET_VAGAS).remove([caminho]); } catch { /* ok */ } throw ins.error; }
        } catch (e) { falhas.push(`${f.name}: ${erroAmigavel(e)}`); }
      }
      return falhas;
    },
    async excluirAnexoVaga(a) { await removido(sb.from('vagas_anexos').delete().eq('id', a.id)); try { await sb.storage.from(BUCKET_VAGAS).remove([a.caminho]); } catch { /* idem */ } },
    async urlAnexoVaga(a, baixar) { return urlAssinada(BUCKET_VAGAS, a, baixar); },
    /* ----- Desligamentos: as regras (quem pede, quem decide, notificação) estão no banco ----- */
    async criarDeslig(d) { const r = ok(await sb.from('desligamentos').insert(d).select('id')); return r && r[0] ? r[0].id : null; },
    async decidirDeslig(id, patch) {
      const r = ok(await sb.from('desligamentos').update(patch).eq('id', id).select('id'));
      if (!r.length) throw new Error('Você não tem permissão para esta ação.');
    },
    async excluirDeslig(id) { await removido(sb.from('desligamentos').delete().eq('id', id)); }
  };
}

/* ================= estado ================= */
let api;
const estadoV10 = () => ({ papeis: [], pdis: [], pdiTopicos: [], pdiComent: [], pdiAnexos: [], fbReg: [], nineBox: [], v10Indisponivel: false, fotoUrl: {}, fotosEm: 0,
  pdiUI: { estado: 'andamento', dono: '', busca: '' }, fbUI: { visao: 'lista', busca: '', sub: '' } });
const S = {
  ...estadoV10(), ...estadoV11(),
  perfil: null, perfis: [], funcionarios: [], naturezas: [], avisos: [], analises: [],
  aba: 'avisos', carregadoEm: 0, ultimoConvite: null, painelAdmin: 'gestores', buscaFunc: '',
  fAv: { gestor: '', func: '', setor: '', natureza: '', de: '', ate: '', encerrados: false },
  fAn: { id: '', atendente: '', resumo: '', avaliacao: '', pontos: '', canal: '', de: '', ate: '', gestor: '' },
  anLimite: 200,
  lugares: [], lugaresIndisponivel: false, colabIndisponivel: false, mapa: { modo: 'lugar', sel: null },
  topicos: [], comentarios: [], anexos: [], gerIndisponivel: false, vagas: [], vagasAnexos: [], vagasIndisponivel: false, deslig: [], desligIndisponivel: false, ger: { estado: 'abertos', tema: '', autor: '', busca: '', sub: 'topicos', vstatus: 'pendente', vtipo: '', vbusca: '', dstatus: 'pendente', dbusca: '' },
  ...estadoDemNotif(), ...estadoEscala(),
  org: { visao: 'planilha', busca: '', sub: '', nivel: '', gestor: '', regime: '', modalidade: '', tipo: 'todos', sort: { col: 'nome', dir: 1 }, aberto: null, achados: null, zoom: 1, arrasto: null, rolarPara: null, foco: null, autoAjuste: true },
  visao: 'cartoes', cal: { ano: new Date().getFullYear(), mes: new Date().getMonth() }, calPend: false
};
const ui = {};
const ehAdmin = () => !!S.perfil && S.perfil.papel === 'admin';
const byNome = (a, b) => a.nome.localeCompare(b.nome, 'pt-BR');
const nomeGestor = id => { const p = S.perfis.find(x => x.id === id); return p ? p.nome : ''; };
const pessoas = () => S.funcionarios.filter(f => !f.vaga);
/* Quem lidera cada pessoa vem SEMPRE da aba Colaboradores e Organização (superior_id).
   gestor_id = perfil de acesso da pessoa que é o "superior" na organização; nunca é decidido por subsetor/nível. */
function sincronizarGestores() {
  const porFunc = new Map();
  (S.perfis || []).forEach(p => { if (p.funcionario_id != null && !porFunc.has(p.funcionario_id)) porFunc.set(p.funcionario_id, p.id); });
  const adm = ehAdmin();
  (S.funcionarios || []).forEach(f => {
    if (f.superior_id == null) { f.gestor_id = null; return; }
    if (porFunc.has(f.superior_id)) f.gestor_id = porFunc.get(f.superior_id);
    else if (adm || (S.perfil && f.superior_id === S.perfil.funcionario_id)) f.gestor_id = null;
  });
}
/* Gestor ATUAL do colaborador do aviso: acompanha quem lidera a pessoa hoje (se ela mudou de gestor, o aviso muda junto);
   se a pessoa estiver sem gestor, cai no gestor gravado no aviso. */
const gestorIdAviso = a => { const f = S.funcionarios.find(x => x.id === a.funcionario_id); return f && f.gestor_id != null ? f.gestor_id : (a.gestor_id ?? null); };
/* Quem criou o aviso. O nome fica gravado no próprio aviso, então continua aparecendo mesmo se o perfil for excluído. */
const autorAviso = a => { const n = a.criado_por_nome || '—'; return a.criado_por == null && a.criado_por_nome ? `${n} (perfil excluído)` : n; };
const nomeExibicao = f => (f && (f.apelido || nomeEnxuto(f.nome))) || '';
const meuTime = () => pessoas().filter(f => f.gestor_id === S.perfil.id);
/* Perfis vinculados (mão única): quem tem o vínculo passa a enxergar o time do outro perfil. Não é transitivo. */
const meusTimes = (p = S.perfil) => new Set(p ? [p.id, ...(S.vinculos || []).filter(v => v.perfil_id === p.id).map(v => v.vinculado_id)] : []);
const lidero = (f, p = S.perfil) => !!f && f.gestor_id != null && meusTimes(p).has(f.gestor_id);
const doMeuTime = (id, p = S.perfil) => id != null && meusTimes(p).has(id);
/* pessoa de um time vinculado (não é liderado direto): é quem libera lançamento de metas e escala por vínculo */
const porVinculo = (f, p = S.perfil) => lidero(f, p) && f.gestor_id !== p.id;

function carregarScript(src) {
  return new Promise((ok, falha) => {
    const s = document.createElement('script'); s.src = src; s.onload = ok;
    s.onerror = () => falha(new Error('Não foi possível carregar a biblioteca do Supabase. Verifique a internet.'));
    document.head.append(s);
  });
}

async function recarregar() {
  const d = await api.carregarTudo(ehAdmin());
  S.perfis = d.perfis; S.funcionarios = d.funcionarios; S.naturezas = d.naturezas; S.avisos = d.avisos; S.analises = d.analises;
  S.lugares = d.lugares || []; S.lugaresIndisponivel = !!d.lugaresIndisponivel;
  S.topicos = d.topicos || []; S.comentarios = d.comentarios || []; S.anexos = d.anexos || []; S.gerIndisponivel = !!d.gerIndisponivel;
  S.deslig = d.deslig || []; S.desligIndisponivel = !!d.desligIndisponivel;
  S.vagas = d.vagas || []; S.vagasAnexos = d.vagasAnexos || []; S.vagasIndisponivel = !!d.vagasIndisponivel;
  S.demandas = d.demandas || []; S.demOpcoes = d.demOpcoes || []; S.demAndamento = d.demAndamento || []; S.demAnexos = d.demAnexos || []; S.demIndisponivel = !!d.demIndisponivel;
  S.notifs = d.notificacoes || []; S.notifIndisponivel = !!d.notifIndisponivel;
  S.avComentarios = d.avComentarios || []; S.avAnexos = d.avAnexos || []; S.anAnexos = d.anAnexos || []; S.avExtraIndisponivel = !!d.avExtraIndisponivel;
  S.colabIndisponivel = S.funcionarios.length > 0 && !('vaga' in S.funcionarios[0]);
  sincronizarGestores();
  const ex = await api.carregarExtras();
  S.vinculos = ex.vinculos || []; S.fito = ex.fito || []; S.vincIndisponivel = !!ex.vincIndisponivel; S.fitoIndisponivel = !!ex.fitoIndisponivel;
  const v = await api.carregarV10();
  S.papeis = v.papeis || []; S.pdis = v.pdis || []; S.pdiTopicos = v.pdiTopicos || []; S.pdiComent = v.pdiComent || []; S.pdiAnexos = v.pdiAnexos || []; S.fbReg = v.fbReg || []; S.nineBox = v.nineBox || []; S.v10Indisponivel = !!v.v10Indisponivel;
  aplicarV11(await api.carregarV11());
  if (S.perfil && S.perfil.papel === 'colaborador') limparParaColaborador();
  if (S.perfil) { const eu = S.perfis.find(x => x.id === S.perfil.id); if (eu) S.perfil = { ...S.perfil, ...eu }; }
  sincronizarGestores();
  await carregarFotos();
  S.carregadoEm = Date.now();
}
async function acao(fn, okMsg) {
  try { await fn(); if (okMsg) toast(okMsg); return true; }
  catch (e) { toast(erroAmigavel(e), true); return false; }
}
async function atualizarDepois() { await recarregar(); atualizarComunicados(); atualizarMetas(); atualizarAvisos(); atualizarAnalises(); atualizarBadge(); if (typeof preencherDia === 'function') preencherDia(); if (typeof atualizarMapa === 'function') atualizarMapa(); if (typeof atualizarOrg === 'function') atualizarOrg(); atualizarGerencia(); desenharTopico(); desenharAviso(); desenharAnexosAnalise(); atualizarDemandas(); desenharDemanda(); atualizarNotificacoes(); atualizarPdi(); atualizarFeedbacks(); desenharPdiTopico(); desenharFeedback(); }

/* ================= modal ================= */
function modal({ titulo, corpo, rodape, largo }) {
  const dlg = h('dialog', { class: largo ? 'wide' : '' },
    h('div', { class: 'dlg-head' }, h('h2', { text: titulo }), h('button', { class: 'x', type: 'button', 'aria-label': 'Fechar', onclick: () => dlg.close() }, '×')),
    h('div', { class: 'dlg-body' }, corpo),
    rodape ? h('div', { class: 'dlg-foot' }, rodape) : null);
  dlg.addEventListener('close', () => dlg.remove());
  document.body.append(dlg); dlg.showModal();
  return dlg;
}

/* ================= telas de acesso ================= */
function centro(...kids) { return h('div', { class: 'center-msg' }, ...kids); }

function demoBanner() {
  if (MODO !== 'demo') return null;
  return h('div', { class: 'demo-banner' }, 'Modo demonstração: dados fictícios, guardados só neste navegador. Para usar de verdade, preencha o config.js (veja o README).',
    h('button', { type: 'button', onclick: () => { if (confirm('Restaurar os dados de exemplo?')) { api.resetarDemo(); renderLogin(); } } }, 'Restaurar exemplos'));
}

function renderLogin(msgInicial) {
  let modo = 'entrar';
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const caixa = h('div');
  const mostrarErro = m => { erro.textContent = m; erro.classList.toggle('hidden', !m); };
  const campo = (id, rotulo, attrs = {}) => h('div', { class: 'field' }, h('label', { for: id, text: rotulo }), h('input', { id, ...attrs }));

  function formEntrar() {
    const f = h('form', { novalidate: true, onsubmit: async ev => {
      ev.preventDefault(); mostrarErro('');
      const email = $('#lg-email').value, senha = $('#lg-senha').value;
      if (!email || !senha) return mostrarErro('Informe e-mail e senha.');
      const b = $('button[type=submit]', f); b.disabled = true;
      try { await api.entrar(email, senha); await entrarNoApp(); } catch (e) { mostrarErro(erroAmigavel(e)); b.disabled = false; }
    } },
      campo('lg-email', 'E-mail', { type: 'email', autocomplete: 'username', required: true }),
      campo('lg-senha', 'Senha', { type: 'password', autocomplete: 'current-password', required: true }),
      h('button', { class: 'btn primary', type: 'submit' }, 'Entrar'),
      h('div', {}, h('button', { class: 'linkbtn', type: 'button', onclick: () => { modo = 'recuperar'; desenhar(); } }, 'Esqueci minha senha')));
    return f;
  }
  function formPrimeiro() {
    const f = h('form', { novalidate: true, onsubmit: async ev => {
      ev.preventDefault(); mostrarErro('');
      const email = $('#pa-email').value, cod = $('#pa-cod').value, s1 = $('#pa-s1').value, s2 = $('#pa-s2').value;
      if (!email || !cod || !s1) return mostrarErro('Preencha todos os campos.');
      if (s1.length < 8) return mostrarErro('A senha precisa ter pelo menos 8 caracteres.');
      if (s1 !== s2) return mostrarErro('As senhas não conferem.');
      const b = $('button[type=submit]', f); b.disabled = true;
      try { await api.primeiroAcesso(email, s1, cod); await entrarNoApp(); } catch (e) { mostrarErro(erroAmigavel(e)); b.disabled = false; }
    } },
      h('p', { class: 'hint', style: 'margin:0' }, 'Use o e-mail cadastrado pelo administrador e o código de convite que ele enviou.'),
      campo('pa-email', 'E-mail', { type: 'email', autocomplete: 'username', required: true }),
      campo('pa-cod', 'Código de convite', { type: 'text', autocomplete: 'off', placeholder: 'XXXX-XXXX-XXXX', required: true }),
      campo('pa-s1', 'Crie uma senha (mínimo 8 caracteres)', { type: 'password', autocomplete: 'new-password', required: true }),
      campo('pa-s2', 'Repita a senha', { type: 'password', autocomplete: 'new-password', required: true }),
      h('button', { class: 'btn primary', type: 'submit' }, 'Criar meu acesso'));
    return f;
  }
  function formRecuperar() {
    const f = h('form', { novalidate: true, onsubmit: async ev => {
      ev.preventDefault(); mostrarErro('');
      const email = $('#rc-email').value; if (!email) return mostrarErro('Informe o e-mail.');
      try { await api.esqueciSenha(email); toast('Se o e-mail estiver cadastrado, você receberá um link para criar uma nova senha.'); modo = 'entrar'; desenhar(); }
      catch (e) { mostrarErro(erroAmigavel(e)); }
    } },
      h('p', { class: 'hint', style: 'margin:0' }, 'Enviaremos um link para você criar uma nova senha.'),
      campo('rc-email', 'E-mail', { type: 'email', autocomplete: 'username', required: true }),
      h('button', { class: 'btn primary', type: 'submit' }, 'Enviar link'),
      h('div', {}, h('button', { class: 'linkbtn', type: 'button', onclick: () => { modo = 'entrar'; desenhar(); } }, 'Voltar')));
    return f;
  }
  function desenhar() {
    mostrarErro('');
    const abas = modo === 'recuperar' ? null : h('div', { class: 'tabs2', role: 'tablist' },
      h('button', { type: 'button', role: 'tab', 'aria-selected': String(modo === 'entrar'), onclick: () => { modo = 'entrar'; desenhar(); } }, 'Entrar'),
      h('button', { type: 'button', role: 'tab', 'aria-selected': String(modo === 'primeiro'), onclick: () => { modo = 'primeiro'; desenhar(); } }, 'Primeiro acesso'));
    subst(caixa, abas, erro, modo === 'entrar' ? formEntrar() : modo === 'primeiro' ? formPrimeiro() : formRecuperar());
  }
  desenhar();
  if (msgInicial) mostrarErro(msgInicial);

  const demo = MODO === 'demo' ? h('div', { class: 'demo-box' },
    h('div', {}, 'Modo demonstração. Entre rapidamente com:'),
    api.contasDemo.map(([rot, em]) => h('button', { class: 'btn sm', type: 'button', onclick: async () => { await api.entrar(em, 'demo'); await entrarNoApp(); } }, rot)),
    h('div', { class: 'hint', style: 'margin-top:8px' }, 'Senha de todos: demo')) : null;

  $('#app').classList.remove('layout-menu'); ui.sidebar = null;
  const temaLogin = h('button', { class: 'tema-toggle-login', type: 'button', id: 'btn-tema-login', onclick: () => { alternarTema(); temaLogin.textContent = temaAtual() === 'escuro' ? 'Modo claro' : 'Modo noturno'; } }, temaAtual() === 'escuro' ? 'Modo claro' : 'Modo noturno');
  subst($('#app'), temaLogin, h('div', { class: 'login-wrap' }, h('div', { class: 'login' },
    h('div', { class: 'brand' }, h('span', { class: 'logo' }, 'CS'), 'Sucesso do Cliente'),
    h('p', { class: 'sub' }, 'Comunicação, metas e gestão do time'), caixa, demo)));
}

function renderNovaSenha() {
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const f = h('form', { novalidate: true, class: '', style: 'display:flex;flex-direction:column;gap:13px', onsubmit: async ev => {
    ev.preventDefault();
    const s1 = $('#ns1').value, s2 = $('#ns2').value;
    const m = s1.length < 8 ? 'A senha precisa ter pelo menos 8 caracteres.' : s1 !== s2 ? 'As senhas não conferem.' : '';
    erro.textContent = m; erro.classList.toggle('hidden', !m); if (m) return;
    try { await api.novaSenha(s1); toast('Senha atualizada.'); history.replaceState(null, '', location.pathname); await entrarNoApp(); }
    catch (e) { erro.textContent = erroAmigavel(e); erro.classList.remove('hidden'); }
  } },
    h('div', { class: 'field' }, h('label', { for: 'ns1', text: 'Nova senha (mínimo 8 caracteres)' }), h('input', { id: 'ns1', type: 'password', autocomplete: 'new-password' })),
    h('div', { class: 'field' }, h('label', { for: 'ns2', text: 'Repita a nova senha' }), h('input', { id: 'ns2', type: 'password', autocomplete: 'new-password' })),
    erro, h('button', { class: 'btn primary', type: 'submit' }, 'Salvar nova senha'));
  subst($('#app'), h('div', { class: 'login-wrap' }, h('div', { class: 'login' },
    h('div', { class: 'brand' }, h('span', { class: 'logo' }, 'CS'), 'Sucesso do Cliente'), h('p', { class: 'sub' }, 'Crie uma nova senha'), f)));
}

function renderSemAcesso() {
  subst($('#app'), centro(h('h2', { text: 'Sem acesso' }),
    h('p', { text: 'Seu login existe, mas ainda não está liberado no Sucesso do Cliente. Peça ao administrador para cadastrar o seu e-mail.' }),
    h('button', { class: 'btn', type: 'button', onclick: sair }, 'Sair')));
}

/* ================= entrada e saída ================= */
let timer = null;
/* o botão das mensagens do Teams abre o site em  ...#notificacoes  */
function abaDoLink() {
  try {
    const h0 = String(location.hash || '').replace(/^#/, '').toLowerCase();
    if (h0 !== 'notificacoes') return null;
    history.replaceState(null, '', location.pathname + location.search);
    return 'notificacoes';
  } catch { return null; }
}
async function entrarNoApp() {
  subst($('#app'), centro(h('span', { class: 'spinner' }), ' Carregando...'));
  try { S.perfil = await api.meuPerfil(); }
  catch (e) { subst($('#app'), centro(h('h2', { text: 'Não foi possível entrar' }), h('p', { text: erroAmigavel(e) }), h('button', { class: 'btn', onclick: sair }, 'Voltar'))); return; }
  if (!S.perfil) { renderSemAcesso(); return; }
  try { await recarregar(); }
  catch (e) { subst($('#app'), centro(h('h2', { text: 'Erro ao carregar os dados' }), h('p', { text: erroAmigavel(e) }), h('button', { class: 'btn', onclick: () => entrarNoApp() }, 'Tentar de novo'))); return; }
  S.aba = abaDoLink() || 'avisos'; render();
  if (naoLidas()) toast(naoLidas() === 1 ? 'Você tem 1 notificação não lida.' : `Você tem ${naoLidas()} notificações não lidas.`);
  clearInterval(timer); timer = setInterval(silencioso, POLL_MS);
}
async function silencioso() {
  if (!S.perfil || document.visibilityState !== 'visible' || document.querySelector('dialog[open]')) return;
  try {
    const maiorAntes = maiorNotifId();
    await recarregar(); atualizarComunicados(); atualizarMetas(); atualizarAvisos(); atualizarAnalises(); atualizarBadge(); atualizarMapa(); atualizarOrg(); atualizarGerencia(); atualizarDemandas(); atualizarNotificacoes(); atualizarPdi(); atualizarFeedbacks();
    avisarNovasNotificacoes(maiorAntes);
  } catch { /* tenta de novo no próximo ciclo */ }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && S.perfil && Date.now() - S.carregadoEm > POLL_MS) silencioso(); });

async function sair() {
  clearInterval(timer); if (S.real && apiReal) { api = apiReal; apiReal = null; }
  await api.sair();
  Object.assign(S, { ...estadoDemNotif(), ...estadoV10(), ...estadoV11(), real: null, perfil: null, perfis: [], funcionarios: [], naturezas: [], avisos: [], analises: [], lugares: [], lugaresIndisponivel: false, topicos: [], comentarios: [], anexos: [], gerIndisponivel: false, vagas: [], vagasIndisponivel: false, ger: { estado: 'abertos', tema: '', autor: '', busca: '', sub: 'topicos', vstatus: 'pendente', vtipo: '', vbusca: '' }, mapa: { modo: 'lugar', sel: null }, org: { visao: 'planilha', busca: '', sub: '', nivel: '', gestor: '', regime: '', modalidade: '', tipo: 'todos', sort: { col: 'nome', dir: 1 }, aberto: null, achados: null, zoom: 1, arrasto: null, rolarPara: null, foco: null, autoAjuste: true }, aba: 'avisos', anLimite: 200, ultimoConvite: null, buscaFunc: '', visao: 'cartoes', calPend: false,
    fAv: { gestor: '', func: '', setor: '', natureza: '', de: '', ate: '', encerrados: false },
    fAn: { id: '', atendente: '', resumo: '', avaliacao: '', pontos: '', canal: '', de: '', ate: '', gestor: '' } });
  renderLogin();
}


/* ================= SIMULAÇÃO DE PERFIS (somente administrador) =================
   O administrador "veste" o perfil de outra pessoa para conferir menus, permissões e telas.
   É somente leitura: qualquer gravação é bloqueada. Os dados continuam sendo os que o login real
   enxerga (as regras do banco seguem as do administrador); o que muda é o que a tela mostra e permite. */
const PADRAO_ESCRITA = /^(criar|editar|excluir|salvar|atualizar|decidir|concluir|anexar|vincular|marcar|limpar|novo|enviar|remover|definir|atribuir|convites|teams(Salvar|Testar)|primeiro|esqueci|nova|entrar|resetar)/;
let apiReal = null;
function apiSomenteLeitura(real) {
  return new Proxy(real, { get(t, k) {
    const v = t[k];
    if (typeof v !== 'function' || typeof k !== 'string') return v;
    if (k === 'marcarComunicadoLido') return async () => {};
    if (PADRAO_ESCRITA.test(k)) return async () => { throw new Error('Simulação: somente leitura, nada foi gravado. Saia da simulação para fazer alterações.'); };
    return v.bind(t);
  } });
}
async function iniciarSimulacao(perfil) {
  if (!S.real) { if (!ehAdmin()) return; S.real = S.perfil; apiReal = api; api = apiSomenteLeitura(apiReal); }
  S.perfil = { ...perfil };
  try { await recarregar(); } catch (e) { toast(erroAmigavel(e), true); }
  S.aba = primeiraAba(); render(); window.scrollTo(0, 0);
}
async function encerrarSimulacao() {
  if (!S.real) return;
  api = apiReal; apiReal = null; S.perfil = S.real; S.real = null;
  try { await recarregar(); } catch (e) { toast(erroAmigavel(e), true); }
  S.aba = 'avisos'; render(); window.scrollTo(0, 0);
}
function bannerSimulacao() {
  if (!S.real) return null;
  return h('div', { class: 'sim-banner', id: 'sim-banner', role: 'status' },
    h('span', {}, 'Simulando ', h('strong', { text: S.perfil.nome }), ` (${nomePapel(S.perfil.papel)}) · somente leitura`),
    h('button', { class: 'btn sm', type: 'button', id: 'sim-trocar', onclick: () => abrirSimulacao() }, 'Trocar pessoa'),
    h('button', { class: 'btn sm primary', type: 'button', id: 'sim-sair', onclick: encerrarSimulacao }, 'Sair da simulação'));
}
function abrirSimulacao() {
  const eu = S.real || S.perfil;
  const lista = h('div', { class: 'sim-lista', id: 'sim-lista' });
  const busca = h('input', { id: 'sim-busca', type: 'search', placeholder: 'Buscar pessoa ou perfil...', autocomplete: 'off', oninput: () => desenhar() });
  let dlg = null;
  const desenhar = () => {
    const t = norm(busca.value);
    const itens = S.perfis.filter(p => p.id !== eu.id && (!t || norm(p.nome).includes(t) || norm(nomePapel(p.papel)).includes(t) || norm(p.subsetor || '').includes(t))).sort(byNome);
    subst(lista, itens.length ? itens.map(p => h('button', { class: 'sim-item', type: 'button', 'data-perfil': String(p.id), onclick: async () => { dlg.close(); await iniciarSimulacao(p); } },
      h('strong', { text: p.nome }), h('small', { text: ` ${nomePapel(p.papel)}${p.subsetor ? ' · ' + p.subsetor : ''}` }))) : h('p', { class: 'hint', text: 'Ninguém encontrado.' }));
  };
  desenhar();
  dlg = modal({ titulo: 'Ver como outra pessoa', corpo: h('div', {}, h('p', { class: 'hint', text: 'Você verá o sistema com o perfil e as permissões da pessoa escolhida. É só leitura: nada é gravado.' }), busca, lista),
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar')] });
}

/* ================= estrutura principal ================= */
/* ================= ATUALIZAÇÃO 10 · base: tema, ícones, perfis de acesso, fotos, menu lateral ================= */

/* ---- modo noturno ---- */
const CHAVE_TEMA = 'gestaocs_tema';
function aplicarTema(t, salvar) {
  document.documentElement.dataset.tema = t === 'escuro' ? 'escuro' : 'claro';
  if (salvar) { try { localStorage.setItem(CHAVE_TEMA, document.documentElement.dataset.tema); } catch { /* ok */ } }
  const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', t === 'escuro' ? '#111b27' : '#2D3F54');
  document.querySelectorAll('[data-tema-rot]').forEach(el => { el.textContent = t === 'escuro' ? 'Modo claro' : 'Modo noturno'; });
  document.querySelectorAll('[data-tema-ic]').forEach(el => { el.innerHTML = t === 'escuro' ? ICONES.sol : ICONES.lua; });
}
const temaAtual = () => document.documentElement.dataset.tema === 'escuro' ? 'escuro' : 'claro';
function alternarTema() { aplicarTema(temaAtual() === 'escuro' ? 'claro' : 'escuro', true); }

/* ---- ícones do menu ---- */
const ICONES = {
  fito: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.9.7-1.5 1.1-1.5 2.2M12 17h.01"/>',
  avisos: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  analises: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  mapa: '<path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  org: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
  gerencia: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>',
  demandas: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1.5 1.5L7 5M3.5 12l1.5 1.5L7 11M3.5 18l1.5 1.5L7 17"/>',
  pdi: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
  feedbacks: '<rect x="4" y="4" width="4" height="4" rx="1"/><rect x="10" y="4" width="4" height="4" rx="1"/><rect x="16" y="4" width="4" height="4" rx="1"/><rect x="4" y="10" width="4" height="4" rx="1"/><rect x="10" y="10" width="4" height="4" rx="1"/><rect x="16" y="10" width="4" height="4" rx="1"/><rect x="4" y="16" width="4" height="4" rx="1"/><rect x="10" y="16" width="4" height="4" rx="1"/><rect x="16" y="16" width="4" height="4" rx="1"/>',
  comunicados: '<path d="M4 11v2a1 1 0 001 1h2l5 4V6L7 10H5a1 1 0 00-1 1z"/><path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>',
  metas: '<path d="M4 20h16M7 20v-8M12 20V5M17 20v-5"/>',
  escala: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M8 14h2M12 14h2M8 17h2"/>',
  notificacoes: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>',
  olho: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  admin: '<path d="M12 3l7.5 3v5.5c0 4.6-3.1 8-7.5 9.5-4.4-1.5-7.5-4.9-7.5-9.5V6z"/><path d="M9 12l2.2 2.2L15.2 10"/>',
  sair: '<path d="M9 4H5a1 1 0 00-1 1v14a1 1 0 001 1h4"/><path d="M16 8l4 4-4 4M20 12H9"/>',
  lua: '<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
};
function icone(nome, extra = '') {
  const s = document.createElementNS(NS_SVG, 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'sb-ic ' + extra);
  s.innerHTML = ICONES[nome] || '';
  return s;
}

/* ---- perfis de acesso e permissões ---- */
const PERMS_SUPERVISOR = {
  'avisos.acesso': true, 'avisos.criar': true,
  'analises.acesso': true, 'analises.criar': true, 'analises.ver': 'proprio', 'analises.excluir': false,
  'mapa.acesso': true,
  'org.acesso': true, 'org.editar': false,
  'demandas.acesso': true,
  'pdi.acesso': true, 'pdi.criar': false, 'pdi.ver_todos': false,
  'feedbacks.acesso': true, 'feedbacks.escopo': 'time', 'feedbacks.registrar': true,
  'comunicados.acesso': true, 'comunicados.criar': true, 'metas.acesso': true,
  'escala.acesso': true, 'escala.editar': true,
  'fito.acesso': true
};
const PAPEIS_PADRAO = [
  { id: -1, chave: 'admin', nome: 'Administrador', sistema: true, permissoes: {} },
  { id: -2, chave: 'supervisor', nome: 'Supervisor', sistema: true, permissoes: PERMS_SUPERVISOR },
  { id: -3, chave: 'colaborador', nome: 'Colaborador', sistema: true, permissoes: { 'mapa.acesso': true, 'comunicados.acesso': true, 'comunicados.criar': false, 'metas.acesso': true, 'escala.acesso': true, 'org.acesso': true, 'org.editar': false, 'fito.acesso': true } }
];
/* Catálogo mostrado na tela "Perfis e permissões". tipo "bool" = liga/desliga; "escopo" = lista de níveis. */
const MODULOS_PERM = [
  { id: 'avisos', nome: 'Quadro de avisos (Gestão)', itens: [
    { k: 'avisos.acesso', t: 'Acessar a aba', tipo: 'bool', acesso: true },
    { k: 'avisos.criar', t: 'Criar avisos (do próprio time)', tipo: 'bool' }] },
  { id: 'analises', nome: 'Análise de atendimentos', itens: [
    { k: 'analises.acesso', t: 'Acessar a aba', tipo: 'bool', acesso: true },
    { k: 'analises.criar', t: 'Registrar atendimentos avaliados', tipo: 'bool' },
    { k: 'analises.ver', t: 'Quais registros enxerga', tipo: 'escopo', opcoes: [['proprio', 'Só os que ela mesma registrou'], ['todos', 'Todos os registros']] },
    { k: 'analises.excluir', t: 'Excluir registros', tipo: 'bool' }] },
  { id: 'mapa', nome: 'Mapa de lugares', itens: [{ k: 'mapa.acesso', t: 'Acessar a aba', tipo: 'bool', acesso: true }] },
  { id: 'comunicados', nome: 'CS Comunica', itens: [
    { k: 'comunicados.acesso', t: 'Acessar a aba', tipo: 'bool', acesso: true },
    { k: 'comunicados.criar', t: 'Criar tópicos para o próprio time (todo o time ou pessoas específicas dele)', tipo: 'bool' },
    { k: 'comunicados.criar_amplo', t: 'Criar tópicos para todas as pessoas, para um subsetor ou para pessoas específicas de qualquer equipe (precisa de "Criar tópicos" ligado)', tipo: 'bool' }] },
  { id: 'metas', nome: 'Metas e indicadores', itens: [{ k: 'metas.acesso', t: 'Acessar a aba (consulta: vê só o que é seu e do seu time)', tipo: 'bool', acesso: true }] },
  { id: 'escala', nome: 'Escala de trabalho', itens: [
    { k: 'escala.acesso', t: 'Acessar a aba (cada pessoa vê a própria escala; o gestor vê a dos liderados)', tipo: 'bool', acesso: true },
    { k: 'escala.editar', t: 'Lançar, importar e exportar a escala dos próprios liderados', tipo: 'bool' }] },
  { id: 'fito', nome: 'Fito Responde', itens: [
    { k: 'fito.acesso', t: 'Acessar a aba (consulta)', tipo: 'bool', acesso: true },
    { k: 'fito.criar', t: 'Criar perguntas e tratativas', tipo: 'bool' },
    { k: 'fito.editar', t: 'Editar perguntas e tratativas', tipo: 'bool' },
    { k: 'fito.excluir', t: 'Excluir perguntas e tratativas', tipo: 'bool' }] },
  { id: 'org', nome: 'Colaboradores e Organização', itens: [
    { k: 'org.acesso', t: 'Acessar a aba', tipo: 'bool', acesso: true },
    { k: 'org.editar', t: 'Editar tudo (todas as colunas, vagas, fotos e organograma, de qualquer pessoa)', tipo: 'bool' },
    ...[['matricula', 'Matrícula'], ['nome', 'Nome'], ['cargo', 'Cargo'], ['subsetor', 'Subsetor'], ['nivel', 'Nível de atuação'], ['admissao', 'Admissão'], ['gestor', 'Gestor'], ['horario_trabalho', 'Horário de trabalho'], ['horario_almoco', 'Horário de almoço'], ['horario_cafe', 'Horário de café'], ['regime', 'Regime de trabalho'], ['modalidade', 'Modalidade de trabalho']]
      .map(([k, t]) => ({ k: 'org.col.' + k, t: 'Editar só a coluna: ' + t, tipo: 'bool', col: t })),
    { k: 'org.escopo_edicao', t: 'De quem pode editar as colunas marcadas', tipo: 'escopo', opcoes: [['time', 'Só dos liderados (e perfis vinculados)'], ['todos', 'De todas as pessoas']] },
    { k: 'org.incluir', t: 'Incluir colaboradores e vagas (e preencher ou duplicar vagas)', tipo: 'bool' },
    { k: 'org.excluir', t: 'Excluir colaboradores e vagas', tipo: 'bool' }] },
  { id: 'demandas', nome: 'Gestão de Demandas', itens: [{ k: 'demandas.acesso', t: 'Acessar a aba', tipo: 'bool', acesso: true }] },
  { id: 'pdi', nome: 'Plano de Desenvolvimento Individual', itens: [
    { k: 'pdi.acesso', t: 'Acessar a aba (cada pessoa vê os próprios planos)', tipo: 'bool', acesso: true },
    { k: 'pdi.criar', t: 'Criar e editar planos de outras pessoas', tipo: 'bool' },
    { k: 'pdi.ver_todos', t: 'Ver os planos de todas as pessoas', tipo: 'bool' }] },
  { id: 'feedbacks', nome: 'Avaliações e Feedbacks', itens: [
    { k: 'feedbacks.acesso', t: 'Acessar a aba', tipo: 'bool', acesso: true },
    { k: 'feedbacks.escopo', t: 'Quais pessoas enxerga', tipo: 'escopo', opcoes: [['time', 'Só os próprios liderados'], ['todos', 'Todas as pessoas do setor']] },
    { k: 'feedbacks.registrar', t: 'Registrar feedbacks, avaliações e 9 in box', tipo: 'bool' }] }
];
/* Perfis do sistema: o que o banco não define (chave ausente) cai no padrão do código; o que o administrador desligou de propósito (false) continua desligado. */
const comCafe = r => (r.chave === 'admin' || r.chave === 'colaborador') ? r : { ...r, permissoes: { 'org.col.horario_cafe': true, ...(r.permissoes || {}) } };
const papeisLista = () => {
  if (!(S.papeis && S.papeis.length)) return PAPEIS_PADRAO.map(comCafe);
  return S.papeis.map(r => { const pad = r.sistema ? PAPEIS_PADRAO.find(x => x.chave === r.chave) : null; return comCafe(pad ? { ...r, permissoes: { ...pad.permissoes, ...(r.permissoes || {}) } } : r); });
};
const papelDe = chave => papeisLista().find(r => r.chave === chave) || PAPEIS_PADRAO.find(r => r.chave === chave) || PAPEIS_PADRAO[1];
const nomePapel = chave => { const r = papeisLista().find(x => x.chave === chave); return r ? r.nome : (chave === 'admin' ? 'Administrador' : chave === 'supervisor' ? 'Supervisor' : chave); };
function permDoPerfil(p, k) { if (!p) return false; if (p.papel === 'admin') return true; return papelDe(p.papel).permissoes[k] === true; }
const pode = k => permDoPerfil(S.perfil, k);
const escopoDe = k => { if (!S.perfil) return ''; if (S.perfil.papel === 'admin') return 'todos'; return papelDe(S.perfil.papel).permissoes[k] || ''; };
const verPdiTodos = p => permDoPerfil(p, 'pdi.ver_todos');
const resumoPermissoes = r => {
  if (r.chave === 'admin') return ['Acesso total a todas as abas e ações.'];
  const out = [];
  MODULOS_PERM.forEach(m => {
    const ac = m.itens.find(i => i.acesso);
    if (ac && r.permissoes[ac.k] !== true) return;
    const cols = m.itens.filter(i => i.col && r.permissoes[i.k] === true).map(i => i.col);
    const extras = m.itens.filter(i => !i.acesso && !i.col && !(i.k === 'org.escopo_edicao' && !cols.length)).map(i => i.tipo === 'bool' ? (r.permissoes[i.k] === true ? i.t : null) : ((i.opcoes.find(o => o[0] === r.permissoes[i.k]) || [])[1] || null)).filter(Boolean);
    if (cols.length) extras.unshift('Edita as colunas ' + cols.join(', '));
    out.push(`${m.nome}${extras.length ? ': ' + extras.join('; ') : ''}`);
  });
  return out.length ? out : ['Só vê as notificações.'];
};

/* ---- datas ---- */
function tempoEmpresa(admissao) {
  if (!admissao) return '';
  const a = new Date(String(admissao).slice(0, 10) + 'T12:00:00'), hoje = new Date();
  if (isNaN(a) || a > hoje) return '';
  let meses = (hoje.getFullYear() - a.getFullYear()) * 12 + (hoje.getMonth() - a.getMonth());
  if (hoje.getDate() < a.getDate()) meses--;
  if (meses < 1) { const dias = Math.max(0, Math.floor((hoje - a) / 86400000)); return plural(dias, 'dia', 'dias'); }
  const an = Math.floor(meses / 12), me = meses % 12;
  return [an ? plural(an, 'ano', 'anos') : null, me ? plural(me, 'mês', 'meses') : null].filter(Boolean).join(' e ');
}
const somaMeses = (iso, n) => { const d = new Date(iso + 'T12:00:00'); const dia = d.getDate(); d.setMonth(d.getMonth() + n); if (d.getDate() !== dia) d.setDate(0); return isoDe(d.getFullYear(), d.getMonth(), d.getDate()); };
const MESES_JORNADA = { mensal: 1, trimestral: 3, semestral: 6, anual: 12 };
const rotuloJornada = j => (JORNADAS.find(x => x[0] === j) || [j, j])[1];
const cicloAtual = () => { const d = new Date(); return `${d.getFullYear()}-S${d.getMonth() < 6 ? 1 : 2}`; };

/* ---- foto do colaborador ---- */
const urlFoto = f => (f && f.foto_path && S.fotoUrl[f.foto_path]) || null;
async function carregarFotos() {
  const caminhos = [...new Set(S.funcionarios.map(f => f.foto_path).filter(Boolean))];
  if (!caminhos.length) { S.fotoUrl = {}; return; }
  const faltam = caminhos.some(c => !S.fotoUrl[c]), velho = Date.now() - S.fotosEm > 45 * 60 * 1000;
  if (!faltam && !velho) return;
  try { S.fotoUrl = await api.urlsFotos(caminhos); S.fotosEm = Date.now(); } catch { /* sem foto: fica a silhueta */ }
}
function avatar(f, tam = 40) {
  const url = urlFoto(f);
  return h('span', { class: 'avatar', style: `--av:${tam}px`, 'aria-hidden': 'true' }, url ? h('img', { src: url, alt: '', loading: 'lazy' }) : avatarOrg());
}
async function reduzirImagem(arquivo, lado = 420) {
  if (!/^image\/(jpeg|png|webp)$/.test(arquivo.type)) throw new Error('Use uma imagem JPG, PNG ou WebP.');
  if (arquivo.size > 20 * 1024 * 1024) throw new Error('A imagem é grande demais (máximo 20 MB).');
  let bmp; try { bmp = await createImageBitmap(arquivo); } catch { throw new Error('Não foi possível abrir essa imagem.'); }
  const menor = Math.min(bmp.width, bmp.height), sx = (bmp.width - menor) / 2, sy = (bmp.height - menor) / 2;
  const cv = document.createElement('canvas'); cv.width = cv.height = Math.min(lado, menor);
  cv.getContext('2d').drawImage(bmp, sx, sy, menor, menor, 0, 0, cv.width, cv.height);
  if (bmp.close) bmp.close();
  return new Promise((ok, falha) => cv.toBlob(b => b ? ok(b) : falha(new Error('Não foi possível processar a imagem.')), 'image/jpeg', 0.86));
}
function escolherFoto(f) {
  const input = h('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp', class: 'sr-only', tabindex: '-1', 'aria-hidden': 'true' });
  input.addEventListener('change', async () => {
    const arq = input.files && input.files[0]; input.remove(); if (!arq) return;
    const ok = await acao(async () => { const blob = await reduzirImagem(arq); await api.enviarFoto(f.id, blob); await atualizarDepois(); }, 'Foto atualizada.');
    if (ok) desenharFicha();
  });
  document.body.append(input); input.click();
}
async function removerFotoColab(f) {
  if (!confirm(`Remover a foto de ${f.nome}?`)) return;
  if (await acao(async () => { await api.removerFoto(f.id); await atualizarDepois(); }, 'Foto removida.')) desenharFicha();
}

/* ---- menu lateral ---- */
const ABAS = [
  { id: 'avisos', rot: 'Quadro de avisos (Gestão)', ic: 'avisos', ok: () => pode('avisos.acesso') },
  { id: 'analises', rot: 'Análise de atendimentos', ic: 'analises', ok: () => pode('analises.acesso') },
  { id: 'mapa', rot: 'Mapa de lugares', ic: 'mapa', ok: () => pode('mapa.acesso') },
  { id: 'comunicados', rot: 'CS Comunica', ic: 'comunicados', ok: () => pode('comunicados.acesso') },
  { id: 'fito', rot: 'Fito Responde', ic: 'fito', ok: () => pode('fito.acesso') },
  { id: 'metas', rot: 'Metas e indicadores', ic: 'metas', ok: () => pode('metas.acesso') },
  { id: 'escala', rot: 'Escala de trabalho', ic: 'escala', ok: () => pode('escala.acesso') },
  { id: 'org', rot: 'Colaboradores e Organização', ic: 'org', ok: () => pode('org.acesso') },
  { id: 'gerencia', rot: 'Gerência & Coordenação', ic: 'gerencia', ok: () => ehAdmin() },
  { id: 'demandas', rot: 'Gestão de Demandas', ic: 'demandas', ok: () => pode('demandas.acesso') },
  { id: 'pdi', rot: 'Plano de Desenvolvimento Individual', ic: 'pdi', ok: () => pode('pdi.acesso') },
  { id: 'feedbacks', rot: 'Avaliações e Feedbacks', ic: 'feedbacks', ok: () => pode('feedbacks.acesso') },
  { id: 'notificacoes', rot: 'Notificações', ic: 'notificacoes', ok: () => true }
];
const abaPermitida = id => { const a = ABAS.find(x => x.id === id); return !!a && a.ok(); };
const primeiraAba = () => (S.perfil && S.perfil.papel === 'colaborador' && abaPermitida('comunicados') ? 'comunicados' : (ABAS.find(a => a.ok()) || ABAS[ABAS.length - 1]).id);
const chaveMenu = () => `${S.perfil.id}|${S.perfil.papel}|${JSON.stringify(papelDe(S.perfil.papel).permissoes)}`;
function fecharMenu() { if (ui.sidebar) ui.sidebar.classList.remove('aberto'); if (ui.sbFundo) ui.sbFundo.classList.remove('aberto'); }
function construirMenu() {
  const p = S.perfil;
  ui.badge = h('span', { class: 'badge-n hidden', title: 'Avisos aguardando aprovação' });
  ui.badgeNotif = h('span', { class: 'badge-n hidden', id: 'badge-notif', title: 'Notificações não lidas' });
  ui.abaBtns = {};
  const aba = a => {
    const b = h('button', { class: 'sb-tab', type: 'button', role: 'tab', id: 'tab-' + a.id, title: a.rot, 'aria-selected': String(S.aba === a.id),
      onclick: () => { S.aba = a.id; fecharMenu(); render(); window.scrollTo(0, 0); } },
      icone(a.ic), h('span', { class: 'sb-rot', text: a.rot }), a.id === 'avisos' && ehAdmin() ? ui.badge : a.id === 'notificacoes' ? ui.badgeNotif : null);
    ui.abaBtns[a.id] = b; return b;
  };
  const rodapeBtn = (id, ic, rot, fn, extra) => h('button', { class: 'sb-tab', type: 'button', id, title: rot, onclick: e => { fn(e); if (e.currentTarget && e.currentTarget.blur) e.currentTarget.blur(); } }, icone(ic, extra), h('span', { class: 'sb-rot', text: rot }));
  const temaBtn = h('button', { class: 'sb-tab', type: 'button', id: 'btn-tema', title: 'Alternar entre modo claro e noturno', onclick: e => { alternarTema(); e.currentTarget.blur(); } },
    h('span', { 'data-tema-ic': '', style: 'display:contents' }), h('span', { class: 'sb-rot', 'data-tema-rot': '' }));
  const icTema = icone('lua'); icTema.setAttribute('data-tema-ic', ''); temaBtn.replaceChild(icTema, temaBtn.firstChild);
  const iniciais = String(p.nome || '?').trim().split(/\s+/).slice(0, 2).map(x => x[0]).join('').toUpperCase();
  ui.sidebar = h('aside', { class: 'sidebar', id: 'sidebar', 'aria-label': 'Menu principal' },
    h('div', { class: 'sb-brand' }, h('span', { class: 'sb-mark', 'aria-hidden': 'true' }, 'CS'),
      h('span', { class: 'sb-marca' }, h('img', { class: 'brand-logo', src: LOGO_FIT, alt: 'FIT Energia', width: '134', height: '40' }), h('span', { class: 'brand-sep', 'aria-hidden': 'true' }), h('span', { class: 'brand-nome', text: 'Sucesso do Cliente' }))),
    h('nav', { class: 'sb-nav', role: 'tablist', 'aria-orientation': 'vertical' }, ABAS.filter(a => a.ok()).map(aba)),
    h('div', { class: 'sb-foot' },
      ehAdmin() ? rodapeBtn('btn-admin', 'admin', 'Administração', () => { fecharMenu(); abrirAdmin(); }) : null,
      ehAdmin() && !S.real ? rodapeBtn('btn-simular', 'olho', 'Ver como...', () => { fecharMenu(); abrirSimulacao(); }) : null,
      temaBtn,
      h('div', { class: 'sb-user' }, h('span', { class: 'sb-eu', 'aria-hidden': 'true', text: iniciais }), h('div', { class: 'who' }, h('strong', { text: p.nome }), h('small', { text: nomePapel(p.papel) }))),
      rodapeBtn('btn-sair', 'sair', 'Sair', sair)));
  ui.sbBurger = h('button', { class: 'sb-burger', type: 'button', 'aria-label': 'Abrir o menu', 'aria-controls': 'sidebar', onclick: () => { ui.sidebar.classList.add('aberto'); ui.sbFundo.classList.add('aberto'); } }, icone('menu'));
  ui.sbFundo = h('div', { class: 'sb-fundo', onclick: fecharMenu });
  ui.menuChave = chaveMenu();
  aplicarTema(temaAtual());
  return [ui.sidebar, ui.sbBurger, ui.sbFundo];
}
function atualizarMenu() {
  if (!ui.abaBtns) return;
  Object.entries(ui.abaBtns).forEach(([id, b]) => b.setAttribute('aria-selected', String(S.aba === id)));
}
function viewAtual() {
  switch (S.aba) {
    case 'avisos': return viewAvisos();
    case 'analises': return viewAnalises();
    case 'mapa': return viewMapa();
    case 'comunicados': return viewComunicados();
    case 'metas': return viewMetas();
    case 'fito': return viewFito();
    case 'escala': return viewEscala();
    case 'gerencia': return viewGerencia();
    case 'demandas': return viewDemandas();
    case 'pdi': return viewPdi();
    case 'feedbacks': return viewFeedbacks();
    case 'notificacoes': return viewNotificacoes();
    default: return viewOrg();
  }
}
const ABAS_LARGAS = ['fito', 'org', 'demandas', 'analises', 'feedbacks', 'metas', 'escala'];

function render() {
  if (!abaPermitida(S.aba)) S.aba = primeiraAba();
  const app = $('#app');
  const main = h('main', { class: ABAS_LARGAS.includes(S.aba) ? 'largo' : '' }, bannerSimulacao(), viewAtual(), h('footer', { class: 'rodape', id: 'rodape-versao', text: `Sucesso do Cliente · versão ${VERSAO}` }));
  const reaproveita = ui.sidebar && app.contains(ui.sidebar) && ui.menuChave === chaveMenu();
  if (reaproveita) {
    atualizarMenu();
    const antigo = app.querySelector(':scope > main'); if (antigo) antigo.replaceWith(main); else app.append(main);
  } else {
    app.classList.add('layout-menu');
    subst(app, demoBanner(), construirMenu(), main);
  }
  aplicarTema(temaAtual());
  atualizarBadge();
  atualizarAvisos(); atualizarAnalises(); atualizarMapa(); atualizarOrg(true); atualizarGerencia(); atualizarDemandas(); atualizarNotificacoes(); atualizarPdi(); atualizarFeedbacks(); atualizarComunicados(); atualizarMetas();
  const abaAtiva = ui.abaBtns && ui.abaBtns[S.aba]; if (abaAtiva && abaAtiva.scrollIntoView) abaAtiva.scrollIntoView({ block: 'nearest' });
}

function pendentesN() { return ehAdmin() ? S.avisos.filter(a => a.status === 'pendente').length : 0; }
function atualizarBadge() {
  if (!ui.badge) return; const n = pendentesN();
  ui.badge.textContent = n; ui.badge.classList.toggle('hidden', n === 0);
  if (ui.badgeNotif) { const k = naoLidas(); ui.badgeNotif.textContent = k; ui.badgeNotif.classList.toggle('hidden', k === 0); }
}

/* ================= QUADRO DE AVISOS ================= */
function funcionariosPermitidos() {
  const p = S.perfil;
  if (p.papel === 'admin') return pessoas().sort(byNome);
  return pessoas().filter(f => f.gestor_id === p.id || f.id === p.funcionario_id).sort(byNome);
}
function podeEditarAviso(a) {
  const p = S.perfil; if (p.papel === 'admin') return true;
  return a.criado_por === p.id;
}
function podeExcluirAviso(a) {
  const p = S.perfil; if (p.papel === 'admin') return true;
  return a.gestor_id === p.id && distinct(a.funcionario_id, p.funcionario_id);
}

function viewAvisos() {
  const f = S.fAv, cal = S.visao === 'calendario';
  const setores = [...new Set(pessoas().map(x => x.subsetor).filter(Boolean).concat(S.avisos.map(a => a.setor).filter(Boolean)))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const selGestor = h('select', { id: 'fav-gestor', onchange: e => { f.gestor = e.target.value; atualizarAvisos(); } },
    h('option', { value: '' }, 'Todos'), S.perfis.slice().sort(byNome).map(p => h('option', { value: String(p.id) }, p.nome)), h('option', { value: 'none' }, 'Sem gestor definido'));
  selGestor.value = f.gestor;
  const selSetor = h('select', { id: 'fav-setor', onchange: e => { f.setor = e.target.value; atualizarAvisos(); } },
    h('option', { value: '' }, 'Todos'), setores.map(s => h('option', { value: s }, s)));
  selSetor.value = f.setor;
  const nats = [...new Set(S.naturezas.map(n => n.nome).concat(S.avisos.map(a => a.natureza)).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const selNat = h('select', { id: 'fav-natureza', onchange: e => { f.natureza = e.target.value; atualizarAvisos(); } }, h('option', { value: '' }, 'Todas'), nats.map(n => h('option', { value: n }, n)));
  selNat.value = f.natureza || '';
  const limpar = () => { Object.assign(f, { gestor: '', func: '', setor: '', natureza: '', de: '', ate: '', encerrados: false }); S.calPend = false; render(); };
  const alternar = v => () => { if (S.visao !== v) { S.visao = v; render(); } };

  ui.pend = h('div', { id: 'avisos-pend' });
  ui.lista = h('div', { id: 'avisos-lista' });
  return h('div', {},
    h('div', { class: 'page-head' },
      h('div', {}, h('h1', { text: 'Quadro de avisos (Gestão)' }), h('p', { text: ehAdmin() ? 'Aprove os avisos enviados pelos supervisores e acompanhe a rotina do setor.' : 'Ausências, férias, atestados e outras informações que afetam a rotina do setor.' })),
      h('div', { class: 'head-acoes' },
        h('div', { class: 'seg seg-btn', role: 'group', 'aria-label': 'Forma de visualizar' },
          h('button', { type: 'button', id: 'vis-cartoes', 'aria-pressed': String(!cal), onclick: alternar('cartoes') }, 'Cartões'),
          h('button', { type: 'button', id: 'vis-calendario', 'aria-pressed': String(cal), onclick: alternar('calendario') }, 'Calendário')),
        pode('avisos.criar') ? h('button', { class: 'btn primary', id: 'btn-novo-aviso', onclick: abrirNovoAviso }, '+ Novo aviso') : null)),
    ui.pend,
    h('div', { class: 'card panel' },
      h('div', { class: 'filters' },
        h('div', { class: 'field' }, h('label', { for: 'fav-gestor', text: 'Gestor' }), selGestor),
        h('div', { class: 'field' }, h('label', { for: 'fav-func', text: 'Funcionário' }),
          h('input', { id: 'fav-func', type: 'search', list: 'dl-func', placeholder: 'Digite o nome', autocomplete: 'off', value: f.func, oninput: e => { f.func = e.target.value; atualizarAvisos(); } }),
          h('datalist', { id: 'dl-func' }, pessoas().sort(byNome).map(x => h('option', { value: x.nome })))),
        h('div', { class: 'field' }, h('label', { for: 'fav-setor', text: 'Setor' }), selSetor),
        h('div', { class: 'field' }, h('label', { for: 'fav-natureza', text: 'Natureza do aviso' }), selNat),
        cal ? null : h('div', { class: 'field' }, h('label', { for: 'fav-de', text: 'Data (de)' }), h('input', { id: 'fav-de', type: 'date', value: f.de, onchange: e => { f.de = e.target.value; atualizarAvisos(); } })),
        cal ? null : h('div', { class: 'field' }, h('label', { for: 'fav-ate', text: 'Data (até)' }), h('input', { id: 'fav-ate', type: 'date', value: f.ate, onchange: e => { f.ate = e.target.value; atualizarAvisos(); } }))),
      h('div', { class: 'filters-foot' },
        cal
          ? h('label', { class: 'check' }, h('input', { id: 'fav-calpend', type: 'checkbox', checked: S.calPend, onchange: e => { S.calPend = e.target.checked; atualizarAvisos(); } }), ehAdmin() ? 'Incluir avisos aguardando aprovação' : 'Incluir os meus avisos em análise')
          : h('label', { class: 'check' }, h('input', { id: 'fav-enc', type: 'checkbox', checked: f.encerrados, onchange: e => { f.encerrados = e.target.checked; atualizarAvisos(); } }), 'Incluir avisos já encerrados'),
        cal ? null : h('span', { class: 'hint' }, 'Com só a primeira data preenchida, mostra os avisos daquele dia.'),
        h('button', { class: 'linkbtn', type: 'button', onclick: limpar }, 'Limpar filtros'))),
    ui.lista);
}

function passaFiltroAviso(a, f) {
  if (f.gestor) { if (f.gestor === 'none') { if (gestorIdAviso(a) != null) return false; } else if (String(gestorIdAviso(a)) !== f.gestor) return false; }
  if (f.func && !norm(a.funcionario_nome).includes(norm(f.func))) return false;
  if (f.setor && (a.setor || '') !== f.setor) return false;
  if (f.natureza && a.natureza !== f.natureza) return false;
  if (f.de || f.ate) {
    const ini = f.de || '0000-01-01', fim = f.ate || f.de;
    if (!(a.data_inicio <= fim && a.data_fim >= ini)) return false;
  }
  return true;
}

function cardAviso(a, { decidir = false } = {}) {
  const cor = corNatureza(a.natureza);
  const gestor = nomeGestor(gestorIdAviso(a)) || 'Sem gestor definido';
  const unico = a.data_inicio === a.data_fim;
  const quando = unico ? `${diaSemana(a.data_inicio)}, ${fmtData(a.data_inicio)}` : `${fmtCurta(a.data_inicio)} a ${fmtData(a.data_fim)}`;
  const acoes = [];
  if (decidir) {
    acoes.push(h('button', { class: 'btn sm ok', 'data-acao': 'aprovar', onclick: () => acao(async () => { await api.decidirAviso(a.id, 'aprovado'); await atualizarDepois(); }, 'Aviso aprovado e publicado.') }, 'Aprovar'));
    acoes.push(h('button', { class: 'btn sm danger', 'data-acao': 'recusar', onclick: () => {
      const motivo = prompt('Motivo da recusa (opcional). O supervisor poderá ver:'); if (motivo === null) return;
      acao(async () => { await api.decidirAviso(a.id, 'recusado', motivo.trim()); await atualizarDepois(); }, 'Aviso recusado.');
    } }, 'Recusar'));
  }
  if (participaAviso(a)) {
    const nCom = S.avComentarios.filter(c => c.aviso_id === a.id).length, nAx = S.avAnexos.filter(x => x.aviso_id === a.id).length;
    acoes.push(h('button', { class: 'btn sm', 'data-acao': 'comentarios', title: 'Comentários e anexos deste aviso', onclick: () => abrirAviso(a.id) }, `Comentários${nCom ? ` (${nCom})` : ''}${nAx ? ` 📎${nAx}` : ''}`));
  }
  if (ehAdmin() && gestorIdAviso(a) == null) acoes.push(h('button', { class: 'btn sm', 'data-acao': 'vincular-gestor', onclick: () => abrirVincularAviso(a) }, 'Vincular gestor'));
  if (podeEditarAviso(a)) acoes.push(h('button', { class: 'btn sm', 'data-acao': 'editar', onclick: () => abrirFormAviso(a) }, 'Editar'));
  if (podeExcluirAviso(a)) acoes.push(h('button', { class: 'btn sm danger', 'data-acao': 'excluir', onclick: () => {
    if (!confirm(`Excluir o aviso de ${a.funcionario_nome} (${a.natureza}, ${quando})?`)) return;
    acao(async () => { await api.excluirAviso(a.id); await atualizarDepois(); }, 'Aviso excluído.');
  } }, 'Excluir'));
  return h('article', { class: 'aviso' + (a.status === 'pendente' ? ' pend' : ''), style: `--cor:${cor}`, 'data-id': a.id },
    h('div', { class: 'topo' }, h('h3', { text: a.funcionario_nome }), h('span', { class: 'tag', text: a.natureza })),
    h('div', { class: 'meta' }, [a.setor, 'Gestor atual: ' + gestor].filter(Boolean).join(' · ')),
    h('div', { class: 'when' }, h('span', { text: quando }), unico ? null : h('small', { text: `${diasEntre(a.data_inicio, a.data_fim)} dias` }),
      h('span', { class: 'chip ' + (diaInteiro(a) ? 'dia-todo' : 'horario'), 'data-horario': diaInteiro(a) ? 'dia' : 'periodo', text: textoHorario(a) }),
      a.status !== 'aprovado' ? h('span', { class: 'chip ' + a.status, text: a.status === 'pendente' ? 'Aguardando aprovação' : 'Recusado' }) : null,
      ehAdmin() && gestorIdAviso(a) == null && a.status === 'pendente' ? h('span', { class: 'chip recusado', 'data-sem-gestor': '1', text: 'Sem gestor' }) : null),
    a.observacao ? h('div', { class: 'obs', text: a.observacao }) : null,
    a.status === 'pendente' ? avisoSobreposicao(a) : null,
    a.status === 'recusado' && a.motivo_recusa ? h('div', { class: 'motivo', text: 'Motivo: ' + a.motivo_recusa }) : null,
    h('div', { class: 'foot' }, h('span', { 'data-criador': '1', text: `Criado por ${autorAviso(a)} em ${fmtDataHora(a.criado_em)}` }), acoes.length ? h('span', { class: 'acoes' }, acoes) : null));
}
function secao(titulo, n, cls = '') { return h('div', { class: 'section ' + cls }, h('h2', { text: titulo }), h('span', { class: 'count', text: n })); }

function atualizarAvisos() {
  if (!ui.lista || !ui.pend || !document.body.contains(ui.lista)) return;
  const f = S.fAv, hoje = hojeISO();
  /* pendências / meus envios (não dependem dos filtros) */
  const pend = [];
  if (ehAdmin()) {
    const pe = S.avisos.filter(a => a.status === 'pendente').sort((a, b) => a.criado_em.localeCompare(b.criado_em));
    const rec = S.avisos.filter(a => a.status === 'recusado');
    if (pe.length) pend.push(secao('Aguardando a sua aprovação', pe.length, 'warn'), h('div', { class: 'grid', id: 'grid-pend' }, pe.map(a => cardAviso(a, { decidir: true }))));
    if (rec.length) pend.push(h('details', { style: 'margin-top:14px' }, h('summary', { text: `Avisos recusados (${rec.length})` }), h('div', { class: 'grid', style: 'margin-top:10px' }, rec.map(a => cardAviso(a)))));
  } else {
    const meus = S.avisos.filter(a => a.criado_por === S.perfil.id && a.status !== 'aprovado').sort((a, b) => b.criado_em.localeCompare(a.criado_em));
    if (meus.length) pend.push(secao('Meus envios em análise ou recusados', meus.length, 'warn'), h('div', { class: 'grid', id: 'grid-meus' }, meus.map(a => cardAviso(a))));
  }
  subst(ui.pend, ...pend);

  if (S.visao === 'calendario') { subst(ui.lista, calendario()); return; }
  /* quadro geral: só aprovados */
  const base = S.avisos.filter(a => a.status === 'aprovado' && passaFiltroAviso(a, f));
  const blocos = [];
  const lista = arr => h('div', { class: 'grid' }, arr.map(a => cardAviso(a)));
  if (f.de || f.ate) {
    const arr = base.slice().sort((a, b) => a.data_inicio.localeCompare(b.data_inicio) || a.funcionario_nome.localeCompare(b.funcionario_nome, 'pt-BR'));
    blocos.push(secao('Resultado do filtro', arr.length), arr.length ? lista(arr) : h('div', { class: 'empty', text: 'Nenhum aviso nesse período com os filtros escolhidos.' }));
  } else {
    const vig = base.filter(a => a.data_inicio <= hoje && a.data_fim >= hoje).sort((a, b) => a.data_fim.localeCompare(b.data_fim) || a.funcionario_nome.localeCompare(b.funcionario_nome, 'pt-BR'));
    const prox = base.filter(a => a.data_inicio > hoje).sort((a, b) => a.data_inicio.localeCompare(b.data_inicio));
    const enc = base.filter(a => a.data_fim < hoje).sort((a, b) => b.data_fim.localeCompare(a.data_fim));
    blocos.push(secao('Hoje', vig.length), vig.length ? lista(vig) : h('div', { class: 'empty', text: 'Nenhum aviso vigente hoje.' }));
    blocos.push(secao('Próximos dias', prox.length), prox.length ? lista(prox) : h('div', { class: 'empty', text: 'Nenhum aviso para os próximos dias.' }));
    if (f.encerrados) blocos.push(secao('Encerrados', enc.length), enc.length ? lista(enc) : h('div', { class: 'empty', text: 'Nenhum aviso encerrado.' }));
  }
  subst(ui.lista, ...blocos);
}

function abrirNovoAviso() { abrirFormAviso(null); }
function abrirFormAviso(existente) {
  const editando = !!existente;
  const permitidos = funcionariosPermitidos();
  const p = S.perfil;
  if (!editando && !permitidos.length) { toast('Você ainda não tem funcionários no seu time. Peça ao administrador para vinculá-los.', true); return; }
  const rot = f => (p.papel !== 'admin' && f.id === p.funcionario_id) ? `${f.nome} (eu)` : f.nome;
  let opts;
  if (p.papel === 'admin') {
    const grupos = {}; permitidos.forEach(f => (grupos[f.subsetor || 'Sem setor'] ||= []).push(f));
    opts = Object.keys(grupos).sort((a, b) => a.localeCompare(b, 'pt-BR')).map(g => h('optgroup', { label: g }, grupos[g].map(f => h('option', { value: f.id }, rot(f)))));
  } else {
    const ordenados = permitidos.slice().sort((a, b) => (b.id === p.funcionario_id) - (a.id === p.funcionario_id) || a.nome.localeCompare(b.nome, 'pt-BR'));
    opts = ordenados.map(f => h('option', { value: f.id }, rot(f)));
  }
  if (editando && p.papel !== 'admin' && existente.funcionario_id != null && !permitidos.some(f => f.id === existente.funcionario_id)) {
    opts = [h('option', { value: existente.funcionario_id }, `${existente.funcionario_nome} (atual)`), ...opts];
  }
  const selFunc = h('select', { id: 'na-func', required: true }, h('option', { value: '' }, 'Selecione...'), opts);
  if (editando && existente.funcionario_id != null) selFunc.value = String(existente.funcionario_id);
  const selNat = h('select', { id: 'na-nat', required: true }, h('option', { value: '' }, 'Selecione...'), S.naturezas.slice().sort((a, b) => a.ordem - b.ordem || a.nome.localeCompare(b.nome, 'pt-BR')).map(n => h('option', { value: n.nome }, n.nome)));
  if (editando) {
    if (![...selNat.options].some(o => o.value === existente.natureza)) selNat.append(h('option', { value: existente.natureza }, `${existente.natureza} (atual)`));
    selNat.value = existente.natureza;
  }
  const hoje = hojeISO();
  const multiInicial = editando && existente.data_inicio !== existente.data_fim;
  const dIni = h('input', { id: 'na-ini', type: 'date', required: true, value: editando ? existente.data_inicio : hoje });
  const dFim = h('input', { id: 'na-fim', type: 'date', value: editando ? existente.data_fim : hoje, required: multiInicial });
  const boxFim = h('div', { class: 'field' + (multiInicial ? '' : ' hidden'), id: 'na-fim-box' }, h('label', { for: 'na-fim', text: 'Data final' }), dFim);
  const lblIni = h('label', { for: 'na-ini', text: multiInicial ? 'Data inicial' : 'Data' });
  const radio = (v, rot_, marcado) => h('label', {}, h('input', { type: 'radio', name: 'na-tipo', value: v, checked: marcado, onchange: () => {
    const multi = v === 'multi'; boxFim.classList.toggle('hidden', !multi); lblIni.textContent = multi ? 'Data inicial' : 'Data';
    dFim.required = multi; if (multi && dFim.value < dIni.value) dFim.value = dIni.value;
  } }), rot_);
  const obs = h('textarea', { id: 'na-obs', maxlength: '1000', value: editando ? (existente.observacao || '') : '', placeholder: 'Opcional: detalhes que o time precisa saber (horário de saída, retorno, cobertura...)' });
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const chkDia = h('input', { id: 'na-dia', type: 'checkbox', checked: editando ? diaInteiro(existente) : true });
  const hIni = h('input', { id: 'na-hini', type: 'time', value: editando && !diaInteiro(existente) ? hhmm(existente.hora_inicio) : '' });
  const hFim = h('input', { id: 'na-hfim', type: 'time', value: editando && !diaInteiro(existente) ? hhmm(existente.hora_fim) : '' });
  const boxHoras = h('div', { class: 'field span-all' + (chkDia.checked ? ' hidden' : ''), id: 'na-horas-box' },
    h('div', { class: 'form-grid' }, h('div', { class: 'field' }, h('label', { for: 'na-hini', text: 'Das' }), hIni), h('div', { class: 'field' }, h('label', { for: 'na-hfim', text: 'Até' }), hFim)),
    h('small', { text: 'Informe de que hora até que hora o aviso vale (em cada dia do período).' }));
  chkDia.addEventListener('change', () => { boxHoras.classList.toggle('hidden', chkDia.checked); hIni.required = hFim.required = !chkDia.checked; });
  hIni.required = hFim.required = !chkDia.checked;
  const adm = ehAdmin();
  const arqsAv = editando ? null : seletorArquivos('Anexar arquivos');
  const form = h('form', { id: 'form-aviso', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    const multi = $('input[name=na-tipo]:checked', form).value === 'multi';
    const d = { funcionario_id: Number(selFunc.value), natureza: selNat.value, data_inicio: dIni.value, data_fim: multi ? dFim.value : dIni.value, observacao: obs.value.trim(), dia_inteiro: chkDia.checked, hora_inicio: chkDia.checked ? null : (hIni.value || null), hora_fim: chkDia.checked ? null : (hFim.value || null) };
    const m = !selFunc.value ? 'Escolha o funcionário.' : !d.natureza ? 'Escolha a natureza do aviso.' : !d.data_inicio ? 'Informe a data.' : !d.data_fim ? 'Informe a data final.' : d.data_fim < d.data_inicio ? 'A data final não pode ser anterior à inicial.' : (!d.dia_inteiro && !d.hora_inicio) ? 'Informe a hora inicial ou marque "Dia inteiro".' : (!d.dia_inteiro && !d.hora_fim) ? 'Informe a hora final.' : (!d.dia_inteiro && d.hora_fim <= d.hora_inicio) ? 'A hora final precisa ser depois da inicial.' : '';
    if (m) { erro.textContent = m; erro.classList.remove('hidden'); return; }
    const btn = $('#na-enviar'); btn.disabled = true;
    const voltaParaAprovacao = editando && !adm;
    const msgOk = editando ? (adm ? 'Aviso atualizado.' : 'Aviso atualizado e enviado para a aprovação do administrador.') : (adm ? 'Aviso publicado no quadro.' : 'Aviso enviado para a aprovação do administrador.');
    let res = null;
    const ok = await acao(async () => { if (editando) await api.editarAviso(existente.id, d); else res = await api.criarAviso(d, arqsAv.arquivos()); await atualizarDepois(); }, msgOk);
    if (ok && res && res.falhas && res.falhas.length) toast('Aviso criado, mas alguns anexos falharam: ' + res.falhas.join(' · '), true);
    if (ok) dlg.close(); else btn.disabled = false;
  } },
    h('div', { class: 'form-grid' },
      editando && !adm && existente.status !== 'pendente'
        ? h('div', { class: 'dia-aviso multi span-all', id: 'aviso-reenvio', text: existente.status === 'aprovado' ? 'Este aviso já está publicado. Ao salvar, ele volta para a aprovação do administrador e sai do quadro até ser aprovado de novo.' : 'Ao salvar, o aviso será reenviado para a aprovação do administrador.' })
        : null,
      h('div', { class: 'field span-all' }, h('label', { for: 'na-func', text: 'Funcionário' }), selFunc,
        adm ? null : h('small', { text: 'Você pode criar avisos para o seu time e para você mesmo.' })),
      h('div', { class: 'field' }, h('label', { for: 'na-nat', text: 'Natureza do aviso' }), selNat),
      h('div', { class: 'field' }, h('label', { text: 'Período' }), h('div', { class: 'seg', role: 'radiogroup' }, radio('uno', 'Um único dia', !multiInicial), radio('multi', 'Mais de um dia', multiInicial))),
      h('div', { class: 'field' }, lblIni, dIni), boxFim,
      h('div', { class: 'field span-all' }, h('label', { class: 'check', for: 'na-dia' }, chkDia, 'Dia inteiro'), h('small', { text: 'Desmarque se o aviso vale só para parte do dia e informe o horário.' })),
      boxHoras,
      h('div', { class: 'field span-all' }, h('label', { for: 'na-obs', text: 'Observações' }), obs, h('small', { text: 'Não registre diagnóstico, CID ou outros dados de saúde. Informe apenas o que o time precisa saber para se organizar.' })),
      editando ? null : h('div', { class: 'field span-all' }, h('label', { text: 'Anexos (opcional)' }), arqsAv.el), erro));
  const dlg = modal({ titulo: editando ? 'Editar aviso' : 'Novo aviso', corpo: form,
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', id: 'na-enviar', type: 'submit', form: 'form-aviso' }, editando ? (adm || existente.status === 'pendente' ? 'Salvar alterações' : 'Salvar e enviar para aprovação') : (adm ? 'Publicar aviso' : 'Enviar para aprovação'))] });
}

/* ================= CALENDÁRIO ================= */
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const DIAS_SEM = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const isoDe = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
function somaDias(iso, n) { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return isoDe(d.getFullYear(), d.getMonth(), d.getDate()); }
function nomeEnxuto(nome) { const p = String(nome || '').trim().split(/\s+/).filter(Boolean); return p.length > 1 ? `${p[0]} ${p[p.length - 1]}` : (p[0] || ''); }
function nomeCurto(nome) { const p = String(nome).trim().split(/\s+/); return p.length > 1 ? `${p[0]} ${p[p.length - 1][0]}.` : p[0]; }

/* Avisos pendentes: mostra se há aprovados do mesmo time no mesmo período */
function sobreposicoes(a) {
  const g = gestorIdAviso(a); if (g == null) return [];
  return S.avisos.filter(b => b.id !== a.id && b.status === 'aprovado' && gestorIdAviso(b) === g && b.data_inicio <= a.data_fim && b.data_fim >= a.data_inicio && horariosConflitam(a, b));
}
function avisoSobreposicao(a) {
  const lista = sobreposicoes(a); if (!lista.length) return null;
  const itens = lista.slice(0, 3).map(b => `${nomeCurto(b.funcionario_nome)} (${b.data_inicio === b.data_fim ? fmtCurta(b.data_inicio) : fmtCurta(b.data_inicio) + ' a ' + fmtCurta(b.data_fim)})`).join(', ');
  return h('div', { class: 'sobrepoe', 'data-sobreposicao': lista.length, text: `Atenção: sobrepõe com o mesmo time: ${itens}${lista.length > 3 ? ` e mais ${lista.length - 3}` : ''}.` });
}

function avisosDoDia(base, iso) { return base.filter(a => a.data_inicio <= iso && a.data_fim >= iso); }
function gruposDoMesmoTime(lista) {
  const por = {}; lista.forEach(a => { const g = gestorIdAviso(a); if (g != null) (por[g] ||= []).push(a); });
  return Object.values(por).filter(g => g.length >= 2 && g.some((x, i) => g.some((y, j) => j > i && horariosConflitam(x, y))));
}
function baseCalendario() {
  const f = { ...S.fAv, de: '', ate: '' };
  return S.avisos.filter(a => (a.status === 'aprovado' || (S.calPend && a.status === 'pendente')) && passaFiltroAviso(a, f));
}

function calendario() {
  const { ano, mes } = S.cal;
  const ult = new Date(ano, mes + 1, 0).getDate();
  const ini = isoDe(ano, mes, 1), fim = isoDe(ano, mes, ult), hoje = hojeISO();
  const base = baseCalendario().filter(a => a.data_inicio <= fim && a.data_fim >= ini);
  const porDia = {};
  for (let d = 1; d <= ult; d++) { const iso = isoDe(ano, mes, d); porDia[iso] = avisosDoDia(base, iso); }
  const diasMulti = Object.keys(porDia).filter(k => porDia[k].length >= 2);
  const diasTime = Object.keys(porDia).filter(k => gruposDoMesmoTime(porDia[k]).length > 0);

  const nav = (delta) => () => { let m = S.cal.mes + delta, y = S.cal.ano; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } S.cal = { ano: y, mes: m }; atualizarAvisos(); };
  const topo = h('div', { class: 'cal-nav' },
    h('button', { class: 'btn sm', type: 'button', id: 'cal-prev', 'aria-label': 'Mês anterior', onclick: nav(-1) }, '‹'),
    h('h2', { id: 'cal-titulo', text: `${MESES[mes]} de ${ano}` }),
    h('button', { class: 'btn sm', type: 'button', id: 'cal-next', 'aria-label': 'Próximo mês', onclick: nav(1) }, '›'),
    h('button', { class: 'btn sm', type: 'button', id: 'cal-hoje', onclick: () => { const d = new Date(); S.cal = { ano: d.getFullYear(), mes: d.getMonth() }; atualizarAvisos(); } }, 'Hoje'));

  const botoesDias = (dias) => dias.map(k => h('button', { type: 'button', class: 'chip-dia', 'data-dia': k, onclick: () => abrirDia(k), text: `${fmtCurta(k)} (${porDia[k].length})` }));
  const resumo = h('div', { class: 'cal-resumo', id: 'cal-resumo' },
    h('div', {}, h('strong', { text: String(base.length) }), base.length === 1 ? ' aviso neste mês · ' : ' avisos neste mês · ',
      h('span', { class: 'tem-multi' }, h('strong', { id: 'cal-n-multi', text: String(diasMulti.length) }), diasMulti.length === 1 ? ' dia com mais de 1 aviso' : ' dias com mais de 1 aviso'), ' · ',
      h('span', { class: 'tem-time' }, h('strong', { id: 'cal-n-time', text: String(diasTime.length) }), diasTime.length === 1 ? ' dia com sobreposição no mesmo time' : ' dias com sobreposição no mesmo time')),
    diasMulti.length ? h('div', { class: 'cal-lista-dias' }, h('span', { class: 'hint', text: 'Dias com mais de 1 aviso:' }), botoesDias(diasMulti)) : null);

  const legenda = h('div', { class: 'cal-legenda' },
    h('span', {}, h('i', { class: 'sw multi' }), 'Mais de 1 aviso no dia'),
    h('span', {}, h('i', { class: 'sw time' }), 'Sobreposição no mesmo time'),
    h('span', {}, h('i', { class: 'sw pend' }), 'Aguardando aprovação'));

  const cabec = DIAS_SEM.map(d => h('div', { class: 'cal-cab', text: d }));
  const vazios = new Date(ano, mes, 1).getDay();
  const celulas = [];
  for (let i = 0; i < vazios; i++) celulas.push(h('div', { class: 'cal-dia vazio', 'aria-hidden': 'true' }));
  for (let d = 1; d <= ult; d++) {
    const iso = isoDe(ano, mes, d), lista = porDia[iso], n = lista.length, dow = new Date(ano, mes, d).getDay();
    const time = gruposDoMesmoTime(lista).length > 0;
    const mostrar = lista.slice(0, 3), extra = n - mostrar.length;
    const cls = 'cal-dia' + (n >= 2 ? ' multi' : '') + (time ? ' conflito' : '') + (iso === hoje ? ' hoje' : '') + (dow === 0 || dow === 6 ? ' fds' : '');
    celulas.push(h('div', { class: cls, 'data-dia': iso, 'data-n': n, tabindex: '0', role: 'button',
      'aria-label': `${d} de ${MESES[mes]}: ${n} ${n === 1 ? 'aviso' : 'avisos'}${time ? ', sobreposição no mesmo time' : ''}`,
      onclick: () => abrirDia(iso), onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrirDia(iso); } } },
      h('div', { class: 'cal-topo' }, h('span', { class: 'cal-num', text: d }), n ? h('span', { class: 'cal-n' + (n >= 2 ? ' alto' : ''), title: `${n} ${n === 1 ? 'aviso' : 'avisos'}`, text: n }) : null),
      h('div', { class: 'cal-itens' },
        mostrar.map(a => h('div', { class: 'cal-item' + (a.status === 'pendente' ? ' pend' : ''), style: `--cor:${corNatureza(a.natureza)}`, title: `${a.funcionario_nome} · ${a.natureza} · ${textoHorario(a)}`, text: `${nomeCurto(a.funcionario_nome)} · ${a.natureza}${diaInteiro(a) ? '' : ' · ' + hhmm(a.hora_inicio)}` })),
        extra > 0 ? h('div', { class: 'cal-mais', text: `+${extra} mais` }) : null)));
  }
  return h('div', { class: 'cal', id: 'calendario' }, topo, resumo, legenda, h('div', { class: 'cal-grid' }, cabec, celulas));
}

/* Detalhe de um dia */
let diaAberto = null;
function conteudoDia(iso) {
  const lista = avisosDoDia(baseCalendario(), iso).sort((a, b) => a.funcionario_nome.localeCompare(b.funcionario_nome, 'pt-BR'));
  const grupos = gruposDoMesmoTime(lista);
  const topo = [];
  if (lista.length) topo.push(resumoDoDia(lista));
  if (lista.length >= 2) topo.push(h('div', { class: 'dia-aviso multi', id: 'dia-multi', text: `${lista.length} avisos neste dia.` }));
  grupos.forEach(g => topo.push(h('div', { class: 'dia-aviso time', 'data-time': '1', text: `Sobreposição no time de ${nomeGestor(gestorIdAviso(g[0])) || 'gestor não definido'}: ${g.map(a => a.funcionario_nome).join(', ')}.` })));
  if (!lista.length) return h('div', { class: 'empty', text: 'Nenhum aviso neste dia.' });
  return h('div', {}, topo, h('div', { class: 'grid', style: 'grid-template-columns:repeat(auto-fill,minmax(280px,1fr));margin-top:10px' }, lista.map(a => cardAviso(a, { decidir: ehAdmin() && a.status === 'pendente' }))));
}
function abrirDia(iso) {
  const corpo = h('div', { id: 'dia-corpo' });
  const dlg = modal({ titulo: `${diaSemana(iso)}, ${fmtData(iso)}`, corpo, largo: true });
  diaAberto = { iso, corpo };
  dlg.addEventListener('close', () => { diaAberto = null; });
  preencherDia();
}
function preencherDia() {
  if (!diaAberto || !document.body.contains(diaAberto.corpo)) { diaAberto = null; return; }
  subst(diaAberto.corpo, conteudoDia(diaAberto.iso));
}

/* ================= COMENTÁRIOS E ANEXOS DOS AVISOS ================= */
/* Quem participa do aviso: administradores, quem criou o aviso e o gestor do aviso (mesma regra do banco) */
const participaAviso = a => !!a && !!S.perfil && (ehAdmin() || doMeuTime(a.criado_por) || doMeuTime(a.gestor_id));
const comentariosAviso = id => S.avComentarios.filter(c => c.aviso_id === id).sort((a, b) => a.criado_em.localeCompare(b.criado_em) || a.id - b.id);
const anexosAviso = (id, comentarioId = null) => S.avAnexos.filter(a => a.aviso_id === id && (a.comentario_id ?? null) === comentarioId);
const podeApagarItem = x => ehAdmin() || (x.criado_por != null && x.criado_por === S.perfil.id);
/* Mencionáveis: administradores e quem criou o aviso */
const candidatosAviso = a => S.perfis.filter(p => p.id !== S.perfil.id && (p.papel === 'admin' || (a && a.criado_por != null && p.id === a.criado_por)));

async function abrirAnexoGen(a, urlFn) {
  try {
    const previa = /^image\/|^application\/pdf$/.test(a.tipo || '');
    const url = await urlFn(a, !previa);
    const l = h('a', { href: url, target: '_blank', rel: 'noopener', download: previa ? null : a.nome });
    document.body.append(l); l.click(); l.remove();
  } catch (e) { toast(erroAmigavel(e), true); }
}
function linhaAnexoGen(a, { urlFn, excluirFn, depois }) {
  return h('li', { class: 'anexo', 'data-anexo': a.id },
    h('button', { type: 'button', class: 'anexo-nome', title: 'Abrir ou baixar', onclick: () => abrirAnexoGen(a, urlFn) }, a.nome),
    h('small', { text: `${fmtTamanho(a.tamanho)} · ${a.criado_por_nome || '—'}` }),
    podeApagarItem(a) ? h('button', { type: 'button', class: 'linkbtn danger-link', 'data-acao': 'excluir-anexo', onclick: async () => {
      if (!confirm(`Remover o anexo "${a.nome}"? Não é possível desfazer.`)) return;
      if (await acao(() => excluirFn(a), 'Anexo removido.')) await depois();
    } }, 'Remover') : null);
}
async function refrescarAvisos() {
  try { await recarregar(); } catch (e) { toast(erroAmigavel(e), true); return; }
  atualizarAvisos(); atualizarBadge(); desenharAviso(); desenharAnexosAnalise(); atualizarAnalises(); atualizarNotificacoes();
  if (typeof preencherDia === 'function') preencherDia();
}

let dlgAviso = null, avisoAbertoId = null;
function abrirAviso(id) {
  const a0 = S.avisos.find(x => x.id === id); if (!a0) { toast('Este aviso não está mais disponível.', true); return; }
  avisoAbertoId = id;
  ui.avA = h('div', { id: 'av-a' }); ui.avB = h('div', { id: 'av-b' });
  let corpo;
  if (S.avExtraIndisponivel) {
    corpo = h('div', { id: 'aviso-detalhe' }, ui.avA, h('div', { class: 'err', id: 'av-indisponivel', text: 'O banco de dados ainda não tem as tabelas de comentários e anexos dos avisos. Rode o arquivo atualizacao_09_perfis_comentarios_anexos.sql no Supabase (veja o README) e recarregue a página.' }));
  } else {
    const btnEnviarA = h('button', { class: 'btn sm primary hidden', type: 'button', id: 'av-enviar-anexos', onclick: async () => {
      const arqs = selAv.arquivos(); if (!arqs.length) return;
      btnEnviarA.disabled = true; let falhas = [];
      const ok = await acao(async () => { falhas = await api.anexarAoAviso(avisoAbertoId, arqs); }, null);
      btnEnviarA.disabled = false; if (!ok) return;
      selAv.limpar();
      if (falhas.length) toast('Alguns anexos falharam: ' + falhas.join(' · '), true); else toast('Anexos enviados.');
      await refrescarAvisos();
    } }, 'Enviar anexos');
    const selAv = seletorArquivos('Anexar ao aviso', n => btnEnviarA.classList.toggle('hidden', n === 0));
    const mc = campoMencao({ id: 'avc-texto', maxlength: '4000', placeholder: 'Escreva um comentário... use @ para mencionar um administrador ou quem criou o aviso (Ctrl+Enter para enviar)', 'aria-label': 'Novo comentário' }, () => candidatosAviso(S.avisos.find(x => x.id === avisoAbertoId)));
    const txt = mc.ta;
    const btnCom = h('button', { class: 'btn primary', type: 'button', id: 'avc-enviar', onclick: enviarComentarioAviso }, 'Comentar');
    const selCom = seletorArquivos('Anexar arquivos');
    txt.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); enviarComentarioAviso(); } });
    async function enviarComentarioAviso() {
      const texto = mc.valor().trim(), arqs = selCom.arquivos();
      if (!texto && !arqs.length) { toast('Escreva um comentário ou anexe um arquivo.', true); return; }
      btnCom.disabled = true; let res = null;
      const ok = await acao(async () => { res = await api.criarComentarioAviso(avisoAbertoId, texto, arqs); }, null);
      btnCom.disabled = false; if (!ok) return;
      txt.value = ''; selCom.limpar();
      if (res && res.falhas && res.falhas.length) toast('Comentário publicado, mas alguns anexos falharam: ' + res.falhas.join(' · '), true); else toast('Comentário publicado.');
      await refrescarAvisos();
      const sc = dlgAviso && dlgAviso.querySelector('.dlg-body'); if (sc) sc.scrollTop = sc.scrollHeight;
    }
    corpo = h('div', { id: 'aviso-detalhe' }, ui.avA, h('div', { class: 'det-anexar' }, selAv.el, btnEnviarA), ui.avB, h('div', { class: 'coment-form' }, mc.el, h('div', { class: 'coment-form-foot' }, selCom.el, btnCom)));
  }
  dlgAviso = modal({ titulo: 'Aviso: comentários e anexos', corpo, largo: true });
  dlgAviso.addEventListener('close', () => { dlgAviso = null; avisoAbertoId = null; ui.avA = ui.avB = null; });
  desenharAviso();
}

function desenharAviso() {
  if (!dlgAviso || !ui.avA) return;
  const a = S.avisos.find(x => x.id === avisoAbertoId);
  if (!a) { dlgAviso.close(); return; }
  const unico = a.data_inicio === a.data_fim;
  const quando = unico ? `${diaSemana(a.data_inicio)}, ${fmtData(a.data_inicio)}` : `${fmtCurta(a.data_inicio)} a ${fmtData(a.data_fim)}`;
  const anexosA = anexosAviso(a.id), coments = comentariosAviso(a.id);
  const opcoesAnexo = { urlFn: (x, baixar) => api.urlAnexoAviso(x, baixar), excluirFn: x => api.excluirAnexoAviso(x), depois: refrescarAvisos };
  subst(ui.avA,
    h('div', { class: 'det-head', style: `--cor:${corNatureza(a.natureza)}` },
      h('div', { class: 'det-tags' }, h('span', { class: 'tag', text: a.natureza }),
        a.status !== 'aprovado' ? h('span', { class: 'chip ' + a.status, text: a.status === 'pendente' ? 'Aguardando aprovação' : 'Recusado' }) : null),
      h('h3', { class: 'det-titulo', text: a.funcionario_nome }),
      h('div', { class: 'meta', text: [quando, textoHorario(a), a.setor, 'Gestor atual: ' + (nomeGestor(gestorIdAviso(a)) || 'Sem gestor definido')].filter(Boolean).join(' · ') }),
      h('div', { class: 'meta', text: `Criado por ${autorAviso(a)} em ${fmtDataHora(a.criado_em)}` })),
    a.observacao ? h('div', { class: 'obs det-desc', text: a.observacao }) : null,
    h('h4', { class: 'det-sub', text: `Anexos do aviso (${anexosA.length})` }),
    anexosA.length ? h('ul', { class: 'anexos' }, anexosA.map(x => linhaAnexoGen(x, opcoesAnexo))) : h('div', { class: 'hint', text: 'Nenhum arquivo anexado ao aviso.' }));
  if (!ui.avB) return;
  subst(ui.avB,
    h('h4', { class: 'det-sub', text: `Comentários (${coments.length})` }),
    coments.length ? h('ul', { class: 'coments' }, coments.map(c => {
      const ax = anexosAviso(a.id, c.id);
      return h('li', { class: 'coment', 'data-coment': c.id },
        h('div', { class: 'coment-head' }, h('strong', { text: c.criado_por_nome || '—' }), h('small', { text: fmtDH(c.criado_em) }),
          podeApagarItem(c) ? h('button', { type: 'button', class: 'linkbtn danger-link', 'data-acao': 'excluir-comentario', onclick: async () => {
            if (!confirm('Excluir este comentário e os anexos dele? Não é possível desfazer.')) return;
            if (await acao(() => api.excluirComentarioAviso(c.id), 'Comentário excluído.')) await refrescarAvisos();
          } }, 'Excluir') : null),
        c.texto ? h('div', { class: 'coment-texto' }, textoComMencoes(c.texto)) : null,
        ax.length ? h('ul', { class: 'anexos' }, ax.map(x => linhaAnexoGen(x, opcoesAnexo))) : null);
    })) : h('div', { class: 'hint', text: 'Ainda não há comentários neste aviso.' }));
}

/* Admin: vincula um aviso (ex.: de um perfil excluído) a outro gestor */
function abrirVincularAviso(a) {
  const sel = h('select', { id: 'va-gestor', required: true }, h('option', { value: '' }, 'Selecione...'), S.perfis.slice().sort(byNome).map(p => h('option', { value: String(p.id) }, `${p.nome} · ${p.papel === 'admin' ? 'Administrador' : 'Supervisor'}`)));
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const form = h('form', { id: 'form-vincular', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    if (!sel.value) { erro.textContent = 'Escolha o gestor.'; erro.classList.remove('hidden'); return; }
    const btn = $('#va-salvar'); btn.disabled = true;
    const gid = Number(sel.value);
    const ok = await acao(async () => { await api.vincularAvisoGestor(a.id, gid); await atualizarDepois(); }, `Aviso vinculado a ${nomeGestor(gid)}.`);
    if (ok) dlg.close(); else btn.disabled = false;
  } },
    h('p', { class: 'hint', style: 'margin:0 0 10px', text: `Aviso de ${a.funcionario_nome} (${a.natureza}). Escolha o gestor responsável por ele.` }),
    h('div', { class: 'field' }, h('label', { for: 'va-gestor', text: 'Gestor' }), sel), erro);
  const dlg = modal({ titulo: 'Vincular aviso a um gestor', corpo: form,
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', id: 'va-salvar', type: 'submit', form: 'form-vincular' }, 'Vincular')] });
}

/* ---- anexos das avaliações de atendimento ---- */
let dlgAnexAn = null, analiseAbertaId = null;
function abrirAnexosAnalise(id) {
  const a0 = S.analises.find(x => x.id === id); if (!a0) return;
  analiseAbertaId = id; ui.anxA = h('div', { id: 'anx-a' });
  let corpo;
  if (S.avExtraIndisponivel) corpo = h('div', {}, h('div', { class: 'err', id: 'anx-indisponivel', text: 'O banco de dados ainda não tem a tabela de anexos das avaliações. Rode o arquivo atualizacao_09_perfis_comentarios_anexos.sql no Supabase (veja o README) e recarregue a página.' }));
  else {
    const btnEnviar = h('button', { class: 'btn sm primary hidden', type: 'button', id: 'anx-enviar', onclick: async () => {
      const arqs = sel.arquivos(); if (!arqs.length) return;
      btnEnviar.disabled = true; let falhas = [];
      const ok = await acao(async () => { falhas = await api.anexarAAnalise(analiseAbertaId, arqs); }, null);
      btnEnviar.disabled = false; if (!ok) return;
      sel.limpar();
      if (falhas.length) toast('Alguns anexos falharam: ' + falhas.join(' · '), true); else toast('Anexos enviados.');
      await refrescarAvisos();
    } }, 'Enviar anexos');
    const sel = seletorArquivos('Anexar arquivos', n => btnEnviar.classList.toggle('hidden', n === 0));
    corpo = h('div', {}, ui.anxA, h('div', { class: 'det-anexar' }, sel.el, btnEnviar));
  }
  dlgAnexAn = modal({ titulo: 'Anexos do atendimento avaliado', corpo, largo: true });
  dlgAnexAn.addEventListener('close', () => { dlgAnexAn = null; analiseAbertaId = null; ui.anxA = null; });
  desenharAnexosAnalise();
}
function desenharAnexosAnalise() {
  if (!dlgAnexAn || !ui.anxA) return;
  const a = S.analises.find(x => x.id === analiseAbertaId);
  if (!a) { dlgAnexAn.close(); return; }
  const lista = S.anAnexos.filter(x => x.analise_id === a.id);
  const opcoes = { urlFn: (x, baixar) => api.urlAnexoAnalise(x, baixar), excluirFn: x => api.excluirAnexoAnalise(x), depois: refrescarAvisos };
  subst(ui.anxA,
    h('div', { class: 'det-head', style: '--cor:#0f766e' },
      h('h3', { class: 'det-titulo', text: `Atendimento ${a.id_atendimento}` }),
      h('div', { class: 'meta', text: [a.atendente, a.canal, fmtData(a.data_atendimento)].filter(Boolean).join(' · ') })),
    h('h4', { class: 'det-sub', text: `Anexos (${lista.length})` }),
    lista.length ? h('ul', { class: 'anexos' }, lista.map(x => linhaAnexoGen(x, opcoes))) : h('div', { class: 'hint', text: 'Nenhum arquivo anexado a este atendimento.' }));
}

/* ---- visão macro do dia: "2 atestados, 4 ausências temporárias, 3 folgas" ---- */
const PREPOSICOES = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'em', 'para', 'por']);
const PLURAIS_FIXOS = { 'day off': 'day offs', 'home office': 'home offices' };
function pluralPalavra(w) {
  if (/(ões|ães|ãos|s|x)$/.test(w)) return w;
  if (/ão$/.test(w)) return w.replace(/ão$/, 'ões');
  if (/[aeiouáéíóúâêôãõ]$/.test(w)) return w + 's';
  if (/m$/.test(w)) return w.replace(/m$/, 'ns');
  if (/il$/.test(w)) return w.replace(/il$/, 'is');
  if (/l$/.test(w)) return w.replace(/l$/, 'is');
  if (/[rz]$/.test(w)) return w + 'es';
  return w + 's';
}
function textoNaturezaContada(nome, n) {
  const base = String(nome || '').trim().toLowerCase();
  if (n === 1) return `${n} ${base}`;
  if (PLURAIS_FIXOS[base]) return `${n} ${PLURAIS_FIXOS[base]}`;
  return `${n} ${base.split(/\s+/).map(p => PREPOSICOES.has(p) ? p : pluralPalavra(p)).join(' ')}`;
}
function resumoDoDia(lista) {
  if (!lista.length) return null;
  const cont = new Map(); lista.forEach(a => cont.set(a.natureza, (cont.get(a.natureza) || 0) + 1));
  const ordem = n => { const o = S.naturezas.find(x => x.nome === n); return o ? o.ordem : 1e6; };
  const itens = [...cont.entries()].sort((a, b) => ordem(a[0]) - ordem(b[0]) || a[0].localeCompare(b[0], 'pt-BR'));
  const pend = lista.filter(a => a.status === 'pendente').length;
  return h('div', { class: 'dia-resumo', id: 'dia-resumo', 'data-total': lista.length },
    h('span', { class: 'rot', text: 'Resumo do dia:' }),
    itens.map(([nat, n]) => h('span', { class: 'tag', 'data-natureza': nat, 'data-n': n, style: `--cor:${corNatureza(nat)}`, text: textoNaturezaContada(nat, n) })),
    pend ? h('small', { class: 'hint', text: `(inclui ${pend} aguardando aprovação)` }) : null);
}

/* ================= ANÁLISE DE ATENDIMENTOS ================= */
function nomesAtendentes() {
  const nomes = new Set(funcionariosPermitidos().map(f => f.nome));
  S.analises.forEach(a => { if (a.atendente && a.atendente.trim()) nomes.add(a.atendente.trim()); });
  return [...nomes].sort((a, b) => a.localeCompare(b, 'pt-BR'));
}

function viewAnalises() {
  const f = S.fAn, adm = escopoDe('analises.ver') === 'todos';
  const campo = (id, rot, el, extra = '') => h('div', { class: 'field ' + extra }, h('label', { for: id, text: rot }), el);
  const selCanal = h('select', { id: 'an-canal', required: true }, h('option', { value: '' }, 'Selecione...'), CANAIS.map(c => h('option', { value: c }, c)));
  const iId = h('input', { id: 'an-id', type: 'text', maxlength: '120', required: true, autocomplete: 'off' });
  const iAtend = h('input', { id: 'an-atendente', type: 'text', maxlength: '200', required: true, autocomplete: 'off', list: 'dl-atendentes', placeholder: 'Digite ou escolha o nome' });
  const dlAtend = h('datalist', { id: 'dl-atendentes' }, nomesAtendentes().map(n => h('option', { value: n })));
  const iData = h('input', { id: 'an-data', type: 'date', required: true, value: hojeISO() });
  const tResumo = h('textarea', { id: 'an-resumo', required: true, maxlength: '4000' });
  const tAval = h('textarea', { id: 'an-aval', required: true, maxlength: '4000' });
  const tMelhoria = h('textarea', { id: 'an-melhoria', required: true, maxlength: '4000' });
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const arqsAn = seletorArquivos('Anexar arquivos');
  const form = h('form', { id: 'form-analise', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    const d = { atendente: iAtend.value.trim(), id_atendimento: iId.value.trim(), resumo: tResumo.value.trim(), avaliacao: tAval.value.trim(), pontos_melhoria: tMelhoria.value.trim(), canal: selCanal.value, data_atendimento: iData.value };
    const faltando = [['ID do atendimento', d.id_atendimento], ['Atendente', d.atendente], ['Resumo do atendimento', d.resumo], ['Avaliação do atendimento', d.avaliacao], ['Pontos de melhoria', d.pontos_melhoria], ['Canal do atendimento', d.canal], ['Data do atendimento', d.data_atendimento]].filter(x => !x[1]).map(x => x[0]);
    if (faltando.length) { erro.textContent = 'Preencha: ' + faltando.join(', ') + '.'; erro.classList.remove('hidden'); return; }
    const b = $('#an-enviar'); b.disabled = true;
    let res = null;
    const ok = await acao(async () => { res = await api.criarAnalise(d, arqsAn.arquivos()); await atualizarDepois(); }, 'Atendimento registrado.');
    b.disabled = false;
    if (ok && res && res.falhas && res.falhas.length) toast('Atendimento registrado, mas alguns anexos falharam: ' + res.falhas.join(' · '), true);
    if (ok) { arqsAn.limpar(); iId.value = ''; iAtend.value = ''; tResumo.value = ''; tAval.value = ''; tMelhoria.value = ''; selCanal.value = ''; iId.focus(); }
  } },
    h('div', { class: 'form-grid' },
      campo('an-id', 'ID do atendimento', iId), campo('an-atendente', 'Atendente', iAtend), campo('an-canal', 'Canal do atendimento', selCanal), campo('an-data', 'Data do atendimento', [iData, h('small', { text: 'Dia em que o seu liderado realizou o atendimento.' })]),
      campo('an-resumo', 'Resumo do atendimento', tResumo, 'span-all'),
      campo('an-aval', 'Avaliação do atendimento', tAval), campo('an-melhoria', 'Pontos de melhoria', tMelhoria),
      h('div', { class: 'field span-all' }, h('label', { text: 'Anexos (opcional)' }), arqsAn.el)),
    dlAtend, erro, h('div', { class: 'right envio-info' }, h('small', { class: 'hint', id: 'an-envio-aviso', text: 'Ao registrar, o sistema guarda automaticamente a data e a hora do envio.' }), h('button', { class: 'btn primary', id: 'an-enviar', type: 'submit' }, 'Registrar atendimento')));

  const txt = (id, rot, chave) => h('div', { class: 'field' }, h('label', { for: id, text: rot }), h('input', { id, type: 'search', value: f[chave], autocomplete: 'off', oninput: e => { f[chave] = e.target.value; S.anLimite = 200; atualizarAnalises(); } }));
  const txtLista = (id, rot, chave) => h('div', { class: 'field' }, h('label', { for: id, text: rot }), h('input', { id, type: 'search', value: f[chave], autocomplete: 'off', list: 'dl-atendentes-filtro', placeholder: 'Digite o nome', oninput: e => { f[chave] = e.target.value; S.anLimite = 200; atualizarAnalises(); } }), h('datalist', { id: 'dl-atendentes-filtro' }, nomesAtendentes().map(n => h('option', { value: n }))));
  const fCanal = h('select', { id: 'fan-canal', onchange: e => { f.canal = e.target.value; S.anLimite = 200; atualizarAnalises(); } }, h('option', { value: '' }, 'Todos'), CANAIS.map(c => h('option', { value: c }, c)));
  fCanal.value = f.canal;
  const fGestor = adm ? (() => { const s = h('select', { id: 'fan-gestor', onchange: e => { f.gestor = e.target.value; S.anLimite = 200; atualizarAnalises(); } }, h('option', { value: '' }, 'Todos'), S.perfis.slice().sort(byNome).map(p => h('option', { value: String(p.id) }, p.nome))); s.value = f.gestor; return h('div', { class: 'field' }, h('label', { for: 'fan-gestor', text: 'Gestor' }), s); })() : null;
  ui.anLista = h('div', { id: 'analises-lista' });
  return h('div', {},
    h('div', { class: 'page-head' }, h('div', {}, h('h1', { text: 'Análise de atendimentos' }),
      h('p', { text: adm ? 'Atendimentos avaliados diariamente pelos gestores. Somente você pode excluir registros.' : 'Registre diariamente os atendimentos que você avaliou no seu time. Você pode editar os seus registros, mas não apagá-los.' }))),
    pode('analises.criar') ? h('div', { class: 'card panel' }, h('h2', { style: 'font-size:17px;margin-bottom:12px', text: 'Registrar atendimento avaliado' }), form) : null,
    h('div', { class: 'card panel' },
      h('div', { class: 'filters' }, txt('fan-id', 'ID do atendimento', 'id'), txtLista('fan-atendente', 'Atendente', 'atendente'), txt('fan-resumo', 'Resumo', 'resumo'), txt('fan-aval', 'Avaliação', 'avaliacao'), txt('fan-mel', 'Pontos de melhoria', 'pontos'),
        h('div', { class: 'field' }, h('label', { for: 'fan-canal', text: 'Canal' }), fCanal),
        h('div', { class: 'field' }, h('label', { for: 'fan-de', text: 'Data (de)' }), h('input', { id: 'fan-de', type: 'date', value: f.de, onchange: e => { f.de = e.target.value; S.anLimite = 200; atualizarAnalises(); } })),
        h('div', { class: 'field' }, h('label', { for: 'fan-ate', text: 'Data (até)' }), h('input', { id: 'fan-ate', type: 'date', value: f.ate, onchange: e => { f.ate = e.target.value; S.anLimite = 200; atualizarAnalises(); } })),
        fGestor),
      h('div', { class: 'filters-foot' }, h('button', { class: 'linkbtn', type: 'button', onclick: () => { Object.assign(f, { id: '', atendente: '', resumo: '', avaliacao: '', pontos: '', canal: '', de: '', ate: '', gestor: '' }); S.anLimite = 200; render(); } }, 'Limpar filtros'))),
    ui.anLista);
}

function atualizarAnalises() {
  if (!ui.anLista || !document.body.contains(ui.anLista)) return;
  const f = S.fAn, adm = escopoDe('analises.ver') === 'todos', podeExcluirAn = pode('analises.excluir');
  const contem = (campo, termo) => !termo || norm(campo).includes(norm(termo));
  const arr = S.analises.filter(a => contem(a.id_atendimento, f.id) && contem(a.atendente, f.atendente) && contem(a.resumo, f.resumo) && contem(a.avaliacao, f.avaliacao) && contem(a.pontos_melhoria, f.pontos)
    && (!f.canal || a.canal === f.canal) && (!f.gestor || String(a.gestor_id) === f.gestor)
    && (!f.de || a.data_atendimento >= f.de) && (!f.ate || a.data_atendimento <= f.ate))
    .sort((a, b) => b.data_atendimento.localeCompare(a.data_atendimento) || b.id - a.id);
  const vis = arr.slice(0, S.anLimite);
  const COLS_AN = [['Data do atendimento', adm ? 6.5 : 7], ['Enviado em', adm ? 7.5 : 8], ['ID', adm ? 6.5 : 7], ['Atendente', adm ? 10 : 11], ['Canal', 6], adm ? ['Gestor', 8] : null,
    ['Resumo', adm ? 19 : 21], ['Avaliação', adm ? 13 : 14.5], ['Pontos de melhoria', adm ? 17.5 : 19], ['', 6]].filter(Boolean);
  const longo = t => h('td', { class: 'cel-esq cell-long', title: 'Clique para ler tudo ou recolher', onclick: e => e.currentTarget.classList.toggle('aberto') }, h('div', { class: 'cel-texto', text: t }));
  const linhas = vis.map(a => h('tr', { 'data-id': a.id },
    h('td', { class: 'col-data', text: fmtData(a.data_atendimento) }),
    h('td', { class: 'col-envio', 'data-envio': a.criado_em || '', title: 'Data e hora em que o gestor enviou a análise ao sistema', text: a.criado_em ? fmtDH(a.criado_em) : '—' }),
    h('td', { class: 'col-id', text: a.id_atendimento }),
    h('td', { class: 'nome-atend col-atend', text: a.atendente || '—' }),
    h('td', { class: 'col-canal' }, h('span', { class: 'canal', text: a.canal })),
    adm ? h('td', { class: 'col-gestor', title: a.gestor_nome || nomeGestor(a.gestor_id) || '', text: nomeEnxuto(a.gestor_nome || nomeGestor(a.gestor_id)) || '—' }) : null,
    longo(a.resumo), longo(a.avaliacao), longo(a.pontos_melhoria),
    h('td', { class: 'col-acoes' }, h('span', { class: 'acoes' },
      h('button', { class: 'ic', type: 'button', 'data-acao': 'anexos-analise', title: 'Anexos do atendimento', 'aria-label': 'Anexos do atendimento', onclick: () => abrirAnexosAnalise(a.id) }, S.anAnexos.some(x => x.analise_id === a.id) ? `📎${S.anAnexos.filter(x => x.analise_id === a.id).length}` : '📎'),
      h('button', { class: 'ic', type: 'button', 'data-acao': 'editar-analise', title: 'Editar', 'aria-label': 'Editar o registro', onclick: () => abrirEditarAnalise(a) }, '✎'),
      podeExcluirAn ? h('button', { class: 'ic ic-x', type: 'button', 'data-acao': 'excluir-analise', title: 'Excluir', 'aria-label': 'Excluir o registro', onclick: () => {
        if (!confirm(`Excluir o registro do atendimento ${a.id_atendimento}? Esta ação não pode ser desfeita.`)) return;
        acao(async () => { await api.excluirAnalise(a.id); await atualizarDepois(); }, 'Registro excluído.');
      } }, '✕') : null))));
  subst(ui.anLista, 
    h('p', { class: 'meta-line', id: 'an-total', text: `${arr.length} ${arr.length === 1 ? 'registro' : 'registros'}${arr.length !== S.analises.length ? ` (de ${S.analises.length})` : ''}` }),
    arr.length ? h('div', { class: 'table-wrap an-wrap' }, h('table', { id: 'an-tabela', class: 'tabela-verde' }, h('colgroup', {}, COLS_AN.map(c => h('col', { style: `width:${c[1]}%` }))), h('thead', {}, h('tr', {}, COLS_AN.map(c => h('th', { text: c[0] })))), h('tbody', {}, linhas)))
      : h('div', { class: 'empty', text: S.analises.length ? 'Nenhum registro com esses filtros.' : 'Nenhum atendimento registrado ainda.' }),
    arr.length > vis.length ? h('div', { class: 'right' }, h('button', { class: 'btn', onclick: () => { S.anLimite += 200; atualizarAnalises(); } }, `Mostrar mais (${arr.length - vis.length})`)) : null);
}

function abrirEditarAnalise(a) {
  const f = (id, rot, el, extra = '') => h('div', { class: 'field ' + extra }, h('label', { for: id, text: rot }), el);
  const iId = h('input', { id: 'ea-id', type: 'text', maxlength: '120', value: a.id_atendimento, autocomplete: 'off' });
  const iAt = h('input', { id: 'ea-atendente', type: 'text', maxlength: '200', value: a.atendente || '', autocomplete: 'off', list: 'dl-atendentes-edicao', placeholder: 'Digite ou escolha o nome' });
  const dlAt = h('datalist', { id: 'dl-atendentes-edicao' }, nomesAtendentes().map(n => h('option', { value: n })));
  const sCanal = h('select', { id: 'ea-canal' }, h('option', { value: '' }, 'Selecione...'), CANAIS.map(c => h('option', { value: c }, c))); sCanal.value = a.canal;
  const iData = h('input', { id: 'ea-data', type: 'date', value: a.data_atendimento });
  const tRes = h('textarea', { id: 'ea-resumo', maxlength: '4000', value: a.resumo });
  const tAval = h('textarea', { id: 'ea-aval', maxlength: '4000', value: a.avaliacao });
  const tMel = h('textarea', { id: 'ea-melhoria', maxlength: '4000', value: a.pontos_melhoria });
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const form = h('form', { id: 'form-edita-analise', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    const d = { atendente: iAt.value.trim(), id_atendimento: iId.value.trim(), resumo: tRes.value.trim(), avaliacao: tAval.value.trim(), pontos_melhoria: tMel.value.trim(), canal: sCanal.value, data_atendimento: iData.value };
    const faltando = [['ID do atendimento', d.id_atendimento], ['Atendente', d.atendente], ['Resumo do atendimento', d.resumo], ['Avaliação do atendimento', d.avaliacao], ['Pontos de melhoria', d.pontos_melhoria], ['Canal do atendimento', d.canal], ['Data do atendimento', d.data_atendimento]].filter(x => !x[1]).map(x => x[0]);
    if (faltando.length) { erro.textContent = 'Preencha: ' + faltando.join(', ') + '.'; erro.classList.remove('hidden'); return; }
    const b = $('#ea-salvar'); b.disabled = true;
    const ok = await acao(async () => { await api.editarAnalise(a.id, d); await atualizarDepois(); }, 'Atendimento atualizado.');
    if (ok) dlg.close(); else b.disabled = false;
  } },
    h('div', { class: 'form-grid' }, f('ea-id', 'ID do atendimento', iId), f('ea-atendente', 'Atendente', iAt), f('ea-canal', 'Canal do atendimento', sCanal), f('ea-data', 'Data do atendimento', iData),
      f('ea-resumo', 'Resumo do atendimento', tRes, 'span-all'), f('ea-aval', 'Avaliação do atendimento', tAval), f('ea-melhoria', 'Pontos de melhoria', tMel)), dlAt, erro);
  const dlg = modal({ titulo: 'Editar atendimento avaliado', corpo: form,
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', id: 'ea-salvar', type: 'submit', form: 'form-edita-analise' }, 'Salvar alterações')] });
}

/* ================= MAPA DE LUGARES ================= */
const NS_SVG = 'http://www.w3.org/2000/svg';
function sv(tag, props = {}, ...kids) {
  const el = document.createElementNS(NS_SVG, tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'text') el.textContent = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(Infinity)) { if (kid == null || kid === false) continue; el.append(kid.nodeType ? kid : document.createTextNode(String(kid))); }
  return el;
}
const COR_SETOR_FIXA = { 'gestao': '#1abc9c', 'atendimento': '#3498db', 'inadimplencia': '#e74c3c', 'estrategicos': '#9b59b6', 'ativacao': '#f1c40f', 'backoffice': '#f39c12', 'qualidade': '#27ae60', 'melhoria continua': '#2ecc71' };
const PAL_SETOR = ['#3498db', '#e74c3c', '#9b59b6', '#f1c40f', '#f39c12', '#27ae60', '#1abc9c', '#2ecc71', '#e67e22', '#16a085', '#8e44ad', '#c0392b'];
function listaSetores() {
  return [...new Set(pessoas().map(f => f.subsetor).filter(Boolean).concat(S.lugares.map(l => l.setor).filter(Boolean)))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
}
function corSetorMapa(setor) {
  const k = norm(setor); if (!k) return '#b0b0b0'; if (COR_SETOR_FIXA[k]) return COR_SETOR_FIXA[k];
  for (const nome of Object.keys(COR_SETOR_FIXA)) if (k.startsWith(nome + ' ')) return COR_SETOR_FIXA[nome];
  let x = 0; for (const c of k) x = (x * 31 + c.charCodeAt(0)) >>> 0; return PAL_SETOR[x % PAL_SETOR.length];
}
const lugarAtual = id => S.lugares.find(l => l.lugar === id);
const rotuloLugar = id => { const l = LUGAR_POR_ID[id]; return `Ilha ${l.ilha} · Lugar ${l.n}`; };
const descLugar = a => !a ? 'Livre' : a.tipo === 'pessoa' ? `${a.funcionario_nome}${a.setor ? ` (${a.setor})` : ''}` : a.setor;

function resumoIlha(il) {
  const seats = LUGARES.filter(l => l.ilha === il);
  const ocup = seats.map(l => lugarAtual(l.id)).filter(Boolean);
  if (!ocup.length) return 'Livre';
  const setores = [...new Set(ocup.map(a => a.setor).filter(Boolean))];
  if (ocup.length === seats.length && setores.length === 1) return setores[0];
  return `${ocup.length} de ${seats.length} lugares`;
}

function desenharMapa() {
  const adm = ehAdmin(), { modo, sel } = S.mapa;
  const svg = sv('svg', { viewBox: '0 0 1780 810', role: 'img', 'aria-label': 'Mapa de lugares do escritório', class: 'mapa-svg' });
  ILHAS.forEach(il => {
    const d = DESK[il.orient], selIl = modo === 'ilha' && sel === il.id;
    const g = sv('g', { class: 'ilha' + (selIl ? ' sel' : ''), 'data-ilha': il.id });
    if (selIl) g.append(sv('rect', { x: il.x - 62, y: il.y - 62, width: d.w + 124, height: d.h + 124, rx: 18, class: 'ilha-halo' }));
    g.append(sv('rect', { x: il.x, y: il.y, width: d.w, height: d.h, class: 'mesa' }));
    for (let c = 1; c < d.cols; c++) g.append(sv('line', { x1: il.x + c * d.w / d.cols, y1: il.y, x2: il.x + c * d.w / d.cols, y2: il.y + d.h, class: 'mesa-linha' }));
    for (let r = 1; r < d.rows; r++) g.append(sv('line', { x1: il.x, y1: il.y + r * d.h / d.rows, x2: il.x + d.w, y2: il.y + r * d.h / d.rows, class: 'mesa-linha' }));
    const [rx, ry] = il.rot;
    const selecionar = () => { S.mapa.modo = 'ilha'; S.mapa.sel = il.id; atualizarMapa(); };
    g.append(sv('g', { class: 'ilha-rot', 'data-ilha-rotulo': il.id, tabindex: '0', role: 'button', 'aria-label': `Ilha ${il.id}: ${resumoIlha(il.id)}`, onclick: selecionar,
      onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selecionar(); } } },
      sv('rect', { x: rx - 62, y: ry - 24, width: 124, height: 48, rx: 24 }), sv('text', { x: rx, y: ry + 10, 'text-anchor': 'middle', text: `Ilha ${il.id}` })));
    const sx = il.x + d.w / 2, sy = il.orient === 'v' ? il.y + d.h + 52 : (il.id === 3 ? il.y + d.h + 80 : il.y - 70);
    g.append(sv('text', { x: sx, y: sy, 'text-anchor': 'middle', class: 'ilha-sub', text: resumoIlha(il.id) }));
    svg.append(g);
  });
  LUGARES.forEach(l => {
    const a = lugarAtual(l.id), cor = a ? corSetorMapa(a.setor) : null;
    const eSel = (modo === 'lugar' && sel === l.id) || (modo === 'ilha' && sel === l.ilha);
    const click = () => { if (modo === 'ilha' && adm) S.mapa.sel = l.ilha; else { S.mapa.modo = 'lugar'; S.mapa.sel = l.id; } atualizarMapa(); };
    const r = sv('rect', { x: l.x, y: l.y, width: l.w, height: l.h, rx: 10, class: 'lugar' + (a ? '' : ' livre') + (a && a.tipo === 'pessoa' ? ' pessoa' : '') + (eSel ? ' sel' : ''),
      fill: cor || '#e5e7eb', 'data-lugar': l.id, 'data-tipo': a ? a.tipo : 'livre', tabindex: '0', role: 'button', 'aria-label': `${rotuloLugar(l.id)}: ${descLugar(a)}`, onclick: click,
      onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); click(); } } }, sv('title', { text: `${rotuloLugar(l.id)}: ${descLugar(a)}` }));
    svg.append(r, sv('text', { x: l.x + l.w / 2, y: l.y + l.h / 2 + 8, 'text-anchor': 'middle', class: 'lugar-n', fill: a ? '#fff' : '#374151', text: l.n }));
  });
  return svg;
}

function painelMapa() {
  const adm = ehAdmin(), { modo, sel } = S.mapa;
  if (sel == null) return h('div', {}, h('h3', { id: 'mp-titulo', text: modo === 'ilha' ? 'Selecione uma ilha' : 'Selecione um lugar' }),
    h('p', { class: 'hint', text: adm ? (modo === 'ilha' ? 'Clique em uma ilha no mapa para designá-la, inteira, a um setor.' : 'Clique em um lugar no mapa para designá-lo a um setor ou a uma pessoa.') : 'Clique em um lugar no mapa para ver a quem ele está designado.' }));
  const setores = listaSetores();
  if (modo === 'lugar') {
    const a = lugarAtual(sel), ocupa = {};
    S.lugares.forEach(l => { if (l.funcionario_id != null) ocupa[l.funcionario_id] = l.lugar; });
    const atual = h('div', { class: 'mp-atual', id: 'mp-atual' }, h('span', { class: 'hint', text: 'Designação atual' }), h('strong', { text: descLugar(a) }));
    if (!adm) return h('div', {}, h('h3', { id: 'mp-titulo', text: rotuloLugar(sel) }), atual, h('p', { class: 'hint', text: 'Somente o administrador altera o mapa.' }));
    const opc = h('select', { id: 'mp-opcao' }, h('option', { value: '' }, 'Selecione...'),
      h('optgroup', { label: 'Setores' }, setores.map(x => h('option', { value: 's:' + x }, x))),
      h('optgroup', { label: 'Pessoas (presenciais)' }, pessoas().filter(p => ehPresencial(p) || (a && a.funcionario_id === p.id)).sort(byNome).map(p => h('option', { value: 'p:' + p.id }, `${p.nome}${p.subsetor ? ' · ' + p.subsetor : ''}${ocupa[p.id] && ocupa[p.id] !== sel ? ` (hoje: ${rotuloLugar(ocupa[p.id])})` : ''}`))));
    opc.value = a ? (a.tipo === 'pessoa' ? 'p:' + a.funcionario_id : 's:' + a.setor) : '';
    const aplicar = async () => {
      const v = opc.value; if (!v) return toast('Escolha um setor ou uma pessoa na lista.', true);
      let item;
      if (v.startsWith('s:')) item = { lugar: sel, tipo: 'setor', setor: v.slice(2) };
      else {
        const fid = Number(v.slice(2)), p = pessoas().find(f => f.id === fid);
        if (ocupa[fid] && ocupa[fid] !== sel && !confirm(`${p.nome} já está em ${rotuloLugar(ocupa[fid])}. Mover para ${rotuloLugar(sel)}? O lugar anterior ficará livre.`)) return;
        item = { lugar: sel, tipo: 'pessoa', funcionario_id: fid };
      }
      await acao(async () => { await api.salvarLugares([item]); await atualizarDepois(); }, 'Lugar designado.');
    };
    return h('div', {}, h('h3', { id: 'mp-titulo', text: rotuloLugar(sel) }), atual,
      h('div', { class: 'field', style: 'margin:12px 0' }, h('label', { for: 'mp-opcao', text: 'Designar a' }), opc, h('small', { text: 'Escolha um setor (o lugar fica reservado ao setor) ou uma pessoa específica.' })),
      h('div', { class: 'acoes' }, h('button', { class: 'btn primary', id: 'mp-aplicar', type: 'button', onclick: aplicar }, 'Salvar designação'),
        h('button', { class: 'btn danger', id: 'mp-liberar', type: 'button', disabled: !a, onclick: () => acao(async () => { await api.salvarLugares([{ lugar: sel, tipo: 'livre' }]); await atualizarDepois(); }, 'Lugar liberado.') }, 'Liberar lugar')));
  }
  // modo ilha
  const seats = LUGARES.filter(l => l.ilha === sel), ocup = seats.map(l => lugarAtual(l.id)).filter(Boolean);
  const porSetor = {}; ocup.forEach(a => { porSetor[a.setor || '—'] = (porSetor[a.setor || '—'] || 0) + 1; });
  const info = h('div', { class: 'mp-atual', id: 'mp-atual' }, h('span', { class: 'hint', text: `${seats.length} lugares · ${ocup.length} designados · ${seats.length - ocup.length} livres` }),
    Object.keys(porSetor).length ? h('ul', { class: 'mp-lista' }, Object.entries(porSetor).map(([k, v]) => h('li', {}, h('i', { class: 'sw-cor', style: `--c:${corSetorMapa(k)}` }), `${k}: ${v}`))) : null);
  if (!adm) return h('div', {}, h('h3', { id: 'mp-titulo', text: `Ilha ${sel}` }), info, h('p', { class: 'hint', text: 'Somente o administrador altera o mapa.' }));
  const opc = h('select', { id: 'mp-setor-ilha' }, h('option', { value: '' }, 'Selecione o setor...'), setores.map(x => h('option', { value: x }, x)));
  return h('div', {}, h('h3', { id: 'mp-titulo', text: `Ilha ${sel}` }), info,
    h('div', { class: 'field', style: 'margin:12px 0' }, h('label', { for: 'mp-setor-ilha', text: 'Designar a ilha inteira ao setor' }), opc, h('small', { text: 'Todos os lugares da ilha passam a ser do setor. Depois dá para ajustar lugares individuais.' })),
    h('div', { class: 'acoes' },
      h('button', { class: 'btn primary', id: 'mp-aplicar-ilha', type: 'button', onclick: async () => {
        if (!opc.value) return toast('Escolha o setor.', true);
        const jaTem = seats.filter(l => { const a = lugarAtual(l.id); return a && !(a.tipo === 'setor' && a.setor === opc.value); }).length;
        if (jaTem && !confirm(`${jaTem} lugar(es) desta ilha já têm outra designação. Substituir todos por "${opc.value}"?`)) return;
        await acao(async () => { await api.salvarLugares(seats.map(l => ({ lugar: l.id, tipo: 'setor', setor: opc.value }))); await atualizarDepois(); }, `Ilha ${sel} designada a ${opc.value}.`);
      } }, 'Aplicar à ilha inteira'),
      h('button', { class: 'btn danger', id: 'mp-liberar-ilha', type: 'button', disabled: !ocup.length, onclick: async () => {
        if (!confirm(`Liberar todos os ${ocup.length} lugares designados da Ilha ${sel}?`)) return;
        await acao(async () => { await api.salvarLugares(seats.map(l => ({ lugar: l.id, tipo: 'livre' }))); await atualizarDepois(); }, `Ilha ${sel} liberada.`);
      } }, 'Liberar ilha')));
}

function viewMapa() {
  ui.mapa = h('div', { id: 'mapa-raiz' });
  return h('div', {},
    h('div', { class: 'page-head' }, h('div', {}, h('h1', { text: 'Mapa de lugares' }),
      h('p', { text: ehAdmin() ? 'Designe os lugares por ilha inteira ou lugar a lugar, a um setor ou a uma pessoa.' : 'Veja onde cada setor e cada pessoa estão acomodados. Somente o administrador altera o mapa.' }))),
    ui.mapa);
}

function atualizarMapa() {
  if (!ui.mapa || !document.body.contains(ui.mapa)) return;
  const adm = ehAdmin(), usados = [...new Set(S.lugares.map(l => l.setor).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const cont = setor => S.lugares.filter(l => l.setor === setor).length;
  const modoBtn = (m, rot) => h('button', { type: 'button', id: 'mp-modo-' + m, 'aria-pressed': String(S.mapa.modo === m), onclick: () => { if (S.mapa.modo !== m) { S.mapa.modo = m; S.mapa.sel = null; atualizarMapa(); } } }, rot);
  const legenda = h('div', { class: 'mapa-legenda' }, h('span', {}, h('i', { class: 'sw-cor', style: '--c:#e5e7eb;border:1px solid #9ca3af' }), `Livre (${LUGARES.length - S.lugares.length})`),
    usados.map(x => h('span', {}, h('i', { class: 'sw-cor', style: `--c:${corSetorMapa(x)}` }), `${x} (${cont(x)})`)),
    h('span', { class: 'hint' }, 'Contorno escuro = pessoa específica'));
  // resumo por setor
  const setoresF = [...new Set(pessoas().map(f => f.subsetor).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const linhasRes = setoresF.map(x => { const p = pessoas().filter(f => f.subsetor === x && ehPresencial(f)).length, l = cont(x), saldo = l - p;
    return h('tr', { 'data-setor': x }, h('td', {}, h('i', { class: 'sw-cor', style: `--c:${corSetorMapa(x)}` }), ' ', x), h('td', { class: 'c', text: p }), h('td', { class: 'c', text: l }),
      h('td', { class: 'c ' + (saldo < 0 ? 'neg' : saldo > 0 ? 'pos' : ''), text: saldo > 0 ? `+${saldo}` : String(saldo) })); });
  const designados = LUGARES.map(l => ({ l, a: lugarAtual(l.id) })).filter(x => x.a);
  subst(ui.mapa,
    S.lugaresIndisponivel ? h('div', { class: 'err', id: 'mapa-indisponivel', style: 'margin-bottom:12px', text: 'O mapa ainda não está ativado no banco de dados. Rode o arquivo atualizacao_03_lugares.sql no Supabase (veja o README) e recarregue a página.' }) : null,
    adm ? h('div', { class: 'mapa-barra' }, h('span', { class: 'hint', text: 'Designar:' }), h('div', { class: 'seg seg-btn', role: 'group', 'aria-label': 'Forma de designar' }, modoBtn('lugar', 'Por lugar'), modoBtn('ilha', 'Por ilha'))) : null,
    h('div', { class: 'mapa-grid' },
      h('div', { class: 'card mapa-card' }, desenharMapa(), legenda),
      h('div', { class: 'card panel mapa-painel', id: 'mapa-painel' }, painelMapa())),
    h('div', { class: 'card panel', style: 'margin-top:16px' }, h('h2', { style: 'font-size:17px;margin-bottom:10px', text: 'Lugares por setor' }),
      h('div', { class: 'table-wrap' }, h('table', { class: 'mini-table', id: 'mapa-resumo' }, h('thead', {}, h('tr', {}, ['Setor', 'Pessoas (presenciais)', 'Lugares designados', 'Saldo'].map((c, i) => h('th', { class: i ? 'c' : '', text: c })))),
        h('tbody', {}, linhasRes))), h('p', { class: 'hint', style: 'margin:8px 0 0', text: 'Só contam as pessoas em regime Presencial.' + foraDaConta() + ' Saldo = lugares designados menos pessoas presenciais do setor. Negativo significa que faltam lugares.' })),
    h('details', { class: 'card panel', style: 'margin-top:16px', id: 'mapa-lista' }, h('summary', { text: `Lista de lugares designados (${designados.length} de ${LUGARES.length})` }),
      designados.length ? h('div', { class: 'table-wrap', style: 'margin-top:10px' }, h('table', { class: 'mini-table' }, h('thead', {}, h('tr', {}, ['Ilha', 'Lugar', 'Designação'].map(c => h('th', { text: c })))),
        h('tbody', {}, designados.map(({ l, a }) => h('tr', { 'data-lugar-linha': l.id }, h('td', { text: `Ilha ${l.ilha}` }), h('td', { text: l.n }), h('td', { text: descLugar(a) })))))) : h('p', { class: 'hint', text: 'Nenhum lugar designado ainda.' })));
}

/* ================= COLABORADORES E ORGANIZAÇÃO ================= */
const COLS_ORG_TODAS = [
  { k: 'matricula', t: 'Matrícula', tipo: 'texto' },
  { k: 'nome', t: 'Nome', tipo: 'texto' },
  { k: 'cargo', t: 'Cargo', tipo: 'lista' },
  { k: 'subsetor', t: 'Subsetor', tipo: 'lista' },
  { k: 'nivel', t: 'Nível de atuação', tipo: 'lista' },
  { k: 'admissao', t: 'Admissão', tipo: 'data' },
  { k: 'gestor', t: 'Gestor', tipo: 'gestor' },
  { k: 'horario_trabalho', t: 'Horário de trabalho', tipo: 'horario' },
  { k: 'horario_almoco', t: 'Horário de almoço', tipo: 'horario' },
  { k: 'horario_cafe', t: 'Horário de café', tipo: 'horario' },
  { k: 'regime', t: 'Regime de trabalho', tipo: 'lista' },
  { k: 'modalidade', t: 'Modalidade de trabalho', tipo: 'modalidade' }
];
/* horário de trabalho e de almoço: só supervisores e admin veem os dos outros; o colaborador não tem essas colunas na aba */
const colsOrg = () => ehColaborador() ? COLS_ORG_TODAS.filter(c => c.tipo !== 'horario') : COLS_ORG_TODAS;
const LARG_COLS = { matricula: 5, nome: 12, cargo: 11, subsetor: 8, nivel: 8, admissao: 7, gestor: 8, horario_trabalho: 7, horario_almoco: 7, horario_cafe: 7, regime: 7, modalidade: 7 };
const PAL_EQUIPE = ['#B5E6A2', '#FF99CC', '#66FFFF', '#F1A983', '#FFC000', '#FFFF00', '#CCECFF', '#CC99FF', '#D0D0D0', '#E97132', '#9FD4A3', '#F4B6C2', '#B9D7EA', '#D7BDE2'];
/* cor da linha = cor da equipe do gestor da pessoa (como na planilha original); sem gestor na planilha, branca */
const corEquipeDe = f => { const sup = f.superior_id != null ? S.funcionarios.find(x => x.id === f.superior_id) : null; return (sup && sup.cor_equipe) || '#FFFFFF'; };
const proximaCorEquipe = () => { const usadas = new Set(S.funcionarios.map(x => (x.cor_equipe || '').toUpperCase())); return PAL_EQUIPE.find(c => !usadas.has(c.toUpperCase())) || '#E5E7EB'; };
async function garantirCorEquipe(supId) {
  if (!pode('org.editar')) return;
  const sup = supId != null ? S.funcionarios.find(x => x.id === supId) : null;
  if (sup && !sup.cor_equipe) { const cor = proximaCorEquipe(); await api.atualizarFuncionario(sup.id, { cor_equipe: cor }); sup.cor_equipe = cor; }
}
const RE_HORARIO = /^(-|\d{2}:\d{2} às \d{2}:\d{2})$/;
const normHorario = v => String(v || '').replace(/\s+à\s+/g, ' às ').replace(/\s+/g, ' ').trim();
const cargoCurto = c => String(c || '').replace(/\s+de sucesso do cliente/i, '').trim();
const gestorTexto = f => { const sup = f.superior_id != null ? S.funcionarios.find(x => x.id === f.superior_id) : null; return sup ? nomeExibicao(sup) : (f.gestor_nome || ''); };
const fmtAdm = iso => iso ? fmtData(String(iso).slice(0, 10)) : '';
const unicosOrg = k => [...new Set(S.funcionarios.map(f => f[k]).filter(v => v && v !== '-'))].sort((a, b) => String(a).localeCompare(String(b), 'pt-BR'));

function valorOrg(f, k) { return k === 'gestor' ? gestorTexto(f) : k === 'admissao' ? fmtAdm(f.admissao) : (f[k] == null ? '' : String(f[k])); }
function chaveOrdem(f, k) {
  if (k === 'admissao') return f.admissao || '9999';
  if (k === 'matricula') return f.matricula && /^\d+$/.test(f.matricula) ? f.matricula.padStart(10, '0') : '~';
  return norm(valorOrg(f, k)) || '~';
}
function filtrarOrg() {
  const o = S.org, t = norm(o.busca);
  const arr = S.funcionarios.filter(f => {
    if (o.tipo === 'pessoas' && f.vaga) return false;
    if (o.tipo === 'vagas' && !f.vaga) return false;
    if (o.sub && (f.subsetor || '') !== o.sub) return false;
    if (o.nivel && (f.nivel || '') !== o.nivel) return false;
    if (o.regime && (f.regime || '') !== o.regime) return false;
    if (o.modalidade && (f.modalidade || '') !== o.modalidade) return false;
    if (o.gestor && gestorTexto(f) !== o.gestor) return false;
    if (t && !norm(`${f.nome} ${f.matricula || ''} ${f.cargo || ''} ${f.subsetor || ''} ${gestorTexto(f)}`).includes(t)) return false;
    return true;
  });
  const { col, dir } = o.sort;
  return arr.sort((a, b) => { const x = chaveOrdem(a, col), y = chaveOrdem(b, col); return (x < y ? -1 : x > y ? 1 : norm(a.nome).localeCompare(norm(b.nome))) * dir; });
}
function subordinadosDe(id) {
  const out = new Set(); const vai = x => S.funcionarios.filter(f => f.superior_id === x).forEach(f => { if (!out.has(f.id)) { out.add(f.id); vai(f.id); } }); vai(id); return out;
}

/* ----- edição de uma célula da planilha ----- */
function opcoesGestor(sel, excluirId) {
  const prop = pessoas().filter(p => p.id !== excluirId).sort(byNome);
  return [h('option', { value: '' }, '(sem gestor)'), prop.map(p => h('option', { value: String(p.id) }, `${nomeExibicao(p)}${p.apelido && norm(p.apelido) !== norm(nomeEnxuto(p.nome)) ? ' · ' + nomeEnxuto(p.nome) : ''}`)), h('option', { value: '__outro' }, 'Outro (gestor fora da planilha)...')];
}
async function salvarCelula(f, col, valor) {
  let patch; const v = typeof valor === 'string' ? valor.trim() : valor;
  if (col.k === 'nome') {
    if (!v) return toast('O nome não pode ficar vazio.', true);
    if (f.vaga && v.toLowerCase() !== 'vaga aberta') patch = { nome: v, vaga: false };
    else if (!f.vaga && v.toLowerCase() === 'vaga aberta') return toast('Para uma vaga, use o botão "Nova vaga". Aqui informe o nome da pessoa.', true);
    else patch = { nome: v };
  } else if (col.k === 'gestor') {
    if (valor.tipo === 'pessoa') { const p = S.funcionarios.find(x => x.id === valor.id); patch = { superior_id: p.id, gestor_nome: nomeExibicao(p) }; patch.__cor = p.id; }
    else if (valor.tipo === 'externo') patch = { superior_id: null, gestor_nome: valor.nome };
    else patch = { superior_id: null, gestor_nome: null };
  } else if (col.k === 'horario_cafe') {
    const c = normCafe(v);
    if (c === null) { toast('Informe o início do café (ex.: 15:00). O intervalo é de 15 minutos.', true); return atualizarOrg(true); }
    const okc = await acao(async () => { await api.definirCafe(f.id, c || null); await atualizarDepois(); }, 'Horário de café salvo.');
    if (!okc) atualizarOrg(true);
    return;
  } else if (col.tipo === 'horario') {
    const h_ = normHorario(v);
    if (h_ && !RE_HORARIO.test(h_)) return toast('Use o formato 08:00 às 18:00 (ou - quando não houver).', true);
    patch = { [col.k]: h_ || null };
  } else if (col.k === 'admissao') patch = { admissao: v || null };
  else patch = { [col.k]: v || null };
  const corDe = patch.__cor; delete patch.__cor;
  const ok = await acao(async () => { await gravarColab(f.id, patch); if (corDe != null) await garantirCorEquipe(corDe); await atualizarDepois(); }, patch.vaga === false ? 'Vaga preenchida.' : 'Alteração salva.');
  if (!ok) atualizarOrg(true);
}
/* Intervalo de café: sempre 15 minutos. A pessoa digita o início (15:00) e o fim é calculado. */
const MIN_CAFE = 15;
function normCafe(v) {
  const t = String(v || '').trim();
  if (!t || t === '-') return t;
  const m = /^(\d{1,2})[:h](\d{2})?(?:\s*(?:às|à|as|a|-|–)\s*(\d{1,2})[:h](\d{2})?)?$/i.exec(t);
  if (!m || Number(m[1]) > 23 || Number(m[2] || 0) > 59) return null;
  const ini = Number(m[1]) * 60 + Number(m[2] || 0), fim = (ini + MIN_CAFE) % 1440;
  if (m[3] != null && Number(m[3]) * 60 + Number(m[4] || 0) !== fim) return null;
  const hm = x => `${pad(Math.floor(x / 60))}:${pad(x % 60)}`;
  return `${hm(ini)} às ${hm(fim)}`;
}
/* quem preenche: o administrador (qualquer pessoa) e o supervisor (os próprios liderados e os de perfis vinculados) */
/* "Editar tudo" libera qualquer célula; senão vale a permissão da coluna, para os liderados ou para todos (conforme o perfil) */
const podeOrg = k => !ehColaborador() && (pode('org.editar') || pode(k));
function podeEditarCel(f, col) {
  if (!S.perfil || ehColaborador() || (col.k === 'horario_cafe' && f.vaga)) return false;
  if (pode('org.editar')) return true;
  if (f.vaga && col.k === 'nome') return false;   // preencher vaga é "incluir"
  return pode('org.col.' + col.k) && (escopoDe('org.escopo_edicao') === 'todos' || lidero(f));
}
const editaAlgumaColuna = () => S.funcionarios.some(f => COLS_ORG_TODAS.some(c => podeEditarCel(f, c)));
/* quem tem "editar tudo" grava direto; os demais passam pela função do banco, que confere coluna por coluna */
const gravarColab = (id, patch) => pode('org.editar') ? api.atualizarFuncionario(id, patch) : api.definirCampos(id, patch);
function iniciarEdicao(td, f, col) {
  if (!podeEditarCel(f, col) || td.querySelector('.cel-edit')) return;
  let ed, feito = false;
  const restaurar = () => { feito = true; atualizarOrg(true); };
  const fim = salvar => { if (feito) return; feito = true; ed.classList.remove('cel-edit'); if (!salvar) { atualizarOrg(true); return; } enviar(); };
  const teclas = e => { if (e.key === 'Escape') { e.preventDefault(); fim(false); } else if (e.key === 'Enter' && col.tipo !== 'gestor') { e.preventDefault(); fim(true); } };
  let enviar;
  if (col.tipo === 'gestor') {
    ed = h('select', { class: 'cel-edit', 'aria-label': 'Gestor' }, opcoesGestor(null, f.id));
    ed.value = f.superior_id != null && S.funcionarios.some(x => x.id === f.superior_id) ? String(f.superior_id) : '';
    enviar = () => {
      if (ed.value === '__outro') { const nome = prompt('Nome do gestor (que não está na planilha):', f.gestor_nome || ''); if (nome === null || !nome.trim()) return atualizarOrg(true); return salvarCelula(f, col, { tipo: 'externo', nome: nome.trim() }); }
      if (ed.value === '') return salvarCelula(f, col, { tipo: 'nenhum' });
      return salvarCelula(f, col, { tipo: 'pessoa', id: Number(ed.value) });
    };
    ed.addEventListener('change', () => fim(true));
    ed.addEventListener('blur', () => setTimeout(() => fim(false), 150));
  } else if (col.tipo === 'modalidade') {
    ed = h('select', { class: 'cel-edit', 'aria-label': col.t }, h('option', { value: '' }, '(não informado)'), MODALIDADES.map(m => h('option', { value: m }, m)));
    ed.value = f.modalidade || '';
    enviar = () => salvarCelula(f, col, ed.value);
    ed.addEventListener('change', () => fim(true));
    ed.addEventListener('blur', () => setTimeout(() => fim(false), 150));
  } else {
    const atual = col.k === 'admissao' ? (f.admissao ? String(f.admissao).slice(0, 10) : '') : (f[col.k] == null ? '' : String(f[col.k]));
    const attrs = { class: 'cel-edit', type: col.tipo === 'data' ? 'date' : 'text', value: atual, maxlength: '200', 'aria-label': col.t };
    if (col.tipo === 'lista') attrs.list = 'dl-org-' + col.k;
    if (col.tipo === 'horario') { attrs.list = 'dl-org-horario'; attrs.placeholder = '08:00 às 18:00'; }
    if (col.k === 'horario_cafe') { delete attrs.list; attrs.placeholder = '15:00'; }
    ed = h('input', attrs);
    enviar = () => { if (ed.value.trim() === atual.trim()) return atualizarOrg(true); return salvarCelula(f, col, ed.value); };
    ed.addEventListener('blur', () => fim(true));
  }
  ed.addEventListener('keydown', teclas);
  td.classList.add('editando'); subst(td, ed); ed.focus(); if (ed.select) try { ed.select(); } catch { /* alguns tipos não permitem */ }
}

/* ----- formulário completo (novo, vaga, preencher vaga, editar) ----- */
function abrirFormColab({ modo, f = null, superior = null }) {
  const editar = modo === 'editar' || modo === 'preencher', ehVaga = modo === 'vaga' || (f && f.vaga && modo === 'editar');
  const v = k => (f && f[k] != null ? String(f[k]) : '');
  const campo = (id, rot, el, extra = '') => h('div', { class: 'field ' + extra }, h('label', { for: id, text: rot }), el);
  const inp = (id, val, extra = {}) => h('input', { id, type: 'text', value: val, maxlength: '200', autocomplete: 'off', ...extra });
  const dl = (id, k) => h('datalist', { id }, unicosOrg(k).map(x => h('option', { value: x })));
  const iNome = inp('fc-nome', modo === 'preencher' ? '' : (ehVaga ? 'Vaga aberta' : v('nome')), { placeholder: 'Nome completo', disabled: modo === 'vaga' || (modo === 'editar' && f.vaga) });
  const iMat = inp('fc-matricula', v('matricula'));
  const iCargo = inp('fc-cargo', v('cargo'), { list: 'dl-fc-cargo' }), iSub = inp('fc-subsetor', v('subsetor'), { list: 'dl-fc-sub' }), iNivel = inp('fc-nivel', v('nivel'), { list: 'dl-fc-nivel' });
  const iAdm = h('input', { id: 'fc-admissao', type: 'date', value: f && f.admissao ? String(f.admissao).slice(0, 10) : '' });
  const sGest = h('select', { id: 'fc-gestor' }, opcoesGestor(null, f ? f.id : null));
  const supInicial = f ? f.superior_id : superior;
  sGest.value = supInicial != null && S.funcionarios.some(x => x.id === supInicial) ? String(supInicial) : '';
  const iOutro = inp('fc-gestor-outro', f && f.superior_id == null ? (f.gestor_nome || '') : '', { placeholder: 'Nome do gestor' });
  const boxOutro = h('div', { class: 'field hidden', id: 'fc-outro-box' }, h('label', { for: 'fc-gestor-outro', text: 'Nome do gestor (fora da planilha)' }), iOutro);
  if (f && f.superior_id == null && f.gestor_nome && f.gestor_nome !== '-') { sGest.value = '__outro'; boxOutro.classList.remove('hidden'); }
  sGest.addEventListener('change', () => boxOutro.classList.toggle('hidden', sGest.value !== '__outro'));
  const iHor = inp('fc-horario', v('horario_trabalho'), { list: 'dl-fc-hor', placeholder: '08:00 às 18:00 ou -' }), iAlm = inp('fc-almoco', v('horario_almoco'), { list: 'dl-fc-hor', placeholder: '12:00 às 13:12 ou -' });
  const iReg = inp('fc-regime', v('regime'), { list: 'dl-fc-reg' });
  const iMod = h('select', { id: 'fc-modalidade' }, h('option', { value: '' }, 'Selecione...'), MODALIDADES.map(m => h('option', { value: m }, m))); iMod.value = f && f.modalidade ? f.modalidade : '';
  let corMexida = false, corLimpa = false;
  const iCor = h('input', { id: 'fc-cor', type: 'color', value: (f && f.cor_equipe) || '#ffffff', oninput: () => { corMexida = true; corLimpa = false; } });
  const limparCor = h('button', { class: 'linkbtn', type: 'button', id: 'fc-cor-limpar', onclick: () => { iCor.value = '#ffffff'; corLimpa = true; corMexida = false; } }, 'Sem cor');
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const titulo = { novo: 'Novo colaborador', vaga: 'Nova vaga', preencher: 'Preencher vaga', editar: ehVaga ? 'Editar vaga' : 'Editar colaborador' }[modo];
  const form = h('form', { id: 'form-colab', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    const nome = modo === 'vaga' || (modo === 'editar' && f.vaga) ? 'Vaga aberta' : iNome.value.trim();
    const hor = normHorario(iHor.value), alm = normHorario(iAlm.value);
    const falhas = [];
    if (!nome || (modo === 'preencher' && nome.toLowerCase() === 'vaga aberta')) falhas.push('informe o nome da pessoa');
    if ((modo === 'vaga' || ehVaga) && (!iCargo.value.trim() || !iSub.value.trim())) falhas.push('informe cargo e subsetor da vaga');
    if (!ehVaga && modo !== 'vaga' && !iMod.value) falhas.push('escolha a modalidade de trabalho (Home Office, Presencial ou Híbrido)');
    if (hor && !RE_HORARIO.test(hor)) falhas.push('horário de trabalho no formato 08:00 às 18:00 (ou -)');
    if (alm && !RE_HORARIO.test(alm)) falhas.push('horário de almoço no formato 12:00 às 13:12 (ou -)');
    if (sGest.value === '__outro' && !iOutro.value.trim()) falhas.push('informe o nome do gestor');
    if (falhas.length) { erro.textContent = 'Verifique: ' + falhas.join('; ') + '.'; erro.classList.remove('hidden'); return; }
    const sup = sGest.value && sGest.value !== '__outro' ? S.funcionarios.find(x => x.id === Number(sGest.value)) : null;
    const dados = { nome, matricula: iMat.value.trim() || null, cargo: iCargo.value.trim() || null, subsetor: iSub.value.trim() || null, nivel: iNivel.value.trim() || null,
      admissao: iAdm.value || null, horario_trabalho: hor || null, horario_almoco: alm || null, regime: iReg.value.trim() || null, modalidade: iMod.value || null,
      superior_id: sup ? sup.id : null, gestor_nome: sup ? nomeExibicao(sup) : (sGest.value === '__outro' ? iOutro.value.trim() : null) };
    if (corLimpa) dados.cor_equipe = null; else if (corMexida) dados.cor_equipe = iCor.value.toUpperCase();
    const b = $('#fc-salvar'); b.disabled = true;
    const ok = await acao(async () => {
      if (modo === 'novo' || modo === 'vaga') await api.criarFuncionario({ ...dados, vaga: modo === 'vaga' });
      else await gravarColab(f.id, { ...dados, vaga: modo === 'preencher' ? false : f.vaga });
      if (sup) await garantirCorEquipe(sup.id);
      await atualizarDepois();
    }, { novo: 'Colaborador incluído.', vaga: 'Vaga incluída.', preencher: 'Vaga preenchida.', editar: 'Alterações salvas.' }[modo]);
    if (ok) dlg.close(); else b.disabled = false;
  } },
    h('div', { class: 'form-grid' },
      campo('fc-nome', ehVaga ? 'Nome' : 'Nome', iNome, 'span-all'), campo('fc-matricula', 'Matrícula', iMat), campo('fc-admissao', 'Admissão', iAdm),
      campo('fc-cargo', 'Cargo', iCargo), campo('fc-subsetor', 'Subsetor', iSub), campo('fc-nivel', 'Nível de atuação', iNivel), campo('fc-gestor', 'Gestor', sGest), boxOutro,
      campo('fc-horario', 'Horário de trabalho', iHor), campo('fc-almoco', 'Horário de almoço', iAlm), campo('fc-regime', 'Regime de trabalho', iReg), campo('fc-modalidade', 'Modalidade de trabalho', iMod),
      ehVaga ? null : h('div', { class: 'field' }, h('label', { for: 'fc-cor', text: 'Cor da equipe que esta pessoa lidera' }), h('div', { class: 'cor-linha' }, iCor, limparCor), h('small', { text: 'Pinta, na planilha, as linhas de quem tem esta pessoa como gestor.' }))),
    dl('dl-fc-cargo', 'cargo'), dl('dl-fc-sub', 'subsetor'), dl('dl-fc-nivel', 'nivel'), dl('dl-fc-reg', 'regime'),
    h('datalist', { id: 'dl-fc-hor' }, [...new Set([...unicosOrg('horario_trabalho'), ...unicosOrg('horario_almoco')])].map(x => h('option', { value: x }))), erro);
  const extra = [];
  if (modo === 'editar' && f) {
    const nSub = S.funcionarios.filter(x => x.superior_id === f.id).length;
    if (podeOrg('org.excluir')) extra.push(h('button', { class: 'btn danger', type: 'button', id: 'fc-excluir', style: 'margin-right:auto', onclick: () => excluirColab(f, () => dlg.close()) }, 'Excluir'));
    if (!f.vaga) { extra.push(h('button', { class: 'btn', type: 'button', id: 'fc-add-sub', onclick: () => { dlg.close(); abrirFormColab({ modo: 'novo', superior: f.id }); } }, 'Adicionar subordinado'),
      h('button', { class: 'btn', type: 'button', id: 'fc-add-vaga', onclick: () => { dlg.close(); abrirFormColab({ modo: 'vaga', superior: f.id }); } }, 'Adicionar vaga'));
      if (nSub) form.prepend(h('div', { class: 'hint', style: 'margin-bottom:8px', text: `${nSub} ${nSub === 1 ? 'pessoa tem' : 'pessoas têm'} esta pessoa como gestor.` }));
    }
  }
  const dlg = modal({ titulo, corpo: form, largo: true, rodape: [...extra, h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', id: 'fc-salvar', type: 'submit', form: 'form-colab' }, modo === 'preencher' ? 'Preencher vaga' : 'Salvar')] });
  setTimeout(() => { const alvo = modo === 'vaga' || (f && f.vaga && modo === 'editar') ? $('#fc-cargo') : $('#fc-nome'); if (alvo && !alvo.disabled) alvo.focus(); }, 30);
}
function excluirColab(f, depois) {
  const n = S.funcionarios.filter(x => x.superior_id === f.id).length;
  const quem = f.vaga ? `a vaga de ${cargoCurto(f.cargo) || 'sem cargo'} (${f.subsetor || 'sem subsetor'})` : f.nome;
  if (!confirm(`Excluir ${quem}?${n ? `\n\n${n} ${n === 1 ? 'pessoa fica' : 'pessoas ficam'} sem gestor.` : ''}${f.vaga ? '' : '\nOs avisos antigos continuam no quadro e o lugar no mapa é liberado.'}`)) return;
  acao(async () => { await api.excluirFuncionario(f.id); await atualizarDepois(); }, f.vaga ? 'Vaga excluída.' : 'Colaborador excluído.').then(ok => { if (ok && depois) depois(); });
}

/* ----- exportar CSV ----- */
function exportarCsv() {
  const lista = filtrarOrg(); const esc_ = x => { const s = String(x ?? ''); return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const linhas = [colsOrg().map(c => c.t).join(';'), ...lista.map(f => colsOrg().map(c => esc_(c.k === 'admissao' ? fmtAdm(f.admissao) : valorOrg(f, c.k))).join(';'))];
  const blob = new Blob(['\ufeff' + linhas.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = h('a', { href: URL.createObjectURL(blob), download: `colaboradores-${hojeISO()}.csv` }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast(`${lista.length} linhas exportadas.`);
}

/* ----- tela ----- */
function viewOrg() {
  const o = S.org, adm = pode('org.editar');
  ui.org = h('div', { id: 'org-raiz' });
  const sel = (id, rot, chave, valores, extra) => { const s = h('select', { id, onchange: e => { o[chave] = e.target.value; atualizarOrg(true); } }, h('option', { value: '' }, 'Todos'), valores.map(x => h('option', { value: x }, x))); s.value = o[chave]; return h('div', { class: 'field' }, h('label', { for: id, text: rot }), s); };
  const gestoresTxt = [...new Set(S.funcionarios.map(f => gestorTexto(f)).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const tipo = h('select', { id: 'of-tipo', onchange: e => { o.tipo = e.target.value; atualizarOrg(true); } }, h('option', { value: 'todos' }, 'Colaboradores e vagas'), h('option', { value: 'pessoas' }, 'Só colaboradores'), h('option', { value: 'vagas' }, 'Só vagas'));
  tipo.value = o.tipo;
  const busca = h('input', { id: 'of-busca', type: 'search', placeholder: o.visao === 'organograma' ? 'Buscar pessoa no organograma...' : 'Nome, matrícula, cargo...', autocomplete: 'off', value: o.busca, oninput: e => { o.busca = e.target.value; atualizarOrg(true); if (o.visao === 'organograma') buscarNoOrganograma(); } });
  const alternar = v => () => { if (o.visao !== v) { o.visao = v; o.autoAjuste = true; render(); } };
  return h('div', {},
    h('div', { class: 'page-head' }, h('div', {}, h('h1', { text: 'Colaboradores e Organização' }),
      h('p', { text: adm ? 'A planilha de colaboradores e o organograma, ambos editáveis. Clique em uma célula para alterar e use os botões para incluir colaboradores e vagas.' : editaAlgumaColuna() ? 'A planilha de colaboradores e o organograma do setor. Clique nas células liberadas para o seu perfil para alterar.' : 'A planilha de colaboradores e o organograma do setor.' })),
      h('div', { class: 'head-acoes' },
        h('div', { class: 'seg seg-btn', role: 'group', 'aria-label': 'Forma de visualizar' }, h('button', { type: 'button', id: 'org-v-planilha', 'aria-pressed': String(o.visao === 'planilha'), onclick: alternar('planilha') }, 'Planilha'), h('button', { type: 'button', id: 'org-v-org', 'aria-pressed': String(o.visao === 'organograma'), onclick: alternar('organograma') }, 'Organograma')),
        podeOrg('org.incluir') ? h('button', { class: 'btn primary', id: 'org-novo', onclick: () => abrirFormColab({ modo: 'novo' }) }, '+ Colaborador') : null,
        podeOrg('org.incluir') ? h('button', { class: 'btn primary', id: 'org-nova-vaga', onclick: () => abrirFormColab({ modo: 'vaga' }) }, '+ Vaga') : null,
        h('button', { class: 'btn', id: 'org-csv', onclick: exportarCsv }, 'Exportar CSV'),
        o.visao === 'organograma' ? h('div', { class: 'org-busca' }, h('label', { for: 'of-busca', class: 'sr-only', text: 'Buscar pessoa' }), busca) : null)),
    o.visao === 'planilha' ? h('div', { class: 'card panel' },
      h('div', { class: 'filters' },
        h('div', { class: 'field' }, h('label', { for: 'of-busca', text: 'Buscar' }), busca),
        o.visao === 'planilha' ? sel('of-sub', 'Subsetor', 'sub', unicosOrg('subsetor')) : null,
        o.visao === 'planilha' ? sel('of-nivel', 'Nível', 'nivel', unicosOrg('nivel')) : null,
        o.visao === 'planilha' ? sel('of-gestor', 'Gestor', 'gestor', gestoresTxt) : null,
        o.visao === 'planilha' ? sel('of-regime', 'Regime', 'regime', unicosOrg('regime')) : null,
        o.visao === 'planilha' ? sel('of-modalidade', 'Modalidade', 'modalidade', MODALIDADES) : null,
        o.visao === 'planilha' ? h('div', { class: 'field' }, h('label', { for: 'of-tipo', text: 'Mostrar' }), tipo) : null),
      h('div', { class: 'filters-foot' }, o.visao === 'planilha' ? h('button', { class: 'linkbtn', type: 'button', onclick: () => { Object.assign(o, { busca: '', sub: '', nivel: '', gestor: '', regime: '', modalidade: '', tipo: 'todos' }); render(); } }, 'Limpar filtros') : h('span', { class: 'hint', text: 'A busca localiza e destaca a pessoa no organograma.' }))) : null,
    S.colabIndisponivel ? h('div', { class: 'err', id: 'org-indisponivel', style: 'margin:12px 0', text: 'O banco de dados ainda não tem as colunas desta aba (horários, regime, vagas e gestor por pessoa). Rode o arquivo atualizacao_05_colaboradores.sql no Supabase (veja o README) e recarregue a página.' }) : null,
    ui.org);
}

function atualizarOrg(forcar) {
  if (!ui.org || !document.body.contains(ui.org)) return;
  if (!forcar && document.querySelector('.cel-edit')) return;   // não derruba uma edição em andamento
  const o = S.org;
  const listas = h('div', { class: 'hidden' }, ['cargo', 'subsetor', 'nivel', 'regime'].map(k => h('datalist', { id: 'dl-org-' + k }, unicosOrg(k).map(x => h('option', { value: x })))),
    h('datalist', { id: 'dl-org-horario' }, [...new Set([...unicosOrg('horario_trabalho'), ...unicosOrg('horario_almoco')])].map(x => h('option', { value: x }))));
  subst(ui.org, listas, o.visao === 'planilha' ? tabelaOrg() : organograma());
  if (o.visao === 'organograma' && o.autoAjuste) { ajustarOrg(); o.autoAjuste = false; }
  if (o.visao === 'organograma' && o.rolarPara) { const el = $(`.org-no[data-no="${o.rolarPara}"]`); if (el) el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' }); o.rolarPara = null; }
}

function tabelaOrg() {
  const o = S.org, adm = pode('org.editar'), lista = filtrarOrg();
  const nPessoas = S.funcionarios.filter(f => !f.vaga).length, nVagas = S.funcionarios.length - nPessoas;
  const seta = k => o.sort.col === k ? (o.sort.dir === 1 ? ' ▲' : ' ▼') : '';
  const estiloBtn = 'background:none;border:0;color:inherit;font:inherit;font-weight:700;cursor:pointer;padding:0;text-transform:none;letter-spacing:0';
  const cab = colsOrg().map(c => h('th', { class: 'th-ord', 'data-col': c.k, 'aria-sort': o.sort.col === c.k ? (o.sort.dir === 1 ? 'ascending' : 'descending') : 'none' },
    h('button', { type: 'button', class: 'ord', style: estiloBtn, title: 'Ordenar por ' + c.t, onclick: () => { o.sort = { col: c.k, dir: o.sort.col === c.k ? -o.sort.dir : 1 }; atualizarOrg(true); } }, c.t + seta(c.k))));
  const inclui = podeOrg('org.incluir'), exclui = podeOrg('org.excluir'), colAcoes = inclui || exclui || temLiderados();   // supervisor também vê a coluna, só com o botão de Desligamento dos liderados
  if (colAcoes) cab.push(h('th', { class: 'th-acoes', 'aria-label': 'Ações' }));
  const linhas = lista.map(f => {
    const cels = colsOrg().map(c => {
      const txt = valorOrg(f, c.k);
      const conteudo = (c.k === 'nome' && !f.vaga && txt) ? h('span', { class: 'cel-nome' }, h('button', { type: 'button', class: 'cel-nome-btn', 'data-acao': 'abrir-ficha', title: 'Abrir a ficha completa', onclick: e => { e.stopPropagation(); abrirFicha(f); } }, txt)) : (txt || h('span', { class: 'vazio', text: '—' }));
      const ed = podeEditarCel(f, c);
      const td = h('td', { class: 'cel cel-' + c.k + (ed ? ' edit' : ''), 'data-col': c.k, tabindex: ed ? '0' : null, title: ed ? 'Clique para editar' : null,
        onclick: ed ? () => iniciarEdicao(td, f, c) : null, onkeydown: ed ? e => { if (e.key === 'Enter' && e.target === td) { e.preventDefault(); iniciarEdicao(td, f, c); } } : null }, conteudo);
      return td;
    });
    if (colAcoes) cels.push(h('td', { class: 'col-acoes' }, h('span', { class: 'acoes' }, botaoDesligamento(f),
      f.vaga && inclui ? h('button', { class: 'ic', type: 'button', 'data-acao': 'preencher', title: 'Preencher a vaga', 'aria-label': 'Preencher a vaga', onclick: () => abrirFormColab({ modo: 'preencher', f }) }, '✓') : null,
      f.vaga && inclui ? h('button', { class: 'ic', type: 'button', 'data-acao': 'duplicar', title: 'Duplicar a vaga', 'aria-label': 'Duplicar a vaga', onclick: () => acao(async () => { await api.criarFuncionario({ ...f, id: undefined, nome: 'Vaga aberta', vaga: true, matricula: null, admissao: null, cor_equipe: null }); await atualizarDepois(); }, 'Vaga duplicada.') }, '⧉') : null,
      exclui ? h('button', { class: 'ic ic-x', type: 'button', 'data-acao': 'excluir-colab', title: f.vaga ? 'Excluir a vaga' : 'Excluir colaborador', 'aria-label': f.vaga ? 'Excluir a vaga' : 'Excluir colaborador', onclick: () => excluirColab(f) }, '✕') : null)));
    return h('tr', { class: f.vaga ? 'linha-vaga' : '', 'data-id': f.id, style: `--linha:${corEquipeDe(f)}` }, cels);
  });
  const larg = k => `width:${LARG_COLS[k]}%`;
  return h('div', {},
    h('p', { class: 'meta-line', id: 'org-total', text: `${lista.length} ${lista.length === 1 ? 'linha' : 'linhas'}${lista.length !== S.funcionarios.length ? ` (de ${S.funcionarios.length})` : ''} · ${nPessoas} colaboradores e ${nVagas} ${nVagas === 1 ? 'vaga' : 'vagas'}` }),
    lista.length ? h('div', { class: 'table-wrap org-tabela' }, h('table', { id: 'org-tabela' },
      h('colgroup', {}, colsOrg().map(c => h('col', { style: larg(c.k) })), colAcoes ? h('col', { style: 'width:' + (podeAlgumDesligamento() ? '11%' : '5%') }) : null),
      h('thead', {}, h('tr', {}, cab)), h('tbody', {}, linhas))) : h('div', { class: 'empty', text: 'Nenhuma linha com esses filtros.' }));
}

/* ----- organograma ----- */
function arvoreOrg() {
  const por = new Map(S.funcionarios.map(f => [f.id, f])), filhos = new Map(), ext = new Map(), raizes = [];
  const no = f => ({ id: f.id, f, nome: f.nome, filhos: [] }); const nos = new Map(S.funcionarios.map(f => [f.id, no(f)]));
  S.funcionarios.forEach(f => {
    const n = nos.get(f.id);
    if (f.superior_id != null && por.has(f.superior_id)) nos.get(f.superior_id).filhos.push(n);
    else if (f.gestor_nome && f.gestor_nome.trim() && f.gestor_nome.trim() !== '-') {
      const k = norm(f.gestor_nome); if (!ext.has(k)) ext.set(k, { id: 'ext:' + k, f: null, nome: f.gestor_nome.trim(), filhos: [] }); ext.get(k).filhos.push(n);
    } else raizes.push(n);
  });
  const rank = { 'Head': 0, 'Coordenação': 1, 'Supervisão': 2, 'Ponto Focal': 3, 'Especialista': 4 };
  const tam = n => 1 + n.filhos.reduce((a, c) => a + tam(c), 0);
  const ordena = n => { n.filhos.sort((a, b) => ((b.filhos.length > 0) - (a.filhos.length > 0)) || (tam(b) - tam(a)) || ((rank[a.f && a.f.nivel] ?? 9) - (rank[b.f && b.f.nivel] ?? 9)) || ((a.f && a.f.vaga) - (b.f && b.f.vaga)) || norm(a.nome).localeCompare(norm(b.nome))); n.filhos.forEach(ordena); };
  const topo = [...ext.values(), ...raizes]; topo.forEach(ordena);
  topo.sort((a, b) => (tam(b) - tam(a)));
  return topo;
}
function percorrer(nos, fn, pai = null) { nos.forEach(n => { fn(n, pai); percorrer(n.filhos, fn, n); }); }
function expandirPadrao(topo) {
  const s = new Set(); percorrer(topo, n => { if (n.filhos.length && n.filhos.some(c => c.filhos.length)) s.add(n.id); if (!n.f && n.filhos.length) s.add(n.id); }); return s;
}
function organograma() {
  const o = S.org, adm = pode('org.editar'), topo = arvoreOrg();
  if (!o.aberto) o.aberto = expandirPadrao(topo);
  const nTotal = S.funcionarios.length;
  const setores = [...new Set(S.funcionarios.map(f => f.subsetor).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const barra = h('div', { class: 'org-barra' },
    h('button', { class: 'btn sm', id: 'org-expandir', type: 'button', onclick: () => { const s = new Set(); percorrer(topo, n => { if (n.filhos.length) s.add(n.id); }); o.aberto = s; o.foco = null; o.autoAjuste = true; atualizarOrg(true); } }, 'Expandir tudo'),
    h('button', { class: 'btn sm', id: 'org-recolher', type: 'button', onclick: () => { o.aberto = expandirPadrao(topo); o.foco = null; o.autoAjuste = true; atualizarOrg(true); } }, 'Recolher equipes'),
    h('button', { class: 'btn sm', id: 'org-ajustar', type: 'button', onclick: () => { o.autoAjuste = true; atualizarOrg(true); } }, 'Ajustar à tela'),
    h('span', { class: 'org-zoom-ctl' }, h('button', { class: 'btn sm', id: 'org-zoom-menos', type: 'button', 'aria-label': 'Diminuir', onclick: () => { o.zoom = Math.max(0.3, +(o.zoom - 0.1).toFixed(2)); atualizarOrg(true); } }, '−'),
      h('span', { id: 'org-zoom-val', text: Math.round(o.zoom * 100) + '%' }), h('button', { class: 'btn sm', id: 'org-zoom-mais', type: 'button', 'aria-label': 'Aumentar', onclick: () => { o.zoom = Math.min(1.6, +(o.zoom + 0.1).toFixed(2)); atualizarOrg(true); } }, '+')),
    adm ? h('span', { class: 'hint', text: 'Arraste uma pessoa sobre o gestor dela para mudar a hierarquia. Clique para editar.' }) : h('span', { class: 'hint', text: 'Clique em uma pessoa para ver os dados.' }));
  const legenda = h('div', { class: 'org-legenda', id: 'org-legenda' }, h('span', { class: 'hint', text: 'Setores (clique para expandir e destacar):' }),
    setores.map(x => { const n = S.funcionarios.filter(f => f.subsetor === x).length; return h('button', { class: 'org-chip' + (o.foco === x ? ' ativo' : ''), type: 'button', 'data-setor': x, style: `--cor:${corSetorMapa(x)}`, 'aria-pressed': String(o.foco === x), onclick: () => focarSetor(x) }, h('i', { class: 'sw-cor', style: `--c:${corSetorMapa(x)}` }), `${x} (${n})`); }));
  const filhosOrg = n => {
    const folhas = n.filhos.every(c => !c.filhos.length);
    if (folhas && n.filhos.length > 6) { const cols = n.filhos.length <= 14 ? 3 : 4; return h('div', { class: 'org-equipe-wrap' }, h('div', { class: 'org-stub' }), h('div', { class: 'org-equipe', style: `--cols:${cols}`, 'data-equipe': String(n.id) }, n.filhos.map(c => h('div', { class: 'org-folha' }, caixaOrg(c))))); }
    return h('ul', {}, n.filhos.map(c => h('li', {}, caixaOrg(c), c.filhos.length && o.aberto.has(c.id) ? filhosOrg(c) : null)));
  };
  const raiz = h('ul', {}, topo.map(n => h('li', {}, caixaOrg(n), n.filhos.length && o.aberto.has(n.id) ? filhosOrg(n) : null)));
  return h('div', {}, barra, legenda, h('p', { class: 'meta-line', id: 'org-resumo', text: `${nTotal} posições no organograma (${S.funcionarios.filter(f => f.vaga).length} vagas)` }),
    h('div', { class: 'org-wrap' }, h('div', { class: 'org', id: 'organograma', style: `zoom:${o.zoom}` }, raiz)));
}
function avatarOrg() {
  return sv('svg', { viewBox: '0 0 64 64', 'aria-hidden': 'true', class: 'org-silhueta' }, sv('circle', { cx: 32, cy: 25, r: 11.5 }), sv('path', { d: 'M7 66c0-17 11-26 25-26s25 9 25 26z' }));
}
function caixaOrg(n) {
  const o = S.org, adm = pode('org.editar'), f = n.f, ext = !f, aberto = o.aberto && o.aberto.has(n.id), arrasta = !ext && adm;
  const cor = f ? corSetorMapa(f.subsetor) : '#94a3b8';
  const apagado = o.foco && (!f || f.subsetor !== o.foco);
  const box = h('div', { class: 'org-no' + (ext ? ' ext' : '') + (f && f.vaga ? ' vaga' : '') + (o.achados && o.achados.has(n.id) ? ' achado' : '') + (apagado ? ' apagado' : ''), 'data-no': String(n.id), style: `--cor:${cor}`, tabindex: '0', role: 'button',
    draggable: arrasta ? 'true' : null, title: ext ? `${n.nome} (gestor fora da planilha)` : [f.vaga ? 'Vaga aberta' : f.nome, f.cargo, f.subsetor, f.horario_trabalho && f.horario_trabalho !== '-' ? 'Horário: ' + f.horario_trabalho : '', f.regime && f.regime !== '-' ? f.regime : ''].filter(Boolean).join(' · '),
    onclick: () => { if (ext) abrirExterno(n); else if (adm && f.vaga) abrirFormColab({ modo: 'editar', f }); else abrirFicha(f); },
    onkeydown: e => { if (e.key === 'Enter' && e.target === box) { e.preventDefault(); box.click(); } } },
    h('div', { class: 'org-avatar' }, (f && !f.vaga && urlFoto(f)) ? h('img', { class: 'org-foto', src: urlFoto(f), alt: '', loading: 'lazy' }) : avatarOrg(),
      n.filhos.length ? h('button', { class: 'org-toggle', type: 'button', 'aria-expanded': String(!!aberto), 'aria-label': aberto ? 'Recolher equipe' : `Mostrar ${n.filhos.length} subordinados`,
        onclick: e => { e.stopPropagation(); if (aberto) o.aberto.delete(n.id); else o.aberto.add(n.id); atualizarOrg(true); } }, aberto ? '−' : `+${n.filhos.length}`) : null),
    h('div', { class: 'org-nome', text: ext ? n.nome : (f.vaga ? 'Vaga aberta' : nomeExibicao(f)) }),
    h('div', { class: 'org-meta', text: ext ? 'Fora da planilha' : (f.vaga ? cargoCurto(f.cargo) : [f.nivel, f.subsetor].filter(Boolean).join(' · ')) || '—' }));
  if (arrasta) box.addEventListener('dragstart', e => { o.arrasto = { id: n.id, proibidos: new Set([n.id, ...subordinadosDe(n.id)]) }; e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', String(n.id)); } catch { /* ok */ } box.classList.add('arrastando'); });
  if (arrasta) box.addEventListener('dragend', () => { o.arrasto = null; box.classList.remove('arrastando'); document.querySelectorAll('.org-no.alvo').forEach(x => x.classList.remove('alvo')); });
  if (adm) {
    box.addEventListener('dragover', e => { const a = o.arrasto; if (!a || (typeof n.id === 'number' && a.proibidos.has(n.id)) || (f && f.vaga)) return; e.preventDefault(); box.classList.add('alvo'); });
    box.addEventListener('dragleave', () => box.classList.remove('alvo'));
    box.addEventListener('drop', e => { e.preventDefault(); box.classList.remove('alvo'); const a = o.arrasto; if (a) moverNo(a.id, n); });
  }
  return box;
}
/* Clicar em um setor da legenda abre os caminhos até todos os seus integrantes e deixa os demais esmaecidos */
function focarSetor(setor) {
  const o = S.org;
  if (o.foco === setor) { o.foco = null; atualizarOrg(true); return; }
  o.foco = setor; const topo = arvoreOrg(), paiDe = new Map(); percorrer(topo, (n, pai) => paiDe.set(n.id, pai));
  if (!o.aberto) o.aberto = expandirPadrao(topo);
  percorrer(topo, n => { if (n.f && n.f.subsetor === setor) { let p = paiDe.get(n.id); while (p) { o.aberto.add(p.id); p = paiDe.get(p.id); } } });
  o.autoAjuste = true; atualizarOrg(true);
}
function ajustarOrg() {
  const wrap = $('.org-wrap'), org = $('#organograma'); if (!wrap || !org) return;
  const z0 = S.org.zoom || 1; org.style.zoom = 1; const natural = org.scrollWidth || 1;
  const z = Math.max(0.3, Math.min(1, +((wrap.clientWidth - 28) / natural).toFixed(2)));
  S.org.zoom = z; org.style.zoom = z; const v = $('#org-zoom-val'); if (v) v.textContent = Math.round(z * 100) + '%'; void z0;
}
async function moverNo(id, alvo) {
  const f = S.funcionarios.find(x => x.id === id); if (!f) return;
  const ext = !alvo.f, destino = ext ? alvo.nome : alvo.f.nome;
  if (!ext && alvo.f.id === f.superior_id) return;
  if (!confirm(`Mover ${f.vaga ? 'a vaga' : f.nome} para ficar sob ${destino}?`)) return;
  const patch = ext ? { superior_id: null, gestor_nome: alvo.nome } : { superior_id: alvo.f.id, gestor_nome: nomeExibicao(alvo.f) };
  await acao(async () => { await api.atualizarFuncionario(id, patch); if (!ext) await garantirCorEquipe(alvo.f.id); await atualizarDepois(); }, 'Organograma atualizado.');
}
function abrirExterno(n) {
  const adm = ehAdmin();
  const corpo = h('div', {}, h('p', { text: `${n.nome} aparece como gestor de ${n.filhos.length} ${n.filhos.length === 1 ? 'pessoa' : 'pessoas'}, mas não está na planilha de colaboradores.` }),
    adm ? h('p', { class: 'hint', text: 'Para editar essa pessoa no organograma, cadastre-a na planilha. Quem a tem como gestor passa a ficar ligado a ela.' }) : null);
  const dlg = modal({ titulo: n.nome, corpo, rodape: adm ? [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Fechar'), h('button', { class: 'btn primary', id: 'org-cadastrar-ext', type: 'button', onclick: async () => {
    const ok = await acao(async () => { const id = await api.criarFuncionario({ nome: n.nome, cargo: null, subsetor: null }); await recarregar(); for (const c of n.filhos) await api.atualizarFuncionario(c.id, { superior_id: id, gestor_nome: n.nome }); await atualizarDepois(); }, `${n.nome} cadastrado(a) na planilha.`);
    if (ok) dlg.close();
  } }, 'Cadastrar na planilha')] : null });
}
function buscarNoOrganograma() {
  const o = S.org, t = norm(o.busca); o.achados = new Set();
  if (t) {
    const topo = arvoreOrg(); const ach = [];
    percorrer(topo, (n, pai) => { if (norm(`${n.nome} ${n.f ? n.f.cargo || '' : ''}`).includes(t)) ach.push([n, pai]); });
    const paiDe = new Map(); percorrer(topo, (n, pai) => paiDe.set(n.id, pai));
    if (!o.aberto) o.aberto = expandirPadrao(topo);
    ach.forEach(([n]) => { o.achados.add(n.id); let p = paiDe.get(n.id); while (p) { o.aberto.add(p.id); p = paiDe.get(p.id); } });
    if (ach.length) o.rolarPara = String(ach[0][0].id);
  }
  atualizarOrg(true);
}

/* ================= GERÊNCIA & COORDENAÇÃO (só administradores) ================= */
const corTema = nome => (TEMAS.find(t => t.nome === nome) || { cor: '#64748b' }).cor;
const fmtDH = ts => { if (!ts) return ''; const d = new Date(ts); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const fmtTamanho = n => { n = Number(n) || 0; return n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(n < 10240 ? 1 : 0).replace('.', ',')} KB` : `${(n / 1048576).toFixed(1).replace('.', ',')} MB`; };
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const comentariosDe = id => S.comentarios.filter(c => c.topico_id === id);
const anexosDe = (id, comentarioId = null) => S.anexos.filter(a => a.topico_id === id && (a.comentario_id ?? null) === comentarioId);
const nAnexosDe = id => S.anexos.filter(a => a.topico_id === id).length;
const souAutor = x => x.criado_por == null || x.criado_por === S.perfil.id;   // mesma regra do banco: autor (ou autor já removido)

/* Escolha de arquivos: lista o que foi escolhido, barra o que passa de 10 MB e limita a quantidade */
function seletorArquivos(rotulo, onMudou) {
  const lista = [];
  const caixa = h('div', { class: 'arq-escolhidos' });
  const input = h('input', { type: 'file', multiple: true, class: 'sr-only', tabindex: '-1', 'aria-hidden': 'true', onchange: () => { adicionar([...input.files]); input.value = ''; } });
  function desenhar() {
    subst(caixa, lista.map((f, i) => h('span', { class: 'arq-chip' }, h('span', { class: 'arq-nome', text: f.name }), h('small', { text: fmtTamanho(f.size) }),
      h('button', { type: 'button', class: 'arq-x', 'aria-label': `Remover ${f.name}`, onclick: () => { lista.splice(i, 1); desenhar(); } }, '×'))));
    if (onMudou) onMudou(lista.length);
  }
  function adicionar(novos) {
    for (const f of novos) {
      if (f.size > MAX_ARQUIVO) { toast(`"${f.name}" passa de 10 MB e não foi anexado.`, true); continue; }
      if (lista.length >= MAX_ARQUIVOS) { toast(`Máximo de ${MAX_ARQUIVOS} arquivos por envio.`, true); break; }
      lista.push(f);
    }
    desenhar();
  }
  const botao = h('button', { type: 'button', class: 'btn sm', 'data-acao': 'anexar', onclick: () => input.click() }, rotulo);
  return { el: h('div', { class: 'anexar' }, h('div', { class: 'anexar-linha' }, botao, h('small', { class: 'hint', text: `Até ${MAX_ARQUIVOS} arquivos, 10 MB cada.` })), input, caixa), input, arquivos: () => lista.slice(), limpar: () => { lista.length = 0; desenhar(); } };
}

async function abrirAnexo(a) {
  try {
    const previa = /^image\/|^application\/pdf$/.test(a.tipo || '');   // imagem e PDF abrem numa nova aba; o resto baixa
    const url = await api.urlAnexo(a, !previa);
    const l = h('a', { href: url, target: '_blank', rel: 'noopener', download: previa ? null : a.nome });
    document.body.append(l); l.click(); l.remove();
  } catch (e) { toast(erroAmigavel(e), true); }
}
async function refrescarGerencia() {
  try { await recarregar(); } catch (e) { toast(erroAmigavel(e), true); return; }
  atualizarGerencia(); desenharTopico();
}

function linhaAnexo(a) {
  return h('li', { class: 'anexo', 'data-anexo': a.id },
    h('button', { type: 'button', class: 'anexo-nome', title: 'Abrir ou baixar', onclick: () => abrirAnexo(a) }, a.nome),
    h('small', { text: `${fmtTamanho(a.tamanho)} · ${a.criado_por_nome || '—'}` }),
    souAutor(a) ? h('button', { type: 'button', class: 'linkbtn danger-link', 'data-acao': 'excluir-anexo', onclick: async () => {
      if (!confirm(`Remover o anexo "${a.nome}"? Não é possível desfazer.`)) return;
      if (await acao(() => api.excluirAnexo(a), 'Anexo removido.')) await refrescarGerencia();
    } }, 'Remover') : null);
}

/* ---- tela principal da aba ---- */
function viewGerencia() {
  const g = S.ger; if (!g.sub) g.sub = 'topicos';
  const nPend = (S.vagas || []).filter(v => v.status === 'pendente').length, nDesl = (S.deslig || []).filter(v => v.status === 'pendente').length;
  const sub = (id, rot) => h('button', { class: 'subtab', type: 'button', role: 'tab', id: 'ger-sub-' + id, 'aria-selected': String(g.sub === id), onclick: () => { if (g.sub !== id) { g.sub = id; render(); } } }, rot);
  return h('div', {},
    h('div', { class: 'subtabs', role: 'tablist', 'aria-label': 'Seções de Gerência e Coordenação' }, sub('topicos', 'Tópicos'), sub('vagas', nPend ? `Vagas e Movimentações Internas (${nPend})` : 'Vagas e Movimentações Internas'), sub('deslig', nDesl ? `Desligamentos (${nDesl})` : 'Desligamentos')),
    g.sub === 'vagas' ? viewVagas() : g.sub === 'deslig' ? viewDesligamentos() : viewTopicos());
}
function viewTopicos() {
  const g = S.ger;
  const alternar = v => () => { if (g.estado !== v) { g.estado = v; render(); } };
  ui.gerBtnAbertos = h('button', { type: 'button', id: 'ger-v-abertos', 'aria-pressed': String(g.estado === 'abertos'), onclick: alternar('abertos') }, 'Abertos');
  ui.gerBtnHist = h('button', { type: 'button', id: 'ger-v-historico', 'aria-pressed': String(g.estado === 'historico'), onclick: alternar('historico') }, 'Histórico');
  const autores = [...new Set(S.topicos.map(t => t.criado_por_nome).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const selAutor = h('select', { id: 'gf-autor', onchange: e => { g.autor = e.target.value; atualizarGerencia(); } }, h('option', { value: '' }, 'Todos'), autores.map(n => h('option', { value: n }, n)));
  selAutor.value = g.autor;
  ui.gerTemas = h('div', { class: 'subtabs temas', id: 'ger-temas', role: 'group', 'aria-label': 'Filtrar por tema' });
  ui.gerLista = h('div', { id: 'ger-lista' });
  return h('div', {},
    h('div', { class: 'page-head' },
      h('div', {}, h('h1', { text: 'Gerência & Coordenação' }), h('p', { text: 'Espaço exclusivo dos administradores para discutir pautas de gestão. Cada tópico aceita anexos e comentários; ao concluir, ele vai para o Histórico.' })),
      h('div', { class: 'head-acoes' },
        h('div', { class: 'seg seg-btn', role: 'group', 'aria-label': 'Tópicos abertos ou histórico' }, ui.gerBtnAbertos, ui.gerBtnHist),
        h('button', { class: 'btn primary', id: 'ger-novo', disabled: S.gerIndisponivel, onclick: () => abrirFormTopico(null) }, '+ Novo tópico'))),
    S.gerIndisponivel ? h('div', { class: 'err', id: 'ger-indisponivel', style: 'margin:0 0 14px', text: 'O banco de dados ainda não tem as tabelas desta aba. Rode o arquivo atualizacao_07_gerencia.sql no Supabase (veja o README) e recarregue a página.' }) : null,
    h('div', { class: 'card panel' },
      h('div', { class: 'filters' },
        h('div', { class: 'field' }, h('label', { for: 'gf-busca', text: 'Buscar' }),
          h('input', { id: 'gf-busca', type: 'search', placeholder: 'Título, descrição ou comentário...', autocomplete: 'off', value: g.busca, oninput: e => { g.busca = e.target.value; atualizarGerencia(); } })),
        h('div', { class: 'field' }, h('label', { for: 'gf-autor', text: 'Aberto por' }), selAutor)),
      h('div', { class: 'filters-foot' }, ui.gerTemas,
        h('button', { class: 'linkbtn', type: 'button', onclick: () => { Object.assign(g, { tema: '', autor: '', busca: '' }); render(); } }, 'Limpar filtros'))),
    ui.gerLista);
}

function atualizarGerencia() {
  atualizarDeslig(); atualizarVagas();   // as sub-abas de vagas e desligamentos usa o mesmo gatilho de atualização
  if (!ui.gerLista || !document.body.contains(ui.gerLista)) return;
  const g = S.ger, hist = g.estado === 'historico';
  const nAb = S.topicos.filter(t => !t.concluido).length, nHi = S.topicos.length - nAb;
  ui.gerBtnAbertos.textContent = `Abertos (${nAb})`; ui.gerBtnHist.textContent = `Histórico (${nHi})`;
  const base = S.topicos.filter(t => !!t.concluido === hist);
  const busca = norm(g.busca);
  const texto = t => norm([t.titulo, t.descricao, ...comentariosDe(t.id).map(c => textoPlano(c.texto)), ...S.anexos.filter(a => a.topico_id === t.id).map(a => a.nome)].filter(Boolean).join(' '));
  const passa = (t, comTema) => (!comTema || !g.tema || t.tema === g.tema) && (!g.autor || t.criado_por_nome === g.autor) && (!busca || texto(t).includes(busca));
  const pilula = (valor, rotulo, n) => h('button', { type: 'button', class: 'subtab tema' + (valor ? '' : ' todos'), style: `--cor:${valor ? corTema(valor) : 'var(--brand)'}`, 'data-tema': valor, 'aria-pressed': String(g.tema === valor),
    onclick: () => { g.tema = valor; atualizarGerencia(); } }, valor ? h('span', { class: 'dot', 'aria-hidden': 'true' }) : null, `${rotulo} (${n})`);
  subst(ui.gerTemas, pilula('', 'Todos os temas', base.filter(t => passa(t, false)).length), TEMAS.map(t => pilula(t.nome, t.nome, base.filter(x => x.tema === t.nome && passa(x, false)).length)));
  const lista = base.filter(t => passa(t, true)).sort(hist
    ? (a, b) => (b.concluido_em || '').localeCompare(a.concluido_em || '') || b.id - a.id
    : (a, b) => b.atualizado_em.localeCompare(a.atualizado_em) || b.id - a.id);
  const filtrando = !!(g.tema || g.autor || busca);
  subst(ui.gerLista, secao(hist ? 'Tópicos concluídos' : 'Tópicos em aberto', lista.length),
    lista.length ? h('div', { class: 'grid' }, lista.map(cardTopico))
      : h('div', { class: 'empty', text: filtrando ? 'Nenhum tópico encontrado com esses filtros.' : hist ? 'Nenhum tópico concluído ainda. Quando você marcar um tópico como concluído, ele aparece aqui.' : 'Nenhum tópico em aberto. Use "+ Novo tópico" para abrir uma discussão.' }));
}

function cardTopico(t) {
  const nc = comentariosDe(t.id).length, na = nAnexosDe(t.id);
  const check = h('button', { type: 'button', class: 'topico-check' + (t.concluido ? ' on' : ''), 'data-acao': 'concluir', 'aria-pressed': String(!!t.concluido),
    'aria-label': t.concluido ? `Reabrir o tópico ${t.titulo}` : `Marcar como concluído o tópico ${t.titulo}`, title: t.concluido ? 'Reabrir tópico' : 'Marcar como concluído',
    onclick: ev => { ev.stopPropagation(); alternarConcluido(t); } }, t.concluido ? '✓' : '');
  return h('article', { class: 'aviso topico' + (t.concluido ? ' feito' : ''), style: `--cor:${corTema(t.tema)}`, 'data-id': t.id, onclick: ev => { if (!ev.target.closest('button')) abrirTopico(t.id); } },
    h('div', { class: 'topo' },
      h('div', { class: 'topico-tit' }, check, h('h3', {}, h('button', { type: 'button', class: 'topico-titulo', 'data-acao': 'abrir', onclick: () => abrirTopico(t.id), text: t.titulo }))),
      h('span', { class: 'tag', text: t.tema })),
    h('div', { class: 'meta', text: `Aberto por ${t.criado_por_nome || '—'} em ${fmtDH(t.criado_em).slice(0, 10)}` }),
    t.descricao ? h('div', { class: 'topico-resumo', text: t.descricao }) : null,
    h('div', { class: 'foot' },
      h('span', { class: 'topico-cont', text: [plural(nc, 'comentário', 'comentários'), na ? plural(na, 'anexo', 'anexos') : null].filter(Boolean).join(' · ') }),
      h('span', { text: t.concluido ? `Concluído em ${fmtDH(t.concluido_em).slice(0, 10)}` : `Última atividade ${fmtDH(t.atualizado_em)}` })));
}

async function alternarConcluido(t) {
  const concluir = !t.concluido;
  const ok = await acao(() => api.concluirTopico(t.id, concluir), concluir ? 'Tópico concluído e movido para o Histórico.' : 'Tópico reaberto e devolvido para os abertos.');
  if (ok) { try { await recarregar(); } catch (e) { toast(erroAmigavel(e), true); } atualizarGerencia(); }
}

/* ---- novo tópico / editar tópico ---- */
function abrirFormTopico(existente) {
  const editando = !!existente;
  const titulo = h('input', { id: 'nt-titulo', type: 'text', maxlength: '140', required: true, placeholder: 'Ex.: Plano de metas do próximo trimestre', value: editando ? existente.titulo : '' });
  const tema = h('select', { id: 'nt-tema', required: true }, h('option', { value: '' }, 'Selecione...'), TEMAS.map(t => h('option', { value: t.nome }, t.nome)));
  if (editando) tema.value = existente.tema;
  const desc = h('textarea', { id: 'nt-desc', maxlength: '4000', placeholder: 'Contexto, pontos a decidir, próximos passos...', value: editando ? (existente.descricao || '') : '' });
  const arqs = editando ? null : seletorArquivos('Anexar arquivos');
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const form = h('form', { id: 'form-topico', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    const d = { titulo: titulo.value.trim(), tema: tema.value, descricao: desc.value.trim() };
    const m = !d.titulo ? 'Informe o título do tópico.' : !d.tema ? 'Escolha o tema do tópico.' : '';
    if (m) { erro.textContent = m; erro.classList.remove('hidden'); return; }
    const btn = $('#nt-salvar'); btn.disabled = true;
    let res = null;
    const ok = await acao(async () => { if (editando) await api.editarTopico(existente.id, d); else res = await api.criarTopico(d, arqs.arquivos()); }, editando ? 'Tópico atualizado.' : null);
    if (!ok) { btn.disabled = false; return; }
    dlg.close();
    if (!editando) {
      if (res && res.falhas && res.falhas.length) toast('Tópico criado, mas alguns anexos falharam: ' + res.falhas.join(' · '), true); else toast('Tópico criado.');
      if (S.ger.estado !== 'abertos') { S.ger.estado = 'abertos'; await refrescarGerencia(); render(); return; }
    }
    await refrescarGerencia();
  } },
    h('div', { class: 'form-grid' },
      h('div', { class: 'field span-all' }, h('label', { for: 'nt-titulo', text: 'Título' }), titulo),
      h('div', { class: 'field' }, h('label', { for: 'nt-tema', text: 'Tema' }), tema),
      h('div', { class: 'field span-all' }, h('label', { for: 'nt-desc', text: 'Descrição' }), desc),
      editando ? null : h('div', { class: 'field span-all' }, h('label', { text: 'Anexos' }), arqs.el),
      erro));
  const dlg = modal({ titulo: editando ? 'Editar tópico' : 'Novo tópico', corpo: form,
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', id: 'nt-salvar', type: 'submit', form: 'form-topico' }, editando ? 'Salvar alterações' : 'Criar tópico')] });
  titulo.focus();
}

/* ---- discussão de um tópico (detalhe, anexos e comentários) ---- */
let dlgTopico = null, corpoTopico = null, topicoAbertoId = null;
function abrirTopico(id) {
  topicoAbertoId = id;
  ui.detA = h('div', { id: 'det-a' }); ui.detB = h('div', { id: 'det-b' });

  const btnEnviarT = h('button', { class: 'btn sm primary hidden', type: 'button', id: 'det-enviar-anexos', onclick: async () => {
    const arqs = selTopico.arquivos(); if (!arqs.length) return;
    btnEnviarT.disabled = true; let falhas = [];
    const ok = await acao(async () => { falhas = await api.anexarAoTopico(topicoAbertoId, arqs); }, null);
    btnEnviarT.disabled = false; if (!ok) return;
    selTopico.limpar();
    if (falhas.length) toast('Alguns anexos falharam: ' + falhas.join(' · '), true); else toast('Anexos enviados.');
    await refrescarGerencia();
  } }, 'Enviar anexos');
  const selTopico = seletorArquivos('Anexar ao tópico', n => btnEnviarT.classList.toggle('hidden', n === 0));

  const mc = campoMencao({ id: 'com-texto', maxlength: '4000', placeholder: 'Escreva um comentário... use @ para mencionar um administrador (Ctrl+Enter para enviar)', 'aria-label': 'Novo comentário' }, candidatosGerencia);
  const txt = mc.ta;
  const btnCom = h('button', { class: 'btn primary', type: 'button', id: 'com-enviar', onclick: enviarComentario }, 'Comentar');
  const selCom = seletorArquivos('Anexar arquivos');
  txt.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); enviarComentario(); } });
  async function enviarComentario() {
    const texto = mc.valor().trim(), arqs = selCom.arquivos();
    if (!texto && !arqs.length) { toast('Escreva um comentário ou anexe um arquivo.', true); return; }
    btnCom.disabled = true; let res = null;
    const ok = await acao(async () => { res = await api.criarComentario(topicoAbertoId, texto, arqs); }, null);
    btnCom.disabled = false; if (!ok) return;
    txt.value = ''; selCom.limpar();
    if (res && res.falhas && res.falhas.length) toast('Comentário publicado, mas alguns anexos falharam: ' + res.falhas.join(' · '), true); else toast('Comentário publicado.');
    await refrescarGerencia();
    const corpo = corpoTopico && corpoTopico.closest('.dlg-body'); if (corpo) corpo.scrollTop = corpo.scrollHeight;
  }

  corpoTopico = h('div', { id: 'topico-detalhe' }, ui.detA,
    h('div', { class: 'det-anexar' }, selTopico.el, btnEnviarT),
    ui.detB,
    h('div', { class: 'coment-form' }, mc.el, h('div', { class: 'coment-form-foot' }, selCom.el, btnCom)));
  dlgTopico = modal({ titulo: 'Tópico de discussão', corpo: corpoTopico, largo: true });
  dlgTopico.addEventListener('close', () => { dlgTopico = null; corpoTopico = null; topicoAbertoId = null; ui.detA = ui.detB = null; atualizarGerencia(); });
  desenharTopico();
}

function desenharTopico() {
  if (!dlgTopico || !ui.detA || !ui.detB) return;
  const t = S.topicos.find(x => x.id === topicoAbertoId);
  if (!t) { dlgTopico.close(); return; }
  const anexosT = anexosDe(t.id), coments = comentariosDe(t.id).slice().sort((a, b) => a.criado_em.localeCompare(b.criado_em) || a.id - b.id);
  const meu = souAutor(t);
  subst(ui.detA,
    h('div', { class: 'det-head', style: `--cor:${corTema(t.tema)}` },
      h('div', { class: 'det-tags' }, h('span', { class: 'tag', text: t.tema }), h('span', { class: 'chip ' + (t.concluido ? 'aprovado' : 'pendente'), text: t.concluido ? 'Concluído' : 'Em aberto' })),
      h('h3', { class: 'det-titulo', text: t.titulo }),
      h('div', { class: 'meta', text: `Aberto por ${t.criado_por_nome || '—'} em ${fmtDH(t.criado_em)}` + (t.concluido ? ` · Concluído por ${t.concluido_por_nome || '—'} em ${fmtDH(t.concluido_em)}` : '') })),
    t.descricao ? h('div', { class: 'obs det-desc', text: t.descricao }) : h('div', { class: 'hint', text: 'Sem descrição.' }),
    h('div', { class: 'det-acoes' },
      h('button', { class: 'btn sm ' + (t.concluido ? '' : 'ok'), type: 'button', 'data-acao': 'concluir-detalhe', onclick: async () => {
        const concluir = !t.concluido;
        if (await acao(() => api.concluirTopico(t.id, concluir), concluir ? 'Tópico concluído e movido para o Histórico.' : 'Tópico reaberto e devolvido para os abertos.')) {
          try { await recarregar(); } catch (e) { toast(erroAmigavel(e), true); }
          if (dlgTopico) dlgTopico.close();
        }
      } }, t.concluido ? 'Reabrir tópico' : 'Concluir tópico'),
      meu ? h('button', { class: 'btn sm', type: 'button', 'data-acao': 'editar-topico', onclick: () => abrirFormTopico(t) }, 'Editar') : null,
      meu ? h('button', { class: 'btn sm danger', type: 'button', 'data-acao': 'excluir-topico', onclick: async () => {
        const nc = coments.length, na = nAnexosDe(t.id);
        if (!confirm(`Excluir o tópico "${t.titulo}" com ${plural(nc, 'comentário', 'comentários')} e ${plural(na, 'anexo', 'anexos')}? Não é possível desfazer. Para só tirá-lo da lista de abertos, use "Concluir tópico".`)) return;
        if (await acao(() => api.excluirTopico(t.id), 'Tópico excluído.')) { try { await recarregar(); } catch (e) { toast(erroAmigavel(e), true); } if (dlgTopico) dlgTopico.close(); }
      } }, 'Excluir') : null),
    h('h4', { class: 'det-sub', text: `Anexos do tópico (${anexosT.length})` }),
    anexosT.length ? h('ul', { class: 'anexos' }, anexosT.map(linhaAnexo)) : h('div', { class: 'hint', text: 'Nenhum arquivo anexado ao tópico.' }));
  subst(ui.detB,
    h('h4', { class: 'det-sub', text: `Comentários (${coments.length})` }),
    coments.length ? h('ul', { class: 'coments' }, coments.map(c => {
      const ax = anexosDe(t.id, c.id);
      return h('li', { class: 'coment', 'data-coment': c.id },
        h('div', { class: 'coment-head' }, h('strong', { text: c.criado_por_nome || '—' }), h('small', { text: fmtDH(c.criado_em) }),
          souAutor(c) ? h('button', { type: 'button', class: 'linkbtn danger-link', 'data-acao': 'excluir-comentario', onclick: async () => {
            if (!confirm('Excluir este comentário e os anexos dele? Não é possível desfazer.')) return;
            if (await acao(() => api.excluirComentario(c.id), 'Comentário excluído.')) await refrescarGerencia();
          } }, 'Excluir') : null),
        c.texto ? h('div', { class: 'coment-texto' }, textoComMencoes(c.texto)) : null,
        ax.length ? h('ul', { class: 'anexos' }, ax.map(linhaAnexo)) : null);
    })) : h('div', { class: 'hint', text: 'Ainda não há comentários. Seja o primeiro a comentar.' }));
}

/* ================= MENÇÕES (@) ================= */
/* No texto salvo, a menção vira @[Nome|id]. Na tela aparece como @Nome. O banco lê esse formato e cria a notificação. */
const RE_MENCAO = /@\[([^\]|]+)\|(\d+)\]/g;
const textoPlano = t => String(t ?? '').replace(RE_MENCAO, '@$1');
function textoComMencoes(texto) {
  const s = String(texto ?? ''), out = []; let ult = 0;
  for (const m of s.matchAll(RE_MENCAO)) {
    out.push(s.slice(ult, m.index));
    out.push(h('span', { class: 'mencao' + (S.perfil && Number(m[2]) === S.perfil.id ? ' eu' : ''), text: '@' + m[1] }));
    ult = m.index + m[0].length;
  }
  out.push(s.slice(ult));
  return out;
}

/* Caixa de texto com sugestão de pessoas ao digitar @. candidatos() devolve os perfis que podem ser mencionados. */
function campoMencao(attrs, candidatos) {
  const ta = h('textarea', attrs);
  const lista = h('ul', { class: 'mencao-lista hidden', role: 'listbox', 'aria-label': 'Pessoas para mencionar' });
  const caixa = h('div', { class: 'mencao-caixa' }, ta, lista);
  let opcoes = [], ativo = 0, inicio = -1;
  const fechar = () => { lista.classList.add('hidden'); opcoes = []; inicio = -1; };
  function desenhar() {
    subst(lista, opcoes.map((p, i) => h('li', { role: 'option', class: i === ativo ? 'ativo' : '', 'aria-selected': String(i === ativo), 'data-mencao': p.id,
      onmousedown: e => { e.preventDefault(); escolher(p); } }, h('strong', { text: p.nome }), h('small', { text: nomePapel(p.papel) }))));
    lista.classList.remove('hidden');
  }
  function consultar() {
    const pos = ta.selectionStart, m = /(?:^|\s)@([^\n@]{0,40})$/.exec(ta.value.slice(0, pos));
    if (!m) return fechar();
    const q = norm(m[1]); inicio = pos - m[1].length - 1;
    opcoes = candidatos().filter(p => norm(p.nome).includes(q)).sort(byNome).slice(0, 6);
    if (!opcoes.length) return fechar();
    ativo = 0; desenhar();
  }
  function escolher(p) {
    const pos = ta.selectionStart, rotulo = '@' + p.nome;
    ta.value = ta.value.slice(0, inicio) + rotulo + ' ' + ta.value.slice(pos);
    const nova = inicio + rotulo.length + 1; ta.setSelectionRange(nova, nova);
    fechar(); ta.focus();
  }
  ta.addEventListener('input', consultar);
  ta.addEventListener('click', consultar);
  ta.addEventListener('blur', () => setTimeout(fechar, 150));
  ta.addEventListener('keydown', e => {
    if (lista.classList.contains('hidden') || !opcoes.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); ativo = (ativo + 1) % opcoes.length; desenhar(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); ativo = (ativo - 1 + opcoes.length) % opcoes.length; desenhar(); }
    else if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); e.stopPropagation(); escolher(opcoes[ativo]); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fechar(); }
  }, true);
  /* Texto para salvar: troca cada "@Nome" (de quem pode ser mencionado) por @[Nome|id] */
  function valor() {
    let t = ta.value;
    candidatos().slice().sort((a, b) => b.nome.length - a.nome.length).forEach(p => { t = t.split('@' + p.nome).join(`@[${p.nome}|${p.id}]`); });
    return t;
  }
  return { el: caixa, ta, valor, limpar: () => { ta.value = ''; fechar(); } };
}
const candidatosGerencia = () => S.perfis.filter(p => p.papel === 'admin' && p.id !== S.perfil.id);   // a aba é só de administradores
const candidatosDem = d => d ? S.perfis.filter(p => p.id !== S.perfil.id && (p.papel === 'admin' || p.id === d.responsavel_id)) : [];

/* ================= NOTIFICAÇÕES ================= */
const TIPOS_NOTIF = {
  comunicado_novo: { cor: '#0369a1', glifo: '✉', aba: 'comunicados' },
  mencao_comunicado: { cor: '#be185d', glifo: '@', aba: 'comunicados' },
  comentario_comunicado: { cor: '#0369a1', glifo: '✎', aba: 'comunicados' },
  meta_resultado: { cor: '#0f766e', glifo: '★', aba: 'metas' },
  aviso_aprovado: { cor: '#16a34a', glifo: '✓', aba: 'avisos' },
  aviso_recusado: { cor: '#dc2626', glifo: '✕', aba: 'avisos' },
  analise_editada: { cor: '#d97706', glifo: '✎', aba: 'analises' },
  analise_excluida: { cor: '#dc2626', glifo: '×', aba: 'analises' },
  lugar: { cor: '#0369a1', glifo: '⌂', aba: 'mapa' },
  colaborador_novo: { cor: '#0f766e', glifo: '+', aba: 'org' },
  desligamento_aprovado: { cor: '#16a34a', glifo: '✓', aba: 'org' },
  desligamento_recusado: { cor: '#dc2626', glifo: '✕', aba: 'org' },
  gestor_alterado: { cor: '#7e3ff2', glifo: '⇄', aba: 'org' },
  mencao_topico: { cor: '#be185d', glifo: '@', aba: 'gerencia' },
  mencao_demanda: { cor: '#be185d', glifo: '@', aba: 'demandas' },
  mencao_aviso: { cor: '#be185d', glifo: '@', aba: 'avisos' },
  comentario_aviso: { cor: '#0369a1', glifo: '✎', aba: 'avisos' },
  gestor_removido: { cor: '#d97706', glifo: '!', aba: 'avisos' },
  pdi_novo: { cor: '#006ECF', glifo: '★', aba: 'pdi' },
  mencao_pdi: { cor: '#be185d', glifo: '@', aba: 'pdi' },
  comentario_pdi: { cor: '#0369a1', glifo: '✎', aba: 'pdi' }
};
const rotuloNotif = t => String(t || '').replace(/Comunicação e Alinhamentos/g, 'CS Comunica');
const naoLidas = () => S.notifs.filter(n => !n.lida).length;
const maiorNotifId = () => S.notifs.reduce((m, n) => Math.max(m, n.id), 0);
const rotuloLugarSeguro = id => lugarValido(id) ? rotuloLugar(id) : String(id || '');
function textoNotif(n) {
  const d = n.dados || {};
  if (n.tipo === 'lugar') {
    if (d.acao === 'novo') return `Seu lugar no mapa agora é ${rotuloLugarSeguro(d.lugar)}${d.de ? ` (antes: ${rotuloLugarSeguro(d.de)})` : ''}.`;
    return `Você deixou o seu lugar no mapa (${rotuloLugarSeguro(d.lugar)}).`;
  }
  return rotuloNotif(n.mensagem || '');
}
function avisarNovasNotificacoes(maiorAntes) {
  const novas = S.notifs.filter(n => !n.lida && n.id > maiorAntes).length;
  if (novas) toast(novas === 1 ? 'Você tem 1 notificação nova.' : `Você tem ${novas} notificações novas.`);
}

function viewNotificacoes() {
  const f = S.notif;
  const alternar = v => () => { if (f.filtro !== v) { f.filtro = v; render(); } };
  ui.notifLista = h('div', { id: 'notif-lista' });
  return h('div', {},
    h('div', { class: 'page-head' },
      h('div', {}, h('h1', { text: 'Notificações' }), h('p', { text: 'O que aconteceu com você no site: menções, decisões sobre os seus avisos, mudanças no mapa e na sua gestão.' })),
      h('div', { class: 'head-acoes' },
        h('div', { class: 'seg seg-btn', role: 'group', 'aria-label': 'Filtrar notificações' },
          h('button', { type: 'button', id: 'notif-todas', 'aria-pressed': String(f.filtro === 'todas'), onclick: alternar('todas') }, 'Todas'),
          h('button', { type: 'button', id: 'notif-nao-lidas', 'aria-pressed': String(f.filtro === 'nao-lidas'), onclick: alternar('nao-lidas') }, 'Não lidas')),
        h('button', { class: 'btn', id: 'notif-ler-todas', onclick: marcarTodasLidas }, 'Marcar todas como lidas'),
        h('button', { class: 'btn', id: 'notif-limpar', onclick: limparNotifLidas }, 'Limpar lidas'))),
    S.notifIndisponivel ? h('div', { class: 'err', id: 'notif-indisponivel', style: 'margin:0 0 14px', text: 'O banco de dados ainda não tem a tabela de notificações. Rode o arquivo atualizacao_08_demandas_notificacoes.sql no Supabase e recarregue a página.' }) : null,
    ui.notifLista);
}

function atualizarNotificacoes() {
  if (!ui.notifLista || !document.body.contains(ui.notifLista)) return;
  const so = S.notif.filtro === 'nao-lidas';
  const arr = S.notifs.filter(n => !so || !n.lida).sort((a, b) => b.criada_em.localeCompare(a.criada_em) || b.id - a.id);
  subst(ui.notifLista,
    h('p', { class: 'meta-line', id: 'notif-total', text: `${arr.length} ${arr.length === 1 ? 'notificação' : 'notificações'}${naoLidas() ? ` · ${naoLidas()} não ${naoLidas() === 1 ? 'lida' : 'lidas'}` : ''}` }),
    arr.length ? h('div', { class: 'notif-lista' }, arr.map(itemNotif))
      : h('div', { class: 'empty', text: so ? 'Nenhuma notificação não lida.' : 'Você ainda não recebeu notificações.' }));
}

function itemNotif(n) {
  const t = TIPOS_NOTIF[n.tipo] || { cor: '#64748b', glifo: '•', aba: null };
  return h('article', { class: 'notif' + (n.lida ? '' : ' nova'), style: `--cor:${t.cor}`, 'data-id': n.id, 'data-tipo': n.tipo },
    h('span', { class: 'notif-ic', 'aria-hidden': 'true', text: t.glifo }),
    h('div', { class: 'notif-corpo' },
      h('div', { class: 'notif-tit', text: rotuloNotif(n.titulo) }),
      h('div', { class: 'notif-msg', text: textoNotif(n) }),
      h('small', { class: 'notif-quando', text: fmtDH(n.criada_em) })),
    h('div', { class: 'acoes' },
      t.aba ? h('button', { class: 'btn sm', 'data-acao': 'abrir-notif', onclick: () => abrirNotif(n) }, 'Abrir') : null,
      n.lida ? null : h('button', { class: 'btn sm', 'data-acao': 'ler-notif', onclick: () => marcarLida(n) }, 'Marcar como lida')));
}

async function marcarLida(n) {
  if (n.lida) return true;
  const ok = await acao(() => api.marcarNotificacao(n.id), null);
  if (ok) { n.lida = true; atualizarBadge(); atualizarNotificacoes(); }
  return ok;
}
async function marcarTodasLidas() {
  if (!naoLidas()) { toast('Não há notificações não lidas.'); return; }
  const ok = await acao(() => api.marcarTodasNotificacoes(), 'Todas as notificações foram marcadas como lidas.');
  if (ok) { S.notifs.forEach(n => { n.lida = true; }); atualizarBadge(); atualizarNotificacoes(); }
}
async function limparNotifLidas() {
  const n = S.notifs.filter(x => x.lida).length;
  if (!n) { toast('Não há notificações lidas para limpar.'); return; }
  if (!confirm(`Apagar ${plural(n, 'notificação lida', 'notificações lidas')}? Não é possível desfazer.`)) return;
  const ok = await acao(() => api.limparNotificacoes(), 'Notificações lidas apagadas.');
  if (ok) { S.notifs = S.notifs.filter(x => !x.lida); atualizarBadge(); atualizarNotificacoes(); }
}
async function abrirNotif(n) {
  const t = TIPOS_NOTIF[n.tipo]; if (!t || !t.aba) return;
  await marcarLida(n);
  const d = n.dados || {};
  if (t.aba === 'gerencia' && !ehAdmin()) return;
  if (n.tipo === 'meta_resultado' && d.mes) S.metas.mes = String(d.mes).slice(0, 7);
  S.aba = t.aba; render();
  if (n.tipo === 'comunicado_novo' || n.tipo === 'mencao_comunicado' || n.tipo === 'comentario_comunicado') { if (S.comunicados.some(x => x.id === d.comunicado_id)) abrirComunicado(d.comunicado_id); else toast('Este tópico não está mais disponível.', true); }
  if (n.tipo === 'mencao_topico') { if (S.topicos.some(x => x.id === d.topico_id)) abrirTopico(d.topico_id); else toast('Este tópico não está mais disponível.', true); }
  if (n.tipo === 'mencao_aviso' || n.tipo === 'comentario_aviso') { if (S.avisos.some(x => x.id === d.aviso_id)) abrirAviso(d.aviso_id); else toast('Este aviso não está mais disponível.', true); }
  if (n.tipo === 'mencao_demanda') { if (S.demandas.some(x => x.id === d.demanda_id)) abrirDemanda(d.demanda_id); else toast('Esta demanda não está mais disponível para você.', true); }
}

/* ================= GESTÃO DE DEMANDAS ================= */
const opcoesDe = lista => S.demOpcoes.filter(o => o.lista === lista).sort((a, b) => (a.ordem - b.ordem) || a.nome.localeCompare(b.nome, 'pt-BR'));
const corDem = (lista, nome) => { const o = S.demOpcoes.find(x => x.lista === lista && x.nome === nome); return (o && o.cor) || (COR_PADRAO_DEM[lista] && COR_PADRAO_DEM[lista][nome]) || corNatureza(nome); };
const andamentoDe = id => S.demAndamento.filter(a => a.demanda_id === id).sort((a, b) => a.criado_em.localeCompare(b.criado_em) || a.id - b.id);
const anexosDemDe = id => S.demAnexos.filter(a => a.demanda_id === id);
const nomeResp = d => d.responsavel_nome || nomeGestor(d.responsavel_id) || '—';
/* Duração = data de conclusão menos data de início, em dias corridos */
const duracaoDem = d => (d.data_inicio && d.data_conclusao) ? Math.round((Date.parse(d.data_conclusao) - Date.parse(d.data_inicio)) / 86400000) : null;
function diasUteisDem(d) {
  if (!d.data_inicio || !d.data_conclusao || d.data_conclusao < d.data_inicio) return null;
  let n = 0;
  for (let x = d.data_inicio, i = 0; x <= d.data_conclusao && i < 4000; x = somaDias(x, 1), i++) { const w = new Date(x + 'T12:00:00').getDay(); if (w !== 0 && w !== 6) n++; }
  return n;
}
const textoDuracao = d => { const dur = duracaoDem(d); if (dur == null) return '—'; const u = diasUteisDem(d); return `${dur} ${Math.abs(dur) === 1 ? 'dia' : 'dias'}${u != null ? ` (${u} úteis)` : ''}`; };
const pilulaDem = (lista, nome) => nome ? h('span', { class: 'pilula-dem', style: `--cor:${corDem(lista, nome)}`, text: nome }) : h('span', { class: 'hint', text: '—' });
const rotuloLink = u => { const x = u.replace(/^https?:\/\/(www\.)?/i, ''); return x.length > 26 ? x.slice(0, 25) + '…' : x; };
function linksDem(texto, curto) {
  return String(texto || '').split(/\n+/).filter(l => l.trim()).map(l => h('div', { class: 'dem-link-linha' },
    l.split(/(https?:\/\/[^\s<>"']+)/i).map(p => /^https?:\/\//i.test(p) ? h('a', { href: p, target: '_blank', rel: 'noopener noreferrer', title: p, text: curto ? rotuloLink(p) : p }) : p)));
}

function passaFiltroDem(d, f) {
  const contem = (campo, termo) => !termo || norm(campo).includes(norm(termo));
  const dur = duracaoDem(d), nAnexos = anexosDemDe(d.id).length;
  if (!contem(d.demanda, f.demanda)) return false;
  if (f.time && (f.time === '__vazio' ? !!d.time_nome : d.time_nome !== f.time)) return false;
  if (f.responsavel && String(d.responsavel_id) !== f.responsavel) return false;
  if (f.status && d.status !== f.status) return false;
  if (f.prioridade && d.prioridade !== f.prioridade) return false;
  const faixa = (v, de, ate) => (!de && !ate) || (!!v && (!de || v >= de) && (!ate || v <= ate));
  if (!faixa(d.data_inicio, f.ini_de, f.ini_ate) || !faixa(d.data_conclusao, f.fim_de, f.fim_ate) || !faixa(d.previsao_atualizacao, f.prev_de, f.prev_ate)) return false;
  if (f.dur_min !== '' && !(dur != null && dur >= Number(f.dur_min))) return false;
  if (f.dur_max !== '' && !(dur != null && dur <= Number(f.dur_max))) return false;
  if (f.setor) { const s = d.setores || []; if (f.setor === '__vazio' ? s.length > 0 : !s.includes(f.setor)) return false; }
  if (f.andamento && !andamentoDe(d.id).some(a => norm(textoPlano(a.texto)).includes(norm(f.andamento)))) return false;
  if (f.anexo === 'com' && !nAnexos) return false;
  if (f.anexo === 'sem' && nAnexos) return false;
  if (!contem(d.links, f.links)) return false;
  return true;
}

/* Filtro de cada coluna: botão ▾ no cabeçalho abre uma caixinha (como no Excel) */
let popFiltro = null;
function fecharPopFiltro() { if (!popFiltro) return; popFiltro.pop.classList.add('hidden'); popFiltro.btn.setAttribute('aria-expanded', 'false'); popFiltro = null; }
function abrirPopFiltro(th) {
  const pop = th.querySelector('.th-pop'), btn = th.querySelector('.th-filtro');
  const era = popFiltro && popFiltro.pop === pop; fecharPopFiltro(); if (era) return;
  pop.classList.remove('hidden'); btn.setAttribute('aria-expanded', 'true');
  const r = th.getBoundingClientRect(), larg = pop.offsetWidth || 240;
  pop.style.top = (r.bottom + 2) + 'px'; pop.style.left = Math.max(8, Math.min(r.left, window.innerWidth - larg - 8)) + 'px';
  popFiltro = { pop, btn };
  const foco = pop.querySelector('input,select'); if (foco) foco.focus();
}
document.addEventListener('click', e => { if (popFiltro && !e.target.closest('.th-pop') && !e.target.closest('.th-filtro')) fecharPopFiltro(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && popFiltro) { e.stopPropagation(); fecharPopFiltro(); } }, true);
window.addEventListener('resize', fecharPopFiltro);

function viewDemandas() {
  const f = S.dem.f, adm = ehAdmin();
  const mudou = chave => e => { f[chave] = e.target.value; atualizarDemandas(); };
  ui.demSel = {};
  const sel = (chave, rot) => { const s = h('select', { 'aria-label': 'Filtrar por ' + rot, 'data-filtro': chave, onchange: mudou(chave) }); ui.demSel[chave] = s; return s; };
  const txt = (chave, rot) => h('input', { type: 'search', 'aria-label': 'Filtrar por ' + rot, 'data-filtro': chave, placeholder: 'Buscar', autocomplete: 'off', value: f[chave], oninput: mudou(chave) });
  const data = (chave, rot) => h('input', { type: 'date', 'aria-label': rot, title: rot, 'data-filtro': chave, value: f[chave], onchange: mudou(chave) });
  const num = (chave, rot) => h('input', { type: 'number', min: '0', 'aria-label': rot, title: rot, placeholder: rot, 'data-filtro': chave, value: f[chave], oninput: mudou(chave) });
  const selAnexo = h('select', { 'aria-label': 'Filtrar por anexos', 'data-filtro': 'anexo', onchange: mudou('anexo') },
    h('option', { value: '' }, 'Todos'), h('option', { value: 'com' }, 'Com anexos'), h('option', { value: 'sem' }, 'Sem anexos'));
  selAnexo.value = f.anexo;
  const par = (rA, a, rB, b) => h('div', { class: 'th-par' }, h('label', {}, h('span', { text: rA }), a), h('label', {}, h('span', { text: rB }), b));
  const cols = [
    { t: 'Demanda', w: 14, k: ['demanda'], ctl: txt('demanda', 'demanda') },
    { t: 'Time', w: 6, k: ['time'], ctl: sel('time', 'time') },
    { t: 'Responsável', w: 7, k: ['responsavel'], ctl: sel('responsavel', 'responsável') },
    { t: 'Status', w: 5.5, k: ['status'], ctl: sel('status', 'status') },
    { t: 'Prioridade', w: 6, k: ['prioridade'], ctl: sel('prioridade', 'prioridade') },
    { t: 'Data de início', w: 5.5, k: ['ini_de', 'ini_ate'], ctl: par('De', data('ini_de', 'De'), 'Até', data('ini_ate', 'Até')) },
    { t: 'Data de conclusão', w: 6, k: ['fim_de', 'fim_ate'], ctl: par('De', data('fim_de', 'De'), 'Até', data('fim_ate', 'Até')) },
    { t: 'Duração (dias)', w: 5, k: ['dur_min', 'dur_max'], ctl: par('Mínimo', num('dur_min', 'Mín.'), 'Máximo', num('dur_max', 'Máx.')) },
    { t: 'Previsão de atualização', w: 6.5, k: ['prev_de', 'prev_ate'], ctl: par('De', data('prev_de', 'De'), 'Até', data('prev_ate', 'Até')) },
    { t: 'Setores envolvidos', w: 6.5, k: ['setor'], ctl: sel('setor', 'setor') },
    { t: 'Andamento', w: 14.5, k: ['andamento'], ctl: txt('andamento', 'andamento') },
    { t: 'Anexos', w: 5, k: ['anexo'], ctl: selAnexo },
    { t: 'Links vinculados', w: 6.5, k: ['links'], ctl: txt('links', 'links') }
  ];
  const limparChaves = (th, chaves) => { chaves.forEach(k => { f[k] = ''; }); th.querySelectorAll('[data-filtro]').forEach(el => { el.value = ''; }); atualizarDemandas(); };
  const cab = cols.map(c => {
    const th = h('th', { class: 'th-dem', 'data-col': c.t, 'data-chaves': c.k.join(',') });
    th.append(h('div', { class: 'th-cab' }, h('span', { class: 'th-rot', text: c.t }),
      h('button', { type: 'button', class: 'th-filtro', title: 'Filtrar por ' + c.t, 'aria-label': 'Filtrar por ' + c.t, 'aria-expanded': 'false', onclick: () => abrirPopFiltro(th) }, '▾')),
      h('div', { class: 'th-pop hidden', role: 'dialog', 'aria-label': 'Filtro: ' + c.t },
        h('div', { class: 'th-pop-tit', text: 'Filtrar: ' + c.t }), c.ctl,
        h('button', { type: 'button', class: 'linkbtn', onclick: () => limparChaves(th, c.k) }, 'Limpar este filtro')));
    return th;
  });
  cab.push(h('th', { class: 'th-acoes', 'aria-label': 'Ações' }));
  ui.demCorpo = h('tbody', { id: 'dem-corpo' });
  ui.demTotal = h('p', { class: 'meta-line', id: 'dem-total' });
  return h('div', {},
    h('div', { class: 'page-head' },
      h('div', {}, h('h1', { text: 'Gestão de Demandas' }),
        h('p', { text: adm ? 'Registre demandas para você e para os gestores, acompanhe o andamento por tópicos e filtre por qualquer coluna (botão ▾ no cabeçalho).' : 'Demandas que o administrador registrou para você. Você pode consultar tudo e registrar o andamento; só o administrador altera os demais dados.' })),
      h('div', { class: 'head-acoes' },
        h('button', { class: 'linkbtn', type: 'button', id: 'dem-limpar', onclick: () => { S.dem.f = filtrosDemVazios(); render(); } }, 'Limpar filtros'),
        adm ? h('button', { class: 'btn', id: 'dem-listas', disabled: S.demIndisponivel, onclick: abrirListasDemanda }, 'Listas') : null,
        adm ? h('button', { class: 'btn primary', id: 'dem-nova', disabled: S.demIndisponivel, onclick: () => abrirFormDemanda(null) }, '+ Nova demanda') : null)),
    S.demIndisponivel ? h('div', { class: 'err', id: 'dem-indisponivel', style: 'margin:0 0 14px', text: 'O banco de dados ainda não tem as tabelas desta aba. Rode o arquivo atualizacao_08_demandas_notificacoes.sql no Supabase e recarregue a página.' }) : null,
    ui.demTotal,
    h('div', { class: 'table-wrap dem-wrap', onscroll: fecharPopFiltro },
      h('table', { class: 'dem-tabela tabela-verde', id: 'dem-tabela' },
        h('colgroup', {}, cols.map(c => h('col', { style: `width:${c.w}%` })), h('col', { style: 'width:6%' })),
        h('thead', {}, h('tr', {}, cab)),
        ui.demCorpo)));
}

/* As listas dos filtros acompanham as opções cadastradas (o admin pode criar novas a qualquer momento) */
function povoarFiltrosDem() {
  const f = S.dem.f, T = ui.demSel || {};
  const encher = (chave, opts, comVazias) => {
    const s = T[chave]; if (!s) return;
    subst(s, h('option', { value: '' }, 'Todos'), opts.map(o => h('option', { value: o.v }, o.t)), comVazias ? h('option', { value: '__vazio' }, '(Vazias)') : null);
    s.value = f[chave]; if (s.value !== f[chave]) { f[chave] = ''; s.value = ''; }
  };
  const nomes = (lista, campo) => { const base = opcoesDe(lista).map(o => o.nome); S.demandas.forEach(d => (Array.isArray(d[campo]) ? d[campo] : [d[campo]]).forEach(v => { if (v && !base.includes(v)) base.push(v); })); return base.map(n => ({ v: n, t: n })); };
  encher('time', nomes('time', 'time_nome'), true);
  encher('status', nomes('status', 'status'));
  encher('prioridade', nomes('prioridade', 'prioridade'));
  encher('setor', nomes('setor', 'setores'), true);
  encher('responsavel', S.perfis.slice().sort(byNome).map(p => ({ v: String(p.id), t: p.nome })));
}

function atualizarDemandas() {
  if (!ui.demCorpo || !document.body.contains(ui.demCorpo)) return;
  povoarFiltrosDem();
  const f = S.dem.f;
  [...document.querySelectorAll('#dem-tabela th.th-dem')].forEach(th => th.classList.toggle('th-ativo', th.dataset.chaves.split(',').some(k => f[k] !== '')));
  const arr = S.demandas.filter(d => passaFiltroDem(d, f)).sort((a, b) => b.id - a.id);
  ui.demTotal.textContent = `${arr.length} ${arr.length === 1 ? 'demanda' : 'demandas'}${arr.length !== S.demandas.length ? ` (de ${S.demandas.length})` : ''}`;
  subst(ui.demCorpo, arr.length ? arr.map(linhaDemanda)
    : h('tr', {}, h('td', { colspan: '14', class: 'empty', id: 'dem-vazio', text: S.demandas.length ? 'Nenhuma demanda com esses filtros.' : (ehAdmin() ? 'Nenhuma demanda registrada ainda. Use "+ Nova demanda".' : 'Nenhuma demanda foi registrada para você até agora.') })));
}

function linhaDemanda(d) {
  const adm = ehAdmin(), ands = andamentoDe(d.id), nx = anexosDemDe(d.id).length, dur = duracaoDem(d), u = diasUteisDem(d);
  const celCor = (lista, nome) => nome ? h('td', { class: 'cel-cor', style: `--cor:${corDem(lista, nome)}`, text: nome }) : h('td', { text: '—' });
  return h('tr', { class: 'dem-linha', 'data-id': d.id },
    h('td', { class: 'cel-esq dem-nome' }, h('button', { type: 'button', class: 'topico-titulo', 'data-acao': 'abrir', onclick: () => abrirDemanda(d.id), text: d.demanda })),
    h('td', { text: d.time_nome || '—' }),
    h('td', { text: nomeResp(d) }),
    celCor('status', d.status),
    celCor('prioridade', d.prioridade),
    h('td', { class: 'nowrap', text: fmtData(d.data_inicio) || '—' }),
    h('td', { class: 'nowrap', text: fmtData(d.data_conclusao) || '—' }),
    h('td', { class: 'nowrap', title: u != null ? `${u} dias úteis` : null, text: dur == null ? '—' : String(dur) }),
    h('td', { class: 'nowrap', text: fmtData(d.previsao_atualizacao) || '—' }),
    h('td', {}, (d.setores || []).length ? h('div', { class: 'dem-setores' }, d.setores.map(s => h('span', { class: 'chip-setor', text: s }))) : '—'),
    h('td', { class: 'cel-esq dem-and' }, ands.length
      ? [h('ul', {}, ands.slice(-3).map(a => h('li', { class: a.marco ? 'marco' : '' }, textoComMencoes(a.texto)))), ands.length > 3 ? h('small', { class: 'hint', text: `+${ands.length - 3} anteriores` }) : null]
      : '—'),
    h('td', { text: nx ? String(nx) : '—' }),
    h('td', { class: 'cel-esq dem-links' }, d.links ? linksDem(d.links, true) : '—'),
    h('td', { class: 'col-acoes' }, h('span', { class: 'acoes' },
      h('button', { class: 'ic', type: 'button', 'data-acao': 'abrir-demanda', title: 'Abrir (andamento e anexos)', 'aria-label': 'Abrir a demanda', onclick: () => abrirDemanda(d.id) }, '↗'),
      adm ? h('button', { class: 'ic', type: 'button', 'data-acao': 'editar-demanda', title: 'Editar', 'aria-label': 'Editar a demanda', onclick: () => abrirFormDemanda(d) }, '✎') : null,
      adm ? h('button', { class: 'ic ic-x', type: 'button', 'data-acao': 'excluir-demanda', title: 'Excluir', 'aria-label': 'Excluir a demanda', onclick: () => excluirDemanda(d) }, '✕') : null)));
}

function excluirDemanda(d, depois) {
  if (!confirm(`Excluir a demanda "${d.demanda}" com ${plural(andamentoDe(d.id).length, 'tópico de andamento', 'tópicos de andamento')} e ${plural(anexosDemDe(d.id).length, 'anexo', 'anexos')}? Não é possível desfazer.`)) return;
  acao(async () => { await api.excluirDemanda(d.id); await atualizarDepois(); }, 'Demanda excluída.').then(ok => { if (ok && depois) depois(); });
}

async function refrescarDemandas() {
  try { await recarregar(); } catch (e) { toast(erroAmigavel(e), true); return; }
  atualizarDemandas(); desenharDemanda(); atualizarBadge();
}

/* ---- novo / editar (só administrador) ---- */
function selectLista(id, lista, atual, manterAtual) {
  const sel = h('select', { id, 'data-lista': lista });
  let valor = atual || '';
  const povoar = () => {
    const ops = opcoesDe(lista);
    subst(sel, h('option', { value: '' }, 'Selecione...'), ops.map(o => h('option', { value: o.nome }, o.nome)),
      manterAtual && valor && !ops.some(o => o.nome === valor) ? h('option', { value: valor }, `${valor} (atual)`) : null,
      h('option', { value: '__nova' }, '+ Nova opção...'));
    sel.value = valor;
  };
  povoar();
  sel.addEventListener('change', async () => {
    if (sel.value !== '__nova') { valor = sel.value; return; }
    const nome = (prompt(`Nome da nova opção de ${LISTAS_DEM[lista]}:`) || '').trim();
    if (!nome) { sel.value = valor; return; }
    const ok = await acao(async () => { await api.criarOpcao(lista, nome); await recarregar(); }, 'Opção criada.');
    const nova = S.demOpcoes.find(o => o.lista === lista && norm(o.nome) === norm(nome));
    if (ok && nova) valor = nova.nome;
    povoar();
  });
  return sel;
}

function abrirFormDemanda(existente) {
  const editando = !!existente, hoje = hojeISO();
  const campo = (id, rot, el, extra = '') => h('div', { class: 'field ' + extra }, h('label', { for: id, text: rot }), el);
  const iNome = h('input', { id: 'fd-demanda', type: 'text', maxlength: '300', required: true, autocomplete: 'off', placeholder: 'Ex.: Mapeamento da jornada do associado', value: editando ? existente.demanda : '' });
  const sTime = selectLista('fd-time', 'time', editando ? existente.time_nome : '', editando);
  const sStatus = selectLista('fd-status', 'status', editando ? existente.status : 'A iniciar', editando);
  const sPrio = selectLista('fd-prioridade', 'prioridade', editando ? existente.prioridade : 'Média', editando);
  const sResp = h('select', { id: 'fd-resp', required: true }, h('option', { value: '' }, 'Selecione...'),
    S.perfis.slice().sort(byNome).map(p => h('option', { value: String(p.id) }, `${p.nome}${p.papel === 'admin' ? ' (administrador)' : ''}${S.perfil && p.id === S.perfil.id ? ' · eu' : ''}`)));
  if (editando && existente.responsavel_id != null) sResp.value = String(existente.responsavel_id);
  const dIni = h('input', { id: 'fd-ini', type: 'date', value: editando ? (existente.data_inicio || '') : hoje });
  const dFim = h('input', { id: 'fd-fim', type: 'date', value: editando ? (existente.data_conclusao || '') : '' });
  const dPrev = h('input', { id: 'fd-prev', type: 'date', value: editando ? (existente.previsao_atualizacao || '') : '' });
  const saidaDur = h('output', { id: 'fd-dur', class: 'dur-calc' });
  const atualizaDur = () => { saidaDur.textContent = textoDuracao({ data_inicio: dIni.value, data_conclusao: dFim.value }); };
  [dIni, dFim].forEach(el => { el.addEventListener('change', atualizaDur); el.addEventListener('input', atualizaDur); }); atualizaDur();
  const setoresSel = new Set(editando ? (existente.setores || []) : []);
  const caixaSetores = h('div', { class: 'chips-setores', id: 'fd-setores' });
  function desenharSetores() {
    const nomes = opcoesDe('setor').map(o => o.nome); setoresSel.forEach(s => { if (!nomes.includes(s)) nomes.push(s); });
    subst(caixaSetores, nomes.map(n => h('label', { class: 'chip-check' },
      h('input', { type: 'checkbox', value: n, checked: setoresSel.has(n), onchange: e => { if (e.target.checked) setoresSel.add(n); else setoresSel.delete(n); } }), n)),
      h('button', { type: 'button', class: 'btn sm', id: 'fd-setor-nova', onclick: async () => {
        const nome = (prompt('Nome do novo setor envolvido:') || '').trim(); if (!nome) return;
        const ok = await acao(async () => { await api.criarOpcao('setor', nome); await recarregar(); }, 'Opção criada.');
        const nova = S.demOpcoes.find(o => o.lista === 'setor' && norm(o.nome) === norm(nome)); if (ok && nova) setoresSel.add(nova.nome);
        desenharSetores();
      } }, '+ Nova opção'));
  }
  desenharSetores();
  const tLinks = h('textarea', { id: 'fd-links', maxlength: '2000', placeholder: 'Um link por linha (planilhas, documentos, quadros...)', value: editando ? (existente.links || '') : '' });
  const arqs = editando ? null : seletorArquivos('Anexar arquivos');
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const form = h('form', { id: 'form-demanda', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    const d = { demanda: iNome.value.trim(), time_nome: sTime.value && sTime.value !== '__nova' ? sTime.value : '', responsavel_id: sResp.value ? Number(sResp.value) : null,
      status: sStatus.value, prioridade: sPrio.value, data_inicio: dIni.value, data_conclusao: dFim.value, previsao_atualizacao: dPrev.value,
      setores: [...setoresSel], links: tLinks.value.trim() };
    const m = !d.demanda ? 'Informe a demanda.' : !d.responsavel_id ? 'Escolha o responsável.' : !d.status || d.status === '__nova' ? 'Escolha o status.' : !d.prioridade || d.prioridade === '__nova' ? 'Escolha a prioridade.'
      : (d.data_inicio && d.data_conclusao && d.data_conclusao < d.data_inicio) ? 'A data de conclusão não pode ser anterior à data de início.' : '';
    if (m) { erro.textContent = m; erro.classList.remove('hidden'); return; }
    const btn = $('#fd-salvar'); btn.disabled = true; let res = null;
    const ok = await acao(async () => { if (editando) await api.editarDemanda(existente.id, d); else res = await api.criarDemanda(d, arqs.arquivos()); await atualizarDepois(); }, editando ? 'Demanda atualizada.' : null);
    if (!ok) { btn.disabled = false; return; }
    dlg.close();
    if (!editando) toast(res && res.falhas && res.falhas.length ? 'Demanda criada, mas alguns anexos falharam: ' + res.falhas.join(' · ') : 'Demanda criada.', !!(res && res.falhas && res.falhas.length));
  } },
    h('div', { class: 'form-grid' },
      campo('fd-demanda', 'Demanda', iNome, 'span-all'),
      campo('fd-time', 'Time', sTime), campo('fd-resp', 'Responsável', sResp),
      campo('fd-status', 'Status', sStatus), campo('fd-prioridade', 'Prioridade', sPrio),
      campo('fd-ini', 'Data de início', dIni), campo('fd-fim', 'Data de conclusão', dFim),
      campo('fd-dur', 'Duração', saidaDur), campo('fd-prev', 'Previsão de atualização', dPrev),
      h('div', { class: 'field span-all' }, h('label', { text: 'Setores envolvidos' }), caixaSetores),
      campo('fd-links', 'Links vinculados', tLinks, 'span-all'),
      editando ? null : h('div', { class: 'field span-all' }, h('label', { text: 'Anexos' }), arqs.el),
      h('small', { class: 'span-all hint', text: 'Gestor não está na lista de responsáveis? Cadastre-o em Administração > Gestores. O andamento da demanda é registrado depois, ao abri-la.' }),
      erro));
  const dlg = modal({ titulo: editando ? 'Editar demanda' : 'Nova demanda', corpo: form, largo: true,
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', id: 'fd-salvar', type: 'submit', form: 'form-demanda' }, editando ? 'Salvar alterações' : 'Criar demanda')] });
  iNome.focus();
}

/* ---- detalhe: dados, anexos e andamento em tópicos ---- */
let dlgDem = null, demAbertaId = null;
async function abrirAnexoDem(a) {
  try {
    const previa = /^image\/|^application\/pdf$/.test(a.tipo || '');
    const url = await api.urlAnexoDemanda(a, !previa);
    const l = h('a', { href: url, target: '_blank', rel: 'noopener', download: previa ? null : a.nome });
    document.body.append(l); l.click(); l.remove();
  } catch (e) { toast(erroAmigavel(e), true); }
}
function linhaAnexoDem(a) {
  return h('li', { class: 'anexo', 'data-anexo': a.id },
    h('button', { type: 'button', class: 'anexo-nome', title: 'Abrir ou baixar', onclick: () => abrirAnexoDem(a) }, a.nome),
    h('small', { text: `${fmtTamanho(a.tamanho)} · ${a.criado_por_nome || '—'}` }),
    ehAdmin() ? h('button', { type: 'button', class: 'linkbtn danger-link', 'data-acao': 'excluir-anexo-dem', onclick: async () => {
      if (!confirm(`Remover o anexo "${a.nome}"? Não é possível desfazer.`)) return;
      if (await acao(() => api.excluirAnexoDemanda(a), 'Anexo removido.')) await refrescarDemandas();
    } }, 'Remover') : null);
}

function abrirDemanda(id) {
  demAbertaId = id; const adm = ehAdmin();
  ui.demA = h('div', { id: 'dem-a' }); ui.demB = h('div', { id: 'dem-b' });
  let selArq = null;
  const btnEnviar = h('button', { class: 'btn sm primary hidden', type: 'button', id: 'dem-enviar-anexos', onclick: async () => {
    const lista = selArq.arquivos(); if (!lista.length) return;
    btnEnviar.disabled = true; let falhas = [];
    const ok = await acao(async () => { falhas = await api.anexarADemanda(demAbertaId, lista); }, null);
    btnEnviar.disabled = false; if (!ok) return;
    selArq.limpar();
    if (falhas.length) toast('Alguns anexos falharam: ' + falhas.join(' · '), true); else toast('Anexos enviados.');
    await refrescarDemandas();
  } }, 'Enviar anexos');
  if (adm) selArq = seletorArquivos('Anexar arquivos', n => btnEnviar.classList.toggle('hidden', n === 0));

  const mc = campoMencao({ id: 'and-texto', maxlength: '2000', placeholder: 'Novo tópico de andamento... use @ para mencionar alguém (Ctrl+Enter para adicionar)', 'aria-label': 'Novo tópico de andamento' },
    () => candidatosDem(S.demandas.find(x => x.id === demAbertaId)));
  const chkMarco = h('input', { type: 'checkbox', id: 'and-marco' });
  const btnAdd = h('button', { class: 'btn primary', type: 'button', id: 'and-enviar', onclick: () => adicionar() }, 'Adicionar tópico');
  async function adicionar() {
    const texto = mc.valor().trim();
    if (!texto) { toast('Escreva o tópico do andamento.', true); return; }
    btnAdd.disabled = true;
    const ok = await acao(() => api.criarAndamento(demAbertaId, texto, chkMarco.checked), 'Tópico adicionado ao andamento.');
    btnAdd.disabled = false; if (!ok) return;
    mc.limpar(); chkMarco.checked = false;
    await refrescarDemandas();
    const corpo = ui.demB && ui.demB.closest('.dlg-body'); if (corpo) corpo.scrollTop = corpo.scrollHeight;
  }
  mc.ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); adicionar(); } });

  const corpo = h('div', { id: 'demanda-detalhe' }, ui.demA,
    adm ? h('div', { class: 'det-anexar' }, selArq.el, btnEnviar) : null,
    ui.demB,
    h('div', { class: 'coment-form' }, mc.el, h('div', { class: 'coment-form-foot' }, h('label', { class: 'check' }, chkMarco, 'Marcar como marco'), btnAdd)));
  dlgDem = modal({ titulo: 'Demanda', corpo, largo: true });
  dlgDem.addEventListener('close', () => { dlgDem = null; demAbertaId = null; ui.demA = ui.demB = null; atualizarDemandas(); });
  desenharDemanda();
}

function desenharDemanda() {
  if (!dlgDem || !ui.demA || !ui.demB) return;
  const d = S.demandas.find(x => x.id === demAbertaId);
  if (!d) { dlgDem.close(); return; }
  const adm = ehAdmin(), anexos = anexosDemDe(d.id), ands = andamentoDe(d.id);
  const ficha = [['Responsável', nomeResp(d)], ['Data de início', fmtData(d.data_inicio) || '—'], ['Data de conclusão', fmtData(d.data_conclusao) || '—'],
    ['Duração', textoDuracao(d)], ['Previsão de atualização', fmtData(d.previsao_atualizacao) || '—'], ['Setores envolvidos', (d.setores || []).join(', ') || '—']];
  subst(ui.demA,
    h('div', { class: 'det-head', style: `--cor:${corDem('prioridade', d.prioridade)}` },
      h('div', { class: 'det-tags' }, pilulaDem('status', d.status), pilulaDem('prioridade', d.prioridade), d.time_nome ? h('span', { class: 'tag', text: d.time_nome }) : null),
      h('h3', { class: 'det-titulo', text: d.demanda }),
      h('div', { class: 'meta', text: `Registrada por ${d.criado_por_nome || '—'} em ${fmtDH(d.criado_em)}` })),
    h('dl', { class: 'ficha' }, ficha.map(([k, v]) => [h('dt', { text: k }), h('dd', { text: v })])),
    d.links ? [h('h4', { class: 'det-sub', text: 'Links vinculados' }), h('div', { class: 'dem-links' }, linksDem(d.links))] : null,
    adm ? h('div', { class: 'det-acoes' },
      h('button', { class: 'btn sm', type: 'button', 'data-acao': 'editar-demanda-detalhe', onclick: () => abrirFormDemanda(d) }, 'Editar'),
      h('button', { class: 'btn sm danger', type: 'button', 'data-acao': 'excluir-demanda-detalhe', onclick: () => excluirDemanda(d, () => { if (dlgDem) dlgDem.close(); }) }, 'Excluir')) : null,
    h('h4', { class: 'det-sub', text: `Anexos (${anexos.length})` }),
    anexos.length ? h('ul', { class: 'anexos' }, anexos.map(linhaAnexoDem)) : h('div', { class: 'hint', text: 'Nenhum arquivo anexado.' }));
  subst(ui.demB,
    h('h4', { class: 'det-sub', text: `Andamento (${ands.length})` }),
    ands.length ? h('ul', { class: 'dem-topicos', id: 'dem-topicos' }, ands.map(a => h('li', { class: 'dem-topico' + (a.marco ? ' marco' : ''), 'data-and': a.id },
      h('div', { class: 'coment-head' },
        a.marco ? h('span', { class: 'chip-marco', text: 'Marco' }) : null,
        h('strong', { text: a.criado_por_nome || '—' }), h('small', { text: fmtDH(a.criado_em) }),
        (adm || a.criado_por === S.perfil.id) ? h('button', { type: 'button', class: 'linkbtn danger-link', 'data-acao': 'excluir-andamento', onclick: async () => {
          if (!confirm('Excluir este tópico do andamento? Não é possível desfazer.')) return;
          if (await acao(() => api.excluirAndamento(a.id), 'Tópico excluído.')) await refrescarDemandas();
        } }, 'Excluir') : null),
      h('div', { class: 'coment-texto' }, textoComMencoes(a.texto)))))
      : h('div', { class: 'hint', text: 'Ainda não há andamento registrado. Adicione o primeiro tópico abaixo.' }));
}

/* ---- listas suspensas (só administrador) ---- */
let corpoListas = null;
function abrirListasDemanda() {
  corpoListas = h('div', { id: 'listas-dem' });
  const dlg = modal({ titulo: 'Listas da Gestão de Demandas', corpo: corpoListas, largo: true });
  dlg.addEventListener('close', () => { corpoListas = null; render(); });
  desenharListasDem();
}
function desenharListasDem() {
  if (!corpoListas) return;
  const refrescar = async () => { try { await recarregar(); } catch (e) { toast(erroAmigavel(e), true); } desenharListasDem(); };
  const comCor = l => l === 'status' || l === 'prioridade';
  const bloco = lista => {
    const nome = h('input', { type: 'text', maxlength: '60', placeholder: `Nova opção de ${LISTAS_DEM[lista]}`, 'aria-label': `Nova opção de ${LISTAS_DEM[lista]}`, 'data-nova': lista });
    const adicionar = async () => {
      const v = nome.value.trim(); if (!v) { toast('Informe o nome da opção.', true); return; }
      if (await acao(() => api.criarOpcao(lista, v), 'Opção criada.')) await refrescar();
    };
    nome.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); adicionar(); } });
    return h('section', { class: 'lista-dem', 'data-lista': lista },
      h('h3', { text: LISTAS_DEM[lista] }),
      h('ul', {}, opcoesDe(lista).map(o => h('li', { 'data-opcao': o.id },
        comCor(lista) ? h('input', { type: 'color', value: corDem(lista, o.nome), 'aria-label': `Cor de ${o.nome}`, onchange: async e => { if (await acao(() => api.atualizarOpcao(o.id, { cor: e.target.value }), null)) await refrescar(); } }) : null,
        h('span', { class: 'lista-nome', text: o.nome }),
        h('button', { type: 'button', class: 'linkbtn danger-link', 'data-acao': 'excluir-opcao', onclick: async () => {
          if (!confirm(`Remover "${o.nome}" da lista de ${LISTAS_DEM[lista]}? As demandas que já usam essa opção continuam com ela.`)) return;
          if (await acao(() => api.excluirOpcao(o.id), 'Opção removida.')) await refrescar();
        } }, 'Remover')))),
      h('div', { class: 'lista-nova' }, nome, h('button', { type: 'button', class: 'btn sm', 'data-acao': 'adicionar-opcao', onclick: adicionar }, 'Adicionar')));
  };
  subst(corpoListas,
    h('p', { class: 'hint', text: 'Estas listas alimentam os campos da Gestão de Demandas. A lista de responsáveis vem dos gestores cadastrados em Administração.' }),
    h('div', { class: 'listas-grid' }, Object.keys(LISTAS_DEM).map(bloco)));
}

/* ================= VAGAS E MOVIMENTAÇÕES INTERNAS (sub-aba de Gerência e Coordenação · só administradores) =================
   Fluxo: 1) o admin preenche e o card é CRIADO como "pendente"; 2) outro (ou o mesmo) admin APROVA ou NEGA.
   Só ao aprovar é que algo muda em Colaboradores e Organização:
   • vaga aprovada  -> entra uma vaga nova na planilha;
   • movimentação aprovada -> o colaborador recebe os dados da nova posição e nasce uma vaga de reposição
     com TODOS os dados da posição que ele ocupava (cargo, subsetor, nível, gestor, horários, regime, modalidade).
   Salário e Motivo da vaga ficam só no card (tabela própria, que só o administrador lê). Não vão para nenhuma outra aba. */
const ST_VAGA = { pendente: 'Pendente', aprovado: 'Aprovado', negado: 'Negado' };
const fmtSalario = v => { const s = String(v ?? '').trim(); return !s ? '' : /^r\$/i.test(s) ? s : 'R$ ' + s; };
const gestorDeDados = d => { const sup = d && d.superior_id != null ? S.funcionarios.find(x => x.id === d.superior_id) : null; return sup ? nomeExibicao(sup) : ((d && d.gestor_nome) || ''); };
/* dados de uma posição, a partir da linha de Colaboradores e Organização */
function posicaoDe(f) {
  return { matricula: f.matricula || null, nome: f.nome, cargo: f.cargo || null, subsetor: f.subsetor || null, nivel: f.nivel || null, admissao: f.admissao ? String(f.admissao).slice(0, 10) : null,
    superior_id: f.superior_id ?? null, gestor_nome: gestorTexto(f) || null, horario_trabalho: f.horario_trabalho || null, horario_almoco: f.horario_almoco || null, regime: f.regime || null, modalidade: f.modalidade || null };
}
const resumoPosicao = d => [cargoCurto(d.cargo) || d.cargo, d.subsetor, d.nivel].filter(Boolean).join(' · ') || 'sem dados';

function escolherColaborador(onEscolha, ignorarId = null) {
  const busca = h('input', { id: 'pc-busca', type: 'search', placeholder: 'Buscar por nome, cargo ou subsetor...', autocomplete: 'off' });
  const lista = h('div', { id: 'pc-lista', class: 'pc-lista' });
  const pendentes = new Set((S.vagas || []).filter(v => v.status === 'pendente' && v.tipo === 'movimentacao' && v.id !== ignorarId).map(v => v.funcionario_id));
  const desenhar = () => {
    const t = norm(busca.value);
    const arr = pessoas().filter(f => !t || norm(`${f.nome} ${f.matricula || ''} ${f.cargo || ''} ${f.subsetor || ''}`).includes(t)).sort(byNome);
    subst(lista, arr.length ? arr.map(f => h('button', { type: 'button', class: 'pc-item', 'data-func': f.id, onclick: () => {
      if (pendentes.has(f.id)) return toast(`${f.nome} já tem uma movimentação pendente. Aprove ou negue a anterior primeiro.`, true);
      dlg.close(); onEscolha(f);
    } }, h('strong', { text: f.nome }), h('small', { text: [f.cargo, f.subsetor, f.nivel].filter(Boolean).join(' · ') || 'sem cargo informado' }), pendentes.has(f.id) ? h('span', { class: 'chip pendente', text: 'movimentação pendente' }) : null))
      : h('div', { class: 'empty', text: 'Ninguém encontrado.' }));
  };
  busca.addEventListener('input', desenhar);
  const dlg = modal({ titulo: 'Quem será movimentado?', corpo: h('div', {}, h('div', { class: 'field' }, h('label', { for: 'pc-busca', text: 'Colaboradores de Colaboradores e Organização' }), busca), lista),
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar')] });
  desenhar(); busca.focus();
  return dlg;
}

function abrirFormVagaMov({ movimentacao = false, existente = null } = {}) {
  const editar = !!existente;
  let mov = editar ? existente.tipo === 'movimentacao' : movimentacao;
  let colab = editar && existente.funcionario_id != null ? S.funcionarios.find(x => x.id === existente.funcionario_id) || null : null;
  const d0 = editar ? (existente.dados || {}) : {};
  const v = k => (d0[k] != null ? String(d0[k]) : '');
  const campo = (id, rot, el, extra = '') => h('div', { class: 'field ' + extra }, h('label', { for: id, text: rot }), el);
  const inp = (id, val, extra = {}) => h('input', { id, type: 'text', value: val, maxlength: '200', autocomplete: 'off', ...extra });
  const dl = (id, k) => h('datalist', { id }, unicosOrg(k).map(x => h('option', { value: x })));
  const iNome = inp('vg-nome', '', { disabled: true });
  const iMat = inp('vg-matricula', v('matricula'));
  const iCargo = inp('vg-cargo', v('cargo'), { list: 'dl-vg-cargo' }), iSub = inp('vg-subsetor', v('subsetor'), { list: 'dl-vg-sub' }), iNivel = inp('vg-nivel', v('nivel'), { list: 'dl-vg-nivel' });
  const iAdm = h('input', { id: 'vg-admissao', type: 'date', value: v('admissao').slice(0, 10) });
  const sGest = h('select', { id: 'vg-gestor' }, opcoesGestor(null, colab ? colab.id : null));
  sGest.value = d0.superior_id != null && S.funcionarios.some(x => x.id === d0.superior_id) ? String(d0.superior_id) : '';
  const iOutro = inp('vg-gestor-outro', d0.superior_id == null ? v('gestor_nome') : '', { placeholder: 'Nome do gestor' });
  const boxOutro = h('div', { class: 'field hidden', id: 'vg-outro-box' }, h('label', { for: 'vg-gestor-outro', text: 'Nome do gestor (fora da planilha)' }), iOutro);
  if (d0.superior_id == null && v('gestor_nome') && v('gestor_nome') !== '-') { sGest.value = '__outro'; boxOutro.classList.remove('hidden'); }
  sGest.addEventListener('change', () => boxOutro.classList.toggle('hidden', sGest.value !== '__outro'));
  const iHor = inp('vg-horario', v('horario_trabalho'), { list: 'dl-vg-hor', placeholder: '08:00 às 18:00 ou -' }), iAlm = inp('vg-almoco', v('horario_almoco'), { list: 'dl-vg-hor', placeholder: '12:00 às 13:12 ou -' });
  const iReg = inp('vg-regime', v('regime'), { list: 'dl-vg-reg' });
  const iMod = h('select', { id: 'vg-modalidade' }, h('option', { value: '' }, 'Selecione...'), MODALIDADES.map(m => h('option', { value: m }, m))); iMod.value = v('modalidade');
  const iSal = inp('vg-salario', editar ? (existente.salario || '') : '', { placeholder: 'Ex.: 3.500,00', inputmode: 'decimal' });
  const iSalAt = inp('vg-salario-atual', editar ? (existente.salario_atual || '') : '', { placeholder: 'Ex.: 3.200,00', inputmode: 'decimal' });
  const cVar = h('input', { id: 'vg-possui-var', type: 'checkbox', checked: editar ? !!existente.possui_variavel : false, onchange: () => boxMedVar.classList.toggle('hidden', !cVar.checked) });
  const iMedVar = inp('vg-media-var', editar ? (existente.media_variavel || '') : '', { placeholder: 'Ex.: 450,00', inputmode: 'decimal' });
  const boxMedVar = h('div', { class: 'field' + (cVar.checked ? '' : ' hidden'), id: 'vg-medvar-box' }, h('label', { for: 'vg-media-var', text: 'Média da remuneração variável' }), iMedVar);
  const spanVar = h('span', { text: 'Possui variável?' });
  const cVarN = h('input', { id: 'vg-possui-var-nova', type: 'checkbox', checked: editar ? !!existente.possui_variavel_nova : false, onchange: () => boxMedVarN.classList.toggle('hidden', !cVarN.checked) });
  const iMedVarN = inp('vg-media-var-nova', editar ? (existente.media_variavel_nova || '') : '', { placeholder: 'Ex.: 450,00', inputmode: 'decimal' });
  const boxMedVarN = h('div', { class: 'field' + (cVarN.checked ? '' : ' hidden'), id: 'vg-medvar-nova-box' }, h('label', { for: 'vg-media-var-nova', text: 'Média da remuneração variável (nova posição)' }), iMedVarN);
  const boxVarN = h('div', { class: 'span-all vg-var-nova' }, h('div', { class: 'field span-all' }, h('label', { class: 'chk-linha', for: 'vg-possui-var-nova' }, cVarN, h('span', { text: 'Nova posição possui variável?' }))), boxMedVarN);
  const boxSalAt = h('div', { class: 'field', id: 'vg-salat-box' }, h('label', { for: 'vg-salario-atual', text: 'Salário atual' }), iSalAt);
  const iMotivo = h('textarea', { id: 'vg-motivo', maxlength: '2000', placeholder: 'Por que esta vaga está sendo aberta?', value: editar ? (existente.motivo || '') : '' });
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  /* anexos do card: os que já existem (ao editar) e os novos */
  const arqs = seletorArquivos('Anexar arquivos');
  const jaAnexos = editar ? anexosDaVaga(existente.id) : [];
  const boxAnexos = h('div', { class: 'field span-all' }, h('label', { text: 'Anexos' }),
    jaAnexos.length ? h('ul', { class: 'anexos' }, jaAnexos.map(linhaAnexoVaga)) : null, arqs.el);

  /* "Essa vaga será preenchida por movimentação interna?" + colaborador escolhido */
  const chk = h('input', { id: 'vg-mov', type: 'checkbox', checked: mov, onchange: () => { if (chk.checked) { mov = true; if (!colab) pedirColaborador(); } else { mov = false; colab = null; } desenharColab(); } });
  const boxColab = h('div', { id: 'vg-colab-box', class: 'vg-colab hidden' });
  const preencherCom = f => {
    const p = posicaoDe(f), set = (el, val) => { if (!el.value && val) el.value = val; };
    set(iMat, p.matricula); set(iCargo, p.cargo); set(iSub, p.subsetor); set(iNivel, p.nivel); set(iAdm, p.admissao); set(iHor, p.horario_trabalho); set(iAlm, p.horario_almoco); set(iReg, p.regime); set(iMod, p.modalidade);
    if (!sGest.value) { if (p.superior_id != null) sGest.value = String(p.superior_id); else if (p.gestor_nome) { sGest.value = '__outro'; iOutro.value = p.gestor_nome; boxOutro.classList.remove('hidden'); } }
  };
  function pedirColaborador() {
    const dlgPc = escolherColaborador(f => { colab = f; preencherCom(f); desenharColab(); }, editar ? existente.id : null);
    dlgPc.addEventListener('close', () => { if (!colab) { chk.checked = false; mov = false; desenharColab(); } });
  }
  function desenharColab() {
    iNome.value = mov ? (colab ? colab.nome : '') : 'Vaga aberta';
    boxColab.classList.toggle('hidden', !mov);
    boxSalAt.classList.toggle('hidden', !mov); boxVarN.classList.toggle('hidden', !mov);
    spanVar.textContent = mov ? 'Vaga atual possui variável?' : 'Possui variável?';
    $('label[for=vg-media-var]', boxMedVar).textContent = mov ? 'Média da remuneração variável (posição atual)' : 'Média da remuneração variável';
    subst(boxColab, colab ? [h('div', {}, h('strong', { text: colab.nome }), h('small', { text: ` · hoje: ${resumoPosicao(colab)} · gestor: ${gestorTexto(colab) || '—'}` })),
      h('button', { class: 'linkbtn', type: 'button', id: 'vg-trocar', onclick: pedirColaborador }, 'Trocar colaborador')] : h('span', { class: 'hint', text: 'Nenhum colaborador escolhido.' }));
  }
  desenharColab();

  const form = h('form', { id: 'form-vaga', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    const hor = normHorario(iHor.value), alm = normHorario(iAlm.value), falhas = [];
    if (mov && !colab) falhas.push('escolha o colaborador que será movimentado');
    if (!iCargo.value.trim() || !iSub.value.trim()) falhas.push('informe cargo e subsetor');
    if (hor && !RE_HORARIO.test(hor)) falhas.push('horário de trabalho no formato 08:00 às 18:00 (ou -)');
    if (alm && !RE_HORARIO.test(alm)) falhas.push('horário de almoço no formato 12:00 às 13:12 (ou -)');
    if (sGest.value === '__outro' && !iOutro.value.trim()) falhas.push('informe o nome do gestor');
    if (falhas.length) { erro.textContent = 'Verifique: ' + falhas.join('; ') + '.'; erro.classList.remove('hidden'); return; }
    const sup = sGest.value && sGest.value !== '__outro' ? S.funcionarios.find(x => x.id === Number(sGest.value)) : null;
    const dados = { matricula: iMat.value.trim() || null, nome: mov ? colab.nome : 'Vaga aberta', cargo: iCargo.value.trim(), subsetor: iSub.value.trim(), nivel: iNivel.value.trim() || null, admissao: iAdm.value || null,
      superior_id: sup ? sup.id : null, gestor_nome: sup ? nomeExibicao(sup) : (sGest.value === '__outro' ? iOutro.value.trim() : null),
      horario_trabalho: hor || null, horario_almoco: alm || null, regime: iReg.value.trim() || null, modalidade: iMod.value || null };
    const base = { tipo: mov ? 'movimentacao' : 'vaga', funcionario_id: mov ? colab.id : null, funcionario_nome: mov ? colab.nome : null, dados,
      origem: mov ? posicaoDe(colab) : null, salario: iSal.value.trim() || null, salario_atual: mov ? (iSalAt.value.trim() || null) : null, possui_variavel: cVar.checked, media_variavel: cVar.checked ? (iMedVar.value.trim() || null) : null,
      possui_variavel_nova: mov ? cVarN.checked : false, media_variavel_nova: mov && cVarN.checked ? (iMedVarN.value.trim() || null) : null, motivo: iMotivo.value.trim() || null };
    const b = $('#vg-salvar'); b.disabled = true;
    let falhasAnexo = [];
    const ok = await acao(async () => {
      let idCard = existente ? existente.id : null;
      if (editar) await api.atualizarVagaMov(existente.id, base);
      else idCard = await api.criarVagaMov({ ...base, status: 'pendente', criado_por: S.perfil.id, criado_por_nome: S.perfil.nome, criado_em: new Date().toISOString() });
      if (idCard != null && arqs.arquivos().length) falhasAnexo = await api.anexarVagaMov(idCard, arqs.arquivos());
      await atualizarDepois();
    }, editar ? 'Card atualizado.' : (mov ? 'Movimentação registrada. Falta aprovar ou negar.' : 'Vaga registrada. Falta aprovar ou negar.'));
    if (ok) { dlg.close(); S.ger.vstatus = 'pendente'; render(); if (falhasAnexo.length) toast('Card salvo, mas alguns anexos falharam: ' + falhasAnexo.join(' · '), true); } else b.disabled = false;
  } },
    h('div', { class: 'form-grid' },
      h('div', { class: 'field span-all vg-chk' }, h('label', { class: 'chk-linha', for: 'vg-mov' }, chk, h('span', { text: 'Essa vaga será preenchida por movimentação interna?' })), boxColab),
      campo('vg-nome', 'Nome', iNome, 'span-all'), campo('vg-matricula', 'Matrícula', iMat), campo('vg-admissao', 'Admissão', iAdm),
      campo('vg-cargo', 'Cargo', iCargo), campo('vg-subsetor', 'Subsetor', iSub), campo('vg-nivel', 'Nível de atuação', iNivel), campo('vg-gestor', 'Gestor', sGest), boxOutro,
      campo('vg-horario', 'Horário de trabalho', iHor), campo('vg-almoco', 'Horário de almoço', iAlm), campo('vg-regime', 'Regime de trabalho', iReg), campo('vg-modalidade', 'Modalidade de trabalho', iMod),
      h('div', { class: 'span-all vg-restrito-form' }, h('strong', { text: 'Somente administradores veem estes campos' }), h('small', { text: ' · ficam só neste card e não aparecem em nenhuma outra aba.' })),
      campo('vg-salario', 'Salário da vaga', iSal), boxSalAt,
      h('div', { class: 'field span-all' }, h('label', { class: 'chk-linha', for: 'vg-possui-var' }, cVar, spanVar)), boxMedVar, boxVarN,
      h('div', { class: 'field span-all' }, h('label', { for: 'vg-motivo', text: 'Motivo da vaga' }), iMotivo), boxAnexos),
    dl('dl-vg-cargo', 'cargo'), dl('dl-vg-sub', 'subsetor'), dl('dl-vg-nivel', 'nivel'), dl('dl-vg-reg', 'regime'),
    h('datalist', { id: 'dl-vg-hor' }, [...new Set([...unicosOrg('horario_trabalho'), ...unicosOrg('horario_almoco')])].map(x => h('option', { value: x }))), erro);
  const dlg = modal({ titulo: editar ? 'Editar card' : (movimentacao ? 'Nova movimentação interna' : 'Nova vaga'), corpo: form, largo: true,
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', id: 'vg-salvar', type: 'submit', form: 'form-vaga' }, editar ? 'Salvar alterações' : 'Registrar para aprovação')] });
  if (mov && !colab && !editar) pedirColaborador();
  else setTimeout(() => { const a = $('#vg-cargo'); if (a) a.focus(); }, 30);
}

/* ---- anexos do card ---- */
const anexosDaVaga = id => (S.vagasAnexos || []).filter(a => a.vaga_id === id);
async function abrirAnexoVaga(a) {
  try {
    const previa = /^image\/|^application\/pdf$/.test(a.tipo || '');
    const url = await api.urlAnexoVaga(a, !previa);
    const l = h('a', { href: url, target: '_blank', rel: 'noopener', download: previa ? null : a.nome });
    document.body.append(l); l.click(); l.remove();
  } catch (e) { toast(erroAmigavel(e), true); }
}
function linhaAnexoVaga(a, removivel = true) {
  return h('li', { class: 'anexo', 'data-anexo': a.id },
    h('button', { type: 'button', class: 'anexo-nome', title: 'Abrir ou baixar', onclick: () => abrirAnexoVaga(a) }, a.nome),
    h('small', { text: fmtTamanho(a.tamanho) }),
    removivel ? h('button', { type: 'button', class: 'linkbtn danger-link', 'data-acao': 'excluir-anexo', onclick: async ev => {
      if (!confirm(`Remover o anexo "${a.nome}"? Não é possível desfazer.`)) return;
      if (await acao(async () => { await api.excluirAnexoVaga(a); await recarregar(); }, 'Anexo removido.')) { const li = ev.target.closest('li'); if (li) li.remove(); atualizarVagas(); }
    } }, 'Remover') : null);
}

/* ---- aprovar / negar ---- */
async function aprovarVagaMov(c) {
  const d = c.dados || {};
  const aviso = c.tipo === 'vaga'
    ? `Aprovar esta vaga?\n\nEla entra em Colaboradores e Organização como "Vaga aberta" (${resumoPosicao(d)}).`
    : `Aprovar a movimentação de ${c.funcionario_nome}?\n\n• Os dados dele(a) em Colaboradores e Organização passam para a nova posição (${resumoPosicao(d)}).\n• É criada uma vaga de reposição com os dados da posição antiga (${resumoPosicao(c.origem || {})}).`;
  if (!confirm(aviso)) return;
  const ok = await acao(async () => {
    let ids = [], idVaga = null;
    if (c.tipo === 'vaga') {
      idVaga = await api.criarFuncionario({ ...d, nome: 'Vaga aberta', vaga: true }); ids = [idVaga];
    } else {
      await recarregar();
      const f = S.funcionarios.find(x => x.id === c.funcionario_id);
      if (!f || f.vaga) throw new Error('O colaborador deste card não existe mais em Colaboradores e Organização.');
      const antiga = posicaoDe(f);      // posição que ele ocupa AGORA (a mais atual)
      idVaga = await api.criarFuncionario({ ...antiga, nome: 'Vaga aberta', matricula: null, admissao: null, vaga: true });
      const patch = { cargo: d.cargo || null, subsetor: d.subsetor || null, nivel: d.nivel || null, superior_id: d.superior_id ?? null, gestor_nome: d.gestor_nome || null,
        horario_trabalho: d.horario_trabalho || null, horario_almoco: d.horario_almoco || null, regime: d.regime || null, modalidade: d.modalidade || null };
      if (d.matricula) patch.matricula = d.matricula; if (d.admissao) patch.admissao = d.admissao;
      try { await api.atualizarFuncionario(f.id, patch); }
      catch (e) { try { await api.excluirFuncionario(idVaga); } catch { /* ok */ } throw e; }   // desfaz a vaga de reposição se a mudança do colaborador falhar
      ids = [f.id, idVaga];
    }
    await api.atualizarVagaMov(c.id, { status: 'aprovado', motivo_recusa: null, decidido_por: S.perfil.id, decidido_por_nome: S.perfil.nome, decidido_em: new Date().toISOString(), resultado_ids: ids });
    await recarregar();
    for (const sid of new Set([d.superior_id, c.tipo === 'movimentacao' ? (c.origem || {}).superior_id : null].filter(x => x != null))) await garantirCorEquipe(sid);
    await atualizarDepois();
  }, c.tipo === 'vaga' ? 'Vaga aprovada e incluída em Colaboradores e Organização.' : 'Movimentação aprovada: colaborador atualizado e vaga de reposição criada.');
  if (ok) { S.ger.vstatus = 'aprovado'; render(); }
}
async function negarVagaMov(c) {
  const m = prompt(`Negar ${c.tipo === 'vaga' ? 'esta vaga' : 'a movimentação de ' + c.funcionario_nome}? Se quiser, escreva o motivo (opcional):`, '');
  if (m === null) return;
  const ok = await acao(async () => { await api.atualizarVagaMov(c.id, { status: 'negado', motivo_recusa: m.trim() || null, decidido_por: S.perfil.id, decidido_por_nome: S.perfil.nome, decidido_em: new Date().toISOString() }); await atualizarDepois(); }, 'Card negado.');
  if (ok) { S.ger.vstatus = 'negado'; render(); }
}
function excluirVagaMov(c) {
  if (!confirm('Excluir este card pendente e os anexos dele? Não é possível desfazer.')) return;
  acao(async () => { await api.excluirVagaMov(c.id); await atualizarDepois(); }, 'Card excluído.').then(ok => { if (ok) render(); });
}

/* ---- tela ---- */
function viewVagas() {
  const g = S.ger;
  const seg = (v, rot) => h('button', { type: 'button', id: 'vg-st-' + v, 'aria-pressed': String(g.vstatus === v), onclick: () => { if (g.vstatus !== v) { g.vstatus = v; render(); } } }, rot);
  const n = st => (S.vagas || []).filter(x => x.status === st).length;
  const selTipo = h('select', { id: 'vg-f-tipo', onchange: e => { g.vtipo = e.target.value; atualizarVagas(); } }, h('option', { value: '' }, 'Vagas e movimentações'), h('option', { value: 'vaga' }, 'Só vagas'), h('option', { value: 'movimentacao' }, 'Só movimentações'));
  selTipo.value = g.vtipo;
  ui.vagasLista = h('div', { id: 'vg-lista' });
  return h('div', {},
    h('div', { class: 'page-head' },
      h('div', {}, h('h1', { text: 'Vagas e Movimentações Internas' }), h('p', { text: 'Registre a abertura de vagas e a movimentação de colaboradores entre subsetores. Cada registro vira um card que precisa ser aprovado ou negado; só depois de aprovado ele muda Colaboradores e Organização. Salário e motivo ficam visíveis apenas para administradores.' })),
      h('div', { class: 'head-acoes' },
        h('div', { class: 'seg seg-btn', role: 'group', 'aria-label': 'Situação dos cards' }, seg('pendente', `Pendentes (${n('pendente')})`), seg('aprovado', `Aprovados (${n('aprovado')})`), seg('negado', `Negados (${n('negado')})`)),
        h('button', { class: 'btn', id: 'vg-nova-mov', disabled: S.vagasIndisponivel, onclick: () => abrirFormVagaMov({ movimentacao: true }) }, '+ Movimentação interna'),
        h('button', { class: 'btn primary', id: 'vg-nova', disabled: S.vagasIndisponivel, onclick: () => abrirFormVagaMov() }, '+ Nova vaga'))),
    S.vagasIndisponivel ? h('div', { class: 'err', id: 'vg-indisponivel', style: 'margin:0 0 14px', text: 'O banco de dados ainda não tem a tabela desta sub-aba. Rode o arquivo supabase/atualizacao_13_vagas_movimentacoes.sql no SQL Editor do Supabase e recarregue a página.' }) : null,
    h('div', { class: 'card panel' }, h('div', { class: 'filters' },
      h('div', { class: 'field' }, h('label', { for: 'vg-f-busca', text: 'Buscar' }), h('input', { id: 'vg-f-busca', type: 'search', placeholder: 'Cargo, subsetor, colaborador, gestor...', autocomplete: 'off', value: g.vbusca, oninput: e => { g.vbusca = e.target.value; atualizarVagas(); } })),
      h('div', { class: 'field' }, h('label', { for: 'vg-f-tipo', text: 'Tipo' }), selTipo))),
    ui.vagasLista);
}
function atualizarVagas() {
  if (!ui.vagasLista || !document.body.contains(ui.vagasLista)) return;
  const g = S.ger, t = norm(g.vbusca);
  const arr = (S.vagas || []).filter(c => c.status === g.vstatus && (!g.vtipo || c.tipo === g.vtipo)
    && (!t || norm([c.funcionario_nome, c.criado_por_nome, ...Object.values(c.dados || {}), gestorDeDados(c.dados)].filter(x => x != null).join(' ')).includes(t)))
    .sort((a, b) => String(b.criado_em).localeCompare(String(a.criado_em)) || b.id - a.id);
  const vazio = { pendente: 'Nenhum card aguardando aprovação.', aprovado: 'Nenhum card aprovado ainda.', negado: 'Nenhum card negado.' }[g.vstatus];
  subst(ui.vagasLista, secao({ pendente: 'Aguardando aprovação', aprovado: 'Aprovados', negado: 'Negados' }[g.vstatus], arr.length),
    arr.length ? h('div', { class: 'grid vg-grid' }, arr.map(cardVagaMov)) : h('div', { class: 'empty', text: (g.vtipo || t) ? 'Nenhum card encontrado com esses filtros.' : vazio }));
}
function cardVagaMov(c) {
  const d = c.dados || {}, mov = c.tipo === 'movimentacao', o = c.origem || {};
  const linha = (rot, val) => val ? h('div', { class: 'vg-lin' }, h('dt', { text: rot }), h('dd', { text: val })) : null;
  const chipSt = h('span', { class: 'chip ' + (c.status === 'pendente' ? 'pendente' : c.status === 'aprovado' ? 'aprovado' : 'recusado'), text: ST_VAGA[c.status] });
  const pend = c.status === 'pendente';
  return h('article', { class: 'aviso vg-card' + (mov ? ' mov' : ''), 'data-id': c.id, 'data-tipo': c.tipo, 'data-status': c.status },
    h('div', { class: 'topo' }, h('h3', { text: mov ? `Movimentação · ${c.funcionario_nome || '—'}` : `Vaga · ${cargoCurto(d.cargo) || d.cargo || 'sem cargo'}` }), chipSt),
    h('div', { class: 'meta', text: `Registrado por ${c.criado_por_nome || '—'} em ${fmtDH(c.criado_em)}` }),
    mov ? h('div', { class: 'vg-de-para' }, h('div', {}, h('small', { text: 'DE (vira vaga de reposição)' }), h('div', { text: resumoPosicao(o) }), h('small', { text: `Gestor: ${gestorDeDados(o) || '—'}` })),
      h('div', { class: 'seta', 'aria-hidden': 'true', text: '→' }), h('div', {}, h('small', { text: 'PARA' }), h('div', { text: resumoPosicao(d) }), h('small', { text: `Gestor: ${gestorDeDados(d) || '—'}` }))) : null,
    h('dl', { class: 'vg-campos' },
      linha('Cargo', d.cargo), linha('Subsetor', d.subsetor), linha('Nível de atuação', d.nivel), linha('Gestor', gestorDeDados(d)), linha('Matrícula', d.matricula), linha('Admissão', d.admissao ? fmtAdm(d.admissao) : ''),
      linha('Horário de trabalho', d.horario_trabalho), linha('Horário de almoço', d.horario_almoco), linha('Regime de trabalho', d.regime), linha('Modalidade de trabalho', d.modalidade)),
    h('div', { class: 'vg-restrito' }, h('small', { class: 'vg-restrito-tit', text: 'Visível só para administradores' }),
      h('div', {}, h('strong', { text: 'Salário da vaga: ' }), h('span', { class: 'vg-salario', text: fmtSalario(c.salario) || '—' })),
      mov ? h('div', {}, h('strong', { text: 'Salário atual: ' }), h('span', { class: 'vg-salario-atual', text: fmtSalario(c.salario_atual) || '—' })) : null,
      h('div', {}, h('strong', { text: mov ? 'Posição atual possui variável: ' : 'Possui variável: ' }), h('span', { class: 'vg-possui-var', text: c.possui_variavel ? 'Sim' + (c.media_variavel ? ' · média ' + fmtSalario(c.media_variavel) : '') : 'Não' })),
      mov ? h('div', {}, h('strong', { text: 'Nova posição possui variável: ' }), h('span', { class: 'vg-possui-var-nova', text: c.possui_variavel_nova ? 'Sim' + (c.media_variavel_nova ? ' · média ' + fmtSalario(c.media_variavel_nova) : '') : 'Não' })) : null,
      h('div', {}, h('strong', { text: 'Motivo da vaga: ' }), h('span', { class: 'vg-motivo', text: c.motivo || '—' }))),
    anexosDaVaga(c.id).length ? h('div', { class: 'vg-anexos' }, h('small', { class: 'vg-restrito-tit', text: `Anexos (${anexosDaVaga(c.id).length})` }), h('ul', { class: 'anexos' }, anexosDaVaga(c.id).map(a => linhaAnexoVaga(a, false)))) : null,
    !pend ? h('div', { class: 'hint', text: `${c.status === 'aprovado' ? 'Aprovado' : 'Negado'} por ${c.decidido_por_nome || '—'} em ${fmtDH(c.decidido_em)}${c.status === 'negado' && c.motivo_recusa ? ` · Motivo: ${c.motivo_recusa}` : ''}` }) : null,
    pend ? h('div', { class: 'foot vg-acoes' },
      h('button', { class: 'btn sm primary', type: 'button', 'data-acao': 'aprovar', onclick: () => aprovarVagaMov(c) }, 'Aprovar'),
      h('button', { class: 'btn sm danger', type: 'button', 'data-acao': 'negar', onclick: () => negarVagaMov(c) }, 'Negar'),
      h('button', { class: 'btn sm', type: 'button', 'data-acao': 'editar', onclick: () => abrirFormVagaMov({ existente: c }) }, 'Editar'),
      h('button', { class: 'linkbtn danger-link', type: 'button', 'data-acao': 'excluir', onclick: () => excluirVagaMov(c) }, 'Excluir')) : null);
}

/* ================= DESLIGAMENTOS ================= 
   O supervisor (nos próprios liderados) ou o admin pede o desligamento em Colaboradores e Organização.
   O pedido vira um card pendente na sub-aba "Desligamentos" da Gerência e Coordenação; um admin aprova ou reprova.
   Quem abriu o card é notificado da decisão e o card fica no histórico da sub-aba. */
const ST_DESL = { pendente: 'Pendente', aprovado: 'Aprovado', negado: 'Reprovado' };
const TIPO_DESL = { demissao: 'Demissão', pedido: 'Pedido de desligamento do colaborador' };
const DEFASAGENS = ['Técnica', 'Comportamental'];
const desligDe = fid => (S.deslig || []).filter(d => d.funcionario_id === fid).sort((a, b) => String(b.criado_em).localeCompare(String(a.criado_em)) || b.id - a.id);
const podeDesligar = f => !!S.perfil && !f.vaga && (ehAdmin() || (f.gestor_id != null && f.gestor_id === S.perfil.id));
const podeAlgumDesligamento = () => S.funcionarios.some(podeDesligar);
const temLiderados = () => !!S.perfil && S.funcionarios.some(f => !f.vaga && f.gestor_id === S.perfil.id);

/* o que aparece na linha do colaborador em Colaboradores e Organização */
function botaoDesligamento(f) {
  if (!podeDesligar(f)) return null;
  const hist = desligDe(f.id), pend = hist.find(d => d.status === 'pendente'), apr = hist.find(d => d.status === 'aprovado');
  if (pend) return h('span', { class: 'chip pendente', 'data-acao': 'deslig-pendente', title: `Desligamento solicitado para ${fmtData(pend.data_desligamento)}; aguardando um admin`, text: 'Desligamento solicitado' });
  if (apr) return h('span', { class: 'chip aprovado', 'data-acao': 'deslig-aprovado', title: 'Desligamento aprovado por um admin', text: `Desligamento aprovado · ${fmtData(apr.data_desligamento)}` });
  return h('button', { class: 'btn sm danger', type: 'button', 'data-acao': 'desligamento', title: 'Solicitar o desligamento deste colaborador', 'aria-label': `Desligamento de ${f.nome}`, onclick: () => abrirFormDeslig(f) }, 'Desligamento');
}

function abrirFormDeslig(f) {
  if (S.desligIndisponivel) return toast('O banco de dados ainda não tem a tabela de desligamentos. Rode o arquivo supabase/atualizacao_14_desligamentos.sql no SQL Editor do Supabase.', true);
  if (desligDe(f.id).some(d => d.status === 'pendente')) return toast(`Já existe um desligamento de ${f.nome} aguardando aprovação.`, true);
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const iData = h('input', { id: 'dg-data', type: 'date', required: true });
  const sTipo = h('select', { id: 'dg-tipo' }, h('option', { value: '' }, 'Selecione...'), h('option', { value: 'demissao' }, TIPO_DESL.demissao), h('option', { value: 'pedido' }, TIPO_DESL.pedido));
  const iMotivo = h('textarea', { id: 'dg-motivo', maxlength: '3000', placeholder: 'Descreva o motivo do desligamento' });
  const cExp = h('input', { id: 'dg-exp', type: 'checkbox' });
  const cAviso = h('input', { id: 'dg-aviso', type: 'checkbox' });
  const defs = DEFASAGENS.map(d => ({ d, el: h('input', { type: 'checkbox', class: 'dg-def', value: d, id: 'dg-def-' + norm(d) }) }));
  const boxDef = h('fieldset', { class: 'field span-all hidden', id: 'dg-def-box' }, h('legend', { text: 'Defasagem (marque uma ou as duas)' }),
    h('div', { class: 'dg-defs' }, defs.map(x => h('label', { class: 'chk-linha', for: x.el.id }, x.el, h('span', { text: x.d })))));
  sTipo.addEventListener('change', () => boxDef.classList.toggle('hidden', sTipo.value !== 'demissao'));
  const form = h('form', { id: 'form-deslig', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    const falhas = [], sel = defs.filter(x => x.el.checked).map(x => x.d);
    if (!iData.value) falhas.push('informe a data do desligamento');
    if (!sTipo.value) falhas.push('escolha se é demissão ou pedido de desligamento');
    if (!iMotivo.value.trim()) falhas.push('escreva o motivo do desligamento');
    if (sTipo.value === 'demissao' && !sel.length) falhas.push('marque a defasagem (técnica e/ou comportamental)');
    if (falhas.length) { erro.textContent = 'Verifique: ' + falhas.join('; ') + '.'; erro.classList.remove('hidden'); return; }
    const b = $('#dg-salvar'); b.disabled = true;
    const ok = await acao(async () => {
      await api.criarDeslig({ funcionario_id: f.id, funcionario_nome: f.nome, cargo: f.cargo || null, subsetor: f.subsetor || null, gestor_nome: gestorTexto(f) || null,
        data_desligamento: iData.value, tipo: sTipo.value, motivo: iMotivo.value.trim(), periodo_experiencia: cExp.checked, aviso_cumprido: cAviso.checked,
        defasagem: sTipo.value === 'demissao' ? sel : [], status: 'pendente', criado_por: S.perfil.id, criado_por_nome: S.perfil.nome, criado_em: new Date().toISOString() });
      await atualizarDepois();
    }, 'Solicitação enviada. O desligamento só vale depois que um admin aprovar.');
    if (ok) { dlg.close(); render(); } else b.disabled = false;
  } },
    h('div', { class: 'vg-colab', style: 'margin:0 0 12px' }, h('div', {}, h('strong', { text: f.nome }), h('small', { text: ` · ${[f.cargo, f.subsetor].filter(Boolean).join(' · ') || 'sem cargo'} · gestor: ${gestorTexto(f) || '—'}` }))),
    h('div', { class: 'form-grid' },
      h('div', { class: 'field' }, h('label', { for: 'dg-data', text: 'Data do desligamento' }), iData),
      h('div', { class: 'field' }, h('label', { for: 'dg-tipo', text: 'Tipo' }), sTipo),
      boxDef,
      h('div', { class: 'field span-all' }, h('label', { for: 'dg-motivo', text: 'Motivo do desligamento' }), iMotivo),
      h('div', { class: 'field span-all' }, h('label', { class: 'chk-linha', for: 'dg-exp' }, cExp, h('span', { text: 'Desligamento no período de experiência' }))),
      h('div', { class: 'field span-all' }, h('label', { class: 'chk-linha', for: 'dg-aviso' }, cAviso, h('span', { text: 'Aviso prévio cumprido pelo colaborador' })), h('small', { class: 'hint', text: 'Se ficar desmarcado, o aviso será abonado pela empresa.' }))),
    erro);
  const dlg = modal({ titulo: 'Desligamento de colaborador', corpo: form, largo: true,
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', id: 'dg-salvar', type: 'submit', form: 'form-deslig' }, 'Enviar para aprovação')] });
  setTimeout(() => { const a = $('#dg-data'); if (a) a.focus(); }, 30);
}

async function decidirDeslig(c, aprovar) {
  let motivo = null;
  if (aprovar) { if (!confirm(`Aprovar o desligamento de ${c.funcionario_nome}${c.data_desligamento ? ' em ' + fmtData(c.data_desligamento) : ''}? Quem abriu o card será notificado.`)) return; }
  else { motivo = prompt(`Reprovar o desligamento de ${c.funcionario_nome}? Se quiser, escreva o motivo (opcional):`, ''); if (motivo === null) return; }
  const ok = await acao(async () => { await api.decidirDeslig(c.id, { status: aprovar ? 'aprovado' : 'negado', motivo_recusa: aprovar ? null : (motivo.trim() || null), decidido_por: S.perfil.id, decidido_por_nome: S.perfil.nome, decidido_em: new Date().toISOString() }); await atualizarDepois(); },
    aprovar ? 'Desligamento aprovado. O solicitante foi notificado.' : 'Desligamento reprovado. O solicitante foi notificado.');
  if (ok) { S.ger.dstatus = aprovar ? 'aprovado' : 'negado'; render(); }
}
function excluirDeslig(c) {
  if (!confirm('Excluir este card pendente? Não é possível desfazer.')) return;
  acao(async () => { await api.excluirDeslig(c.id); await atualizarDepois(); }, 'Card excluído.').then(ok => { if (ok) render(); });
}

function viewDesligamentos() {
  const g = S.ger, n = st => (S.deslig || []).filter(x => x.status === st).length;
  const seg = (v, rot) => h('button', { type: 'button', id: 'dg-st-' + v, 'aria-pressed': String(g.dstatus === v), onclick: () => { if (g.dstatus !== v) { g.dstatus = v; render(); } } }, rot);
  ui.desligLista = h('div', { id: 'dg-lista' });
  return h('div', {},
    h('div', { class: 'page-head' },
      h('div', {}, h('h1', { text: 'Desligamentos' }), h('p', { text: 'Pedidos de desligamento abertos por supervisores e admins em Colaboradores e Organização. O desligamento só vale depois da aprovação de um admin; os cards aprovados e reprovados ficam aqui como histórico.' })),
      h('div', { class: 'head-acoes' }, h('div', { class: 'seg seg-btn', role: 'group', 'aria-label': 'Situação dos cards' }, seg('pendente', `Pendentes (${n('pendente')})`), seg('aprovado', `Aprovados (${n('aprovado')})`), seg('negado', `Reprovados (${n('negado')})`)))),
    S.desligIndisponivel ? h('div', { class: 'err', id: 'dg-indisponivel', style: 'margin:0 0 14px', text: 'O banco de dados ainda não tem a tabela desta sub-aba. Rode o arquivo supabase/atualizacao_14_desligamentos.sql no SQL Editor do Supabase e recarregue a página.' }) : null,
    h('div', { class: 'card panel' }, h('div', { class: 'filters' }, h('div', { class: 'field' }, h('label', { for: 'dg-f-busca', text: 'Buscar' }),
      h('input', { id: 'dg-f-busca', type: 'search', placeholder: 'Colaborador, cargo, subsetor, motivo, solicitante...', autocomplete: 'off', value: g.dbusca, oninput: e => { g.dbusca = e.target.value; atualizarDeslig(); } })))),
    ui.desligLista);
}
function atualizarDeslig() {
  if (!ui.desligLista || !document.body.contains(ui.desligLista)) return;
  const g = S.ger, t = norm(g.dbusca);
  const arr = (S.deslig || []).filter(c => c.status === g.dstatus && (!t || norm([c.funcionario_nome, c.cargo, c.subsetor, c.gestor_nome, c.motivo, c.criado_por_nome, TIPO_DESL[c.tipo]].filter(Boolean).join(' ')).includes(t)))
    .sort((a, b) => String(b.criado_em).localeCompare(String(a.criado_em)) || b.id - a.id);
  const vazio = { pendente: 'Nenhum desligamento aguardando aprovação.', aprovado: 'Nenhum desligamento aprovado ainda.', negado: 'Nenhum desligamento reprovado.' }[g.dstatus];
  subst(ui.desligLista, secao({ pendente: 'Aguardando aprovação', aprovado: 'Aprovados', negado: 'Reprovados' }[g.dstatus], arr.length),
    arr.length ? h('div', { class: 'grid vg-grid' }, arr.map(cardDeslig)) : h('div', { class: 'empty', text: t ? 'Nenhum card encontrado com essa busca.' : vazio }));
}
function cardDeslig(c) {
  const linha = (rot, val) => (val === null || val === undefined || val === '') ? null : h('div', { class: 'vg-lin' }, h('dt', { text: rot }), h('dd', { text: val }));
  const pend = c.status === 'pendente', defs = Array.isArray(c.defasagem) ? c.defasagem : [];
  return h('article', { class: 'aviso vg-card dg-card', 'data-id': c.id, 'data-status': c.status },
    h('div', { class: 'topo' }, h('h3', { text: `Desligamento · ${c.funcionario_nome || '—'}` }), h('span', { class: 'chip ' + (pend ? 'pendente' : c.status === 'aprovado' ? 'aprovado' : 'recusado'), text: ST_DESL[c.status] })),
    h('div', { class: 'meta', text: `Solicitado por ${c.criado_por_nome || '—'} em ${fmtDH(c.criado_em)}` }),
    h('dl', { class: 'vg-campos' },
      linha('Cargo', c.cargo), linha('Subsetor', c.subsetor), linha('Gestor', c.gestor_nome), linha('Data do desligamento', fmtData(c.data_desligamento)),
      linha('Tipo', TIPO_DESL[c.tipo] || c.tipo), linha('Defasagem', c.tipo === 'demissao' ? (defs.join(' e ') || '—') : null),
      linha('Período de experiência', c.periodo_experiencia ? 'Sim' : 'Não'), linha('Aviso prévio', c.aviso_cumprido ? 'Cumprido pelo colaborador' : 'Abonado pela empresa')),
    h('div', { class: 'vg-restrito' }, h('div', {}, h('strong', { text: 'Motivo: ' }), h('span', { class: 'vg-motivo', text: c.motivo || '—' }))),
    !pend ? h('div', { class: 'hint', text: `${c.status === 'aprovado' ? 'Aprovado' : 'Reprovado'} por ${c.decidido_por_nome || '—'} em ${fmtDH(c.decidido_em)}${c.status === 'negado' && c.motivo_recusa ? ` · Motivo: ${c.motivo_recusa}` : ''}` }) : null,
    pend ? h('div', { class: 'foot vg-acoes' },
      h('button', { class: 'btn sm primary', type: 'button', 'data-acao': 'aprovar', onclick: () => decidirDeslig(c, true) }, 'Aprovar'),
      h('button', { class: 'btn sm danger', type: 'button', 'data-acao': 'reprovar', onclick: () => decidirDeslig(c, false) }, 'Reprovar'),
      h('button', { class: 'linkbtn danger-link', type: 'button', 'data-acao': 'excluir', onclick: () => excluirDeslig(c) }, 'Excluir')) : null);
}

/* ================= ADMINISTRAÇÃO ================= */
let dlgAdmin = null, corpoAdmin = null;
function abrirAdmin(aba) {
  if (aba) S.painelAdmin = aba;
  corpoAdmin = h('div');
  dlgAdmin = modal({ titulo: 'Administração', corpo: corpoAdmin, largo: true }); dlgAdmin.classList.add('admin-dlg');
  dlgAdmin.addEventListener('close', () => { S.teamsStatus = null; S.loteResultado = null; dlgAdmin = null; corpoAdmin = null; S.ultimoConvite = null; render(); });
  desenharAdmin();
}
function desenharAdmin() {
  if (!corpoAdmin) return;
  const sub = (id, rot) => h('button', { class: 'subtab', role: 'tab', id: 'sub-' + id, 'aria-selected': String(S.painelAdmin === id), onclick: () => { S.painelAdmin = id; desenharAdmin(); } }, rot);
  subst(corpoAdmin, h('div', { class: 'subtabs', role: 'tablist' }, sub('gestores', 'Acessos'), sub('perfis', 'Perfis de acesso'), sub('naturezas', 'Natureza dos avisos'), sub('teams', 'Teams (códigos e notificações)')),
    S.painelAdmin === 'teams' ? painelTeams() : S.painelAdmin === 'naturezas' ? painelNaturezas() : S.painelAdmin === 'perfis' ? painelPerfis() : painelGestores());
}
async function adminAcao(fn, msg) { const ok = await acao(fn, msg); if (ok) { await recarregar(); desenharAdmin(); } return ok; }

function mensagemConvite(c) {
  const url = location.origin + location.pathname;
  return `Olá, ${c.nome.split(' ')[0]}! Seu acesso ao Sucesso do Cliente foi criado.\nSite: ${url}\nE-mail: ${c.email}\nCódigo de primeiro acesso: ${fmtCodigo(c.codigo)} (vale por 7 dias)\nNo site, abra a aba "Primeiro acesso", informe o e-mail e o código e crie a sua senha.`;
}
function caixaConvite(c) {
  if (!c) return null;
  if (c.reativado) return h('div', { class: 'invite', id: 'invite-box' }, h('strong', { text: `Acesso de ${c.nome} reativado.` }), h('div', { class: 'hint', text: 'Essa pessoa já tinha login. Ela entra com o e-mail e a senha que já usava (se esqueceu, use "Esqueci minha senha").' }));
  return h('div', { class: 'invite', id: 'invite-box' },
    h('strong', { text: `Convite para ${c.nome}` }), h('br'), h('code', { id: 'invite-code', text: fmtCodigo(c.codigo) }),
    h('button', { class: 'btn sm', type: 'button', onclick: async () => { try { await navigator.clipboard.writeText(mensagemConvite(c)); toast('Mensagem copiada.'); } catch { prompt('Copie a mensagem:', mensagemConvite(c)); } } }, 'Copiar mensagem pronta'),
    h('div', { class: 'hint', text: 'Envie o endereço do site, o e-mail cadastrado e este código ao gestor. Ele vale 7 dias e só pode ser usado uma vez. Este código não aparece de novo: se perder, gere um novo.' }));
}

function painelGestores() {
  const nome = h('input', { id: 'g-nome', type: 'text', placeholder: 'Nome completo', required: true });
  const email = h('input', { id: 'g-email', type: 'email', placeholder: 'nome.sobrenome@empresa.com.br', required: true });
  const papel = h('select', { id: 'g-papel' }, opcoesPapel()); papel.value = 'supervisor';
  const func = h('select', { id: 'g-func' }, h('option', { value: '' }, 'Nenhum / não está na lista'), pessoas().sort(byNome).map(f => h('option', { value: f.id }, `${f.nome}${f.subsetor ? ' · ' + f.subsetor : ''}`)));
  const form = h('form', { novalidate: true, id: 'form-gestor', onsubmit: async ev => {
    ev.preventDefault();
    if (!nome.value.trim() || !email.value.trim()) return toast('Informe nome e e-mail.', true);
    let res = null;
    const ok = await acao(async () => { res = await api.criarGestor(nome.value.trim(), email.value.trim(), papel.value, func.value ? Number(func.value) : null); }, null);
    if (ok) { S.ultimoConvite = { nome: nome.value.trim(), email: email.value.trim().toLowerCase(), codigo: res.codigo, reativado: res.reativado }; try { await recarregar(); } catch { /* ok */ } desenharAdmin(); }
  } },
    h('div', { class: 'form-grid' }, h('div', { class: 'field' }, h('label', { for: 'g-nome', text: 'Nome' }), nome), h('div', { class: 'field' }, h('label', { for: 'g-email', text: 'E-mail corporativo' }), email),
      h('div', { class: 'field' }, h('label', { for: 'g-papel', text: 'Perfil' }), papel), h('div', { class: 'field' }, h('label', { for: 'g-func', text: 'Este gestor na lista de funcionários' }), func, h('small', { text: 'Permite que ele crie avisos sobre si mesmo.' }))),
    h('div', { class: 'right' }, h('button', { class: 'btn primary', type: 'submit', id: 'g-criar' }, 'Criar acesso')));

  const ft = S.adminFiltro || (S.adminFiltro = { busca: '', sit: '' });
  const enviarUm = async p => {
    let itens = [];
    if (!await acao(async () => { itens = await api.convitesLote([p.id], location.origin + location.pathname, true); }, null)) return;
    const i = itens[0] || {};
    S.loteResultado = { itens, enviar: true }; await recarregar(); desenharAdmin();
    const box = corpoAdmin && corpoAdmin.querySelector('#lote-resultado'); if (box && box.scrollIntoView) box.scrollIntoView({ block: 'nearest' });
    if (i.enviado) toast(`Código enviado para ${p.nome} pelo Teams.`);
    else toast(`Código gerado para ${p.nome}, mas o Teams não enviou. Copie a mensagem no quadro verde.`, true);
  };
  const linhas = S.perfis.slice().sort(byNome).map(p => {
    const eu = p.id === S.perfil.id, pend = !p.user_id;
    return h('tr', { 'data-perfil': p.id, 'data-sit': pend ? 'aguardando' : 'ativo', 'data-busca': norm(`${p.nome} ${p.email}`) },
      h('td', { class: 'c col-lote' }, h('input', { type: 'checkbox', class: 'lote-chk', 'data-chk': p.id, checked: S.selLote.has(p.id), 'aria-label': `Selecionar ${p.nome} para enviar o código`, onchange: e => { if (e.target.checked) S.selLote.add(p.id); else S.selLote.delete(p.id); atualizarLoteBtn(); } })),
      h('td', { class: 'col-pessoa' }, h('div', { class: 'pessoa-nome' }, p.nome, eu ? h('span', { class: 'pill', style: 'margin-left:6px', text: 'você' }) : null), h('small', { class: 'pessoa-email', text: p.email })),
      h('td', { 'data-rot': 'Perfil', text: nomePapel(p.papel) }),
      h('td', { 'data-rot': 'Situação' }, pend ? h('span', { class: 'chip pendente', text: 'Aguardando primeiro acesso' }) : h('span', { class: 'chip aprovado', text: 'Ativo' })),
      h('td', { 'data-rot': 'Equipe' }, celulaEquipe(p)),
      h('td', { class: 'c', 'data-rot': 'Time' }, String(pessoas().filter(f => f.gestor_id === p.id).length),
        vinculadosDe(p.id).length ? h('small', { class: 'pessoa-email', text: 'Vê também: ' + vinculadosDe(p.id).map(x => nomeEnxuto(x.nome)).join(', ') }) : null),
      h('td', { class: 'col-acoes-p' }, h('div', { class: 'acoes-pessoa' },
        pend ? h('button', { class: 'btn sm primary', type: 'button', 'data-acao': 'enviar-teams', title: 'Gera um código novo e envia pelo Teams', onclick: () => enviarUm(p) }, 'Enviar pelo Teams') : null,
        pend ? h('button', { class: 'btn sm', type: 'button', 'data-acao': 'novo-codigo', title: 'Gera um código para você copiar e enviar à mão', onclick: async () => { let cod; const ok = await acao(async () => { cod = await api.novoCodigo(p.id); }); if (ok) { S.ultimoConvite = { nome: p.nome, email: p.email, codigo: cod, reativado: false }; desenharAdmin(); } } }, 'Novo código') : null,
        h('button', { class: 'btn sm', type: 'button', 'data-acao': 'editar-gestor', onclick: () => abrirEditarGestor(p) }, 'Editar'),
        h('button', { class: 'btn sm danger', type: 'button', 'data-acao': 'excluir-gestor', disabled: eu, title: eu ? 'Você não pode excluir o seu próprio perfil' : '', onclick: async () => {
          if (!confirm(`Excluir o perfil de ${p.nome}? Ele perde o acesso ao site.\n\n• Os avisos criados por ele continuam exatamente como estão (aprovados seguem aprovados), com o nome dele como criador.\n• As pessoas lideradas por ele ficam sem gestor, para você vincular a um novo.`)) return;
          let res = {};
          const ok = await adminAcao(async () => { res = (await api.excluirGestor(p.id)) || {}; }, null);
          if (!ok) return;
          const nl = res.liderados_sem_gestor || 0;
          toast('Perfil excluído. Os avisos criados por ele foram mantidos.' + (nl ? ` ${plural(nl, 'pessoa ficou sem gestor', 'pessoas ficaram sem gestor')} (vincule em Colaboradores).` : ''));
          try { await recarregar(); } catch { /* ok */ } atualizarBadge();
        } }, 'Excluir'))));
  });
  /* Quem está em Colaboradores e Organização e ainda não tem perfil de acesso aparece aqui, com destaque, só esperando o e-mail */
  const nomesComPerfil = new Set(S.perfis.map(p => norm(p.nome))), idsComPerfil = new Set(S.perfis.map(p => p.funcionario_id).filter(x => x != null));
  const semEmail = pessoas().filter(f => !idsComPerfil.has(f.id) && !nomesComPerfil.has(norm(f.nome))).sort(byNome);
  const papelPadrao = f => { const tem = k => papeisLista().some(r => r.chave === k); return S.funcionarios.some(x => x.superior_id === f.id) && tem('supervisor') ? 'supervisor' : tem('colaborador') ? 'colaborador' : 'supervisor'; };
  const linhasPend = semEmail.map(f => {
    const iEmail = h('input', { type: 'email', class: 'pend-email-inp', placeholder: 'e-mail corporativo', 'aria-label': `E-mail de ${f.nome}`, autocomplete: 'off', 'data-func-email': f.id });
    const sPapel = h('select', { class: 'pend-papel', 'aria-label': `Perfil de ${f.nome}` }, opcoesPapel()); sPapel.value = papelPadrao(f);
    const criar = async () => {
      const em = iEmail.value.trim(); if (!em) { iEmail.focus(); return toast(`Informe o e-mail de ${f.nome}.`, true); }
      let res = null;
      const ok = await acao(async () => { res = await api.criarGestor(f.nome, em, sPapel.value, f.id); }, null);
      if (ok) { S.ultimoConvite = { nome: f.nome, email: em.toLowerCase(), codigo: res.codigo, reativado: res.reativado }; try { await recarregar(); } catch { /* ok */ } desenharAdmin(); }
    };
    iEmail.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); criar(); } });
    return h('tr', { class: 'pend-email', 'data-func': f.id, 'data-sit': 'email-pendente', 'data-busca': norm(`${f.nome} ${f.cargo || ''} ${f.subsetor || ''}`) },
      h('td', { class: 'c col-lote' }),
      h('td', { class: 'col-pessoa' }, h('div', { class: 'pessoa-nome' }, f.nome), h('small', { class: 'pessoa-email', text: [f.cargo, f.subsetor].filter(Boolean).join(' · ') || 'Colaboradores e Organização' }), iEmail),
      h('td', { 'data-rot': 'Perfil' }, sPapel),
      h('td', { 'data-rot': 'Situação' }, h('span', { class: 'chip email-pendente', text: 'E-mail pendente' })),
      h('td', { 'data-rot': 'Equipe', text: f.subsetor || '—' }),
      h('td', { class: 'c', 'data-rot': 'Time', text: S.funcionarios.filter(x => x.superior_id === f.id).length }),
      h('td', { class: 'col-acoes-p' }, h('div', { class: 'acoes-pessoa' }, h('button', { class: 'btn sm primary', type: 'button', 'data-acao': 'criar-acesso-pendente', onclick: criar }, 'Criar acesso'))));
  });
  linhas.unshift(...linhasPend);
  const contagem = h('small', { class: 'hint', id: 'pa-contagem' });
  const aplicarFiltro = () => {
    const t = norm(ft.busca); let vis = 0;
    linhas.forEach(tr => { const mostra = (!t || tr.dataset.busca.includes(t)) && (!ft.sit || tr.dataset.sit === ft.sit); tr.classList.toggle('hidden', !mostra); if (mostra) vis++; });
    contagem.textContent = vis === linhas.length ? plural(linhas.length, 'pessoa', 'pessoas') : `Mostrando ${vis} de ${linhas.length}`;
  };
  const chkTodos = h('input', { type: 'checkbox', id: 'pa-todos', 'aria-label': 'Marcar todas as pessoas que aparecem na lista', onchange: e => {
    linhas.forEach(tr => { if (tr.classList.contains('hidden')) return; const cb = tr.querySelector('.lote-chk'), id = Number(tr.dataset.perfil); if (!cb) return; cb.checked = e.target.checked; if (e.target.checked) S.selLote.add(id); else S.selLote.delete(id); });
    atualizarLoteBtn();
  } });
  const selSit = h('select', { id: 'pa-sit', onchange: e => { ft.sit = e.target.value; aplicarFiltro(); } }, h('option', { value: '' }, 'Todas as situações'), h('option', { value: 'email-pendente' }, 'E-mail pendente'), h('option', { value: 'aguardando' }, 'Aguardando primeiro acesso'), h('option', { value: 'ativo' }, 'Ativo')); selSit.value = ft.sit;
  const tabela = h('table', { class: 'mini-table pessoas-tab', id: 'pessoas-tab' },
    h('thead', {}, h('tr', {}, h('th', { class: 'c col-lote', title: 'Marcar todas as que aparecem na lista' }, chkTodos), ['Nome / e-mail', 'Perfil', 'Situação', 'Equipe (automática)', 'Time', 'Ações'].map(c => h('th', { text: c })))),
    h('tbody', {}, linhas));
  aplicarFiltro();
  return h('div', {},
    caixaConvite(S.ultimoConvite),
    h('h3', { style: 'margin:6px 0 10px', text: 'Adicionar acesso' }), form,
    painelLote(),
    h('div', { class: 'right', style: 'margin-top:18px' }, h('button', { class: 'btn', type: 'button', id: 'pa-exportar', onclick: exportarPerfis }, 'Exportar perfis (CSV)')),
    h('h3', { style: 'margin:22px 0 10px', text: `Pessoas com acesso (${S.perfis.length})${linhasPend.length ? ` · ${linhasPend.length} com e-mail pendente` : ''}` }),
    linhasPend.length ? h('p', { class: 'hint', id: 'pa-aviso-pend', text: 'As linhas destacadas são colaboradores de Colaboradores e Organização que ainda não têm acesso ao site. Preencha o e-mail e clique em "Criar acesso".' }) : null,
    h('div', { class: 'pessoas-filtros' },
      h('div', { class: 'field' }, h('label', { for: 'pa-busca', text: 'Buscar' }), h('input', { id: 'pa-busca', type: 'search', placeholder: 'Nome ou e-mail', autocomplete: 'off', value: ft.busca, oninput: e => { ft.busca = e.target.value; aplicarFiltro(); } })),
      h('div', { class: 'field' }, h('label', { for: 'pa-sit', text: 'Situação' }), selSit), contagem),
    h('div', { class: 'table-wrap pessoas-wrap' }, tabela));
}

const vinculadosDe = id => (S.vinculos || []).filter(v => v.perfil_id === id).map(v => S.perfis.find(p => p.id === v.vinculado_id)).filter(Boolean).sort(byNome);

/* Dados dos perfis criados (CSV no mesmo formato da exportação de Colaboradores; abre direto no Excel) */
function exportarPerfis() {
  const esc_ = x => { let s = String(x ?? ''); if (/^[=+\-@\t]/.test(s) && s !== '-') s = "'" + s; return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const cab = ['Nome', 'E-mail', 'Perfil de acesso', 'Situação', 'Matrícula', 'Cargo', 'Subsetor', 'Nível de atuação', 'Gestor', 'Pessoas no time', 'Perfis vinculados (acessa o time de)'];
  const linhas = S.perfis.slice().sort(byNome).map(p => {
    const f = S.funcionarios.find(x => x.id === p.funcionario_id) || {};
    return [p.nome, p.email, nomePapel(p.papel), p.user_id ? 'Ativo' : 'Aguardando primeiro acesso', f.matricula, f.cargo, f.subsetor, f.nivel, f.id ? gestorTexto(f) : '',
      pessoas().filter(x => x.gestor_id === p.id).length, vinculadosDe(p.id).map(x => x.nome).join(', ')].map(esc_).join(';');
  });
  const blob = new Blob(['\ufeff' + [cab.join(';'), ...linhas].join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = h('a', { href: URL.createObjectURL(blob), download: `perfis-${hojeISO()}.csv` }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast(plural(linhas.length, 'perfil exportado.', 'perfis exportados.'));
}

function abrirEditarGestor(p) {
  const marcados = new Set((S.vinculos || []).filter(v => v.perfil_id === p.id).map(v => v.vinculado_id)), iniciais = [...marcados].sort().join();
  const listaVinc = p.papel === 'colaborador' ? [] : S.perfis.filter(x => x.id !== p.id && x.papel !== 'colaborador').sort(byNome);
  const itensVinc = listaVinc.map(x => h('label', { class: 'check vinc-item', 'data-busca': norm(x.nome) },
    h('input', { type: 'checkbox', 'data-vinc': x.id, checked: marcados.has(x.id), onchange: e => { if (e.target.checked) marcados.add(x.id); else marcados.delete(x.id); } }),
    h('span', { text: `${x.nome} · ${nomePapel(x.papel)} (${plural(pessoas().filter(f => f.gestor_id === x.id).length, 'liderado', 'liderados')})` })));
  const blocoVinc = !listaVinc.length ? null : h('div', { class: 'field', id: 'eg-vinculos', style: 'margin-top:14px' },
    h('label', { for: 'eg-vinc-busca', text: 'Perfis vinculados' }),
    h('small', { class: 'hint', text: `${p.nome} passa a ver o time de quem for marcado aqui (liderados, CS Comunica, avisos, metas, escala) e pode lançar metas e escala para ele. Vale só nesta direção.` }),
    S.vincIndisponivel ? h('div', { class: 'err', text: 'Rode o arquivo supabase/atualizacao_18_vinculos_cafe_fito.sql no Supabase para usar os vínculos.' }) : null,
    h('input', { id: 'eg-vinc-busca', type: 'search', placeholder: 'Buscar perfil...', autocomplete: 'off', oninput: e => { const t = norm(e.target.value); itensVinc.forEach(l => l.classList.toggle('hidden', !l.dataset.busca.includes(t))); } }),
    h('div', { class: 'vinc-lista' }, itensVinc));
  const eu = p.id === S.perfil.id;
  const nome = h('input', { id: 'eg-nome', type: 'text', required: true, value: p.nome });
  const email = h('input', { id: 'eg-email', type: 'email', required: true, value: p.email, disabled: !!p.user_id });
  const papel = h('select', { id: 'eg-papel', disabled: eu }, opcoesPapel()); papel.value = p.papel;
  const func = h('select', { id: 'eg-func' }, h('option', { value: '' }, 'Nenhum / não está na lista'), pessoas().sort(byNome).map(f => h('option', { value: f.id }, `${f.nome}${f.subsetor ? ' · ' + f.subsetor : ''}`)));
  func.value = p.funcionario_id != null ? String(p.funcionario_id) : '';
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const form = h('form', { id: 'form-editar-gestor', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    if (!nome.value.trim() || !email.value.trim()) { erro.textContent = 'Informe nome e e-mail.'; erro.classList.remove('hidden'); return; }
    const btn = $('#eg-salvar'); btn.disabled = true;
    const ok = await acao(async () => {
      await api.editarGestor(p.id, { nome: nome.value.trim(), email: email.value.trim(), papel: papel.value, funcionario_id: func.value ? Number(func.value) : null });
      if ([...marcados].sort().join() !== iniciais) await api.definirVinculos(p.id, [...marcados]);
    }, 'Perfil atualizado.');
    if (!ok) { btn.disabled = false; return; }
    try { await recarregar(); } catch { /* ok */ }
    const eu_ = S.perfis.find(x => x.id === S.perfil.id); if (eu_) S.perfil = { ...S.perfil, ...eu_ };
    atualizarBadge(); desenharAdmin(); dlg.close();
  } },
    h('div', { class: 'form-grid' },
      h('div', { class: 'field' }, h('label', { for: 'eg-nome', text: 'Nome' }), nome),
      h('div', { class: 'field' }, h('label', { for: 'eg-email', text: 'E-mail corporativo' }), email, p.user_id ? h('small', { text: 'Quem já fez o primeiro acesso entra com este e-mail; ele não pode ser alterado aqui.' }) : null),
      h('div', { class: 'field' }, h('label', { for: 'eg-papel', text: 'Perfil' }), papel, eu ? h('small', { text: 'Você não pode alterar o seu próprio perfil de acesso.' }) : null),
      h('div', { class: 'field' }, h('label', { for: 'eg-func', text: 'Este gestor na lista de funcionários' }), func)), blocoVinc, erro);
  const dlg = modal({ titulo: `Editar perfil de ${p.nome}`, corpo: form,
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', id: 'eg-salvar', type: 'submit', form: 'form-editar-gestor' }, 'Salvar alterações')] });
}

function painelNaturezas() {
  const nome = h('input', { id: 'nat-nome', type: 'text', placeholder: 'Ex.: Licença médica', maxlength: '60' });
  const form = h('form', { novalidate: true, id: 'form-nat', style: 'display:flex;gap:10px;align-items:end;flex-wrap:wrap;margin-bottom:14px', onsubmit: ev => {
    ev.preventDefault(); if (!nome.value.trim()) return toast('Digite o nome da nova opção.', true);
    adminAcao(() => api.criarNatureza(nome.value), 'Opção adicionada.');
  } }, h('div', { class: 'field', style: 'flex:1;min-width:220px' }, h('label', { for: 'nat-nome', text: 'Nova opção' }), nome), h('button', { class: 'btn primary', type: 'submit', id: 'nat-add' }, 'Adicionar'));
  const linhas = S.naturezas.slice().sort((a, b) => a.ordem - b.ordem || a.nome.localeCompare(b.nome, 'pt-BR')).map(n => h('tr', { 'data-nat': n.id },
    h('td', {}, h('span', { class: 'tag', style: `--cor:${corNatureza(n.nome)}`, text: n.nome })),
    h('td', {}, h('button', { class: 'btn sm danger', 'data-acao': 'excluir-nat', onclick: () => { if (!confirm(`Remover a opção "${n.nome}" da lista? Avisos já criados continuam como estão.`)) return; adminAcao(() => api.excluirNatureza(n.id), 'Opção removida.'); } }, 'Remover'))));
  return h('div', {}, h('p', { class: 'hint', text: 'Estas são as opções da lista "Natureza do aviso". Remover uma opção não altera os avisos já criados.' }), form,
    h('div', { class: 'table-wrap' }, h('table', { class: 'mini-table' }, h('thead', {}, h('tr', {}, h('th', { text: 'Opção' }), h('th', { text: '' }))), h('tbody', {}, linhas))));
}

/* ================= PLANO DE DESENVOLVIMENTO INDIVIDUAL (PDI) ================= */
const topicosPdi = id => S.pdiTopicos.filter(t => t.pdi_id === id).sort((a, b) => (a.data_fim || '9999').localeCompare(b.data_fim || '9999') || a.id - b.id);
const comentsPdi = id => S.pdiComent.filter(c => c.topico_id === id);
const anexosPdi = (id, comentarioId = null) => S.pdiAnexos.filter(a => a.topico_id === id && (a.comentario_id ?? null) === comentarioId);
const nAnexosPdi = id => S.pdiAnexos.filter(a => a.topico_id === id).length;
const perfilPorId = id => S.perfis.find(p => p.id === id) || null;
const funcDoPerfil = p => (p && p.funcionario_id != null ? S.funcionarios.find(f => f.id === p.funcionario_id) : null) || null;
const pdiProgresso = id => { const ts = topicosPdi(id), f = ts.filter(t => t.concluido).length; return { total: ts.length, feitos: f, pct: ts.length ? Math.round(f / ts.length * 100) : 0 }; };
const pdiConcluido = id => { const p = pdiProgresso(id); return p.total > 0 && p.feitos === p.total; };
const topicoAtrasado = t => !t.concluido && !!t.data_fim && t.data_fim < hojeISO();
const pdiAtrasado = pd => !pdiConcluido(pd.id) && !!pd.data_fim && pd.data_fim < hojeISO();
const gerirPdi = () => pode('pdi.criar');
const candidatosPdi = pd => pd ? S.perfis.filter(p => p.id !== S.perfil.id && (p.id === pd.perfil_id || verPdiTodos(p))) : [];
const periodoPdi = o => [o.data_inicio ? `Início ${fmtData(o.data_inicio)}` : null, o.data_fim ? `Conclusão ${fmtData(o.data_fim)}` : null].filter(Boolean).join(' · ');

async function refrescarPdi() {
  try { await recarregar(); } catch (e) { toast(erroAmigavel(e), true); return; }
  atualizarPdi(); desenharPdiTopico();
}

/* ---- tela principal ---- */
function viewPdi() {
  const u = S.pdiUI, todos = pode('pdi.ver_todos'), gerir = gerirPdi();
  const alternar = v => () => { if (u.estado !== v) { u.estado = v; render(); } };
  ui.pdiBtnAnd = h('button', { type: 'button', id: 'pdi-v-andamento', 'aria-pressed': String(u.estado === 'andamento'), onclick: alternar('andamento') }, 'Em andamento');
  ui.pdiBtnConc = h('button', { type: 'button', id: 'pdi-v-concluidos', 'aria-pressed': String(u.estado === 'concluidos'), onclick: alternar('concluidos') }, 'Concluídos');
  const donos = [...new Set(S.pdis.map(p => p.perfil_id))].map(perfilPorId).filter(Boolean).sort(byNome);
  const selDono = h('select', { id: 'pdif-dono', onchange: e => { u.dono = e.target.value; atualizarPdi(); } }, h('option', { value: '' }, 'Todas'), donos.map(p => h('option', { value: String(p.id) }, p.nome)));
  selDono.value = u.dono;
  ui.pdiLista = h('div', { id: 'pdi-lista' });
  return h('div', {},
    h('div', { class: 'page-head' },
      h('div', {}, h('h1', { text: 'Plano de Desenvolvimento Individual' }),
        h('p', { text: gerir ? 'Crie planos para as pessoas do setor. Cada plano reúne tópicos com prazos, comentários e anexos; abra um tópico para ver os detalhes.' : 'Seus planos de desenvolvimento. Abra um tópico para ver prazos, comentários e anexos, marcar como concluído ou anexar evidências.' })),
      h('div', { class: 'head-acoes' },
        h('div', { class: 'seg seg-btn', role: 'group', 'aria-label': 'Planos em andamento ou concluídos' }, ui.pdiBtnAnd, ui.pdiBtnConc),
        gerir ? h('button', { class: 'btn primary', id: 'pdi-novo', disabled: S.v10Indisponivel, onclick: () => abrirFormPdi(null) }, '+ Novo PDI') : null)),
    S.v10Indisponivel ? h('div', { class: 'err', id: 'pdi-indisponivel', style: 'margin:0 0 14px', text: 'O banco de dados ainda não tem as tabelas desta aba. Rode o arquivo atualizacao_10_pdi_feedbacks_perfis.sql no Supabase e recarregue a página.' }) : null,
    todos ? h('div', { class: 'card panel' }, h('div', { class: 'filters' },
      h('div', { class: 'field' }, h('label', { for: 'pdif-busca', text: 'Buscar' }), h('input', { id: 'pdif-busca', type: 'search', placeholder: 'Plano, objetivo ou tópico...', autocomplete: 'off', value: u.busca, oninput: e => { u.busca = e.target.value; atualizarPdi(); } })),
      h('div', { class: 'field' }, h('label', { for: 'pdif-dono', text: 'Pessoa' }), selDono)),
      h('div', { class: 'filters-foot' }, h('button', { class: 'linkbtn', type: 'button', onclick: () => { Object.assign(u, { dono: '', busca: '' }); render(); } }, 'Limpar filtros'))) : null,
    ui.pdiLista);
}

function atualizarPdi() {
  if (!ui.pdiLista || !document.body.contains(ui.pdiLista)) return;
  const u = S.pdiUI, conc = u.estado === 'concluidos', busca = norm(u.busca);
  const texto = pd => norm([pd.titulo, pd.objetivo, nomeDonoPdi(pd), ...topicosPdi(pd.id).map(t => t.titulo + ' ' + (t.descricao || ''))].filter(Boolean).join(' '));
  const base = S.pdis.filter(pd => (!u.dono || String(pd.perfil_id) === u.dono) && (!busca || texto(pd).includes(busca)));
  const nAnd = base.filter(pd => !pdiConcluido(pd.id)).length, nConc = base.length - nAnd;
  ui.pdiBtnAnd.textContent = `Em andamento (${nAnd})`; ui.pdiBtnConc.textContent = `Concluídos (${nConc})`;
  const lista = base.filter(pd => pdiConcluido(pd.id) === conc).sort((a, b) => (a.data_fim || '9999').localeCompare(b.data_fim || '9999') || b.id - a.id);
  subst(ui.pdiLista, secao(conc ? 'Planos concluídos' : 'Planos em andamento', lista.length),
    lista.length ? h('div', { class: 'grid' }, lista.map(cardPdi))
      : h('div', { class: 'empty', text: (u.dono || busca) ? 'Nenhum plano encontrado com esses filtros.' : conc ? 'Nenhum plano concluído ainda. Quando todos os tópicos de um plano forem concluídos, ele aparece aqui.' : gerirPdi() ? 'Nenhum plano em andamento. Use "+ Novo PDI" para criar o primeiro.' : 'Você ainda não tem um PDI. Quando o administrador criar o seu plano, ele aparece aqui.' }));
}
const nomeDonoPdi = pd => { const p = perfilPorId(pd.perfil_id); return p ? p.nome : '—'; };

function cardPdi(pd) {
  const pr = pdiProgresso(pd.id), ts = topicosPdi(pd.id), gerir = gerirPdi(), atras = pdiAtrasado(pd);
  const dono = perfilPorId(pd.perfil_id);
  return h('article', { class: 'aviso pdi-bloco', style: '--cor:' + (atras ? 'var(--danger)' : 'var(--brand)'), 'data-pdi': pd.id },
    h('div', { class: 'topo' }, h('h3', { text: pd.titulo }), h('span', { class: 'chip jornada', text: rotuloJornada(pd.jornada) })),
    h('div', { class: 'pdi-dono' }, avatar(funcDoPerfil(dono), 28), h('span', { text: dono ? dono.nome : '—' })),
    (pd.data_inicio || pd.data_fim) ? h('div', { class: 'meta' }, periodoPdi(pd), atras ? [' ', h('span', { class: 'chip atrasado', text: 'Atrasado' })] : null) : null,
    pd.objetivo ? h('div', { class: 'pdi-obj', title: 'Objetivo geral', text: pd.objetivo }) : h('div', { class: 'pdi-vazio', text: 'Sem objetivo geral informado.' }),
    h('div', { class: 'pdi-prog', 'aria-label': `${pr.feitos} de ${pr.total} tópicos concluídos` }, h('div', { class: 'pdi-barra' }, h('i', { style: `width:${pr.pct}%` })), h('span', { text: pr.total ? `${pr.feitos}/${pr.total} · ${pr.pct}%` : 'Sem tópicos' })),
    ts.length ? h('ul', { class: 'pdi-topicos' }, ts.map(t => h('li', { class: 'pdi-t' + (t.concluido ? ' feito' : ''), 'data-topico': t.id },
      h('button', { type: 'button', class: 'topico-check' + (t.concluido ? ' on' : ''), 'data-acao': 'concluir-pdi-topico', 'aria-pressed': String(!!t.concluido), 'aria-label': (t.concluido ? 'Reabrir o tópico ' : 'Concluir o tópico ') + t.titulo, title: t.concluido ? 'Reabrir tópico' : 'Marcar como concluído', onclick: () => alternarPdiTopico(t) }, t.concluido ? '✓' : ''),
      h('button', { type: 'button', class: 'pdi-t-tit', 'data-acao': 'abrir-pdi-topico', onclick: () => abrirPdiTopico(t.id), text: t.titulo }),
      topicoAtrasado(t) ? h('span', { class: 'chip atrasado', text: 'Atrasado' }) : null,
      t.data_fim ? h('small', { title: 'Data de conclusão', text: fmtCurta(t.data_fim) }) : null)))
      : h('div', { class: 'pdi-vazio', text: 'Nenhum tópico ainda.' }),
    h('div', { class: 'foot' },
      h('button', { class: 'btn sm pdi-novo-topico', type: 'button', 'data-acao': 'novo-pdi-topico', onclick: () => abrirFormPdiTopico(pd.id, null) }, '+ Tópico'),
      gerir ? h('span', { class: 'acoes' },
        h('button', { class: 'btn sm', type: 'button', 'data-acao': 'editar-pdi', onclick: () => abrirFormPdi(pd) }, 'Editar plano'),
        h('button', { class: 'btn sm danger', type: 'button', 'data-acao': 'excluir-pdi', onclick: () => excluirPdi(pd) }, 'Excluir')) : null));
}

async function alternarPdiTopico(t) {
  const concluir = !t.concluido;
  if (await acao(() => api.concluirPdiTopico(t.id, concluir), concluir ? 'Tópico concluído.' : 'Tópico reaberto.')) await refrescarPdi();
}
function excluirPdi(pd) {
  const nt = topicosPdi(pd.id).length;
  if (!confirm(`Excluir o plano "${pd.titulo}" de ${nomeDonoPdi(pd)} com ${plural(nt, 'tópico', 'tópicos')}, comentários e anexos? Não é possível desfazer.`)) return;
  acao(async () => { await api.excluirPdi(pd.id); await atualizarDepois(); }, 'Plano excluído.');
}

/* ---- criar / editar o bloco do PDI ---- */
function abrirFormPdi(existente) {
  const edit = !!existente;
  const pessoasOpc = S.perfis.slice().sort(byNome);
  const sDono = h('select', { id: 'pdi-dono', required: true, disabled: edit }, h('option', { value: '' }, 'Selecione...'), pessoasOpc.map(p => h('option', { value: String(p.id) }, p.nome + (p.id === S.perfil.id ? ' (eu)' : ''))));
  if (edit) sDono.value = String(existente.perfil_id);
  const iTit = h('input', { id: 'pdi-titulo', type: 'text', maxlength: '140', required: true, placeholder: 'Ex.: Desenvolvimento de liderança 2026', value: edit ? existente.titulo : '' });
  const sJor = h('select', { id: 'pdi-jornada' }, JORNADAS.map(([v, r]) => h('option', { value: v }, r))); sJor.value = edit ? existente.jornada : 'trimestral';
  const iIni = h('input', { id: 'pdi-ini', type: 'date', value: edit ? (existente.data_inicio || '') : hojeISO() });
  const iFim = h('input', { id: 'pdi-fim', type: 'date', value: edit ? (existente.data_fim || '') : '' });
  let fimMexido = edit && !!existente.data_fim;
  iFim.addEventListener('input', () => { fimMexido = true; });
  const sugerirFim = () => { if (!fimMexido && iIni.value) iFim.value = somaMeses(iIni.value, MESES_JORNADA[sJor.value]); };
  sJor.addEventListener('change', sugerirFim); iIni.addEventListener('change', sugerirFim); if (!edit) sugerirFim();
  const tObj = h('textarea', { id: 'pdi-objetivo', maxlength: '4000', placeholder: 'Onde esta pessoa quer chegar com o plano e por quê...', value: edit ? (existente.objetivo || '') : '' });
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const form = h('form', { id: 'form-pdi', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    const d = { perfil_id: Number(sDono.value), titulo: iTit.value.trim(), jornada: sJor.value, data_inicio: iIni.value || null, data_fim: iFim.value || null, objetivo: tObj.value.trim() };
    const m = !d.perfil_id ? 'Escolha de quem é o plano.' : !d.titulo ? 'Informe o título do plano.' : (d.data_inicio && d.data_fim && d.data_fim < d.data_inicio) ? 'A data de conclusão não pode ser anterior à de início.' : '';
    if (m) { erro.textContent = m; erro.classList.remove('hidden'); return; }
    const b = $('#pdi-salvar'); b.disabled = true;
    const ok = await acao(async () => { if (edit) await api.editarPdi(existente.id, d); else await api.criarPdi(d); await atualizarDepois(); }, edit ? 'Plano atualizado.' : 'Plano criado.');
    if (ok) dlg.close(); else b.disabled = false;
  } },
    h('div', { class: 'form-grid' },
      h('div', { class: 'field' }, h('label', { for: 'pdi-dono', text: 'Plano de' }), sDono),
      h('div', { class: 'field' }, h('label', { for: 'pdi-titulo', text: 'Título do plano' }), iTit),
      h('div', { class: 'field' }, h('label', { for: 'pdi-jornada', text: 'Tempo de jornada' }), sJor),
      h('div', { class: 'field' }, h('label', { for: 'pdi-ini', text: 'Data de início' }), iIni),
      h('div', { class: 'field' }, h('label', { for: 'pdi-fim', text: 'Data de conclusão' }), iFim, h('small', { text: 'Sugerida pela jornada; pode ajustar.' })),
      h('div', { class: 'field span-all' }, h('label', { for: 'pdi-objetivo', text: 'Objetivo geral' }), tObj), erro));
  const dlg = modal({ titulo: edit ? 'Editar plano' : 'Novo plano de desenvolvimento', corpo: form, largo: true,
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', id: 'pdi-salvar', type: 'submit', form: 'form-pdi' }, edit ? 'Salvar alterações' : 'Criar plano')] });
  iTit.focus();
}

/* ---- criar / editar um tópico ---- */
function abrirFormPdiTopico(pdiId, existente) {
  const edit = !!existente, pd = S.pdis.find(x => x.id === pdiId);
  const iTit = h('input', { id: 'pt-titulo', type: 'text', maxlength: '140', required: true, placeholder: 'Ex.: Concluir curso de feedback', value: edit ? existente.titulo : '' });
  const iIni = h('input', { id: 'pt-ini', type: 'date', value: edit ? (existente.data_inicio || '') : hojeISO() });
  const iFim = h('input', { id: 'pt-fim', type: 'date', value: edit ? (existente.data_fim || '') : '' });
  const tDesc = h('textarea', { id: 'pt-desc', maxlength: '4000', placeholder: 'O que precisa ser feito, como será comprovado...', value: edit ? (existente.descricao || '') : '' });
  const arqs = edit ? null : seletorArquivos('Anexar arquivos');
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const form = h('form', { id: 'form-pdi-topico', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    const d = { titulo: iTit.value.trim(), descricao: tDesc.value.trim(), data_inicio: iIni.value || null, data_fim: iFim.value || null };
    const m = !d.titulo ? 'Informe o título do tópico.' : (d.data_inicio && d.data_fim && d.data_fim < d.data_inicio) ? 'A data de conclusão não pode ser anterior à de início.' : '';
    if (m) { erro.textContent = m; erro.classList.remove('hidden'); return; }
    const b = $('#pt-salvar'); b.disabled = true; let res = null;
    const ok = await acao(async () => { if (edit) await api.editarPdiTopico(existente.id, d); else res = await api.criarPdiTopico(pdiId, d, arqs.arquivos()); }, edit ? 'Tópico atualizado.' : null);
    if (!ok) { b.disabled = false; return; }
    dlg.close();
    if (!edit) { if (res && res.falhas && res.falhas.length) toast('Tópico criado, mas alguns anexos falharam: ' + res.falhas.join(' · '), true); else toast('Tópico criado.'); }
    await refrescarPdi();
  } },
    h('div', { class: 'form-grid' },
      h('div', { class: 'field span-all' }, h('label', { for: 'pt-titulo', text: 'Título do tópico' }), iTit),
      h('div', { class: 'field' }, h('label', { for: 'pt-ini', text: 'Data de início' }), iIni),
      h('div', { class: 'field' }, h('label', { for: 'pt-fim', text: 'Data de conclusão' }), iFim),
      h('div', { class: 'field span-all' }, h('label', { for: 'pt-desc', text: 'Descrição' }), tDesc),
      edit ? null : h('div', { class: 'field span-all' }, h('label', { text: 'Anexos' }), arqs.el), erro));
  const dlg = modal({ titulo: edit ? 'Editar tópico' : `Novo tópico${pd ? ' · ' + pd.titulo : ''}`, corpo: form,
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', id: 'pt-salvar', type: 'submit', form: 'form-pdi-topico' }, edit ? 'Salvar alterações' : 'Criar tópico')] });
  iTit.focus();
}

/* ---- detalhe do tópico: datas, comentários e anexos ---- */
let dlgPdiTopico = null, pdiTopicoId = null;
async function abrirAnexoPdi(a) {
  try {
    const previa = /^image\/|^application\/pdf$/.test(a.tipo || '');
    const url = await api.urlPdiAnexo(a, !previa);
    const l = h('a', { href: url, target: '_blank', rel: 'noopener', download: previa ? null : a.nome });
    document.body.append(l); l.click(); l.remove();
  } catch (e) { toast(erroAmigavel(e), true); }
}
const podeApagarPdi = x => gerirPdi() || (x.criado_por != null && x.criado_por === S.perfil.id);
function linhaAnexoPdi(a) {
  return h('li', { class: 'anexo', 'data-anexo': a.id },
    h('button', { type: 'button', class: 'anexo-nome', title: 'Abrir ou baixar', onclick: () => abrirAnexoPdi(a) }, a.nome),
    h('small', { text: `${fmtTamanho(a.tamanho)} · ${a.criado_por_nome || '—'}` }),
    podeApagarPdi(a) ? h('button', { type: 'button', class: 'linkbtn danger-link', 'data-acao': 'excluir-anexo', onclick: async () => {
      if (!confirm(`Remover o anexo "${a.nome}"? Não é possível desfazer.`)) return;
      if (await acao(() => api.excluirPdiAnexo(a), 'Anexo removido.')) await refrescarPdi();
    } }, 'Remover') : null);
}
function abrirPdiTopico(id) {
  pdiTopicoId = id;
  ui.ptA = h('div', { id: 'pt-a' }); ui.ptB = h('div', { id: 'pt-b' });
  const btnEnviar = h('button', { class: 'btn sm primary hidden', type: 'button', id: 'pt-enviar-anexos', onclick: async () => {
    const arqs = selTop.arquivos(); if (!arqs.length) return;
    btnEnviar.disabled = true; let falhas = [];
    const ok = await acao(async () => { falhas = await api.anexarAoPdiTopico(pdiTopicoId, arqs); }, null);
    btnEnviar.disabled = false; if (!ok) return;
    selTop.limpar();
    if (falhas.length) toast('Alguns anexos falharam: ' + falhas.join(' · '), true); else toast('Anexos enviados.');
    await refrescarPdi();
  } }, 'Enviar anexos');
  const selTop = seletorArquivos('Anexar ao tópico', n => btnEnviar.classList.toggle('hidden', n === 0));
  const pdAtual = () => { const t = S.pdiTopicos.find(x => x.id === pdiTopicoId); return t ? S.pdis.find(p => p.id === t.pdi_id) : null; };
  const mc = campoMencao({ id: 'pc-texto', maxlength: '4000', placeholder: 'Escreva um comentário... use @ para mencionar alguém do plano (Ctrl+Enter para enviar)', 'aria-label': 'Novo comentário' }, () => candidatosPdi(pdAtual()));
  const btnCom = h('button', { class: 'btn primary', type: 'button', id: 'pc-enviar', onclick: enviarComentario }, 'Comentar');
  const selCom = seletorArquivos('Anexar arquivos');
  mc.ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); enviarComentario(); } });
  async function enviarComentario() {
    const texto = mc.valor().trim(), arqs = selCom.arquivos();
    if (!texto && !arqs.length) { toast('Escreva um comentário ou anexe um arquivo.', true); return; }
    btnCom.disabled = true; let res = null;
    const ok = await acao(async () => { res = await api.criarPdiComentario(pdiTopicoId, texto, arqs); }, null);
    btnCom.disabled = false; if (!ok) return;
    mc.limpar(); selCom.limpar();
    if (res && res.falhas && res.falhas.length) toast('Comentário publicado, mas alguns anexos falharam: ' + res.falhas.join(' · '), true); else toast('Comentário publicado.');
    await refrescarPdi();
    const corpo = ui.ptA && ui.ptA.closest('.dlg-body'); if (corpo) corpo.scrollTop = corpo.scrollHeight;
  }
  const corpo = h('div', { id: 'pdi-topico-detalhe' }, ui.ptA, h('div', { class: 'det-anexar' }, selTop.el, btnEnviar), ui.ptB, h('div', { class: 'coment-form' }, mc.el, h('div', { class: 'coment-form-foot' }, selCom.el, btnCom)));
  dlgPdiTopico = modal({ titulo: 'Tópico do plano', corpo, largo: true });
  dlgPdiTopico.addEventListener('close', () => { dlgPdiTopico = null; pdiTopicoId = null; ui.ptA = ui.ptB = null; atualizarPdi(); });
  desenharPdiTopico();
}
function desenharPdiTopico() {
  if (!dlgPdiTopico || !ui.ptA || !ui.ptB) return;
  const t = S.pdiTopicos.find(x => x.id === pdiTopicoId);
  if (!t) { dlgPdiTopico.close(); return; }
  const pd = S.pdis.find(p => p.id === t.pdi_id);
  const anexosT = anexosPdi(t.id), coments = comentsPdi(t.id).slice().sort((a, b) => a.criado_em.localeCompare(b.criado_em) || a.id - b.id);
  const podeEditar = podeApagarPdi(t), atras = topicoAtrasado(t);
  subst(ui.ptA,
    h('div', { class: 'det-head', style: '--cor:var(--brand)' },
      h('div', { class: 'det-tags' }, pd ? h('span', { class: 'tag', text: pd.titulo }) : null, h('span', { class: 'chip ' + (t.concluido ? 'aprovado' : 'pendente'), text: t.concluido ? 'Concluído' : 'Em aberto' }), atras ? h('span', { class: 'chip atrasado', text: 'Atrasado' }) : null),
      h('h3', { class: 'det-titulo', text: t.titulo }),
      h('div', { class: 'meta', text: `${pd ? 'Plano de ' + nomeDonoPdi(pd) + ' · ' : ''}Criado por ${t.criado_por_nome || '—'} em ${fmtDH(t.criado_em)}` + (t.concluido ? ` · Concluído por ${t.concluido_por_nome || '—'} em ${fmtDH(t.concluido_em)}` : '') })),
    h('div', { class: 'det-datas' },
      h('div', {}, h('strong', { text: 'Data de início' }), t.data_inicio ? fmtData(t.data_inicio) : '—'),
      h('div', {}, h('strong', { text: 'Data de conclusão' }), t.data_fim ? fmtData(t.data_fim) : '—')),
    t.descricao ? h('div', { class: 'obs det-desc', text: t.descricao }) : h('div', { class: 'hint', text: 'Sem descrição.' }),
    h('div', { class: 'det-acoes' },
      h('button', { class: 'btn sm ' + (t.concluido ? '' : 'ok'), type: 'button', 'data-acao': 'concluir-detalhe', onclick: async () => {
        const concluir = !t.concluido;
        if (await acao(() => api.concluirPdiTopico(t.id, concluir), concluir ? 'Tópico concluído.' : 'Tópico reaberto.')) await refrescarPdi();
      } }, t.concluido ? 'Reabrir tópico' : 'Concluir tópico'),
      podeEditar ? h('button', { class: 'btn sm', type: 'button', 'data-acao': 'editar-topico', onclick: () => abrirFormPdiTopico(t.pdi_id, t) }, 'Editar') : null,
      podeEditar ? h('button', { class: 'btn sm danger', type: 'button', 'data-acao': 'excluir-topico', onclick: async () => {
        if (!confirm(`Excluir o tópico "${t.titulo}" com ${plural(coments.length, 'comentário', 'comentários')} e ${plural(nAnexosPdi(t.id), 'anexo', 'anexos')}? Não é possível desfazer.`)) return;
        if (await acao(() => api.excluirPdiTopico(t.id), 'Tópico excluído.')) { try { await recarregar(); } catch (e) { toast(erroAmigavel(e), true); } if (dlgPdiTopico) dlgPdiTopico.close(); }
      } }, 'Excluir') : null),
    h('h4', { class: 'det-sub', text: `Anexos do tópico (${anexosT.length})` }),
    anexosT.length ? h('ul', { class: 'anexos' }, anexosT.map(linhaAnexoPdi)) : h('div', { class: 'hint', text: 'Nenhum arquivo anexado ao tópico.' }));
  subst(ui.ptB,
    h('h4', { class: 'det-sub', text: `Comentários (${coments.length})` }),
    coments.length ? h('ul', { class: 'coments' }, coments.map(c => {
      const ax = anexosPdi(t.id, c.id);
      return h('li', { class: 'coment', 'data-coment': c.id },
        h('div', { class: 'coment-head' }, h('strong', { text: c.criado_por_nome || '—' }), h('small', { text: fmtDH(c.criado_em) }),
          podeApagarPdi(c) ? h('button', { type: 'button', class: 'linkbtn danger-link', 'data-acao': 'excluir-comentario', onclick: async () => {
            if (!confirm('Excluir este comentário e os anexos dele? Não é possível desfazer.')) return;
            if (await acao(() => api.excluirPdiComentario(c.id), 'Comentário excluído.')) await refrescarPdi();
          } }, 'Excluir') : null),
        c.texto ? h('div', { class: 'coment-texto' }, textoComMencoes(c.texto)) : null,
        ax.length ? h('ul', { class: 'anexos' }, ax.map(linhaAnexoPdi)) : null);
    })) : h('div', { class: 'hint', text: 'Ainda não há comentários.' }));
}

/* ================= AVALIAÇÕES E FEEDBACKS · 9 IN BOX · FICHA ================= */
const TIPOS_FB = [['feedback', 'Feedback aplicado'], ['avaliacao', 'Avaliação do ciclo'], ['comentario', 'Comentário de performance']];
const rotuloTipoFb = t => (TIPOS_FB.find(x => x[0] === t) || [t, t])[1];
/* grade[potencial][desempenho] — nomes conforme o modelo enviado */
const NB = {
  '3-1': { nome: 'Enigma', cor: '#f39c12', cara: 'neutra' },
  '3-2': { nome: 'Forte desempenho', cor: '#1b9a3e', cara: 'feliz' },
  '3-3': { nome: 'Alto potencial', cor: '#1f9bdc', cara: 'radiante' },
  '2-1': { nome: 'Questionável', cor: '#f39c12', cara: 'neutra' },
  '2-2': { nome: 'Mantenedor', cor: '#8fc31f', cara: 'feliz' },
  '2-3': { nome: 'Forte desempenho', cor: '#1b9a3e', cara: 'feliz' },
  '1-1': { nome: 'Insuficiente', cor: '#d9251c', cara: 'triste' },
  '1-2': { nome: 'Eficaz', cor: '#f39c12', cara: 'neutra' },
  '1-3': { nome: 'Comprometido', cor: '#8fc31f', cara: 'neutra' }
};
const nbDe = (pot, des) => NB[`${pot}-${des}`];
const ROT_POT = { 3: 'Alto', 2: 'Médio', 1: 'Baixo' }, ROT_DES = { 1: 'Abaixo', 2: 'Esperado', 3: 'Acima' };
function caraNb(tipo) {
  const boca = tipo === 'triste' ? 'M10 21q6-5 12 0' : tipo === 'neutra' ? 'M10 20h12' : tipo === 'radiante' ? 'M9 18q7 8 14 0z' : 'M9 18q7 7 14 0';
  return sv('svg', { viewBox: '0 0 32 32', class: 'nb-cara', 'aria-hidden': 'true' },
    sv('circle', { cx: 16, cy: 16, r: 14, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }),
    sv('circle', { cx: 11.5, cy: 12.5, r: 1.6, fill: 'currentColor' }), sv('circle', { cx: 20.5, cy: 12.5, r: 1.6, fill: 'currentColor' }),
    sv('path', { d: boca, fill: tipo === 'radiante' ? 'currentColor' : 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round' }));
}
const regsDe = fid => S.fbReg.filter(r => r.funcionario_id === fid).sort((a, b) => b.data.localeCompare(a.data) || b.id - a.id);
const nbHist = fid => S.nineBox.filter(n => n.funcionario_id === fid).sort((a, b) => b.data.localeCompare(a.data) || b.id - a.id);
const nbAtual = fid => nbHist(fid)[0] || null;
const liderados = () => S.funcionarios.filter(f => !f.vaga && (escopoDe('feedbacks.escopo') === 'todos' || lidero(f)));
const podeRegistrarFb = () => pode('feedbacks.registrar');
const gestorDe = f => { const p = f.gestor_id != null ? perfilPorId(f.gestor_id) : null; return p ? p.nome : gestorTexto(f); };

/* ---- tela ---- */
function viewFeedbacks() {
  const u = S.fbUI, todos = escopoDe('feedbacks.escopo') === 'todos';
  const alternar = v => () => { if (u.visao !== v) { u.visao = v; render(); } };
  const subs = [...new Set(liderados().map(f => f.subsetor).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const sSub = h('select', { id: 'fbf-sub', onchange: e => { u.sub = e.target.value; atualizarFeedbacks(); } }, h('option', { value: '' }, 'Todos'), subs.map(x => h('option', { value: x }, x))); sSub.value = u.sub;
  ui.fbLista = h('div', { id: 'fb-lista' });
  return h('div', {},
    h('div', { class: 'page-head' },
      h('div', {}, h('h1', { text: 'Avaliações e Feedbacks' }),
        h('p', { text: todos ? 'Todas as pessoas do setor. Clique em um nome para registrar feedbacks, avaliações do ciclo e preencher o 9 in box.' : 'Seus liderados. Clique em um nome para registrar feedbacks, avaliações do ciclo, comentários de performance e preencher o 9 in box.' })),
      h('div', { class: 'head-acoes' }, h('div', { class: 'seg seg-btn', role: 'group', 'aria-label': 'Forma de visualizar' },
        h('button', { type: 'button', id: 'fb-v-lista', 'aria-pressed': String(u.visao === 'lista'), onclick: alternar('lista') }, 'Lista'),
        h('button', { type: 'button', id: 'fb-v-nine', 'aria-pressed': String(u.visao === 'nine'), onclick: alternar('nine') }, todos ? '9 in box do setor' : '9 in box do time')))),
    S.v10Indisponivel ? h('div', { class: 'err', id: 'fb-indisponivel', style: 'margin:0 0 14px', text: 'O banco de dados ainda não tem as tabelas desta aba. Rode o arquivo atualizacao_10_pdi_feedbacks_perfis.sql no Supabase e recarregue a página.' }) : null,
    h('div', { class: 'card panel' }, h('div', { class: 'filters' },
      h('div', { class: 'field' }, h('label', { for: 'fbf-busca', text: 'Buscar' }), h('input', { id: 'fbf-busca', type: 'search', placeholder: 'Nome, cargo...', autocomplete: 'off', value: u.busca, oninput: e => { u.busca = e.target.value; atualizarFeedbacks(); } })),
      h('div', { class: 'field' }, h('label', { for: 'fbf-sub', text: 'Subsetor' }), sSub)),
      h('div', { class: 'filters-foot' }, h('button', { class: 'linkbtn', type: 'button', onclick: () => { Object.assign(u, { busca: '', sub: '' }); render(); } }, 'Limpar filtros'))),
    ui.fbLista);
}
function filtrarFb() {
  const u = S.fbUI, b = norm(u.busca);
  return liderados().filter(f => (!u.sub || f.subsetor === u.sub) && (!b || norm([f.nome, f.apelido, f.cargo, f.subsetor].join(' ')).includes(b))).sort(byNome);
}
function atualizarFeedbacks() {
  if (!ui.fbLista || !document.body.contains(ui.fbLista)) return;
  const lista = filtrarFb(), u = S.fbUI, todos = escopoDe('feedbacks.escopo') === 'todos';
  if (u.visao === 'nine') {
    subst(ui.fbLista, secao(todos ? '9 in box do setor' : '9 in box do time', lista.length), nineBoxGeral(lista));
    return;
  }
  const cab = ['Nome', 'Cargo', 'Subsetor', 'Nível de atuação', 'Data de admissão', 'Tempo de empresa', '9 in box', 'Registros'];
  subst(ui.fbLista, secao('Pessoas', lista.length),
    lista.length ? h('div', { class: 'tabela-wrap' }, h('table', { class: 'tabela', id: 'fb-tabela' },
      h('thead', {}, h('tr', {}, cab.map(c => h('th', { text: c })))),
      h('tbody', {}, lista.map(f => {
        const nb = nbAtual(f.id), q = nb ? nbDe(nb.potencial, nb.desempenho) : null;
        return h('tr', { 'data-func': f.id },
          h('td', {}, h('button', { type: 'button', class: 'fb-nome', 'data-acao': 'abrir-feedback', onclick: () => abrirFeedback(f.id) }, avatar(f, 30), h('span', { text: f.nome }))),
          h('td', { text: cargoCurto(f.cargo) || '—' }), h('td', { text: f.subsetor || '—' }), h('td', { text: f.nivel || '—' }),
          h('td', { text: fmtAdm(f.admissao) || '—' }), h('td', { text: tempoEmpresa(f.admissao) || '—' }),
          h('td', {}, q ? h('span', { class: 'nb-pill', style: `--nb:${q.cor}`, text: q.nome }) : h('span', { class: 'hint', text: 'Não avaliado' })),
          h('td', { text: String(regsDe(f.id).length) }));
      }))))
      : h('div', { class: 'empty', text: (u.busca || u.sub) ? 'Nenhuma pessoa encontrada com esses filtros.' : 'Você ainda não tem liderados cadastrados. Em "Colaboradores e Organização", o administrador define o gestor de cada pessoa.' }));
}

/* ---- 9 in box geral ---- */
function nineBoxGeral(lista) {
  const grade = {};
  lista.forEach(f => { const n = nbAtual(f.id); if (n) (grade[`${n.potencial}-${n.desempenho}`] ||= []).push(f); });
  const sem = lista.filter(f => !nbAtual(f.id));
  const celula = (pot, des) => {
    const q = nbDe(pot, des), ps = (grade[`${pot}-${des}`] || []).sort(byNome);
    return h('div', { class: 'nb-cel', style: `--nb:${q.cor}`, 'data-cel': `${pot}-${des}` },
      h('div', { class: 'nb-cel-topo' }, caraNb(q.cara), h('strong', { text: q.nome }), h('span', { class: 'nb-n', text: String(ps.length) })),
      h('div', { class: 'nb-pessoas' }, ps.map(f => h('button', { type: 'button', class: 'nb-pessoa', title: `${f.nome} — abrir`, onclick: () => abrirFeedback(f.id) }, avatar(f, 22), h('span', { text: nomeExibicao(f) || f.nome })))));
  };
  const linhas = [3, 2, 1].map(pot => h('div', { class: 'nb-linha' }, h('div', { class: 'nb-eixo-l', text: ROT_POT[pot] }), [1, 2, 3].map(des => celula(pot, des))));
  return h('div', { class: 'nb-wrap' },
    h('div', { class: 'nb-y', text: 'POTENCIAL' }),
    h('div', { class: 'nb-grade' }, linhas, h('div', { class: 'nb-linha nb-rod' }, h('div', { class: 'nb-eixo-l' }), [1, 2, 3].map(d => h('div', { class: 'nb-eixo-b', text: ROT_DES[d] })))),
    h('div', { class: 'nb-x', text: 'DESEMPENHO' }),
    sem.length ? h('p', { class: 'meta-line', id: 'nb-sem', text: `Sem 9 in box preenchido (${sem.length}): ${sem.map(f => nomeExibicao(f) || f.nome).join(', ')}` }) : null);
}

/* ---- janela da pessoa ---- */
let dlgFb = null, fbFuncId = null;
function abrirFeedback(id) {
  fbFuncId = id; ui.fbCorpo = h('div', { id: 'fb-detalhe' });
  dlgFb = modal({ titulo: 'Avaliações e feedbacks', corpo: ui.fbCorpo, largo: true });
  dlgFb.addEventListener('close', () => { dlgFb = null; fbFuncId = null; ui.fbCorpo = null; atualizarFeedbacks(); });
  desenharFeedback();
}
async function refrescarFb() {
  try { await recarregar(); } catch (e) { toast(erroAmigavel(e), true); return; }
  atualizarFeedbacks(); desenharFeedback();
}
function desenharFeedback() {
  if (!dlgFb || !ui.fbCorpo) return;
  const f = S.funcionarios.find(x => x.id === fbFuncId);
  if (!f) { dlgFb.close(); return; }
  const regs = regsDe(f.id), hist = nbHist(f.id), reg = podeRegistrarFb();
  const nb = hist[0], q = nb ? nbDe(nb.potencial, nb.desempenho) : null;
  const sTipo = h('select', { id: 'fbr-tipo' }, TIPOS_FB.map(([v, r]) => h('option', { value: v }, r)));
  const iData = h('input', { id: 'fbr-data', type: 'date', value: hojeISO() });
  const iCiclo = h('input', { id: 'fbr-ciclo', type: 'text', maxlength: '40', value: cicloAtual(), placeholder: 'Ex.: 2026-S2' });
  const tTexto = h('textarea', { id: 'fbr-texto', maxlength: '4000', placeholder: 'Descreva o feedback aplicado, a avaliação do ciclo ou o comentário sobre a performance...' });
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const btn = h('button', { class: 'btn primary', type: 'submit', id: 'fbr-salvar' }, 'Registrar');
  const form = h('form', { class: 'fb-reg', id: 'form-fb-reg', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    const d = { tipo: sTipo.value, data: iData.value || hojeISO(), ciclo: iCiclo.value.trim() || null, texto: tTexto.value.trim() };
    if (!d.texto) { erro.textContent = 'Escreva o texto do registro.'; erro.classList.remove('hidden'); return; }
    btn.disabled = true;
    const ok = await acao(() => api.criarFbRegistro(f.id, d), 'Registro salvo.');
    btn.disabled = false; if (ok) { tTexto.value = ''; await refrescarFb(); }
  } },
    h('div', { class: 'form-grid' },
      h('div', { class: 'field' }, h('label', { for: 'fbr-tipo', text: 'Tipo' }), sTipo),
      h('div', { class: 'field' }, h('label', { for: 'fbr-data', text: 'Data' }), iData),
      h('div', { class: 'field' }, h('label', { for: 'fbr-ciclo', text: 'Ciclo' }), iCiclo),
      h('div', { class: 'field span-all' }, h('label', { for: 'fbr-texto', text: 'Registro' }), tTexto), erro),
    h('div', { class: 'coment-form-foot' }, btn));
  subst(ui.fbCorpo,
    h('div', { class: 'ficha-topo' }, avatar(f, 64),
      h('div', {}, h('h3', { class: 'det-titulo', text: f.nome }),
        h('div', { class: 'meta', text: [cargoCurto(f.cargo), f.subsetor, f.nivel].filter(Boolean).join(' · ') }),
        h('div', { class: 'meta', text: `Admissão ${fmtAdm(f.admissao) || '—'} · ${tempoEmpresa(f.admissao) || 'tempo de empresa não calculado'} · Gestor: ${gestorDe(f) || '—'}` }))),
    h('h4', { class: 'det-sub', text: '9 in box' }),
    nineBoxForm(f, nb, q, reg),
    hist.length > 1 ? h('details', { class: 'nb-hist' }, h('summary', { text: `Histórico (${hist.length})` }), h('ul', {}, hist.map(n => { const qq = nbDe(n.potencial, n.desempenho); return h('li', {}, h('span', { class: 'nb-pill', style: `--nb:${qq.cor}`, text: qq.nome }), ` ${fmtData(n.data)}${n.ciclo ? ' · ' + n.ciclo : ''} · ${n.gestor_nome || '—'}${n.observacao ? ' — ' + n.observacao : ''}`); }))) : null,
    h('h4', { class: 'det-sub', text: 'Novo registro' }),
    reg ? form : h('div', { class: 'hint', text: 'Seu perfil pode apenas consultar.' }),
    h('h4', { class: 'det-sub', text: `Registros (${regs.length})` }),
    regs.length ? h('ul', { class: 'coments' }, regs.map(r => h('li', { class: 'coment', 'data-reg': r.id },
      h('div', { class: 'coment-head' }, h('span', { class: 'chip jornada', text: rotuloTipoFb(r.tipo) }), h('strong', { text: r.gestor_nome || '—' }), h('small', { text: `${fmtData(r.data)}${r.ciclo ? ' · ' + r.ciclo : ''}` }),
        reg && (escopoDe('feedbacks.escopo') === 'todos' || r.gestor_id === S.perfil.id) ? h('button', { type: 'button', class: 'linkbtn danger-link', 'data-acao': 'excluir-registro', onclick: async () => {
          if (!confirm('Excluir este registro? Não é possível desfazer.')) return;
          if (await acao(() => api.excluirFbRegistro(r.id), 'Registro excluído.')) await refrescarFb();
        } }, 'Excluir') : null),
      h('div', { class: 'coment-texto', text: r.texto }))))
      : h('div', { class: 'hint', text: 'Nenhum registro ainda.' }));
}
function nineBoxForm(f, nb, q, reg) {
  let pot = nb ? nb.potencial : 0, des = nb ? nb.desempenho : 0;
  const obs = h('input', { id: 'nb-obs', type: 'text', maxlength: '2000', placeholder: 'Observação (opcional)' });
  const iCiclo = h('input', { id: 'nb-ciclo', type: 'text', maxlength: '40', value: cicloAtual(), 'aria-label': 'Ciclo' });
  const btn = h('button', { class: 'btn primary', type: 'button', id: 'nb-salvar', disabled: true }, 'Salvar 9 in box');
  const cels = {};
  const marcar = () => { Object.entries(cels).forEach(([k, el]) => el.setAttribute('aria-pressed', String(k === `${pot}-${des}`))); btn.disabled = !(pot && des); };
  const grade = h('div', { class: 'nb-grade nb-form' }, [3, 2, 1].map(p => h('div', { class: 'nb-linha' }, h('div', { class: 'nb-eixo-l', text: ROT_POT[p] }), [1, 2, 3].map(d => {
    const qq = nbDe(p, d);
    const b = h('button', { type: 'button', class: 'nb-cel nb-op', style: `--nb:${qq.cor}`, 'data-cel': `${p}-${d}`, 'aria-pressed': 'false', disabled: !reg,
      title: `Potencial ${ROT_POT[p].toLowerCase()} · desempenho ${ROT_DES[d].toLowerCase()}`, onclick: () => { pot = p; des = d; marcar(); } }, caraNb(qq.cara), h('strong', { text: qq.nome }));
    cels[`${p}-${d}`] = b; return b;
  }))), h('div', { class: 'nb-linha nb-rod' }, h('div', { class: 'nb-eixo-l' }), [1, 2, 3].map(d => h('div', { class: 'nb-eixo-b', text: ROT_DES[d] }))));
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    const ok = await acao(() => api.salvarNineBox(f.id, { potencial: pot, desempenho: des, ciclo: iCiclo.value.trim() || null, observacao: obs.value.trim() || null, data: hojeISO() }), '9 in box salvo.');
    if (ok) await refrescarFb(); else btn.disabled = false;
  });
  marcar(); btn.disabled = true;
  return h('div', { class: 'nb-form-wrap' },
    h('p', { class: 'meta-line', text: q ? `Posição atual: ${q.nome} (potencial ${ROT_POT[nb.potencial].toLowerCase()}, desempenho ${ROT_DES[nb.desempenho].toLowerCase()}) — ${fmtData(nb.data)}` : 'Ainda não avaliado. Escolha o quadrante e salve.' }),
    grade, reg ? h('div', { class: 'nb-form-foot' }, iCiclo, obs, btn) : null);
}

/* ================= FICHA DO COLABORADOR ================= */
let dlgFicha = null, fichaId = null;
function atendimentosDe(f) {
  const alvos = new Set([norm(f.nome), norm(f.apelido), norm(nomeExibicao(f))].filter(Boolean));
  return S.analises.filter(a => a.atendente && alvos.has(norm(a.atendente))).sort((a, b) => String(b.data_atendimento).localeCompare(String(a.data_atendimento)));
}
function abrirFicha(f) {
  if (f.vaga) { modal({ titulo: 'Vaga aberta', corpo: h('dl', { class: 'ficha' }, colsOrg().map(c => [h('dt', { text: c.t }), h('dd', { text: valorOrg(f, c.k) || '—' })])) }); return; }
  fichaId = f.id; ui.fichaCorpo = h('div', { id: 'ficha-corpo' });
  dlgFicha = modal({ titulo: 'Ficha do colaborador', corpo: ui.fichaCorpo, largo: true });
  dlgFicha.addEventListener('close', () => { dlgFicha = null; fichaId = null; ui.fichaCorpo = null; });
  desenharFicha();
}
function desenharFicha() {
  if (!dlgFicha || !ui.fichaCorpo) return;
  const f = S.funcionarios.find(x => x.id === fichaId); if (!f) { dlgFicha.close(); return; }
  const edita = pode('org.editar'), ats = atendimentosDe(f);
  const podeFb = pode('feedbacks.acesso') && (escopoDe('feedbacks.escopo') === 'todos' || lidero(f));
  const regs = podeFb ? regsDe(f.id) : [], nb = podeFb ? nbAtual(f.id) : null, q = nb ? nbDe(nb.potencial, nb.desempenho) : null;
  const podeAn = pode('analises.acesso') && (escopoDe('analises.ver') === 'todos');
  const dados = colsOrg().map(c => [c.t, valorOrg(f, c.k) || '—']);
  dados.splice(6, 0, ['Tempo de empresa', tempoEmpresa(f.admissao) || '—']);
  subst(ui.fichaCorpo,
    h('div', { class: 'ficha-topo' }, avatar(f, 96),
      h('div', {}, h('h3', { class: 'det-titulo', text: f.nome }), h('div', { class: 'meta', text: [cargoCurto(f.cargo), f.subsetor].filter(Boolean).join(' · ') }),
        edita ? h('div', { class: 'det-acoes' },
          h('button', { class: 'btn sm', type: 'button', id: 'ficha-foto', onclick: () => escolherFoto(f) }, f.foto_path ? 'Trocar foto' : 'Adicionar foto'),
          f.foto_path ? h('button', { class: 'btn sm danger', type: 'button', id: 'ficha-foto-rm', onclick: () => removerFotoColab(f) }, 'Remover foto') : null,
          h('button', { class: 'btn sm', type: 'button', id: 'ficha-editar', onclick: () => { dlgFicha.close(); abrirFormColab({ modo: 'editar', f }); } }, 'Editar dados')) : null)),
    h('section', { class: 'ficha-sec' }, h('h4', { class: 'det-sub', text: 'Dados do colaborador' }), h('dl', { class: 'ficha' }, dados.map(([k, vv]) => [h('dt', { text: k }), h('dd', { text: vv })]))),
    podeAn ? h('section', { class: 'ficha-sec', id: 'ficha-atend' }, h('h4', { class: 'det-sub', text: `Atendimentos analisados (${ats.length})` }),
      ats.length ? h('ul', { class: 'ficha-lista' }, ats.slice(0, 15).map(a => h('li', {},
        h('strong', { text: `${fmtData(a.data_atendimento)} · ${a.canal || '—'} · #${a.id_atendimento}` }),
        h('div', { class: 'meta', text: `Registrado por ${a.gestor_nome || '—'}` }),
        a.avaliacao ? h('div', { text: a.avaliacao }) : null, a.pontos_melhoria ? h('div', { class: 'hint', text: 'Melhoria: ' + a.pontos_melhoria }) : null)))
        : h('div', { class: 'hint', text: 'Nenhum atendimento registrado com este nome em "Análise de atendimentos".' }),
      ats.length > 15 ? h('div', { class: 'hint', text: `Mostrando os 15 mais recentes de ${ats.length}.` }) : null) : null,
    podeFb ? h('section', { class: 'ficha-sec', id: 'ficha-fb' }, h('h4', { class: 'det-sub', text: 'Avaliações e feedbacks' }),
      h('p', { class: 'meta-line' }, '9 in box: ', q ? h('span', { class: 'nb-pill', style: `--nb:${q.cor}`, text: q.nome }) : 'não avaliado', nb ? ` · ${fmtData(nb.data)}` : ''),
      regs.length ? h('ul', { class: 'ficha-lista' }, regs.slice(0, 10).map(r => h('li', {}, h('strong', { text: `${rotuloTipoFb(r.tipo)} · ${fmtData(r.data)}${r.ciclo ? ' · ' + r.ciclo : ''}` }), h('div', { class: 'meta', text: r.gestor_nome || '—' }), h('div', { text: r.texto })))) : h('div', { class: 'hint', text: 'Nenhum registro.' }),
      h('button', { class: 'btn sm', type: 'button', id: 'ficha-abrir-fb', onclick: () => { dlgFicha.close(); abrirFeedback(f.id); } }, 'Abrir avaliações e feedbacks')) : null);
}

/* ================= PERFIS DE ACESSO (Administração) ================= */
const JORNADAS = [['mensal', 'Mensal'], ['trimestral', 'Trimestral'], ['semestral', 'Semestral'], ['anual', 'Anual']];
const opcoesPapel = () => papeisLista().slice().sort((a, b) => (a.chave === 'admin' ? 1 : b.chave === 'admin' ? -1 : 0) || a.nome.localeCompare(b.nome, 'pt-BR')).map(r => h('option', { value: r.chave }, r.nome));
const slugPapel = nome => norm(nome).replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40);
const nPerfisDoPapel = chave => S.perfis.filter(p => p.papel === chave).length;

function painelPerfis() {
  const lista = papeisLista().slice().sort((a, b) => (a.chave === 'admin' ? -1 : b.chave === 'admin' ? 1 : a.sistema === b.sistema ? a.nome.localeCompare(b.nome, 'pt-BR') : a.sistema ? -1 : 1));
  return h('div', {},
    S.v10Indisponivel ? h('div', { class: 'err', style: 'margin-bottom:12px', text: 'Para criar e editar tipos de perfil, rode o arquivo atualizacao_10_pdi_feedbacks_perfis.sql no Supabase.' }) : null,
    h('div', { class: 'papeis-topo' }, h('p', { class: 'hint', text: 'Cada tipo de perfil define quais abas a pessoa acessa e quais ações pode fazer. O Administrador sempre tem acesso total.' }),
      h('button', { class: 'btn primary', id: 'papel-novo', disabled: S.v10Indisponivel, onclick: () => abrirFormPapel(null) }, '+ Novo tipo de perfil')),
    h('div', { class: 'papeis-grid' }, lista.map(r => h('article', { class: 'papel-card', 'data-papel': r.chave },
      h('div', { class: 'topo' }, h('h3', { text: r.nome }), r.sistema ? h('span', { class: 'chip jornada', text: 'Padrão' }) : null),
      h('div', { class: 'meta', text: plural(nPerfisDoPapel(r.chave), 'pessoa', 'pessoas') }),
      h('ul', { class: 'papel-res' }, resumoPermissoes(r).map(t => h('li', { text: t }))),
      h('div', { class: 'foot' }, r.chave === 'admin' ? h('span', { class: 'hint', text: 'Não editável' }) : h('span', { class: 'acoes' },
        h('button', { class: 'btn sm', type: 'button', 'data-acao': 'editar-papel', onclick: () => abrirFormPapel(r) }, 'Editar permissões'),
        !r.sistema ? h('button', { class: 'btn sm danger', type: 'button', 'data-acao': 'excluir-papel', onclick: () => excluirPapel(r) }, 'Excluir') : null))))),
    h('p', { class: 'hint', style: 'margin-top:14px', text: 'Avaliar/aprovar avisos, a aba Gerência & Coordenação, a Administração e a edição do mapa e das demandas continuam exclusivas do Administrador.' }));
}
function excluirPapel(r) {
  const n = nPerfisDoPapel(r.chave);
  if (n) { toast(`Não é possível excluir: ${plural(n, 'pessoa usa', 'pessoas usam')} este tipo. Troque o perfil delas antes.`, true); return; }
  if (!confirm(`Excluir o tipo de perfil "${r.nome}"?`)) return;
  adminAcao(() => api.excluirPapel(r.chave), 'Tipo de perfil excluído.');
}
function abrirFormPapel(existente) {
  const edit = !!existente, perm = { ...(edit ? existente.permissoes : (PAPEIS_PADRAO.find(x => x.chave === 'supervisor') || { permissoes: {} }).permissoes) };
  const iNome = h('input', { id: 'pp-nome', type: 'text', maxlength: '60', required: true, placeholder: 'Ex.: Coordenador', value: edit ? existente.nome : '', disabled: edit && existente.sistema });
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const blocos = MODULOS_PERM.map(m => {
    const ac = m.itens.find(i => i.acesso), outros = m.itens.filter(i => !i.acesso && !(m.id === 'org' && edit && existente.chave === 'colaborador')), corpo = [];
    const sync = () => corpo.forEach(el => { const on = !ac || perm[ac.k] === true; el.classList.toggle('desligado', !on); el.querySelectorAll('input,select').forEach(c => { c.disabled = !on; }); });
    const campo = i => {
      if (i.tipo === 'bool') {
        const c = h('input', { type: 'checkbox', id: 'pp-' + i.k, checked: perm[i.k] === true, onchange: e => { perm[i.k] = e.target.checked; if (i.acesso) sync(); } });
        return h('label', { class: 'matriz-item', for: 'pp-' + i.k }, c, h('span', { text: i.t }));
      }
      const s = h('select', { id: 'pp-' + i.k, onchange: e => { perm[i.k] = e.target.value; } }, i.opcoes.map(([v, r]) => h('option', { value: v }, r)));
      s.value = perm[i.k] || i.opcoes[0][0]; perm[i.k] = s.value;
      return h('div', { class: 'matriz-item' }, h('span', { text: i.t }), s);
    };
    const elAc = ac ? campo(ac) : null; outros.forEach(i => corpo.push(campo(i)));
    const bloco = h('section', { class: 'matriz-mod', 'data-mod': m.id }, h('h4', { text: m.nome }), elAc, h('div', { class: 'matriz-sub' }, corpo));
    setTimeout(sync, 0); return bloco;
  });
  const form = h('form', { id: 'form-papel', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    const nome = iNome.value.trim();
    const m = !nome ? 'Informe o nome do tipo de perfil.' : (!edit && (!slugPapel(nome) || papeisLista().some(r => r.chave === slugPapel(nome) || norm(r.nome) === norm(nome)))) ? 'Já existe um tipo de perfil com esse nome.' : '';
    if (m) { erro.textContent = m; erro.classList.remove('hidden'); return; }
    const b = $('#pp-salvar'); b.disabled = true;
    const ok = await adminAcao(() => edit ? api.salvarPapel(existente.chave, { nome, permissoes: perm }) : api.criarPapel(slugPapel(nome), nome, perm), edit ? 'Permissões salvas.' : 'Tipo de perfil criado.');
    if (ok) { const eu = S.perfis.find(x => x.id === S.perfil.id); if (eu) S.perfil = { ...S.perfil, ...eu }; dlg.close(); render(); } else b.disabled = false;
  } }, h('div', { class: 'field' }, h('label', { for: 'pp-nome', text: 'Nome do tipo de perfil' }), iNome), h('div', { class: 'matriz' }, blocos), erro);
  const dlg = modal({ titulo: edit ? `Permissões · ${existente.nome}` : 'Novo tipo de perfil', corpo: form, largo: true,
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', id: 'pp-salvar', type: 'submit', form: 'form-papel' }, 'Salvar')] });
  iNome.focus();
}


/* ================= ATUALIZAÇÃO 11 · Sucesso do Cliente: base, CS Comunica, Metas e indicadores ================= */
const MODALIDADES = ['Home Office', 'Presencial', 'Híbrido'];
const ehPresencial = f => !!f && !f.vaga && norm(f.modalidade) === 'presencial';
function foraDaConta() {
  const p = pessoas(), ho = p.filter(f => f.modalidade === 'Home Office').length, hi = p.filter(f => f.modalidade === 'Híbrido').length, sem = p.filter(f => !f.modalidade).length;
  const partes = [ho ? `${ho} em Home Office` : null, hi ? `${hi} em regime Híbrido` : null, sem ? `${sem} sem modalidade informada` : null].filter(Boolean);
  return partes.length ? ` Fora da conta: ${partes.join(', ')}.` : '';
}
const MESES_ABREV = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const MESES_NOME = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const rotuloMes = m => { const [y, mm] = String(m).slice(0, 7).split('-'); return `${MESES_ABREV[Number(mm) - 1]}/${y}`; };
const nomeMes = m => { const [y, mm] = String(m).slice(0, 7).split('-'); return `${MESES_NOME[Number(mm) - 1]} de ${y}`; };
function mesHoje() { return hojeISO().slice(0, 7); }
const somaMes7 = (m, n) => { const [y, mm] = m.split('-').map(Number); const d = new Date(y, mm - 1 + n, 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; };
const brl = v => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const numBr = (v, casas = 2) => Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: casas });
/* tempo é guardado em segundos e mostrado/digitado como HH:MM:SS */
function fmtHMS(s) { s = Math.max(0, Math.round(Number(s))); const p = n => String(n).padStart(2, '0'); return `${p(Math.floor(s / 3600))}:${p(Math.floor(s % 3600 / 60))}:${p(s % 60)}`; }
function fmtTempo(s) { s = Math.round(Number(s)); if (s < 60) return `${s} s`; const m = Math.floor(s / 60), r = s % 60; return r ? `${m} min ${r} s` : `${m} min`; }
function fmtValor(un, casas, v) {
  if (v == null || v === '' || Number.isNaN(Number(v))) return '—';
  v = Number(v);
  if (un === 'tempo') return fmtHMS(v);
  const s = v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
  return un === 'percentual' ? s + '%' : s;
}
/* texto que aparece dentro de um campo de digitação */
function fmtEntrada(un, casas, v) {
  if (v == null || v === '') return '';
  v = Number(v);
  if (un === 'tempo') return fmtHMS(v);
  return v.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: Math.max(casas, 2), useGrouping: false });
}
/* lê o que a pessoa digitou: vazio = null, inválido = NaN. Tempo aceita 00:02:30 (HH:MM:SS), 2:30 (MM:SS), 150, 20s, 2min ou 2min 30s (tudo vira segundos, que é como é guardado). */
function parseValor(un, txt) {
  let t = String(txt == null ? '' : txt).trim().toLowerCase(); if (!t) return null;
  if (un === 'tempo') {
    let m = /^(\d+):(\d{1,2}):(\d{1,2})$/.exec(t); if (m) return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);   // HH:MM:SS
    m = /^(\d+):(\d{1,2})$/.exec(t); if (m) return Number(m[1]) * 60 + Number(m[2]);   // MM:SS
    m = /^(?:(\d+(?:[.,]\d+)?)\s*(?:min|m)\w*)?\s*(?:(\d+(?:[.,]\d+)?)\s*(?:s|seg)\w*)?$/.exec(t);
    if (m && (m[1] || m[2])) return Number((m[1] || '0').replace(',', '.')) * 60 + Number((m[2] || '0').replace(',', '.'));
  }
  t = t.replace('%', '').replace(/\s/g, '');
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');
  t = t.replace(',', '.'); const n = Number(t); return Number.isFinite(n) ? n : NaN;
}
const UNIDADES = [['numero', 'Número (ex.: nota)'], ['percentual', 'Percentual (%)'], ['tempo', 'Tempo (HH:MM:SS)']];
const nomeUnidade = u => (UNIDADES.find(x => x[0] === u) || [u, u])[1];

/* ---- perfis ---- */
const PERMS_COLABORADOR = { 'fito.acesso': true, 'mapa.acesso': true, 'comunicados.acesso': true, 'comunicados.criar': false, 'metas.acesso': true, 'escala.acesso': true, 'org.acesso': true, 'org.editar': false };
const ehColaborador = () => !!S.perfil && S.perfil.papel === 'colaborador';

/* ---- estado ---- */
function estadoV11() {
  return { comunicados: [], comComentarios: [], comAnexos: [], metaPlanos: [], metaInd: [], metaFaixas: [], metaRes: [], v11Indisponivel: false,
    com: { aba: 'vigentes', natureza: '', periodo: '', de: '', ate: '', busca: '' },
    metas: { aba: 'resultados', mes: mesHoje(), plano: '', fPessoa: '', fSub: '', fNiv: '', rasc: new Map() }, selLote: new Set(), loteResultado: null, teamsStatus: null, adminFiltro: { busca: '', sit: '' } };
}
/* Quem enxerga cada tópico (as mesmas regras do banco). No uso normal o banco já filtra; aqui vale na SIMULAÇÃO,
   em que os dados vêm do login do administrador e precisam ser recortados para a pessoa simulada. */
const audienciaCom = (c, f) => !!f && !f.vaga && (c.alcance === 'todos' || (c.alcance === 'subsetor' && norm(f.subsetor) === norm(c.subsetor) && (!c.nivel || norm(f.nivel) === norm(c.nivel)))
  || (c.alcance === 'time' && f.gestor_id === c.criado_por) || (c.alcance === 'pessoas' && (c.destinatarios || []).includes(f.id)));
function comVisivelPara(c, p) {
  if (!p || p.papel === 'admin' || doMeuTime(c.criado_por, p)) return true;
  const fs = S.funcionarios || [];
  if (audienciaCom(c, fs.find(f => f.id === p.funcionario_id))) return true;
  if (fs.some(f => lidero(f, p) && audienciaCom(c, f))) return true;
  return !!c.visivel_gestores && c.alcance !== 'todos' && (p.papel === 'supervisor' || fs.some(f => lidero(f, p)));
}
function aplicarV11(v) {
  if (S.real && v.comunicados) { const ok = v.comunicados.filter(c => comVisivelPara(c, S.perfil)), ids = new Set(ok.map(c => c.id));
    v = { ...v, comunicados: ok, comComentarios: (v.comComentarios || []).filter(x => ids.has(x.comunicado_id)), comAnexos: (v.comAnexos || []).filter(x => ids.has(x.comunicado_id)) }; }
  S.comunicados = v.comunicados || []; S.comComentarios = v.comComentarios || []; S.comAnexos = v.comAnexos || [];
  S.metaPlanos = v.metaPlanos || []; S.metaInd = v.metaInd || []; S.metaFaixas = v.metaFaixas || []; S.metaRes = v.metaRes || []; S.v11Indisponivel = !!v.v11Indisponivel;
}
/* o colaborador só consulta: o que não é dele fica vazio (no Supabase o próprio banco já bloqueia) */
function limparParaColaborador() {
  (S.funcionarios || []).forEach(f => { if (S.perfil && f.id !== S.perfil.funcionario_id) { f.horario_trabalho = null; f.horario_almoco = null; f.horario_cafe = null; } });
  S.avisos = []; S.analises = []; S.topicos = []; S.comentarios = []; S.anexos = []; S.vagas = []; S.vagasAnexos = []; S.deslig = []; S.demandas = []; S.demAndamento = []; S.demAnexos = [];
  S.avComentarios = []; S.avAnexos = []; S.anAnexos = []; S.pdis = []; S.pdiTopicos = []; S.pdiComent = []; S.pdiAnexos = []; S.fbReg = []; S.nineBox = [];
}
const podeVerFunc = f => !!f && !!S.perfil && (ehAdmin() || f.id === S.perfil.funcionario_id || lidero(f));
async function refrescarV11() {
  try { await recarregar(); } catch (e) { toast(erroAmigavel(e), true); return; }
  atualizarComunicados(); desenharComunicado(); atualizarMetas(); atualizarBadge(); atualizarNotificacoes();
}

/* ================= CS COMUNICA (antes: Comunicação e Alinhamentos) ================= */
const COR_NAT_COM = { 'Novo Processo': '#0369a1', 'Alinhamento': '#7e3ff2', 'Comunicado': '#16a34a' };
const NATUREZAS_COM = Object.keys(COR_NAT_COM);
const comExpirado = c => !c.fixo && !!c.vigencia_fim && c.vigencia_fim < hojeISO();
const comFutura = c => !c.fixo && !!c.vigencia_inicio && c.vigencia_inicio > hojeISO();
const comPeriodoTxt = c => c.fixo ? 'Tópico fixo' : `${fmtData(c.vigencia_inicio)} a ${fmtData(c.vigencia_fim)}`;
const nomesDest = c => (c.destinatarios || []).map(id => (S.funcionarios.find(f => f.id === id) || {}).nome).filter(Boolean);
const comAlcanceTxt = c => (c.alcance === 'pessoas' ? (nomesDest(c).length && (souAutorOuAdmin(c) || ehGestorUI()) ? `Para: ${nomesDest(c).join(', ')}` : 'Aviso direcionado') : comAlcanceBase(c)) + (c.visivel_gestores && c.alcance !== 'todos' ? ' · visível aos gestores' : '');
const ehGestorUI = () => !!S.perfil && (S.perfil.papel === 'supervisor' || S.funcionarios.some(f => lidero(f)));
const comAlcanceBase = c => c.alcance === 'todos' ? 'Todo o setor' : c.alcance === 'subsetor' ? `Subsetor: ${c.subsetor || '—'}${c.nivel ? ` · Nível: ${c.nivel}` : ''}` : `Time de ${c.criado_por_nome || 'supervisor'}`;
const comComentariosDe = id => S.comComentarios.filter(c => c.comunicado_id === id).sort((a, b) => a.criado_em.localeCompare(b.criado_em) || a.id - b.id);
const comAnexosDe = (id, comentarioId = null) => S.comAnexos.filter(a => a.comunicado_id === id && (a.comentario_id ?? null) === comentarioId);
const souAutorOuAdmin = c => !!c && !!S.perfil && (ehAdmin() || c.criado_por === S.perfil.id);

function filtrarComunicados() {
  const f = S.com, t = norm(f.busca), hist = f.aba === 'historico';
  return S.comunicados.filter(c => {
    if (comExpirado(c) !== hist) return false;
    if (f.natureza && c.natureza !== f.natureza) return false;
    if (f.periodo === 'fixo' && !c.fixo) return false;
    if (f.periodo === 'definido') {
      if (c.fixo) return false;
      if (f.de && c.vigencia_fim < f.de) return false;
      if (f.ate && c.vigencia_inicio > f.ate) return false;
    }
    if (t && !norm(`${c.titulo} ${c.corpo || ''} ${c.criado_por_nome || ''}`).includes(t)) return false;
    return true;
  }).sort((a, b) => hist ? (b.vigencia_fim || '').localeCompare(a.vigencia_fim || '') : (Number(b.fixo) - Number(a.fixo)) || (a.vigencia_fim || '9999').localeCompare(b.vigencia_fim || '9999') || b.id - a.id);
}

function viewComunicados() {
  const f = S.com, pode_ = pode('comunicados.criar');
  ui.comLista = h('div', { id: 'com-lista' });
  const nVig = S.comunicados.filter(c => !comExpirado(c)).length, nHist = S.comunicados.length - nVig;
  const aba = (id, rot, n) => h('button', { type: 'button', id: 'com-v-' + id, 'aria-pressed': String(f.aba === id), onclick: () => { if (f.aba !== id) { f.aba = id; render(); } } }, `${rot} (${n})`);
  const selNat = h('select', { id: 'cf-natureza', onchange: e => { f.natureza = e.target.value; atualizarComunicados(); } }, h('option', { value: '' }, 'Todas'), NATUREZAS_COM.map(n => h('option', { value: n }, n))); selNat.value = f.natureza;
  const de = h('input', { id: 'cf-de', type: 'date', value: f.de, onchange: e => { f.de = e.target.value; atualizarComunicados(); } });
  const ate = h('input', { id: 'cf-ate', type: 'date', value: f.ate, onchange: e => { f.ate = e.target.value; atualizarComunicados(); } });
  const caixaDatas = h('div', { class: 'cf-datas' + (f.periodo === 'definido' ? '' : ' hidden'), id: 'cf-datas' },
    h('div', { class: 'field' }, h('label', { for: 'cf-de', text: 'Vigente a partir de' }), de), h('div', { class: 'field' }, h('label', { for: 'cf-ate', text: 'Vigente até' }), ate));
  const selPer = h('select', { id: 'cf-periodo', onchange: e => { f.periodo = e.target.value; caixaDatas.classList.toggle('hidden', f.periodo !== 'definido'); atualizarComunicados(); } },
    h('option', { value: '' }, 'Todos'), h('option', { value: 'fixo' }, 'Tópico fixo'), h('option', { value: 'definido' }, 'Período definido (calendário)')); selPer.value = f.periodo;
  const busca = h('input', { id: 'cf-busca', type: 'search', placeholder: 'Título, texto ou autor...', autocomplete: 'off', value: f.busca, oninput: e => { f.busca = e.target.value; atualizarComunicados(); } });
  return h('div', {},
    h('div', { class: 'page-head' }, h('div', {}, h('h1', { text: 'CS Comunica' }),
      h('p', { text: ehAdmin() ? 'Publique novos processos, alinhamentos e comunicados para todo o setor ou para um subsetor.' : pode_ ? 'Publique alinhamentos para o seu time e acompanhe os comunicados do setor.' : ehColaborador() ? 'Consulte os novos processos, alinhamentos e comunicados do seu setor.' : 'Consulte os novos processos, alinhamentos e comunicados e tire dúvidas nos comentários.' })),
      h('div', { class: 'head-acoes' },
        h('div', { class: 'seg seg-btn', role: 'group', 'aria-label': 'Vigentes ou histórico' }, aba('vigentes', 'Vigentes', nVig), aba('historico', 'Histórico', nHist)),
        pode_ ? h('button', { class: 'btn primary', id: 'com-novo', type: 'button', onclick: () => abrirFormComunicado() }, '+ Novo tópico') : null)),
    S.v11Indisponivel ? h('div', { class: 'err', id: 'v11-indisponivel', style: 'margin-bottom:12px', text: 'O banco de dados ainda não tem as tabelas desta aba. Rode o arquivo atualizacao_11_sucesso_do_cliente.sql no Supabase (veja o README) e recarregue a página.' }) : null,
    h('div', { class: 'card panel' }, h('div', { class: 'filters' },
      h('div', { class: 'field' }, h('label', { for: 'cf-busca', text: 'Buscar' }), busca),
      h('div', { class: 'field' }, h('label', { for: 'cf-natureza', text: 'Natureza do aviso' }), selNat),
      h('div', { class: 'field' }, h('label', { for: 'cf-periodo', text: 'Período de vigência' }), selPer), caixaDatas,
      h('div', { class: 'field' }, h('label', { text: ' ' }), h('button', { class: 'linkbtn', type: 'button', onclick: () => { Object.assign(f, { natureza: '', periodo: '', de: '', ate: '', busca: '' }); render(); } }, 'Limpar filtros')))),
    ui.comLista);
}

function cartaoComunicado(c) {
  const nc = comComentariosDe(c.id).length, na = comAnexosDe(c.id).length;
  return h('article', { class: 'card com-card', 'data-com': c.id, style: `--cor:${COR_NAT_COM[c.natureza] || '#64748b'}`, tabindex: '0', role: 'button', 'aria-label': `Abrir o tópico ${c.titulo}`,
    onclick: () => abrirComunicado(c.id), onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrirComunicado(c.id); } } },
    h('div', { class: 'det-tags' }, h('span', { class: 'tag', text: c.natureza }), c.fixo ? h('span', { class: 'chip aprovado', text: 'Fixo' }) : null,
      comFutura(c) ? h('span', { class: 'chip pendente', text: `Começa em ${fmtData(c.vigencia_inicio)}` }) : null, comExpirado(c) ? h('span', { class: 'chip recusado', text: 'Encerrado' }) : null),
    h('h3', { class: 'com-titulo', text: c.titulo }),
    h('div', { class: 'meta', text: [comPeriodoTxt(c), comAlcanceTxt(c), `Por ${c.criado_por_nome || '—'}`].join(' · ') }),
    c.corpo ? h('p', { class: 'com-corpo', text: textoPlano(c.corpo) }) : null,
    h('div', { class: 'com-rodape' }, h('small', { text: `${plural(nc, 'comentário', 'comentários')}${na ? ` · ${plural(na, 'anexo', 'anexos')}` : ''}` }), h('span', { class: 'linkbtn', text: 'Abrir' })));
}
function atualizarComunicados() {
  if (!ui.comLista || !document.body.contains(ui.comLista)) return;
  const lista = filtrarComunicados(), hist = S.com.aba === 'historico';
  subst(ui.comLista, h('p', { class: 'meta-line', id: 'com-total', text: `${plural(lista.length, 'tópico', 'tópicos')}${hist ? ' no histórico (vigência encerrada)' : ' vigentes'}` }),
    lista.length ? h('div', { class: 'com-grid' }, lista.map(cartaoComunicado)) : h('div', { class: 'empty', text: hist ? 'Nenhum tópico encerrado com esses filtros.' : 'Nenhum tópico vigente com esses filtros.' }));
}

/* ---- formulário do tópico ---- */
function abrirFormComunicado(c = null) {
  const adm = ehAdmin(), edit = !!c;
  const iTitulo = h('input', { id: 'cm-titulo', type: 'text', maxlength: '140', required: true, value: c ? c.titulo : '', placeholder: 'Título do tópico' });
  const sNat = h('select', { id: 'cm-natureza' }, NATUREZAS_COM.map(n => h('option', { value: n }, n))); sNat.value = c ? c.natureza : 'Comunicado';
  const tCorpo = h('textarea', { id: 'cm-corpo', rows: '7', maxlength: '8000', placeholder: 'Escreva o texto do tópico...' }); tCorpo.value = c && c.corpo ? c.corpo : '';
  const kFixo = h('input', { id: 'cm-fixo', type: 'checkbox', checked: !!(c && c.fixo), onchange: () => { caixaDatas.classList.toggle('hidden', kFixo.checked); } });
  const iDe = h('input', { id: 'cm-de', type: 'date', value: c && c.vigencia_inicio ? c.vigencia_inicio : hojeISO() });
  const iAte = h('input', { id: 'cm-ate', type: 'date', value: c && c.vigencia_fim ? c.vigencia_fim : '' });
  const caixaDatas = h('div', { class: 'form-grid' + (c && c.fixo ? ' hidden' : ''), id: 'cm-datas' },
    h('div', { class: 'field' }, h('label', { for: 'cm-de', text: 'Vigência: de' }), iDe), h('div', { class: 'field' }, h('label', { for: 'cm-ate', text: 'Vigência: até' }), iAte));
  const subs = [...new Set(S.funcionarios.map(f => f.subsetor).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const amplo = adm || pode('comunicados.criar_amplo');
  const opcoesAlc = amplo ? [['todos', 'Todos os colaboradores do setor'], ['subsetor', 'Somente um subsetor (e nível)'], ['pessoas', 'Pessoas específicas'], ['time', 'Todo o meu time (meus liderados)']]
    : [['time', `Todo o meu time (${meuTime().length} ${meuTime().length === 1 ? 'pessoa' : 'pessoas'})`], ['pessoas', 'Pessoas específicas do meu time']];
  const mostra = () => { const v = sAlc.value; caixaSub.classList.toggle('hidden', v !== 'subsetor'); caixaNiv.classList.toggle('hidden', v !== 'subsetor'); caixaPessoas.classList.toggle('hidden', v !== 'pessoas'); caixaGest.classList.toggle('hidden', v === 'todos'); };
  const sAlc = h('select', { id: 'cm-alcance', onchange: mostra }, opcoesAlc.map(([v, t]) => h('option', { value: v }, t)));
  sAlc.value = c && opcoesAlc.some(o => o[0] === c.alcance) ? c.alcance : (amplo ? 'todos' : 'time');
  const sSub = h('select', { id: 'cm-subsetor' }, h('option', { value: '' }, 'Selecione...'), subs.map(x => h('option', { value: x }, x))); sSub.value = c && c.subsetor ? c.subsetor : '';
  const caixaSub = h('div', { class: 'field hidden', id: 'cm-sub-box' }, h('label', { for: 'cm-subsetor', text: 'Subsetor' }), sSub);
  const sNiv = h('select', { id: 'cm-nivel' }, h('option', { value: '' }, 'Todos os níveis do subsetor'), unicosOrg('nivel').map(x => h('option', { value: x }, x))); sNiv.value = c && c.nivel ? c.nivel : '';
  const caixaNiv = h('div', { class: 'field hidden', id: 'cm-niv-box' }, h('label', { for: 'cm-nivel', text: 'Nível de atuação' }), sNiv);
  /* pessoas específicas: quem tem "criar para todos" escolhe entre todas; os demais, entre os próprios liderados */
  const selDest = new Set((c && c.destinatarios) || []);
  const baseP = (amplo ? pessoas() : meuTime()).slice().sort(byNome);
  const buscaP = h('input', { id: 'cm-pessoa-busca', type: 'search', placeholder: 'Buscar pessoa...', autocomplete: 'off', oninput: () => listaP() });
  const sSubP = amplo ? h('select', { id: 'cm-pessoa-sub', 'aria-label': 'Filtrar por subsetor', onchange: () => listaP() }, h('option', { value: '' }, 'Todos os subsetores'), subs.map(x => h('option', { value: x }, x))) : null;
  const cont = h('small', { class: 'hint', id: 'cm-pessoa-cont' }), lista = h('div', { class: 'cm-pessoas', id: 'cm-pessoa-lista' });
  const listaP = () => {
    const t = norm(buscaP.value), sb = sSubP ? sSubP.value : '';
    const vis = baseP.filter(f => (!t || norm(f.nome).includes(t)) && (!sb || f.subsetor === sb));
    subst(lista, vis.length ? vis.map(f => h('label', { class: 'check' }, h('input', { type: 'checkbox', 'data-func': String(f.id), checked: selDest.has(f.id), onchange: e => { e.target.checked ? selDest.add(f.id) : selDest.delete(f.id); cont.textContent = `${selDest.size} selecionada(s)`; } }),
      ` ${f.nome}`, h('small', { class: 'hint', text: f.subsetor ? ` · ${f.subsetor}${f.nivel ? ' ' + f.nivel : ''}` : '' }))) : h('p', { class: 'hint', text: baseP.length ? 'Ninguém encontrado.' : 'Você ainda não tem liderados cadastrados.' }));
    cont.textContent = `${selDest.size} selecionada(s)`;
  };
  const caixaPessoas = h('div', { class: 'field span-all hidden', id: 'cm-pessoas-box' }, h('label', { text: 'Quem recebe este aviso' }), h('div', { class: 'form-grid' }, buscaP, sSubP), cont, lista);
  const kGest = h('input', { id: 'cm-gestores', type: 'checkbox', checked: !!(c && c.visivel_gestores) });
  const caixaGest = h('label', { class: 'check hidden', id: 'cm-gestores-box', style: 'margin-top:10px' }, kGest, ' Deixar visível também para os outros gestores (supervisores)');
  listaP(); mostra();
  const arq = edit ? null : seletorArquivos('Anexar arquivos');
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const form = h('form', { id: 'form-comunicado', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    const falhas = [];
    if (!iTitulo.value.trim()) falhas.push('informe o título');
    if (!kFixo.checked && (!iDe.value || !iAte.value)) falhas.push('informe o período de vigência ou marque "Tópico fixo"');
    else if (!kFixo.checked && iAte.value < iDe.value) falhas.push('a data final não pode ser anterior à inicial');
    if (sAlc.value === 'subsetor' && !sSub.value) falhas.push('escolha o subsetor');
    if (sAlc.value === 'pessoas' && !selDest.size) falhas.push('escolha ao menos uma pessoa');
    if (falhas.length) { erro.textContent = 'Verifique: ' + falhas.join('; ') + '.'; erro.classList.remove('hidden'); return; }
    const d = { titulo: iTitulo.value.trim(), natureza: sNat.value, corpo: tCorpo.value.trim() || null, fixo: kFixo.checked, vigencia_inicio: kFixo.checked ? null : iDe.value, vigencia_fim: kFixo.checked ? null : iAte.value };
    d.alcance = sAlc.value; d.subsetor = d.alcance === 'subsetor' ? sSub.value : null; d.nivel = d.alcance === 'subsetor' ? (sNiv.value || null) : null; d.limparNivel = !!(c && c.nivel) && !d.nivel;
    d.destinatarios = d.alcance === 'pessoas' ? [...selDest] : []; d.limparDest = !!(c && c.destinatarios && c.destinatarios.length) && d.alcance !== 'pessoas';
    d.visivel_gestores = d.alcance !== 'todos' && kGest.checked; d.limparVis = !!(c && c.visivel_gestores) && !d.visivel_gestores;
    const b = $('#cm-salvar'); b.disabled = true; let res = null;
    const ok = await acao(async () => { res = edit ? await api.editarComunicado(c.id, d) : await api.criarComunicado(d, arq.arquivos()); }, null);
    if (!ok) { b.disabled = false; return; }
    if (res && res.falhas && res.falhas.length) toast('Tópico publicado, mas alguns anexos falharam: ' + res.falhas.join(' · '), true); else toast(edit ? 'Tópico atualizado.' : 'Tópico publicado.');
    dlg.close(); await refrescarV11();
  } },
    h('div', { class: 'form-grid' }, h('div', { class: 'field span-all' }, h('label', { for: 'cm-titulo', text: 'Título do tópico' }), iTitulo), h('div', { class: 'field' }, h('label', { for: 'cm-natureza', text: 'Natureza' }), sNat)),
    h('div', { class: 'field', style: 'margin-top:12px' }, h('label', { for: 'cm-corpo', text: 'Corpo do texto' }), tCorpo),
    h('fieldset', { class: 'cm-vig' }, h('legend', { text: 'Período de vigência' }), h('label', { class: 'check' }, kFixo, 'Tópico fixo (sem data de término: fica sempre em "Vigentes")'), caixaDatas,
      h('small', { class: 'hint', text: 'Quando a vigência termina, o tópico vai sozinho para o Histórico.' })),
    h('fieldset', { class: 'cm-vig' }, h('legend', { text: 'Quem vê este tópico' }), h('div', { class: 'form-grid' }, h('div', { class: 'field' }, h('label', { for: 'cm-alcance', text: 'Público' }), sAlc), caixaSub, caixaNiv), caixaPessoas, caixaGest,
      h('small', { class: 'hint', text: 'Administradores e o autor sempre veem. Para público restrito, marque a opção acima se quiser que os demais gestores também acompanhem.' })),
    arq ? h('div', { style: 'margin-top:12px' }, arq.el) : null, erro);
  const dlg = modal({ titulo: edit ? 'Editar tópico' : 'Novo tópico', corpo: form, largo: true,
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', id: 'cm-salvar', type: 'submit', form: 'form-comunicado' }, edit ? 'Salvar alterações' : 'Publicar tópico')] });
}

/* ---- tópico aberto: texto, anexos e comentários ---- */
let dlgCom = null, comAbertoId = null, comPessoas = [], comLeituras = null;
/* quem já leu o tópico (administrador e autor): data e hora da primeira abertura */
async function carregarLeituras(id) {
  comLeituras = null; desenharLeituras();
  try { const r = await api.leiturasComunicado(id); if (comAbertoId === id) comLeituras = r || []; }
  catch (e) { if (comAbertoId === id) comLeituras = { erro: erroAmigavel(e) }; }
  desenharLeituras();
}
function desenharLeituras() {
  if (!ui.comL || !dlgCom) return;
  const L = comLeituras, tit = n => h('h4', { class: 'det-sub', text: n });
  if (L === null) { subst(ui.comL, tit('Quem leu'), h('div', { class: 'hint', text: 'Carregando...' })); return; }
  if (L.erro) { subst(ui.comL, tit('Quem leu'), h('div', { class: 'err', text: L.erro })); return; }
  const leram = L.filter(x => x.lida_em), faltam = L.filter(x => !x.lida_em), pct = L.length ? Math.round(leram.length * 100 / L.length) : 0;
  const nomeX = x => [x.nome, x.nivel ? ` · ${x.nivel}` : ''].join('');
  subst(ui.comL,
    h('div', { class: 'leituras-topo' }, tit(`Quem leu (${leram.length} de ${L.length})`), h('button', { class: 'linkbtn', type: 'button', id: 'leituras-atualizar', onclick: () => carregarLeituras(comAbertoId) }, 'Atualizar')),
    L.length ? h('div', { class: 'pdi-prog' }, h('div', { class: 'pdi-barra' }, h('i', { style: `width:${pct}%` })), h('span', { text: `${pct}%` })) : null,
    L.length ? h('div', { class: 'leituras-grid' },
      h('div', { id: 'leituras-leram' }, h('strong', { text: `Já leram (${leram.length})` }),
        leram.length ? h('ul', { class: 'leituras-lista' }, leram.map(x => h('li', {}, h('span', { text: nomeX(x) }), h('small', { text: fmtDH(x.lida_em) })))) : h('div', { class: 'hint', text: 'Ninguém abriu o tópico ainda.' })),
      h('div', { id: 'leituras-faltam' }, h('strong', { text: `Ainda não leram (${faltam.length})` }),
        faltam.length ? h('ul', { class: 'leituras-lista' }, faltam.map(x => h('li', {}, h('span', { text: nomeX(x) }), h('small', { text: x.acessou === false ? 'ainda não fez o primeiro acesso' : '' })))) : h('div', { class: 'hint', text: 'Todos já leram.' })))
      : h('div', { class: 'hint', text: 'Nenhuma pessoa com acesso ao site se encaixa no público deste tópico.' }),
    h('div', { class: 'hint', text: 'A data e a hora são as da primeira vez que a pessoa abriu o tópico.' }));
}
function abrirComunicado(id) {
  const c0 = S.comunicados.find(x => x.id === id); if (!c0) { toast('Este tópico não está mais disponível.', true); return; }
  comAbertoId = id; comPessoas = []; comLeituras = null;
  if (!ehColaborador()) api.pessoasComunicado(id).then(r => { if (comAbertoId === id) comPessoas = r || []; }).catch(() => { /* sem sugestões de @ */ });
  ui.comA = h('div', { id: 'com-a' }); ui.comB = h('div', { id: 'com-b' }); ui.comL = souAutorOuAdmin(c0) ? h('div', { id: 'com-l', class: 'leituras' }) : null;
  const btnEnviarA = h('button', { class: 'btn sm primary hidden', type: 'button', id: 'com-enviar-anexos', onclick: async () => {
    const arqs = selA.arquivos(); if (!arqs.length) return;
    btnEnviarA.disabled = true; let falhas = [];
    const ok = await acao(async () => { falhas = await api.anexarAoComunicado(comAbertoId, arqs); }, null);
    btnEnviarA.disabled = false; if (!ok) return;
    selA.limpar(); if (falhas.length) toast('Alguns anexos falharam: ' + falhas.join(' · '), true); else toast('Anexos enviados.');
    await refrescarV11();
  } }, 'Enviar anexos');
  const selA = seletorArquivos('Anexar ao tópico', n => btnEnviarA.classList.toggle('hidden', n === 0));
  const mc = campoMencao({ id: 'cmc-texto', maxlength: '4000', placeholder: 'Escreva um comentário ou uma dúvida... use @ para mencionar alguém (Ctrl+Enter para enviar)', 'aria-label': 'Novo comentário' }, () => comPessoas);
  const btnCom = h('button', { class: 'btn primary', type: 'button', id: 'cmc-enviar', onclick: enviarComentario }, 'Comentar');
  const selCom = seletorArquivos('Anexar arquivos');
  mc.ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); enviarComentario(); } });
  async function enviarComentario() {
    const texto = mc.valor().trim(), arqs = selCom.arquivos();
    if (!texto && !arqs.length) { toast('Escreva um comentário ou anexe um arquivo.', true); return; }
    btnCom.disabled = true; let res = null;
    const ok = await acao(async () => { res = await api.criarComentarioCom(comAbertoId, texto, arqs); }, null);
    btnCom.disabled = false; if (!ok) return;
    mc.ta.value = ''; selCom.limpar();
    if (res && res.falhas && res.falhas.length) toast('Comentário publicado, mas alguns anexos falharam: ' + res.falhas.join(' · '), true); else toast('Comentário publicado.');
    await refrescarV11(); const sc = dlgCom && dlgCom.querySelector('.dlg-body'); if (sc) sc.scrollTop = sc.scrollHeight;
  }
  const corpo = h('div', { id: 'com-detalhe' }, ui.comA, souAutorOuAdmin(c0) ? h('div', { class: 'det-anexar' }, selA.el, btnEnviarA) : null, ui.comL, ui.comB,
    ehColaborador() ? null : h('div', { class: 'coment-form' }, mc.el, h('div', { class: 'coment-form-foot' }, selCom.el, btnCom)));
  dlgCom = modal({ titulo: 'CS Comunica', corpo, largo: true });
  dlgCom.addEventListener('close', () => { dlgCom = null; comAbertoId = null; ui.comA = ui.comB = ui.comL = null; comLeituras = null; });
  desenharComunicado();
  api.marcarComunicadoLido(id);
  if (ui.comL) carregarLeituras(id);
}
function desenharComunicado() {
  if (!dlgCom || !ui.comA) return;
  const c = S.comunicados.find(x => x.id === comAbertoId); if (!c) { dlgCom.close(); return; }
  const anexosC = comAnexosDe(c.id), coments = comComentariosDe(c.id);
  const opcoes = { urlFn: (x, baixar) => api.urlAnexoCom(x, baixar), excluirFn: x => api.excluirAnexoCom(x), depois: refrescarV11 };
  subst(ui.comA,
    h('div', { class: 'det-head', style: `--cor:${COR_NAT_COM[c.natureza] || '#64748b'}` },
      h('div', { class: 'det-tags' }, h('span', { class: 'tag', text: c.natureza }), c.fixo ? h('span', { class: 'chip aprovado', text: 'Tópico fixo' }) : null, comExpirado(c) ? h('span', { class: 'chip recusado', text: 'Encerrado' }) : null),
      h('h3', { class: 'det-titulo', text: c.titulo }),
      h('div', { class: 'meta', text: [`Vigência: ${comPeriodoTxt(c)}`, comAlcanceTxt(c)].join(' · ') }),
      h('div', { class: 'meta', text: `Publicado por ${c.criado_por_nome || '—'} em ${fmtDataHora(c.criado_em)}` })),
    c.corpo ? h('div', { class: 'obs det-desc', text: c.corpo }) : null,
    souAutorOuAdmin(c) ? h('div', { class: 'det-acoes' },
      h('button', { class: 'btn sm', type: 'button', 'data-acao': 'editar-com', onclick: () => { dlgCom.close(); abrirFormComunicado(c); } }, 'Editar tópico'),
      h('button', { class: 'btn sm danger', type: 'button', 'data-acao': 'excluir-com', onclick: async () => {
        if (!confirm(`Excluir o tópico "${c.titulo}", com os comentários e anexos? Não é possível desfazer.`)) return;
        if (await acao(() => api.excluirComunicado(c.id), 'Tópico excluído.')) { dlgCom && dlgCom.close(); await refrescarV11(); }
      } }, 'Excluir tópico')) : null,
    h('h4', { class: 'det-sub', text: `Anexos do tópico (${anexosC.length})` }),
    anexosC.length ? h('ul', { class: 'anexos' }, anexosC.map(x => linhaAnexoGen(x, opcoes))) : h('div', { class: 'hint', text: 'Nenhum arquivo anexado ao tópico.' }));
  if (!ui.comB) return;
  subst(ui.comB, h('h4', { class: 'det-sub', text: `Comentários (${coments.length})` }),
    coments.length ? h('ul', { class: 'coments' }, coments.map(k => {
      const ax = comAnexosDe(c.id, k.id);
      return h('li', { class: 'coment', 'data-coment': k.id },
        h('div', { class: 'coment-head' }, h('strong', { text: k.criado_por_nome || '—' }), h('small', { text: fmtDH(k.criado_em) }),
          podeApagarItem(k) ? h('button', { type: 'button', class: 'linkbtn danger-link', 'data-acao': 'excluir-comentario', onclick: async () => {
            if (!confirm('Excluir este comentário e os anexos dele? Não é possível desfazer.')) return;
            if (await acao(() => api.excluirComentarioCom(k.id), 'Comentário excluído.')) await refrescarV11();
          } }, 'Excluir') : null),
        k.texto ? h('div', { class: 'coment-texto' }, textoComMencoes(k.texto)) : null,
        ax.length ? h('ul', { class: 'anexos' }, ax.map(x => linhaAnexoGen(x, opcoes))) : null);
    })) : h('div', { class: 'hint', text: ehColaborador() ? 'Ainda não há comentários.' : 'Ainda não há comentários. Use o campo abaixo para tirar dúvidas.' }));
}

/* ================= METAS E INDICADORES ================= */
const planoVigente = (p, mes) => (!p.vigencia_inicio || String(p.vigencia_inicio).slice(0, 7) <= mes) && (!p.vigencia_fim || String(p.vigencia_fim).slice(0, 7) >= mes);
const indsDe = id => S.metaInd.filter(i => i.plano_id === id).sort((a, b) => a.ordem - b.ordem || a.id - b.id);
const faixasDe = id => S.metaFaixas.filter(f => f.indicador_id === id).sort((a, b) => Number(a.limite) - Number(b.limite));
let _idxRef = null, _idx = null;
function resultadoDe(fid, indId, mes) {
  if (_idxRef !== S.metaRes) { _idxRef = S.metaRes; _idx = new Map(S.metaRes.map(r => [`${r.funcionario_id}|${r.indicador_id}|${String(r.mes).slice(0, 7)}`, Number(r.valor)])); }
  const v = _idx.get(`${fid}|${indId}|${mes}`); return v === undefined ? null : v;
}
const planoAplica = (p, f) => p.escopo === 'colaborador' ? p.funcionario_id === f.id : (norm(p.subsetor) === norm(f.subsetor) && (!p.nivel || norm(p.nivel) === norm(f.nivel)));
/* meta individual vale no lugar da meta do subsetor */
function planosDaPessoa(f, mes) {
  const v = S.metaPlanos.filter(p => planoVigente(p, mes) && planoAplica(p, f)), ind = v.filter(p => p.escopo === 'colaborador');
  return ind.length ? ind : v;
}
/* Metas: o administrador lança tudo; quem tem perfil vinculado lança resultados e metas individuais do time vinculado */
const podeLancarMeta = f => ehAdmin() || (pode('metas.acesso') && porVinculo(f));
const pessoasVinculadas = () => pessoas().filter(f => porVinculo(f)).sort(byNome);
const podeGerirPlano = p => ehAdmin() || (pode('metas.acesso') && p.escopo === 'colaborador' && porVinculo(S.funcionarios.find(f => f.id === p.funcionario_id)));
const podeCriarMeta = () => ehAdmin() || (pode('metas.acesso') && pessoasVinculadas().length > 0);
const pessoasDoPlano = (p, mes) => pessoas().filter(f => podeVerFunc(f) && planosDaPessoa(f, mes).some(x => x.id === p.id));
function mediaDoTime(ind, f, mes) {
  const vals = [];
  S.funcionarios.filter(x => !x.vaga && x.superior_id === f.id).forEach(l => planosDaPessoa(l, mes).forEach(pl => indsDe(pl.id).filter(i => norm(i.nome) === norm(ind.nome)).forEach(i => { const v = resultadoDe(l.id, i.id, mes); if (v != null) vals.push(v); })));
  return vals.length ? vals.reduce((s, x) => s + x, 0) / vals.length : null;
}
/* Etiquetas na observação do plano (a tela esconde as linhas que começam com #):
   #arredondar  -> o resultado é arredondado às "casas" do indicador antes de procurar a faixa (como nas planilhas de meta)
   #condicao Indicador | Indicador-base | mínimo  -> o indicador só paga se o indicador-base (arredondado) for >= mínimo */
const planoDoInd = ind => S.metaPlanos.find(p => p.id === ind.plano_id);
const obsPlano = p => String((p && p.observacao) || '');
/* #produto: o resultado é a MULTIPLICAÇÃO dos indicadores (cada um vira um multiplicador de 0 a 100%), e não a soma ponderada */
const ehProduto = p => /#produto/.test(obsPlano(p));
const pesoTxt = i => ehProduto(planoDoInd(i)) ? 'multiplicador' : `peso ${numBr(i.peso, 1)}%`;
const obsLimpa = p => obsPlano(p).split('\n').filter(l => !/^\s*#/.test(l)).join('\n').replace(/\s*#(arredondar|condicao|fator|produto)\b[^#]*/g, '').trim();
function arredondaInd(ind, v) {
  if (v == null || !/#arredondar/.test(obsPlano(planoDoInd(ind)))) return v;
  const f = Math.pow(10, Number(ind.casas) || 0); return Math.round(Number((v * f).toPrecision(12))) / f;
}
function condicoesDe(plano) {
  const out = [], re = /#condicao\s+([^|#]+)\|([^|#]+)\|\s*([\d.,]+)/g; let m;
  while ((m = re.exec(obsPlano(plano)))) out.push({ dep: norm(m[1]), base: norm(m[2]), min: parseFloat(m[3].replace(',', '.')) });
  return out;
}
function atingimentoDe(ind, v) {
  if (v == null) return null;
  v = arredondaInd(ind, v);
  const fx = faixasDe(ind.id), e = 1e-9; if (!fx.length) return 0;
  if (ind.direcao === 'menor') { const c = fx.filter(f => Number(f.limite) >= v - e); return c.length ? Number(c[0].atingimento) : 0; }
  const c = fx.filter(f => Number(f.limite) <= v + e); return c.length ? Number(c[c.length - 1].atingimento) : 0;
}
/* o coração da calculadora: valor final = remuneração × soma(peso do indicador × atingimento) */
function calcular(plano, getV) {
  const linhas = indsDe(plano.id).map(ind => { const v = getV(ind), a = atingimentoDe(ind, v); return { ind, v, a, contrib: a == null ? 0 : Number(ind.peso) * a / 100 }; });
  condicoesDe(plano).forEach(c => {
    const dep = linhas.find(l => norm(l.ind.nome) === c.dep), base = linhas.find(l => norm(l.ind.nome) === c.base);
    if (dep && base && base.v != null && arredondaInd(base.ind, base.v) < c.min - 1e-9) { dep.a = 0; dep.contrib = 0; dep.barrado = true; }
  });
  if (ehProduto(plano)) linhas.forEach(l => { l.contrib = l.a == null ? 0 : l.a; });   // #produto: cada indicador é um multiplicador
  const pend = linhas.filter(l => l.v == null).length, pct = ehProduto(plano) ? 100 * linhas.filter(l => l.a != null).reduce((m, l) => m * l.a / 100, 1) : linhas.reduce((s, l) => s + l.contrib, 0);
  return { linhas, pend, pct, total: Number(plano.valor_remuneracao || 0) * pct / 100, vazio: pend === linhas.length };
}
const fmtRem = p => /#fator/.test(obsPlano(p)) ? 'por avaliação (veja a regra)' : p.tipo_remuneracao === 'percentual' ? `${numBr(p.valor_remuneracao)}% do salário` : brl(p.valor_remuneracao);
const fmtTotal = (p, t) => p.tipo_remuneracao === 'percentual' ? `${numBr(t)}% do salário` : brl(t);
const alvoPlano = p => p.escopo === 'subsetor' ? `Subsetor ${p.subsetor}${p.nivel ? ` · nível ${p.nivel}` : ''}` : `Colaborador: ${((S.funcionarios.find(f => f.id === p.funcionario_id) || {}).nome) || '—'}`;
const vigPlanoTxt = p => !p.vigencia_inicio && !p.vigencia_fim ? 'Sem prazo definido' : `${p.vigencia_inicio ? 'de ' + rotuloMes(p.vigencia_inicio) : ''}${p.vigencia_fim ? ' até ' + rotuloMes(p.vigencia_fim) : ''}`.trim();
const corAting = a => a == null ? 'var(--muted)' : a >= 80 ? 'var(--ok)' : a >= 40 ? 'var(--warn)' : 'var(--danger)';

/* filtro da aba: pessoa, subsetor e nível de atuação (vale para Resultados e Metas) */
const metasFiltroAtivo = () => !!(S.metas.fPessoa || S.metas.fSub || S.metas.fNiv);
const passaFiltroMeta = f => { const m = S.metas; return (!m.fSub || f.subsetor === m.fSub) && (!m.fNiv || f.nivel === m.fNiv) && (!m.fPessoa || norm(f.nome).includes(norm(m.fPessoa)) || norm(f.apelido || '').includes(norm(m.fPessoa))); };
function barraFiltroMetas() {
  const m = S.metas, base = pessoas().filter(podeVerFunc);
  if (ehColaborador() || base.length < 2) return null;
  const uniq = k => [...new Set(base.map(f => f[k]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const r = () => atualizarMetas(true);
  const busca = h('input', { id: 'mf-pessoa', type: 'search', placeholder: 'Buscar pessoa...', autocomplete: 'off', value: m.fPessoa, 'aria-label': 'Filtrar por pessoa', oninput: e => { m.fPessoa = e.target.value; r(); busca.focus(); } });
  const sub = h('select', { id: 'mf-sub', 'aria-label': 'Filtrar por subsetor', onchange: e => { m.fSub = e.target.value; r(); } }, h('option', { value: '' }, 'Todos os subsetores'), uniq('subsetor').map(x => h('option', { value: x }, x))); sub.value = m.fSub;
  const niv = h('select', { id: 'mf-nivel', 'aria-label': 'Filtrar por nível de atuação', onchange: e => { m.fNiv = e.target.value; r(); } }, h('option', { value: '' }, 'Todos os níveis'), uniq('nivel').map(x => h('option', { value: x }, x))); niv.value = m.fNiv;
  return h('div', { class: 'metas-filtro card', id: 'metas-filtro' },
    h('div', { class: 'field' }, h('label', { for: 'mf-pessoa', text: 'Pessoa' }), busca), h('div', { class: 'field' }, h('label', { for: 'mf-sub', text: 'Subsetor' }), sub), h('div', { class: 'field' }, h('label', { for: 'mf-nivel', text: 'Nível de atuação' }), niv),
    h('button', { class: 'linkbtn', type: 'button', id: 'mf-limpar', onclick: () => { m.fPessoa = ''; m.fSub = ''; m.fNiv = ''; busca.value = ''; sub.value = ''; niv.value = ''; r(); } }, 'Limpar filtros'));
}
function viewMetas() {
  const adm = ehAdmin(), m = S.metas;
  ui.metasCorpo = h('div', { id: 'metas-corpo' });
  return h('div', {},
    h('div', { class: 'page-head' }, h('div', {}, h('h1', { text: 'Metas e indicadores' }),
      h('p', { text: adm ? 'Defina as metas por subsetor ou colaborador, registre os resultados de cada mês e veja o valor final calculado.' : ehColaborador() ? 'Acompanhe os seus resultados e o valor da sua meta em cada mês.' : 'Veja as metas e os resultados dos seus subsetores e liderados.' })),
      h('div', { class: 'head-acoes' }, adm ? h('button', { class: 'btn', id: 'meta-modelos', type: 'button', onclick: () => abrirModelosMeta() }, 'Carregar modelos de meta') : null, podeCriarMeta() ? h('button', { class: 'btn primary', id: 'meta-nova', type: 'button', onclick: () => abrirFormMeta() }, '+ Nova meta') : null)),
    S.v11Indisponivel ? h('div', { class: 'err', style: 'margin-bottom:12px', text: 'O banco de dados ainda não tem as tabelas desta aba. Rode o arquivo atualizacao_11_sucesso_do_cliente.sql no Supabase (veja o README) e recarregue a página.' }) : null,
    (ui.metasFiltro = barraFiltroMetas()), ui.metasCorpo);
}
function atualizarMetas(forcar) {
  if (!ui.metasCorpo || !document.body.contains(ui.metasCorpo)) return;
  if (!forcar && document.activeElement && ui.metasCorpo.contains(document.activeElement) && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;   // não derruba o que está sendo digitado
  const m = S.metas;
  if (ui.metasFiltro) ui.metasFiltro.classList.toggle('hidden', m.aba === 'simulador');
  const aba = (id, rot) => h('button', { type: 'button', id: 'meta-v-' + id, 'aria-pressed': String(m.aba === id), onclick: () => { if (m.aba !== id) { m.aba = id; atualizarMetas(true); } } }, rot);
  const nav = m.aba === 'resultados' ? h('div', { class: 'mes-nav' },
    h('button', { class: 'btn sm', type: 'button', id: 'mes-ant', 'aria-label': 'Mês anterior', onclick: () => { m.mes = somaMes7(m.mes, -1); atualizarMetas(true); } }, '‹'),
    h('input', { type: 'month', id: 'meta-mes', value: m.mes, 'aria-label': 'Mês de referência', onchange: e => { if (e.target.value) { m.mes = e.target.value; atualizarMetas(true); } } }),
    h('button', { class: 'btn sm', type: 'button', id: 'mes-prox', 'aria-label': 'Próximo mês', onclick: () => { m.mes = somaMes7(m.mes, 1); atualizarMetas(true); } }, '›'),
    h('button', { class: 'linkbtn', type: 'button', onclick: () => { m.mes = mesHoje(); atualizarMetas(true); } }, 'Mês atual')) : null;
  subst(ui.metasCorpo,
    h('div', { class: 'metas-barra' }, h('div', { class: 'seg seg-btn', role: 'group', 'aria-label': 'Seção' }, aba('resultados', 'Resultados'), aba('metas', 'Metas'), aba('simulador', 'Simulador')), nav),
    m.aba === 'metas' ? painelMetasLista() : m.aba === 'simulador' ? painelSimulador() : painelResultados());
}

/* ---- Resultados do mês ---- */
function painelResultados() {
  const mes = S.metas.mes, adm = ehAdmin();
  const planos = S.metaPlanos.filter(p => planoVigente(p, mes) && (adm || pessoasDoPlano(p, mes).length) && (!metasFiltroAtivo() || pessoasDoPlano(p, mes).some(passaFiltroMeta))).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  const minha = cardMinhaMeta(mes);
  return h('div', {}, h('h2', { class: 'metas-mes', text: nomeMes(mes).replace(/^./, c => c.toUpperCase()) }), minha,
    planos.length ? planos.map(p => cartaoResultados(p, mes))
      : h('div', { class: 'empty', id: 'metas-vazio', text: metasFiltroAtivo() ? 'Nenhuma meta com resultados para este filtro neste mês. Ajuste ou limpe os filtros.' : adm ? 'Nenhuma meta vigente neste mês. Crie uma em "+ Nova meta" ou escolha outro mês.' : 'Não há metas ou resultados para você neste mês.' }));
}
function cardMinhaMeta(mes) {
  const f = S.perfil && S.funcionarios.find(x => x.id === S.perfil.funcionario_id); if (!f) return null;
  const planos = planosDaPessoa(f, mes); if (!planos.length) return null;
  return h('div', { class: 'minha-meta', id: 'minha-meta' }, planos.map(p => {
    const c = calcular(p, ind => ind.base === 'media_time' ? mediaDoTime(ind, f, mes) : resultadoDe(f.id, ind.id, mes));
    return h('section', { class: 'card panel mm-card' },
      h('div', { class: 'mm-topo' }, h('div', {}, h('h3', { text: `Minha meta: ${p.nome}` }), h('small', { class: 'hint', text: `Remuneração da meta: ${fmtRem(p)}` })),
        h('div', { class: 'mm-total' }, h('strong', { id: 'mm-valor', text: c.vazio ? '—' : fmtTotal(p, c.total) }), h('small', { text: c.vazio ? 'Aguardando os resultados do mês' : `${numBr(c.pct, 1)}% da meta${c.pend ? ' (parcial)' : ''}` }))),
      tabelaDetalhe(c));
  }));
}
function tabelaDetalhe(c) {
  return h('div', { class: 'table-wrap' }, h('table', { class: 'mini-table' }, h('thead', {}, h('tr', {}, ['Indicador', 'Resultado', 'Atingimento', 'Peso na meta', 'Contribuição'].map((t, i) => h('th', { class: i ? 'c' : '', text: t })))),
    h('tbody', {}, c.linhas.map(l => h('tr', {}, h('td', { text: l.ind.nome }), h('td', { class: 'c', text: fmtValor(l.ind.unidade, l.ind.casas, l.v) }),
      h('td', { class: 'c', style: `color:${corAting(l.a)};font-weight:700`, text: l.a == null ? '—' : `${numBr(l.a, 1)}%` }), h('td', { class: 'c', text: `${numBr(l.ind.peso, 1)}%` }), h('td', { class: 'c', text: l.a == null ? '—' : `${numBr(l.contrib, 1)}%` }))))));
}
function cartaoResultados(p, mes) {
  const adm = ehAdmin(), inds = indsDe(p.id), pess = pessoasDoPlano(p, mes).filter(passaFiltroMeta).sort(byNome), rasc = S.metas.rasc;   // rascunhos sobrevivem ao filtro
  const chave = (f, ind) => `${mes}|${f.id}|${ind.id}`;
  const getV = (f, ind) => {
    if (ind.base === 'media_time') return mediaDoTime(ind, f, mes);
    const k = chave(f, ind); if (rasc.has(k)) { const n = parseValor(ind.unidade, rasc.get(k)); return Number.isNaN(n) ? null : n; }
    return resultadoDe(f.id, ind.id, mes);
  };
  const linhas = pess.map(f => {
    const tdA = h('td', { class: 'c res-ating' }), tdT = h('td', { class: 'c res-total' });
    const recalc = () => { const c = calcular(p, ind => getV(f, ind)); tdA.textContent = c.vazio ? '—' : `${numBr(c.pct, 1)}%`; tdT.textContent = c.vazio ? '—' : fmtTotal(p, c.total) + (c.pend ? ' (parcial)' : ''); };
    const cels = inds.map(ind => {
      if (!podeLancarMeta(f) || ind.base === 'media_time') return h('td', { class: 'c', title: ind.base === 'media_time' ? 'Média dos resultados dos liderados' : null, text: fmtValor(ind.unidade, ind.casas, getV(f, ind)) + (ind.base === 'media_time' ? ' (média do time)' : '') });
      const salvo = resultadoDe(f.id, ind.id, mes);
      const inp = h('input', { type: 'text', inputmode: 'decimal', class: 'res-in', 'data-res': '1', 'data-f': f.id, 'data-i': ind.id, 'data-orig': salvo == null ? '' : String(salvo), value: rasc.has(chave(f, ind)) ? rasc.get(chave(f, ind)) : fmtEntrada(ind.unidade, ind.casas, salvo), autocomplete: 'off',
        'aria-label': `${ind.nome} de ${f.nome}`, oninput: () => { rasc.set(chave(f, ind), inp.value); inp.classList.toggle('inv', Number.isNaN(parseValor(ind.unidade, inp.value))); recalc(); } });
      return h('td', { class: 'c' }, inp);
    });
    recalc();
    return h('tr', { 'data-func': f.id }, h('td', {}, h('strong', { text: nomeExibicao(f) }), h('small', { class: 'hint', text: ` ${f.cargo ? cargoCurto(f.cargo) : ''}` })), cels, tdA, tdT);
  });
  const salvar = async () => {
    const itens = [];
    for (const inp of ui.metasCorpo.querySelectorAll(`#res-${p.id} input[data-res]`)) {
      const ind = inds.find(i => i.id === Number(inp.dataset.i)), n = parseValor(ind.unidade, inp.value);
      if (Number.isNaN(n)) { toast(`Valor inválido em "${ind.nome}" (${inp.getAttribute('aria-label').split(' de ').pop()}).`, true); inp.focus(); return; }
      const orig = inp.dataset.orig === '' ? null : Number(inp.dataset.orig);
      if (n !== orig) itens.push({ funcionario_id: Number(inp.dataset.f), indicador_id: ind.id, mes: mes + '-01', valor: n });
    }
    if (!itens.length) { toast('Nenhuma alteração para salvar.'); return; }
    let n = 0; const ok = await acao(async () => { n = adm ? await api.salvarResultados(itens) : await api.salvarResultadosVinculado(itens); }, null);
    if (!ok) return; toast(`Resultados de ${rotuloMes(mes)} salvos${typeof n === 'number' ? ` (${plural(n, 'registro alterado', 'registros alterados')})` : ''}. Os colaboradores foram avisados.`);
    itens.forEach(it => rasc.delete(`${mes}|${it.funcionario_id}|${it.indicador_id}`));
    await refrescarV11();
  };
  return h('section', { class: 'card panel res-card', id: 'res-' + p.id },
    h('div', { class: 'res-topo' }, h('div', {}, h('h3', { text: p.nome }), h('small', { class: 'hint', text: `${alvoPlano(p)} · Remuneração: ${fmtRem(p)}` })),
      pess.some(podeLancarMeta) ? h('button', { class: 'btn primary sm', type: 'button', 'data-acao': 'salvar-resultados', onclick: salvar }, `Salvar resultados de ${rotuloMes(mes)}`) : null),
    pess.length ? h('div', { class: 'table-wrap' }, h('table', { class: 'res-tabela' },
      h('thead', {}, h('tr', {}, h('th', { text: 'Colaborador' }), inds.map(i => h('th', { class: 'c' }, i.nome, h('small', { class: 'th-sub', text: `${pesoTxt(i)} · ${i.direcao === 'menor' ? 'menor é melhor' : 'maior é melhor'}` })), ), h('th', { class: 'c', text: 'Atingimento' }), h('th', { class: 'c', text: 'Valor da meta' }))),
      h('tbody', {}, linhas)))
      : h('div', { class: 'hint', text: 'Nenhum colaborador se encaixa nesta meta neste mês.' }),
    pess.some(podeLancarMeta) ? h('p', { class: 'hint', style: 'margin:8px 0 0', text: 'Digite o resultado de cada indicador (tempo: 00:02:30, no formato HH:MM:SS; deixe em branco para apagar). O valor final é calculado na hora.' }) : null);
}

/* ---- Metas cadastradas ---- */
function chipsFaixas(i) {
  const fx = faixasDe(i.id), chip = f => h('span', { class: 'faixa-chip', text: `${i.direcao === 'menor' ? '≤' : '≥'} ${fmtValor(i.unidade, i.casas, f.limite)} → ${numBr(f.atingimento, 1)}%` });
  if (fx.length <= 14) return fx.map(chip);
  return [...fx.slice(0, 5).map(chip), h('span', { class: 'faixa-chip', text: `… ${fx.length - 7} faixas intermediárias …` }), ...fx.slice(-2).map(chip)];
}
function painelMetasLista() {
  const adm = ehAdmin(), lista = S.metaPlanos.filter(p => (adm || pessoas().some(f => podeVerFunc(f) && planoAplica(p, f))) && (!metasFiltroAtivo() || pessoas().some(f => podeVerFunc(f) && passaFiltroMeta(f) && planoAplica(p, f)))).slice().sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  if (!lista.length) return h('div', { class: 'empty', id: 'metas-vazio', text: metasFiltroAtivo() ? 'Nenhuma meta para este filtro. Ajuste ou limpe os filtros.' : adm ? 'Nenhuma meta cadastrada. Use "+ Nova meta" para começar.' : 'Nenhuma meta disponível para você.' });
  return h('div', { class: 'metas-lista' }, lista.map(p => h('section', { class: 'card panel meta-card', 'data-plano': p.id },
    h('div', { class: 'res-topo' }, h('div', {}, h('h3', { text: p.nome }), h('small', { class: 'hint', text: `${alvoPlano(p)} · Remuneração: ${fmtRem(p)} · ${vigPlanoTxt(p)}` })),
      podeGerirPlano(p) ? h('div', { class: 'acoes' }, h('button', { class: 'btn sm', type: 'button', 'data-acao': 'editar-meta', onclick: () => abrirFormMeta(p) }, 'Editar'),
        h('button', { class: 'btn sm', type: 'button', 'data-acao': 'duplicar-meta', onclick: () => abrirFormMeta(p, true) }, 'Duplicar'),
        h('button', { class: 'btn sm danger', type: 'button', 'data-acao': 'excluir-meta', onclick: async () => {
          if (!confirm(`Excluir a meta "${p.nome}"? Os resultados já registrados nos indicadores dela também serão apagados. Não é possível desfazer.`)) return;
          if (await acao(() => adm ? api.excluirMetaPlano(p.id) : api.excluirMetaVinculada(p.id), 'Meta excluída.')) await refrescarV11();
        } }, 'Excluir')) : null),
    obsLimpa(p) ? h('p', { class: 'obs', text: obsLimpa(p) }) : null,
    h('div', { class: 'table-wrap' }, h('table', { class: 'mini-table' }, h('thead', {}, h('tr', {}, ['Indicador', 'Peso na meta', 'Melhor é', 'Faixas de atingimento'].map((t, i) => h('th', { class: i === 1 ? 'c' : '', text: t })))),
      h('tbody', {}, indsDe(p.id).map(i => h('tr', {}, h('td', {}, h('strong', { text: i.nome }), h('small', { class: 'hint', text: ` ${nomeUnidade(i.unidade)}${i.base === 'media_time' ? ' · média do time' : ''}` })), h('td', { class: 'c', text: ehProduto(p) ? '× multiplicador' : `${numBr(i.peso, 1)}%` }),
        h('td', { text: i.direcao === 'menor' ? 'Menor valor' : 'Maior valor' }),
        h('td', { class: 'faixas-txt' }, chipsFaixas(i))))))))));
}

/* ---- Modelos de meta (N1, N2, N3, Estratégicos, Inadimplência, Ativação, Canais Estratégicos) ----
   Quem lidera quem e quem está em cada equipe vem SEMPRE da aba Colaboradores e Organização (nada de nomes fixos):
   as gestoras/supervisoras de cada nível são os superiores diretos das pessoas daquele subsetor/nível, e os times vêm do subsetor.
   Rodar de novo atualiza: cria a meta de quem passou a liderar e encerra (a partir deste mês) a de quem saiu da lista.
   Metas que já existem com o mesmo nome são mantidas. */
const faixaPassos = (de, passo, n, a0, aPasso, casas = 1) => Array.from({ length: n }, (_, i) => ({ limite: Number((de + passo * i).toFixed(casas)), atingimento: Number((a0 + aPasso * i).toFixed(4)) }));
const par = l => l.map(([limite, atingimento]) => ({ limite, atingimento }));
const FX_TMR_N1 = par([[150, 100], [210, 90], [270, 80], [330, 70], [390, 60], [450, 50], [510, 40], [570, 30], [630, 20], [690, 10]]);
const FX_TMR_N23 = par([[239, 100], [270, 80], [300, 60]]);
const FX_CSAT_N1 = faixaPassos(4.1, 0.1, 10, 10, 10);
const FX_CSAT_N23 = par([[4.6, 60], [4.7, 80], [4.8, 100]]);
const FX_SLA = par([[90, 50], [95, 100]]);
const FX_DISP = par([[70, 60], [75, 80], [80, 100]]);
const FX_ATEND_H = faixaPassos(10, 1, 10, 10, 10, 0);
const indM = (nome, unidade, casas, direcao, peso, faixas) => ({ nome, unidade, casas, direcao, base: 'proprio', peso, faixas });
const planoM = (nome, alvo, tipo, valor, obs, indicadores) => ({ nome, escopo: alvo.funcionario_id ? 'colaborador' : 'subsetor', subsetor: alvo.funcionario_id ? null : alvo.subsetor, nivel: alvo.funcionario_id ? null : (alvo.nivel || null), funcionario_id: alvo.funcionario_id || null,
  tipo_remuneracao: tipo, valor_remuneracao: valor, vigencia_inicio: null, vigencia_fim: null, observacao: obs, indicadores });
const indsN1 = () => [indM('CSAT', 'numero', 1, 'maior', 53.8462, FX_CSAT_N1), indM('TMR', 'tempo', 0, 'menor', 23.0769, FX_TMR_N1), indM('Atendimentos por hora online', 'numero', 2, 'maior', 23.0769, FX_ATEND_H)];
const indsN2 = () => [indM('CSAT', 'numero', 1, 'maior', 50, FX_CSAT_N23), indM('TMR', 'tempo', 0, 'menor', 25, FX_TMR_N23), indM('SLA (% até 20 s)', 'percentual', 0, 'maior', 25, FX_SLA)];
const indsN3 = (csatCasas = 2) => [indM('CSAT', 'numero', csatCasas, 'maior', 35, FX_CSAT_N23), indM('TMR', 'tempo', 0, 'menor', 25, FX_TMR_N23), indM('Disponibilidade (% online)', 'percentual', 0, 'maior', 25, FX_DISP), indM('SLA (% até 20 s)', 'percentual', 0, 'maior', 15, FX_SLA)];
const FX_CHURN = par([[0.69, 100], [0.79, 80], [0.89, 70], [0.99, 50]]);
const FX_INAD_EST = par([[1.99, 100], [2.19, 90], [2.39, 70], [2.59, 50]]);
/* #produto: pesos 100/0/0 só para a tela aceitar; o cálculo multiplica os três */
const indsEstProduto = time => [time ? indM('Expansão de UCs (% da meta do time)', 'percentual', 0, 'maior', 100, par([[50, 50], [60, 60], [70, 70], [80, 80], [90, 90], [100, 100]]))
    : indM('Expansão de UCs vinculadas (kWh; meta 60.000)', 'numero', 0, 'maior', 100, par([[30000, 50], [36000, 60], [42000, 70], [48000, 80], [54000, 90], [60000, 100]])),
  indM(time ? 'Churn do time no mês (%)' : 'Churn da carteira no mês (%)', 'percentual', 2, 'menor', 0, FX_CHURN),
  indM(time ? 'Inadimplência histórica do time (%)' : 'Inadimplência histórica da carteira (%)', 'percentual', 2, 'menor', 0, FX_INAD_EST)];
const cargoInad = c => { const n = norm(c); return /supervis|coorden|lider/.test(n) ? 30 : /auxiliar/.test(n) ? 50 : /assistente/.test(n) ? 30 : /analista/.test(n) ? 25 : null; };
const mesmaPessoa = (f, nome) => { const n = norm(f.nome); return norm(nome).split(/\s+/).every(x => n.includes(x)); };
const noGrupo = (f, sub, niv) => norm(f.subsetor) === norm(sub) && (!niv || norm(f.nivel) === norm(niv));
/* superiores diretos das pessoas do grupo, segundo a aba Colaboradores e Organização */
function lideresDe(sub, niv) {
  const cont = new Map();
  pessoas().filter(f => noGrupo(f, sub, niv) && f.superior_id != null).forEach(f => cont.set(f.superior_id, (cont.get(f.superior_id) || 0) + 1));
  return [...cont.entries()].map(([id, n]) => ({ f: S.funcionarios.find(x => x.id === id), n })).filter(x => x.f && !x.f.vaga).sort((a, b) => b.n - a.n || byNome(a.f, b.f));
}
const MODELOS_META = [
  { id: 'n1', titulo: 'Atendimento N1', kind: 'lideres', alvo: { sub: /atend/i, niv: 'N1' }, prefixo: 'Meta N1 Gestora - ',
    desc: 'Atendentes: até R$ 1.300 (CSAT R$ 700 · TMR R$ 300 · atend./hora R$ 300). Gestoras (quem lidera o N1, conforme Colaboradores e Organização): até 30% do salário.',
    planos: (g, cs) => [planoM('Meta N1 Atendimento', g, 'valor', 1300, 'Atendentes N1. CSAT R$ 70 por 0,1 acima de 4,0; TMR e atend./hora por faixas. Atend./hora só paga com CSAT >= 4,2. #arredondar #condicao Atendimentos por hora online | CSAT | 4,2', indsN1()),
      ...cs.map(c => planoM(`Meta N1 Gestora - ${c.f.nome}`, { funcionario_id: c.f.id }, 'percentual', 30, 'Gestora N1: variável de até 30% do salário sobre a média do time informada pelo administrador. #arredondar',
        [indM('CSAT', 'numero', 1, 'maior', 54, FX_CSAT_N1), indM('TMR', 'tempo', 0, 'menor', 23, FX_TMR_N1), indM('Atendimentos por hora online', 'numero', 2, 'maior', 23, FX_ATEND_H)]))] },
  { id: 'n2', titulo: 'Atendimento N2', kind: 'lideres', alvo: { sub: /atend/i, niv: 'N2' }, prefixo: 'Meta N2 Supervisão - ',
    desc: 'Atendentes: 15% do salário (CSAT 50% · TMR 25% · SLA 25%). Supervisão (quem lidera o N2): 30%.',
    planos: (g, cs) => [planoM('Meta N2 Atendimento', g, 'percentual', 15, 'Atendentes N2. #arredondar', indsN2()), ...cs.map(c => planoM(`Meta N2 Supervisão - ${c.f.nome}`, { funcionario_id: c.f.id }, 'percentual', 30, 'Supervisão N2: resultado do time informado pelo administrador. #arredondar', indsN2()))] },
  { id: 'n3', titulo: 'Atendimento N3', kind: 'lideres', alvo: { sub: /atend/i, niv: 'N3' }, prefixo: 'Meta N3 Supervisão - ',
    desc: 'Atendentes: 15% do salário (CSAT 35% · TMR 25% · Disponibilidade 25% · SLA 15%). Supervisão (quem lidera o N3): 30%.',
    planos: (g, cs) => [planoM('Meta N3 Atendimento', g, 'percentual', 15, 'Atendentes N3 (CSAT lido com 2 casas). #arredondar', indsN3()), ...cs.map(c => planoM(`Meta N3 Supervisão - ${c.f.nome}`, { funcionario_id: c.f.id }, 'percentual', 30, 'Supervisão N3: resultado do time informado pelo administrador. #arredondar', indsN3()))] },
  { id: 'est', titulo: 'Clientes Estratégicos', kind: 'estrat', alvo: { sub: /associad|estrat|client/i, exc: /canais/i }, prefixos: ['Meta Associados Estratégicos - ', 'Meta Clientes Estratégicos Analista - ', 'Meta Clientes Estratégicos Supervisão - '],
    papeis: { aux: ['Charles Goncalves Da Silva', 'Talita De Melo Oliveira Pinho'], analista: ['Monique', 'Roger'], supervisor: ['Fábio'] },
    desc: 'Auxiliar e assistente (Charles e Talita): 50% do salário (CSAT 35% · TMR 25% · Disponibilidade 25% · SLA 15%). Analistas (Monique e Roger): 15% do salário = expansão de UCs (meta 60.000 kWh) × multiplicador de churn × multiplicador de inadimplência. Supervisor (Fábio): 15%, mesmas regras sobre o resultado do time (você informa o % da meta de expansão do time, o churn e a inadimplência do time). A lista vem do subsetor na aba Colaboradores e Organização.',
    planos: (g, cs) => cs.flatMap(c => c.papel === 'analista' ? [planoM(`Meta Clientes Estratégicos Analista - ${c.f.nome}`, { funcionario_id: c.f.id }, 'percentual', 15, 'Analista de clientes estratégicos: expansão de UCs (meta 60.000 kWh) x churn x inadimplência da carteira. #arredondar #produto', indsEstProduto(false))]
      : c.papel === 'supervisor' ? [planoM(`Meta Clientes Estratégicos Supervisão - ${c.f.nome}`, { funcionario_id: c.f.id }, 'percentual', 15, 'Supervisão de clientes estratégicos: resultado do time (informe o % da meta de expansão do time, o churn e a inadimplência do time). #arredondar #produto', indsEstProduto(true))]
      : [planoM(`Meta Associados Estratégicos - ${c.f.nome}`, { funcionario_id: c.f.id }, 'percentual', 50, 'Auxiliar/assistente de clientes estratégicos (CSAT com 1 casa). #arredondar', indsN3(1))]) },
  { id: 'ativ', titulo: 'Ativação', kind: 'grupo', alvo: { sub: /ativ/i },
    desc: '45.000 kWh cooptados = 100% do salário. Piso: 60% da meta (27.000 kWh) paga 60%; abaixo disso, nada. Teto: 110%. Vale para todos do subsetor, sempre conforme o cadastro.',
    planos: g => [planoM('Meta Ativação', g, 'percentual', 100, 'Meta individual de 45.000 kWh cooptados = 100% do salário. Piso 60% da meta (27.000 kWh = 60%); teto 110% (49.500 kWh = 110%). Pagamento proporcional em degraus de 1%.',
      [indM('kWh cooptados', 'numero', 0, 'maior', 100, [{ limite: 27000, atingimento: 60 }, ...Array.from({ length: 50 }, (_, i) => ({ limite: 450 * (61 + i - 0.5), atingimento: 61 + i }))])])] },
  { id: 'inad', titulo: 'Inadimplência', kind: 'inad', alvo: { sub: /inadim/i }, prefixo: 'Meta Inadimplência - ',
    desc: 'Base por cargo (do cadastro): analista 25%, auxiliar 50%, assistente 30%, supervisão 30%. Você informa o atingimento final da recuperação por faixa de atraso e a recuperação total.',
    planos: (g, cs) => cs.map(c => planoM(`Meta Inadimplência - ${c.f.nome}`, { funcionario_id: c.f.id }, 'percentual', cargoInad(c.f.cargo), 'O administrador informa o atingimento final da recuperação por faixa de atraso (meta móvel dos 3 meses) e a % recuperada total. #arredondar',
      [indM('Recuperação por faixa de atraso (atingimento final)', 'percentual', 1, 'maior', 60, par([[60, 40], [70, 60], [80, 80], [90, 100], [100, 120], [110, 150]])), indM('Recuperação total (%)', 'percentual', 0, 'maior', 40, par([[41, 25], [43, 50], [45, 75], [47, 100]]))])) },
  { id: 'canais', titulo: 'Canais Estratégicos (Reclame Aqui)', kind: 'pessoas', alvo: { sub: /canais/i }, prefixo: 'Meta Canais Estratégicos - ', nomes: ['Sigiania Do Amaral Trajano', 'Lianne Maria Dos Santos Cruz Silva', 'Gabriela Guedes Dos Reis', 'Hanna Leticia Santos De Jesus'], todos: true, focalRe: /ponto focal/i, focalNome: 'Sigiania Do Amaral Trajano',
    desc: 'Por avaliação com problema resolvido e "voltaria a fazer negócio": nota 10 = R$ 200 (ponto focal) / R$ 100 (time); nota 9 = R$ 100 / R$ 50. Informe, por mês, quantas avaliações de cada nota. Vale até 100 avaliações de cada nota por mês.',
    planos: (g, cs) => cs.map(c => planoM(`Meta Canais Estratégicos - ${c.f.nome}`, { funcionario_id: c.f.id }, 'valor', c.focal ? 20000 : 10000, `Reclame Aqui: informe quantas avaliações com problema resolvido e "voltaria a fazer negócio". Nota 10 = R$ ${c.focal ? '200' : '100'} cada; nota 9 = R$ ${c.focal ? '100' : '50'} cada. #fator`,
      [indM('Avaliações nota 10 (resolvido e voltaria a fazer negócio)', 'numero', 0, 'maior', 50, faixaPassos(1, 1, 100, 2, 2, 0)), indM('Avaliações nota 9 (resolvido e voltaria a fazer negócio)', 'numero', 0, 'maior', 50, faixaPassos(1, 1, 100, 1, 1, 0))])) }
];
/* quem entra na lista de cada modelo, SEMPRE a partir da aba Colaboradores e Organização */
function candidatosDe(m, st) {
  if (!st.sub || (m.alvo.niv && !st.niv)) return [];
  if (m.kind === 'lideres') return lideresDe(st.sub, st.niv).map(x => ({ f: x.f, on: true, info: `lidera ${x.n} ${x.n === 1 ? 'pessoa' : 'pessoas'} do grupo` }));
  const membros = pessoas().filter(f => noGrupo(f, st.sub, null)).sort(byNome);
  if (m.kind === 'inad') return membros.map(f => ({ f, on: !!cargoInad(f.cargo), info: `cargo: ${f.cargo || '—'}${cargoInad(f.cargo) ? '' : ' (não reconhecido: crie a meta à mão)'}` }));
  if (m.kind === 'estrat') return membros.map(f => {
    const nome = k => (m.papeis[k] || []).some(n => mesmaPessoa(f, n)), cg = norm(f.cargo);
    const papel = nome('analista') ? 'analista' : nome('supervisor') ? 'supervisor' : nome('aux') ? 'aux' : /supervis|coorden/.test(cg) ? 'supervisor' : /analista/.test(cg) ? 'analista' : /auxiliar|assistente/.test(cg) ? 'aux' : '';
    return { f, on: !!papel, papel: papel || 'analista', info: `cargo: ${f.cargo || '—'}` };
  });
  if (m.kind === 'pessoas') return membros.map(f => ({ f, on: !!m.todos || (m.nomes || []).some(n => mesmaPessoa(f, n)) || (!!m.cargoRe && m.cargoRe.test(f.cargo || '')),
    focal: !!m.focalRe && (m.focalRe.test(f.cargo || '') || (!!m.focalNome && mesmaPessoa(f, m.focalNome))), info: `cargo: ${f.cargo || '—'}` }));
  return [];
}
const payloadPlano = (p, extra) => ({ id: p.id, nome: p.nome, escopo: p.escopo, subsetor: p.subsetor, nivel: p.nivel, funcionario_id: p.funcionario_id, tipo_remuneracao: p.tipo_remuneracao, valor_remuneracao: p.valor_remuneracao,
  vigencia_inicio: p.vigencia_inicio, vigencia_fim: p.vigencia_fim, observacao: p.observacao, ...extra,
  indicadores: indsDe(p.id).map(i => ({ id: i.id, nome: i.nome, unidade: i.unidade, casas: i.casas, direcao: i.direcao, base: i.base, peso: i.peso, faixas: faixasDe(i.id).map(f => ({ limite: Number(f.limite), atingimento: Number(f.atingimento) })) })) });
/* metas já criadas deste modelo para pessoas que não estão mais na lista (saíram da liderança/equipe) */
const planosDeQuemSaiu = (m, cands) => { const pf = m.prefixos || (m.prefixo ? [m.prefixo] : []); return !pf.length ? [] : S.metaPlanos.filter(p => p.escopo === 'colaborador' && !p.vigencia_fim && pf.some(x => norm(p.nome).startsWith(norm(x))) && !cands.some(c => c.f.id === p.funcionario_id)); };
function abrirModelosMeta() {
  const subs = unicosOrg('subsetor'), nivs = unicosOrg('nivel'), est = new Map();
  const linhas = MODELOS_META.map(m => {
    const st = { on: true, sub: '', niv: '', cands: [], encerrar: true };
    st.sub = subs.find(x => m.alvo.sub.test(x) && !(m.alvo.exc && m.alvo.exc.test(x))) || '';
    st.niv = m.alvo.niv ? (nivs.find(x => norm(x) === norm(m.alvo.niv)) || '') : '';
    est.set(m.id, st);
    const lista = h('div', { class: 'hint', 'data-modelo-lista': m.id });
    const desenha = () => {
      st.cands = candidatosDe(m, st);
      const saiu = planosDeQuemSaiu(m, st.cands);
      subst(lista,
        st.cands.length ? h('ul', { class: 'lista-simples' }, st.cands.map(c => h('li', {},
          h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: c.on, onchange: e => { c.on = e.target.checked; } }), ` ${c.f.nome} `, h('small', { class: 'hint', text: `· ${c.info}` })),
          m.kind === 'estrat' ? h('select', { style: 'margin-left:10px', 'aria-label': 'Função de ' + c.f.nome, onchange: e => { c.papel = e.target.value; } }, [['aux', 'Auxiliar / assistente'], ['analista', 'Analista'], ['supervisor', 'Supervisor']].map(([v, t]) => h('option', { value: v, selected: c.papel === v }, t))) : null,
          m.focalRe ? h('label', { class: 'check', style: 'margin-left:14px' }, h('input', { type: 'checkbox', checked: !!c.focal, onchange: e => { c.focal = e.target.checked; } }), ' ponto focal') : null))) : h('p', { class: 'hint', text: m.kind === 'grupo' ? 'Vale para todas as pessoas do subsetor, conforme o cadastro.' : (st.sub && (!m.alvo.niv || st.niv) ? 'Ninguém encontrado neste grupo em Colaboradores e Organização.' : 'Escolha o subsetor e o nível.') }),
        saiu.length ? h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: true, onchange: e => { st.encerrar = e.target.checked; } }), ` Encerrar a meta (a partir deste mês) de quem saiu da lista: ${saiu.map(p => (S.funcionarios.find(f => f.id === p.funcionario_id) || {}).nome || p.nome).join(', ')}`) : null);
    };
    const sSub = h('select', { 'aria-label': 'Subsetor de ' + m.titulo, onchange: e => { st.sub = e.target.value; desenha(); } }, h('option', { value: '' }, 'Subsetor...'), subs.map(x => h('option', { value: x }, x))); sSub.value = st.sub;
    const sNiv = m.alvo.niv ? h('select', { 'aria-label': 'Nível de ' + m.titulo, onchange: e => { st.niv = e.target.value; desenha(); } }, h('option', { value: '' }, 'Todos os níveis'), nivs.map(x => h('option', { value: x }, x))) : null; if (sNiv) sNiv.value = st.niv;
    desenha();
    return h('div', { class: 'card panel', style: 'margin-bottom:10px', 'data-modelo-linha': m.id },
      h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: true, 'data-modelo': m.id, onchange: e => { st.on = e.target.checked; } }), h('strong', { text: ' ' + m.titulo })), h('p', { class: 'hint', text: m.desc }),
      h('div', { class: 'form-grid' }, h('div', { class: 'field' }, h('label', { text: m.kind === 'lideres' ? 'Equipe liderada (subsetor)' : 'Subsetor' }), sSub), sNiv ? h('div', { class: 'field' }, h('label', { text: 'Nível' }), sNiv) : null), lista);
  });
  const log = h('div', { class: 'hint', id: 'modelos-log' });
  const b = h('button', { class: 'btn primary', type: 'button', id: 'modelos-criar', onclick: async () => {
    b.disabled = true; const out = [];
    const existentes = new Set(S.metaPlanos.map(p => norm(p.nome)));
    for (const m of MODELOS_META) {
      const st = est.get(m.id); if (!st.on) continue;
      if (!st.sub || (m.alvo.niv && !st.niv)) { out.push(`⚠ ${m.titulo}: escolha o subsetor e o nível.`); continue; }
      const sel = st.cands.filter(c => c.on);
      st.cands.filter(c => m.kind === 'inad' && c.on && !cargoInad(c.f.cargo)).forEach(c => out.push(`⚠ ${c.f.nome}: cargo não reconhecido.`));
      const planos = m.planos({ subsetor: st.sub, nivel: st.niv || null }, sel.filter(c => m.kind !== 'inad' || cargoInad(c.f.cargo)));
      for (const pl of planos) {
        if (existentes.has(norm(pl.nome))) { out.push(`= ${pl.nome}: já existia, mantida.`); continue; }
        try { await api.salvarMetaPlano(pl); existentes.add(norm(pl.nome)); out.push(`✓ ${pl.nome}`); }
        catch (e) { out.push(`✗ ${pl.nome}: ${erroAmigavel(e)}`); }
      }
      if (st.encerrar) for (const p of planosDeQuemSaiu(m, st.cands)) {
        try { await api.salvarMetaPlano(payloadPlano(p, { vigencia_fim: somaMes7(mesHoje(), -1) + '-01' })); out.push(`⏹ ${p.nome}: encerrada (vale até o mês passado; o histórico fica).`); }
        catch (e) { out.push(`✗ ${p.nome}: ${erroAmigavel(e)}`); }
      }
    }
    subst(log, h('ul', {}, out.map(t => h('li', { text: t }))));
    b.disabled = false; S.metas.aba = 'metas'; await refrescarV11();
  } }, 'Criar / atualizar metas selecionadas');
  const dlg = modal({ titulo: 'Carregar modelos de meta', largo: true, corpo: h('div', {}, h('p', { class: 'hint', text: 'As listas abaixo vêm da aba Colaboradores e Organização. Se a liderança ou a equipe mudar lá, rode de novo: a meta de quem passou a liderar é criada e a de quem saiu é encerrada. Metas com o mesmo nome não são duplicadas.' }), linhas, log),
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Fechar'), b] });
}

/* ---- Simulador ---- */
function painelSimulador() {
  const m = S.metas, planos = S.metaPlanos.slice().sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  if (!planos.length) return h('div', { class: 'empty', text: 'Não há metas para simular.' });
  if (!planos.some(p => String(p.id) === String(m.plano))) m.plano = String(planos[0].id);
  const p = planos.find(x => String(x.id) === String(m.plano)), inds = indsDe(p.id), vals = new Map();
  const sel = h('select', { id: 'sim-plano', onchange: e => { m.plano = e.target.value; atualizarMetas(true); } }, planos.map(x => h('option', { value: String(x.id) }, `${x.nome} · ${alvoPlano(x)}`))); sel.value = String(p.id);
  const saida = h('div', { class: 'sim-saida', id: 'sim-saida' });
  const recalc = () => {
    const c = calcular(p, ind => { const n = parseValor(ind.unidade, vals.get(ind.id)); return n == null || Number.isNaN(n) ? null : n; });
    subst(saida, h('div', { class: 'mm-total' }, h('strong', { id: 'sim-valor', text: c.vazio ? '—' : fmtTotal(p, c.total) }), h('small', { text: c.vazio ? 'Preencha os indicadores para calcular' : `${numBr(c.pct, 1)}% da meta${c.pend ? ' (indicadores em branco contam como 0%)' : ''}` })), c.vazio ? null : tabelaDetalhe(c));
  };
  const campos = inds.map(ind => h('div', { class: 'field' }, h('label', { for: 'sim-i' + ind.id, text: `${ind.nome} (${pesoTxt(ind)})` }),
    h('input', { id: 'sim-i' + ind.id, type: 'text', inputmode: 'decimal', autocomplete: 'off', placeholder: ind.unidade === 'tempo' ? 'ex.: 00:02:30' : ind.unidade === 'percentual' ? 'ex.: 92' : 'ex.: 4,5', oninput: e => { vals.set(ind.id, e.target.value); recalc(); } }),
    h('small', { class: 'hint', text: `${nomeUnidade(ind.unidade)} · ${ind.direcao === 'menor' ? 'menor é melhor' : 'maior é melhor'}` })));
  recalc();
  return h('div', { class: 'card panel' }, h('p', { class: 'hint', text: 'Simule quanto a meta pagaria para valores que ainda não aconteceram. Nada do que você digitar aqui é salvo.' }),
    h('div', { class: 'field', style: 'max-width:560px;margin-bottom:12px' }, h('label', { for: 'sim-plano', text: 'Meta' }), sel),
    h('div', { class: 'form-grid' }, campos), saida);
}

/* ---- Formulário da meta (administrador; com perfil vinculado, só meta individual do time vinculado) ---- */
function abrirFormMeta(p = null, copia = false) {
  const novoInd = () => ({ id: null, nome: '', unidade: 'numero', casas: 1, direcao: 'maior', base: 'proprio', peso: '', faixasTxt: '' });
  const inds0 = p ? indsDe(p.id) : [];
  const soVinc = !ehAdmin();
  const st = { id: p && !copia ? p.id : null, nome: p ? (copia ? `${p.nome} (cópia)` : p.nome) : '', escopo: p ? p.escopo : (soVinc ? 'colaborador' : 'subsetor'), subsetor: (p && p.subsetor) || '', nivel: (p && p.nivel) || '', funcionario_id: (p && p.funcionario_id) || '',
    tipo_remuneracao: p ? p.tipo_remuneracao : 'valor', valor_remuneracao: p ? String(p.valor_remuneracao).replace('.', ',') : '', vigencia_inicio: (p && p.vigencia_inicio) || '', vigencia_fim: (p && p.vigencia_fim) || '', observacao: (p && p.observacao) || '',
    indicadores: inds0.length ? inds0.map(i => ({ id: copia ? null : i.id, nome: i.nome, unidade: i.unidade, casas: i.casas, direcao: i.direcao, base: i.base, peso: String(i.peso).replace('.', ','),
      faixasTxt: faixasDe(i.id).map(f => `${fmtEntrada(i.unidade, i.casas, f.limite)} = ${numBr(f.atingimento)}`).join('\n') })) : [novoInd()] };
  const subs = [...new Set(S.funcionarios.map(f => f.subsetor).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR')), niveis = unicosOrg('nivel');
  const inp = (id, k, extra = {}) => h('input', { id, type: 'text', autocomplete: 'off', value: st[k], oninput: e => { st[k] = e.target.value; }, ...extra });
  const sel = (id, k, ops, extra = {}) => { const s = h('select', { id, onchange: e => { st[k] = e.target.value; if (extra.refaz) extra.refaz(); } }, ops.map(([v, t]) => h('option', { value: v }, t))); s.value = st[k]; return s; };
  const boxSub = h('div', { class: 'form-grid', id: 'mf-box-sub' }), boxCol = h('div', { class: 'field', id: 'mf-box-col' });
  const refazEscopo = () => { boxSub.classList.toggle('hidden', st.escopo !== 'subsetor'); boxCol.classList.toggle('hidden', st.escopo !== 'colaborador'); };
  subst(boxSub, h('div', { class: 'field' }, h('label', { for: 'mf-subsetor', text: 'Subsetor' }), sel('mf-subsetor', 'subsetor', [['', 'Selecione...'], ...subs.map(x => [x, x])])),
    h('div', { class: 'field' }, h('label', { for: 'mf-nivel', text: 'Nível de atuação (opcional)' }), sel('mf-nivel', 'nivel', [['', 'Todos os níveis'], ...niveis.map(x => [x, x])])));
  subst(boxCol, h('label', { for: 'mf-colab', text: 'Colaborador' }), sel('mf-colab', 'funcionario_id', [['', 'Selecione...'], ...(soVinc ? pessoasVinculadas() : pessoas().sort(byNome)).map(f => [String(f.id), `${f.nome}${f.subsetor ? ' · ' + f.subsetor : ''}`])]),
    h('small', { class: 'hint', text: 'A meta individual vale no lugar da meta do subsetor para esta pessoa.' }));
  const caixaInds = h('div', { id: 'mf-inds' }), somaEl = h('div', { class: 'mf-soma', id: 'mf-soma' });
  const somaPesos = () => st.indicadores.reduce((s, i) => { const n = parseValor('numero', i.peso); return s + (Number.isFinite(n) ? n : 0); }, 0);
  const refazSoma = () => { const s = somaPesos(), okk = Math.abs(s - 100) < 0.01; somaEl.textContent = `Soma dos pesos: ${numBr(s, 2)}% ${okk ? '✓' : '(precisa fechar em 100%)'}`; somaEl.className = 'mf-soma ' + (okk ? 'ok' : 'erro'); };
  function blocoInd(ind, i) {
    const f = (id, rot, el, extra = '') => h('div', { class: 'field ' + extra }, h('label', { for: id, text: rot }), el);
    const nome = h('input', { id: `mi-nome-${i}`, type: 'text', maxlength: '80', value: ind.nome, placeholder: 'Ex.: CSAT', oninput: e => { ind.nome = e.target.value; } });
    const peso = h('input', { id: `mi-peso-${i}`, type: 'text', inputmode: 'decimal', value: ind.peso, placeholder: 'Ex.: 30', oninput: e => { ind.peso = e.target.value; refazSoma(); } });
    const un = h('select', { id: `mi-un-${i}`, onchange: e => { ind.unidade = e.target.value; ajuda.textContent = textoAjuda(); } }, UNIDADES.map(([v, t]) => h('option', { value: v }, t))); un.value = ind.unidade;
    const casas = h('select', { id: `mi-casas-${i}`, onchange: e => { ind.casas = Number(e.target.value); } }, [0, 1, 2, 3].map(n => h('option', { value: n }, `${n} ${n === 1 ? 'casa decimal' : 'casas decimais'}`))); casas.value = String(ind.casas);
    const dir = h('select', { id: `mi-dir-${i}`, onchange: e => { ind.direcao = e.target.value; ajuda.textContent = textoAjuda(); } }, h('option', { value: 'maior' }, 'Maior é melhor (ex.: CSAT)'), h('option', { value: 'menor' }, 'Menor é melhor (ex.: SLA, TMA)')); dir.value = ind.direcao;
    const base = h('select', { id: `mi-base-${i}`, onchange: e => { ind.base = e.target.value; } }, h('option', { value: 'proprio' }, 'Resultado digitado por colaborador'), h('option', { value: 'media_time' }, 'Média dos liderados (automático)')); base.value = ind.base;
    const textoAjuda = () => `Uma faixa por linha, no formato  valor = % de atingimento  (ex.: ${ind.unidade === 'tempo' ? '00:02:00 = 100' : '4,1 = 10'}). ${ind.direcao === 'menor' ? 'Menor é melhor: o colaborador atinge a faixa de menor valor que cobre o seu resultado (ex.: 20 = 100 vale para quem fez até 20).' : 'Maior é melhor: vale a maior faixa que o resultado alcança (ex.: 4,2 = 20 vale para quem fez 4,2 ou mais).'} ${ind.unidade === 'tempo' ? 'Tempo em segundos (ou 2:30).' : ''}`;
    const ajuda = h('small', { class: 'hint', text: textoAjuda() });
    const fx = h('textarea', { id: `mi-faixas-${i}`, rows: '6', placeholder: ind.unidade === 'tempo' ? '00:00:20 = 100\n00:00:30 = 70\n00:00:45 = 40' : '4,1 = 10\n4,2 = 20\n4,3 = 40', oninput: e => { ind.faixasTxt = e.target.value; } }); fx.value = ind.faixasTxt;
    return h('fieldset', { class: 'mf-ind', 'data-ind': i }, h('legend', { text: `Indicador ${i + 1}` }),
      h('div', { class: 'form-grid' }, f(`mi-nome-${i}`, 'Nome do indicador', nome), f(`mi-peso-${i}`, 'Peso dentro da meta (%)', peso), f(`mi-un-${i}`, 'Tipo de valor', un), f(`mi-casas-${i}`, 'Casas decimais', casas), f(`mi-dir-${i}`, 'Qual resultado é melhor', dir), f(`mi-base-${i}`, 'De onde vem o resultado', base)),
      h('div', { class: 'field', style: 'margin-top:10px' }, h('label', { for: `mi-faixas-${i}`, text: 'Níveis de atingimento' }), fx, ajuda),
      st.indicadores.length > 1 ? h('button', { class: 'btn sm danger', type: 'button', 'data-acao': 'remover-ind', onclick: () => { st.indicadores.splice(i, 1); desenharInds(); } }, 'Remover indicador') : null);
  }
  function desenharInds() { subst(caixaInds, st.indicadores.map(blocoInd)); refazSoma(); }
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const form = h('form', { id: 'form-meta', novalidate: true, onsubmit: async ev => {
    ev.preventDefault(); erro.classList.add('hidden');
    const falhas = [], vRem = parseValor('numero', st.valor_remuneracao);
    if (!st.nome.trim()) falhas.push('informe o nome da meta');
    if (st.escopo === 'subsetor' && !st.subsetor) falhas.push('escolha o subsetor');
    if (st.escopo === 'colaborador' && !st.funcionario_id) falhas.push('escolha o colaborador');
    if (vRem == null || !Number.isFinite(vRem) || vRem < 0) falhas.push('informe o valor da remuneração pela meta');
    if (st.vigencia_inicio && st.vigencia_fim && st.vigencia_fim < st.vigencia_inicio) falhas.push('a vigência final não pode ser anterior à inicial');
    const inds = [];
    st.indicadores.forEach((ind, i) => {
      const rot = ind.nome.trim() ? `indicador "${ind.nome.trim()}"` : `indicador ${i + 1}`, peso = parseValor('numero', ind.peso);
      if (!ind.nome.trim()) falhas.push(`${rot}: informe o nome`);
      if (peso == null || !Number.isFinite(peso) || peso < 0 || peso > 100) falhas.push(`${rot}: peso entre 0 e 100`);
      const faixas = [];
      String(ind.faixasTxt || '').split('\n').map(l => l.trim()).filter(Boolean).forEach(l => {
        const m = /^(.+?)\s*(?:=|:|;|→|->)\s*([\d.,]+)\s*%?$/.exec(l); const lim = m ? parseValor(ind.unidade, m[1]) : NaN, at = m ? parseValor('numero', m[2]) : NaN;
        if (!m || lim == null || !Number.isFinite(lim) || !Number.isFinite(at) || at < 0 || at > 200) falhas.push(`${rot}: faixa inválida "${l}"`); else faixas.push({ limite: lim, atingimento: at });
      });
      if (!faixas.length) falhas.push(`${rot}: informe ao menos uma faixa de atingimento`);
      inds.push({ id: ind.id, nome: ind.nome.trim(), unidade: ind.unidade, casas: ind.casas, direcao: ind.direcao, base: ind.base, peso, faixas });
    });
    if (Math.abs(somaPesos() - 100) >= 0.01) falhas.push('a soma dos pesos precisa ser 100%');
    if (falhas.length) { erro.textContent = 'Verifique: ' + falhas.join('; ') + '.'; erro.classList.remove('hidden'); return; }
    const d = { id: st.id, nome: st.nome.trim(), escopo: st.escopo, subsetor: st.escopo === 'subsetor' ? st.subsetor : null, nivel: st.escopo === 'subsetor' ? (st.nivel || null) : null, funcionario_id: st.escopo === 'colaborador' ? Number(st.funcionario_id) : null,
      tipo_remuneracao: st.tipo_remuneracao, valor_remuneracao: vRem, vigencia_inicio: st.vigencia_inicio || null, vigencia_fim: st.vigencia_fim || null, observacao: st.observacao.trim() || null, indicadores: inds };
    const b = $('#mf-salvar'); b.disabled = true;
    const ok = await acao(() => soVinc ? api.salvarMetaVinculada(d) : api.salvarMetaPlano(d), 'Meta salva.');
    if (!ok) { b.disabled = false; return; }
    dlg.close(); S.metas.aba = 'metas'; await refrescarV11();
  } },
    h('div', { class: 'form-grid' },
      h('div', { class: 'field span-all' }, h('label', { for: 'mf-nome', text: 'Nome da meta' }), inp('mf-nome', 'nome', { maxlength: '120', placeholder: 'Ex.: Meta Atendimento N1' })),
      h('div', { class: 'field' }, h('label', { for: 'mf-escopo', text: 'A meta vale para' }), sel('mf-escopo', 'escopo', [...(soVinc ? [] : [['subsetor', 'Um subsetor (todo o time)']]), ['colaborador', 'Um colaborador específico']], { refaz: refazEscopo }))),
    boxSub, boxCol,
    h('fieldset', { class: 'mf-ind' }, h('legend', { text: 'Remuneração pela meta' }), h('div', { class: 'form-grid' },
      h('div', { class: 'field' }, h('label', { for: 'mf-tipo', text: 'Forma de pagamento' }), sel('mf-tipo', 'tipo_remuneracao', [['valor', 'Valor fixo (R$)'], ['percentual', 'Percentual do salário (%)']])),
      h('div', { class: 'field' }, h('label', { for: 'mf-valor', text: 'Valor da remuneração pela meta' }), inp('mf-valor', 'valor_remuneracao', { inputmode: 'decimal', placeholder: 'Ex.: 500 ou 20' })),
      h('div', { class: 'field' }, h('label', { for: 'mf-vi', text: 'Vigência: a partir de (opcional)' }), inp('mf-vi', 'vigencia_inicio', { type: 'date' })),
      h('div', { class: 'field' }, h('label', { for: 'mf-vf', text: 'Vigência: até (opcional)' }), inp('mf-vf', 'vigencia_fim', { type: 'date' }))),
      h('small', { class: 'hint', text: 'O site não guarda salários: para metas em % do salário, o resultado é mostrado como percentual do salário (ex.: 18,8% do salário).' })),
    h('h3', { style: 'margin:16px 0 8px', text: 'Indicadores da meta' }), caixaInds, somaEl,
    h('div', { style: 'margin:8px 0' }, h('button', { class: 'btn', type: 'button', id: 'mf-add-ind', onclick: () => { st.indicadores.push(novoInd()); desenharInds(); } }, '+ Incluir indicador')),
    h('div', { class: 'field' }, h('label', { for: 'mf-obs', text: 'Observação (opcional)' }), inp('mf-obs', 'observacao', { maxlength: '300' })), erro);
  refazEscopo(); desenharInds();
  const dlg = modal({ titulo: st.id ? 'Editar meta' : copia ? 'Duplicar meta' : 'Nova meta', corpo: form, largo: true,
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', id: 'mf-salvar', type: 'submit', form: 'form-meta' }, 'Salvar meta')] });
}

/* ================= FITO RESPONDE (wiki de atendimento) =================
   O conteúdo fica só no banco (tabela fito_itens): o repositório é público.
   tipo 'pergunta': titulo = pergunta, resposta, orientacao (mensagem pronta para o associado)
   tipo 'status':   titulo = status do associado, grupo = etapa, resposta = tratativa */
const FITO_STATUS = [
  ['Início do cadastro', ['Acompanhamento GD', 'Aguardando Contato de Onboarding', 'Em Validação - Reenviar Documento', 'Aguardando Assinatura do Contrato', 'Aguardando Usina', 'Aguardando Confirmação para Iniciar Troca', 'UC NÃO ELEGÍVEL']],
  ['Troca de titularidade', ['Troca de Titularidade: Apto a Iniciar', 'Troca de Titularidade: Solicitada', 'Troca de Titularidade: Pendente de Retorno', 'Troca de Titularidade: Concluída', 'Troca de Titularidade: Impedida']],
  ['Pós-adesão e encerramento', ['Injetando Energia', 'Em Devolução: A Iniciar', 'Em Devolução: Solicitada', 'Em Devolução: Impedida pela Concessionária', 'Contrato Encerrado']]
];
const FITO_CHIPS = ['pendência', 'GD', 'assinatura', 'fatura', 'documento', 'troca de titularidade', 'impedida', 'encerrado', 'app'];
const fitoEstado = { modo: 'palavra', busca: '', sel: null, status: '', nome: '', uc: '', endereco: '' };
/* a busca por palavra-chave junta as perguntas e, depois delas, as tratativas de status (como no modelo) */
const fitoBase = () => { const l = S.fito || []; return [...l.filter(x => x.tipo === 'pergunta'), ...l.filter(x => x.tipo === 'status')]; };
/* os status do modelo aparecem mesmo sem tratativa cadastrada; status novos vindos da planilha entram no grupo deles */
function fitoGrupos() {
  const itens = (S.fito || []).filter(x => x.tipo === 'status'), por = new Map(itens.map(x => [norm(x.titulo), x])), usados = new Set();
  const grupos = FITO_STATUS.map(([g, lista]) => [g, lista.map(t => { usados.add(norm(t)); return por.get(norm(t)) || { tipo: 'status', grupo: g, titulo: t, resposta: '' }; })]);
  itens.filter(x => !usados.has(norm(x.titulo))).forEach(x => { const g = x.grupo || 'Outros'; let alvo = grupos.find(y => norm(y[0]) === norm(g)); if (!alvo) { alvo = [g, []]; grupos.push(alvo); } alvo[1].push(x); });
  return grupos;
}
/* todas as palavras precisam aparecer; o que casa na pergunta vem primeiro */
function fitoBuscar(termo) {
  const ts = norm(termo).split(/\s+/).filter(Boolean), lista = fitoBase();
  if (!ts.length) return lista;
  const pontos = x => { const q = norm(x.titulo), tudo = q + ' ' + norm(x.resposta || '') + ' ' + norm(x.orientacao || ''); return ts.every(t => tudo.includes(t)) ? 1 + ts.filter(t => q.includes(t)).length : 0; };
  return lista.map(x => [pontos(x), x]).filter(a => a[0]).sort((a, b) => b[0] - a[0]).map(a => a[1]);
}
/* troca os campos [nome do titular], [número da UC], [endereço]... pelo que foi digitado; os demais ficam para completar à mão */
function fitoPersonalizar(txt) {
  const e = fitoEstado, eu = String((S.perfil && S.perfil.nome) || '').trim().split(/\s+/)[0];
  const campos = { 'nome': e.nome, 'nome do titular': e.nome, 'nome do associado': e.nome, 'uc': e.uc, 'numero da uc': e.uc, 'endereco': e.endereco, 'nome da colaboradora': eu, 'nome do colaborador': eu };
  return String(txt || '').replace(/\[\s*([^\][]{1,40}?)\s*\]|\{\s*([^{}]{1,40}?)\s*\}/g, (m, a, b) => String(campos[norm(a || b)] || '').trim() || m);
}
async function fitoCopiar(txt) {
  try { await navigator.clipboard.writeText(txt); toast('Orientação copiada.'); } catch { prompt('Copie o texto:', txt); }
}
const fitoAcoes = x => !x.id || !(pode('fito.editar') || pode('fito.excluir')) ? null : h('div', { class: 'acoes' },
  !pode('fito.editar') ? null : h('button', { class: 'btn sm', type: 'button', 'data-acao': 'fito-editar', onclick: () => abrirFitoForm(x) }, 'Editar'),
  !pode('fito.excluir') ? null : h('button', { class: 'btn sm danger', type: 'button', 'data-acao': 'fito-excluir', onclick: async () => {
    if (!confirm(`Excluir "${x.titulo}"? Não é possível desfazer.`)) return;
    if (await acao(() => api.excluirFito(x.id), 'Item excluído.')) { fitoEstado.sel = null; await fitoRecarregar(); }
  } }, 'Excluir'));
async function fitoRecarregar() { try { await recarregar(); } catch (e) { toast(erroAmigavel(e), true); return; } render(); }

function viewFito() {
  const e = fitoEstado, corpo = h('div', { id: 'fito-corpo' });
  const aba = (id, rot) => h('button', { class: 'subtab', type: 'button', id: 'fito-m-' + id, 'aria-selected': String(e.modo === id), onclick: () => { e.modo = id; render(); } }, rot);
  if (e.modo === 'status') fitoDesenharStatus(corpo); else fitoMontarBusca(corpo);
  return h('div', { id: 'fito' },
    h('div', { class: 'page-head' }, h('div', {}, h('small', { class: 'fito-kicker', text: 'FIT ENERGIA · ATIVAÇÃO E SUCESSO DO CLIENTE' }), h('h1', { text: 'Fito Responde' }),
      h('p', { text: 'Digite uma palavra-chave e veja a pergunta, a resposta e a orientação pronta para enviar ao associado.' })),
      pode('fito.criar') ? h('div', { class: 'head-acoes' },
        ehAdmin() ? h('button', { class: 'btn', type: 'button', id: 'fito-importar', onclick: abrirFitoImportar }, 'Importar planilha') : null,
        h('button', { class: 'btn primary', type: 'button', id: 'fito-novo', onclick: () => abrirFitoForm({ tipo: e.modo === 'status' ? 'status' : 'pergunta' }) }, e.modo === 'status' ? '+ Nova tratativa' : '+ Nova pergunta')) : null),
    S.fitoIndisponivel ? h('div', { class: 'err', style: 'margin-bottom:12px', text: 'O banco de dados ainda não tem a tabela desta aba. Rode o arquivo supabase/atualizacao_18_vinculos_cafe_fito.sql no Supabase e recarregue a página.' }) : null,
    h('div', { class: 'subtabs', role: 'group', 'aria-label': 'Forma de busca' }, aba('palavra', 'Buscar por palavra-chave'), aba('status', 'Status do associado')),
    corpo);
}
function fitoMontarBusca(corpo) {
  const e = fitoEstado, lista = h('div', { class: 'fito-lista card', id: 'fito-lista' }), detalhe = h('div', { class: 'fito-detalhe', id: 'fito-detalhe' }), conta = h('div', { class: 'fito-conta' });
  const desenharDetalhe = () => {
    const x = fitoBase().find(y => y.id === e.sel);
    if (!x) { subst(detalhe, h('div', { class: 'empty', text: fitoBase().length ? 'Nenhuma pergunta selecionada.' : ehAdmin() ? 'A base ainda está vazia. Use "Importar planilha" ou "+ Nova pergunta".' : 'A base ainda está vazia.' })); return; }
    const orient = fitoPersonalizar(x.orientacao), st = x.tipo === 'status';
    subst(detalhe,
      h('div', { class: 'fito-escuro' }, h('small', { text: st ? 'STATUS DO ASSOCIADO' : 'PERGUNTA' }), h('h2', { text: x.titulo })),
      h('div', { class: 'card panel' }, h('small', { class: 'fito-kicker', text: st ? 'TRATATIVA A REALIZAR' : 'RESPOSTA' }), h('p', { class: 'fito-texto', text: x.resposta || '—' })),
      x.orientacao ? h('div', { class: 'card panel fito-orient' }, h('small', { class: 'fito-kicker', text: 'ORIENTAÇÃO AO ASSOCIADO' }), h('p', { class: 'fito-texto', id: 'fito-orientacao', text: orient }),
        h('button', { class: 'btn ok', type: 'button', id: 'fito-copiar', onclick: () => fitoCopiar(orient) }, 'Copiar orientação')) : null,
      fitoAcoes(x));
  };
  const desenharLista = () => {
    const r = fitoBuscar(e.busca);
    if (!r.some(x => x.id === e.sel)) e.sel = r.length ? r[0].id : null;
    conta.textContent = `${r.length} ${r.length === 1 ? 'ITEM' : 'ITENS'}`;
    subst(lista, r.length ? r.map(x => h('button', { type: 'button', class: 'fito-item', 'data-id': x.id, 'aria-pressed': String(x.id === e.sel), onclick: () => { e.sel = x.id; lista.querySelectorAll('.fito-item').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.id) === x.id))); desenharDetalhe(); } },
      h('strong', { text: x.titulo }), h('span', { text: x.resposta || '' }))) : h('div', { class: 'hint', style: 'padding:14px', text: e.busca ? 'Nada encontrado. Tente outra palavra.' : 'Sem perguntas cadastradas.' }));
    desenharDetalhe();
  };
  const busca = h('input', { type: 'search', id: 'fito-busca', value: e.busca, autocomplete: 'off', placeholder: 'Ex.: fatura, GD, assinatura, impedida, documento…', 'aria-label': 'Buscar por palavra-chave', oninput: ev => { e.busca = ev.target.value; desenharLista(); } });
  const campo = (k, rot) => h('div', { class: 'field' }, h('label', { for: 'fito-' + k, text: rot }), h('input', { type: 'text', id: 'fito-' + k, value: e[k], autocomplete: 'off', oninput: ev => { e[k] = ev.target.value; desenharDetalhe(); } }));
  subst(corpo,
    h('div', { class: 'card panel' },
      h('div', { class: 'fito-busca' }, busca, h('button', { class: 'btn', type: 'button', onclick: () => { e.busca = ''; busca.value = ''; desenharLista(); busca.focus(); } }, 'Limpar')),
      h('div', { class: 'fito-chips' }, FITO_CHIPS.map(c => h('button', { type: 'button', class: 'fito-chip', onclick: () => { e.busca = c; busca.value = c; desenharLista(); } }, c))),
      h('details', {}, h('summary', { text: 'Personalizar orientação (nome, UC, endereço…)' }),
        h('div', { class: 'form-grid', style: 'margin-top:10px' }, campo('nome', 'Nome do associado'), campo('uc', 'UC'), campo('endereco', 'Endereço')),
        h('small', { class: 'hint', text: 'Substitui [nome do titular], [número da UC] e [endereço] na orientação. Outros campos entre colchetes devem ser completados à mão. Nada disso é salvo.' }))),
    conta, h('div', { class: 'fito-colunas' }, lista, detalhe));
  desenharLista();
}
function fitoDesenharStatus(corpo) {
  const e = fitoEstado, grupos = fitoGrupos(), todos = grupos.flatMap(g => g[1]), atual = todos.find(x => norm(x.titulo) === norm(e.status));
  const escolher = t => { e.status = t; fitoDesenharStatus(corpo); };
  const sel = h('select', { id: 'fito-status', onchange: ev => escolher(ev.target.value) }, h('option', { value: '' }, 'Selecione...'), grupos.map(([g, l]) => h('optgroup', { label: g }, l.map(x => h('option', { value: x.titulo }, x.titulo)))));
  sel.value = atual ? atual.titulo : '';
  subst(corpo,
    h('div', { class: 'card panel' }, h('div', { class: 'field' }, h('label', { for: 'fito-status', text: 'Qual é o status atual do associado?' }), sel),
      grupos.map(([g, l]) => h('div', { class: 'fito-grupo' }, h('small', { class: 'fito-kicker', text: g.toUpperCase() }),
        h('div', { class: 'fito-chips' }, l.map(x => h('button', { type: 'button', class: 'fito-chip', 'aria-pressed': String(!!atual && atual.titulo === x.titulo), onclick: () => escolher(x.titulo) }, x.titulo)))))),
    atual ? h('div', { class: 'fito-detalhe' },
      h('div', { class: 'fito-escuro' }, h('small', { text: 'STATUS ATUAL' }), h('h2', { text: atual.titulo })),
      h('div', { class: 'card panel fito-orient' }, h('small', { class: 'fito-kicker', text: 'TRATATIVA A REALIZAR' }), h('p', { class: 'fito-texto', id: 'fito-tratativa', text: atual.resposta || 'Tratativa ainda não cadastrada.' }),
        atual.resposta ? h('button', { class: 'btn ok', type: 'button', onclick: () => fitoCopiar(atual.resposta) }, 'Copiar tratativa') : null),
      atual.id ? fitoAcoes(atual) : pode('fito.criar') ? h('button', { class: 'btn', type: 'button', onclick: () => abrirFitoForm({ tipo: 'status', titulo: atual.titulo, grupo: atual.grupo }) }, 'Cadastrar tratativa') : null)
      : h('div', { class: 'empty', text: 'Selecione um status acima para ver a tratativa que deve ser feita.' }));
}
function abrirFitoForm(x) {
  const st = x.tipo === 'status';
  const area = (id, val, rows) => { const t = h('textarea', { id, rows: String(rows), maxlength: '20000' }); t.value = val || ''; return t; };
  const campo = (rot, el) => h('div', { class: 'field', style: 'margin-bottom:10px' }, h('label', { for: el.id, text: rot }), el);
  const tit = h('input', { id: 'fi-titulo', type: 'text', maxlength: '500', value: x.titulo || '' });
  const grupo = h('input', { id: 'fi-grupo', type: 'text', maxlength: '80', value: x.grupo || '', list: 'dl-fito-g' });
  const resp = area('fi-resposta', x.resposta, 6), orient = area('fi-orient', x.orientacao, 6);
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const form = h('form', { id: 'form-fito', novalidate: true, onsubmit: async ev => {
    ev.preventDefault();
    if (!tit.value.trim() || !resp.value.trim()) { erro.textContent = st ? 'Informe o status e a tratativa.' : 'Informe a pergunta e a resposta.'; erro.classList.remove('hidden'); return; }
    const item = { id: x.id || null, tipo: x.tipo, grupo: st ? (grupo.value.trim() || null) : null, titulo: tit.value.trim(), resposta: resp.value.trim(), orientacao: st ? null : (orient.value.trim() || null),
      ordem: x.ordem != null ? x.ordem : (S.fito || []).reduce((m, y) => Math.max(m, y.ordem || 0), 0) + 1 };
    if (await acao(() => api.salvarFito([item], []), 'Salvo.')) { dlg.close(); if (st) fitoEstado.status = item.titulo; await fitoRecarregar(); }
  } },
    campo(st ? 'Status do associado' : 'Pergunta', tit), st ? campo('Etapa (grupo)', grupo) : null,
    campo(st ? 'Tratativa a realizar' : 'Resposta', resp), st ? null : campo('Orientação ao associado (mensagem pronta)', orient),
    h('datalist', { id: 'dl-fito-g' }, FITO_STATUS.map(g => h('option', { value: g[0] }))), erro);
  const dlg = modal({ titulo: x.id ? 'Editar item' : st ? 'Nova tratativa' : 'Nova pergunta', corpo: form, largo: true,
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', type: 'submit', form: 'form-fito' }, 'Salvar')] });
}
/* Importação: cada aba da planilha é lida pelo cabeçalho.
   Perguntas: "Pergunta", "Resposta", "Orientação" (opcional). Status: "Status", "Tratativa", "Etapa" (opcional). */
function fitoLerLinhas(linhas) {
  const out = [];
  const iCab = linhas.slice(0, 15).findIndex(l => { const c = l.map(v => norm(v)); return (c.some(v => v.startsWith('pergunta')) && c.some(v => v.startsWith('resposta'))) || (c.some(v => v.startsWith('status')) && c.some(v => v.startsWith('tratativa'))); });
  if (iCab < 0) return out;
  const cab = linhas[iCab].map(v => norm(v)), col = (...ns) => cab.findIndex(v => ns.some(n => v.startsWith(n)));
  const ehSt = col('tratativa') >= 0 && col('status') >= 0;
  const iT = ehSt ? col('status') : col('pergunta'), iR = ehSt ? col('tratativa') : col('resposta'), iO = ehSt ? -1 : col('orientacao'), iG = ehSt ? col('etapa', 'grupo') : -1;
  linhas.slice(iCab + 1).forEach(l => {
    const v = i => i < 0 ? '' : String(l[i] == null ? '' : l[i]).trim();
    if (v(iT) && v(iR)) out.push({ tipo: ehSt ? 'status' : 'pergunta', grupo: v(iG) || null, titulo: v(iT), resposta: v(iR), orientacao: v(iO) || null });
  });
  return out;
}
function abrirFitoImportar() {
  let itens = [];
  const resumo = h('div', { class: 'hint', id: 'fi-resumo' }), erro = h('div', { class: 'err hidden', role: 'alert' });
  const subst_ = h('input', { type: 'checkbox', id: 'fi-substituir', checked: true });
  const arq = h('input', { type: 'file', id: 'fi-arquivo', accept: '.xlsx,.xls,.csv', onchange: async ev => {
    itens = []; erro.classList.add('hidden'); resumo.textContent = 'Lendo...'; salvar.disabled = true;
    const f = ev.target.files[0]; if (!f) { resumo.textContent = ''; return; }
    try {
      const X = await carregarXlsx(), wb = X.read(await f.arrayBuffer(), { type: 'array' });
      wb.SheetNames.forEach(n => itens.push(...fitoLerLinhas(X.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: '' }))));
    } catch (e) { resumo.textContent = ''; erro.textContent = 'Não foi possível ler o arquivo: ' + erroAmigavel(e); erro.classList.remove('hidden'); return; }
    const np = itens.filter(x => x.tipo === 'pergunta').length, ns = itens.length - np;
    resumo.textContent = itens.length ? `Encontrado: ${plural(np, 'pergunta', 'perguntas')} e ${plural(ns, 'tratativa de status', 'tratativas de status')}.` : 'Nenhuma linha reconhecida. Confira os nomes das colunas.';
    salvar.disabled = !itens.length;
  } });
  const salvar = h('button', { class: 'btn primary', type: 'button', id: 'fi-salvar', disabled: true, onclick: async () => {
    const tipos = subst_.checked ? [...new Set(itens.map(x => x.tipo))] : [];
    const base = subst_.checked ? 0 : (S.fito || []).reduce((m, y) => Math.max(m, y.ordem || 0), 0);
    salvar.disabled = true;
    if (await acao(() => api.salvarFito(itens.map((x, i) => ({ ...x, id: null, ordem: base + i + 1 })), tipos), 'Conteúdo importado.')) { dlg.close(); fitoEstado.sel = null; await fitoRecarregar(); } else salvar.disabled = false;
  } }, 'Importar');
  const dlg = modal({ titulo: 'Importar planilha para o Fito Responde', corpo: h('div', {},
    h('p', { class: 'hint', text: 'Perguntas: colunas "Pergunta", "Resposta" e "Orientação". Tratativas: colunas "Status" e "Tratativa" (e "Etapa", se quiser). Todas as abas da planilha são lidas.' }),
    h('div', { class: 'field' }, h('label', { for: 'fi-arquivo', text: 'Arquivo (.xlsx ou .csv)' }), arq), resumo,
    h('label', { class: 'check', style: 'margin-top:10px' }, subst_, h('span', { text: 'Substituir o conteúdo atual (só do tipo presente no arquivo)' })), erro),
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), salvar] });
}

/* ================= ADMINISTRAÇÃO: códigos de primeiro acesso em lote e envio pelo Teams ================= */
function rotuloLoteBtn() {
  const n = S.selLote.size, env = $('#lote-enviar'), envia = !env || env.checked;
  return n ? `${envia ? 'Enviar código pelo Teams' : 'Gerar código'} para ${plural(n, 'pessoa', 'pessoas')}` : (envia ? 'Enviar códigos pelo Teams' : 'Gerar códigos');
}
function atualizarLoteBtn() {
  const n = S.selLote.size, b = $('#lote-gerar'), c = $('#lote-contagem');
  if (b) { b.disabled = n === 0; b.textContent = rotuloLoteBtn(); }
  if (c) c.textContent = n ? plural(n, 'pessoa selecionada', 'pessoas selecionadas') : 'Marque as pessoas na tabela abaixo.';
}
function painelLote() {
  const pendentes = S.perfis.filter(p => !p.user_id), enviar = h('input', { type: 'checkbox', id: 'lote-enviar', checked: true, onchange: atualizarLoteBtn });
  const res = S.loteResultado;
  const gerar = async () => {
    const ids = [...S.selLote]; if (!ids.length) return;
    const b = $('#lote-gerar'); if (b) b.disabled = true;
    let itens = [];
    const ok = await acao(async () => { itens = await api.convitesLote(ids, location.origin + location.pathname, enviar.checked); }, null);
    if (!ok) { atualizarLoteBtn(); return; }
    S.loteResultado = { itens, enviar: enviar.checked }; S.selLote.clear(); await recarregar(); desenharAdmin();
  };
  const box = res ? (() => {
    const novos = res.itens.filter(i => i.codigo), env = res.itens.filter(i => i.enviado).length, ja = res.itens.filter(i => i.ja_tem_acesso).length;
    const msgs = () => novos.map(i => mensagemConvite(i)).join('\n\n---\n\n');
    return h('div', { class: 'invite', id: 'lote-resultado' },
      h('strong', { text: `${plural(novos.length, 'código gerado', 'códigos gerados')}${res.enviar ? ` · ${plural(env, 'enviado pelo Teams', 'enviados pelo Teams')}` : ''}${ja ? ` · ${plural(ja, 'pessoa já tinha acesso', 'pessoas já tinham acesso')}` : ''}` }),
      res.enviar && novos.length > env ? h('div', { class: 'hint', id: 'lote-aviso-teams', text: 'Alguns códigos não foram enviados pelo Teams (o envio ainda não está ligado em Administração > Teams, ou falhou). Copie as mensagens abaixo e envie manualmente.' }) : null,
      h('div', { class: 'table-wrap', style: 'margin:8px 0' }, h('table', { class: 'mini-table' }, h('thead', {}, h('tr', {}, ['Nome', 'E-mail', 'Código', 'Situação'].map(c => h('th', { text: c })))),
        h('tbody', {}, res.itens.map(i => h('tr', {}, h('td', { text: i.nome }), h('td', { text: i.email }), h('td', {}, i.codigo ? h('code', { text: fmtCodigo(i.codigo) }) : '—'), h('td', { text: i.ja_tem_acesso ? 'Já tem acesso' : i.enviado ? 'Enviado pelo Teams' : 'Código gerado (copie e envie)' })))))),
      h('div', { class: 'acoes' }, novos.length ? h('button', { class: 'btn sm', type: 'button', id: 'lote-copiar', onclick: async () => { try { await navigator.clipboard.writeText(msgs()); toast('Mensagens copiadas.'); } catch { prompt('Copie as mensagens:', msgs()); } } }, 'Copiar todas as mensagens') : null,
        h('button', { class: 'btn sm', type: 'button', onclick: () => { S.loteResultado = null; desenharAdmin(); } }, 'Fechar'),
        h('span', { class: 'hint', text: 'Os códigos só aparecem aqui, uma vez. Cada um vale 7 dias e só pode ser usado uma vez. "Enviado" quer dizer que o Teams aceitou a mensagem; se alguém não receber, veja as últimas respostas em Administração > Teams.' })));
  })() : null;
  return h('div', { class: 'lote' },
    h('h3', { style: 'margin:6px 0 6px', text: 'Enviar código de primeiro acesso para várias pessoas' }),
    h('p', { class: 'hint', style: 'margin:0 0 8px', text: 'Marque as pessoas na tabela de acessos e envie os códigos de uma vez, pelo Teams. Quem já fez o primeiro acesso é ignorado. Cada envio gera um código novo.' }),
    h('div', { class: 'lote-barra' },
      h('button', { class: 'btn sm', type: 'button', id: 'lote-pendentes', onclick: () => { pendentes.forEach(p => S.selLote.add(p.id)); desenharAdmin(); } }, `Marcar quem ainda não acessou (${pendentes.length})`),
      h('button', { class: 'btn sm', type: 'button', id: 'lote-limpar', onclick: () => { S.selLote.clear(); desenharAdmin(); } }, 'Limpar seleção'),
      h('label', { class: 'check' }, enviar, 'Enviar pelo Teams'),
      h('button', { class: 'btn primary sm', type: 'button', id: 'lote-gerar', disabled: S.selLote.size === 0, onclick: gerar }, rotuloLoteBtn()),
      h('small', { class: 'hint', id: 'lote-contagem', text: S.selLote.size ? plural(S.selLote.size, 'pessoa selecionada', 'pessoas selecionadas') : 'Marque as pessoas na tabela abaixo.' })),
    box);
}
function painelTeams() {
  if (!S.teamsStatus && !S.teamsCarregando) {
    S.teamsCarregando = true;
    api.teamsStatus().then(r => { S.teamsStatus = r; }).catch(e => { S.teamsStatus = { erro: erroAmigavel(e) }; }).finally(() => { S.teamsCarregando = false; if (corpoAdmin && S.painelAdmin === 'teams') desenharAdmin(); });
  }
  const st = S.teamsStatus; if (!st) return h('p', { class: 'hint', text: 'Carregando...' });
  if (st.erro) return h('div', { class: 'err', text: st.erro });
  if (st.demo) return h('div', { class: 'invite' }, h('strong', { text: 'Teams' }), h('div', { class: 'hint', text: 'No modo demonstração nenhuma mensagem é enviada. Com o Supabase conectado, esta tela liga o envio dos códigos de primeiro acesso e das notificações pelo Teams.' }));
  const url = h('input', { id: 'tm-url', type: 'text', autocomplete: 'off', placeholder: st.configurado ? 'Já configurado. Cole um novo endereço apenas para trocar.' : 'Cole aqui o endereço (URL) do fluxo do Workflows do Teams' });
  const site = h('input', { id: 'tm-site', type: 'text', autocomplete: 'off', value: st.site_url || (location.origin + location.pathname) });
  const ativo = h('input', { id: 'tm-ativo', type: 'checkbox', checked: !!st.ativo });
  const salvar = async rem => { if (await acao(() => api.teamsSalvar(rem ? '' : (url.value.trim() || null), rem ? false : ativo.checked, site.value.trim()), rem ? 'Endereço removido e envio desligado.' : 'Configuração salva.')) { S.teamsStatus = null; desenharAdmin(); } };
  const ult = (st.ultimos || []).slice(0, 6), rotTipo = { codigo: 'código de acesso', notificacao: 'notificação', teste: 'teste' };
  return h('div', {},
    h('p', { class: 'hint', text: 'Os códigos de primeiro acesso e todas as notificações do site são enviados também no Teams da pessoa, em uma conversa com o "Workflows". A mensagem tem o mesmo texto que aparece aqui no site e um botão que abre a aba Notificações.' }),
    h('div', { class: 'meta-line', id: 'tm-status', text: `Endereço do fluxo: ${st.configurado ? 'configurado' : 'não configurado'} · Envio: ${st.ativo ? 'ligado' : 'desligado'}` }),
    h('div', { class: 'form-grid' }, h('div', { class: 'field span-all' }, h('label', { for: 'tm-url', text: 'Endereço (URL) do fluxo do Teams' }), url, h('small', { class: 'hint', text: 'Trate este endereço como senha: quem o tem consegue mandar mensagens por esse fluxo. Ele fica guardado no banco e não volta para esta tela.' })),
      h('div', { class: 'field span-all' }, h('label', { for: 'tm-site', text: 'Endereço do site (vai no botão da mensagem)' }), site)),
    h('label', { class: 'check', style: 'margin:10px 0' }, ativo, 'Enviar pelo Teams (códigos e notificações)'),
    h('div', { class: 'acoes' }, h('button', { class: 'btn primary', id: 'tm-salvar', type: 'button', onclick: () => salvar(false) }, 'Salvar'),
      h('button', { class: 'btn', id: 'tm-testar', type: 'button', disabled: !st.configurado || !st.ativo, title: st.configurado && st.ativo ? '' : 'Salve o endereço e ligue o envio antes de testar', onclick: async () => { if (await acao(async () => { const r = await api.teamsTestar(); if (r === false) throw new Error('O envio de teste não foi aceito. Confira se o envio está ligado e o endereço do fluxo.'); }, 'Teste enviado para o seu Teams.')) { S.teamsStatus = null; setTimeout(desenharAdmin, 2500); } } }, 'Enviar mensagem de teste para mim'),
      st.configurado ? h('button', { class: 'btn danger', type: 'button', onclick: () => { if (confirm('Remover o endereço do fluxo e desligar o envio pelo Teams?')) salvar(true); } }, 'Remover endereço') : null),
    ult.length ? h('p', { class: 'hint', style: 'margin-top:12px', id: 'tm-ultimos', text: 'Últimas respostas do Teams: ' + ult.map(u => `${rotTipo[u.tipo] || u.tipo} · ${u.status} (${fmtDH(u.quando)})`).join(' · ') + '. (202 e 200 indicam que o Teams aceitou a mensagem.)' }) : null,
    h('details', { class: 'tm-como' }, h('summary', { text: 'Como criar o fluxo no Teams (uma vez)' }),
      h('ol', {},
        h('li', { text: 'No Teams, abra o app Workflows e crie um fluxo do zero (ou, no Power Automate, um novo fluxo).' }),
        h('li', { text: 'Gatilho: "Quando uma solicitação de webhook do Teams é recebida", com "Quem pode disparar" em Qualquer pessoa.' }),
        h('li', { text: 'Ação: "Postar cartão em um chat ou canal", postando como Flow bot, em "Conversa com o Flow bot".' }),
        h('li', { text: 'Destinatário (expressão): triggerBody()?[\'destinatario\']' }),
        h('li', { text: 'Cartão adaptável (expressão): triggerBody()?[\'attachments\']?[0]?[\'content\']' }),
        h('li', { text: 'Salve, copie o endereço do gatilho (URL de HTTP POST), cole acima, ligue o envio e clique em "Enviar mensagem de teste para mim".' }))));
}

/* ================= EQUIPES DOS SUPERVISORES (subsetor + nível) ================= */
const ehPerfilLider = p => !!p && p.papel !== 'admin' && p.papel !== 'colaborador';
const mesmoTxt = (a, b) => norm(a) === norm(b);
const nivelVazio = n => !String(n == null ? '' : n).trim();
const rotNivel = n => nivelVazio(n) ? 'todos os níveis' : n;
/* quem supervisiona o grupo: nível igual; se ninguém tiver esse nível, vale quem ficou com "todos os níveis" do subsetor */
function supervisoresDoGrupo(sub, niv) {
  const doSub = S.perfis.filter(p => ehPerfilLider(p) && p.subsetor && mesmoTxt(p.subsetor, sub));
  if (nivelVazio(niv)) return doSub.filter(p => nivelVazio(p.nivel));
  const exatos = doSub.filter(p => !nivelVazio(p.nivel) && mesmoTxt(p.nivel, niv));
  return exatos.length ? exatos : doSub.filter(p => nivelVazio(p.nivel));
}
function colaboradoresDoGrupo(sub, niv) {
  const donos = new Set(supervisoresDoGrupo(sub, niv).map(p => p.funcionario_id).filter(x => x != null)), todosN = nivelVazio(niv);
  return pessoas().filter(f => f.subsetor && mesmoTxt(f.subsetor, sub) && !donos.has(f.id)
    && (todosN ? !S.perfis.some(p => ehPerfilLider(p) && p.subsetor && mesmoTxt(p.subsetor, sub) && !nivelVazio(p.nivel) && f.nivel && mesmoTxt(p.nivel, f.nivel)) : (f.nivel && mesmoTxt(f.nivel, niv)))).sort(byNome);
}
function pendentesDoGrupo(sub, niv) { const ids = new Set(supervisoresDoGrupo(sub, niv).map(p => p.id)); return colaboradoresDoGrupo(sub, niv).filter(f => !ids.has(f.gestor_id)); }
function gruposComVariosSupervisores() {
  const m = new Map();
  S.perfis.filter(p => ehPerfilLider(p) && p.subsetor).forEach(p => { const k = norm(p.subsetor) + '|' + norm(p.nivel); if (!m.has(k)) m.set(k, { sub: p.subsetor, niv: nivelVazio(p.nivel) ? null : p.nivel, sups: [] }); m.get(k).sups.push(p); });
  return [...m.values()].filter(g => g.sups.length > 1);
}

/* campos "Subsetor" e "Nível de atuação" do formulário de acesso (só aparecem para quem lidera um time) */
function campoEquipe(pre, papelSel, p) {
  const opcoes = (k, atual) => { const v = unicosOrg(k); if (atual && !v.includes(atual)) v.push(atual); return v.map(x => h('option', { value: x }, x)); };
  const sub = h('select', { id: pre + '-sub' }, h('option', { value: '' }, 'Escolha o subsetor'), opcoes('subsetor', p && p.subsetor));
  const niv = h('select', { id: pre + '-niv' }, h('option', { value: '' }, 'Todos os níveis do subsetor'), opcoes('nivel', p && p.nivel));
  if (p && p.subsetor) sub.value = p.subsetor;
  if (p && p.nivel) niv.value = p.nivel;
  const dica = h('small', { id: pre + '-equipe-dica' });
  const el = h('div', { class: 'equipe-box', id: pre + '-equipe' },
    h('div', { class: 'form-grid' },
      h('div', { class: 'field' }, h('label', { for: pre + '-sub', text: 'Subsetor do supervisor' }), sub),
      h('div', { class: 'field' }, h('label', { for: pre + '-niv', text: 'Nível de atuação (opcional)' }), niv)),
    dica);
  const ativo = () => ehPerfilLider({ papel: papelSel.value });
  const atualizar = () => {
    el.classList.toggle('hidden', !ativo());
    if (!sub.value) { dica.textContent = 'Os colaboradores do subsetor e nível escolhidos passam a ser liderados por este supervisor. Sem nível, valem todos os colaboradores do subsetor.'; return; }
    const n = colaboradoresDoGrupo(sub.value, niv.value).length, outros = supervisoresDoGrupo(sub.value, niv.value).filter(x => !p || x.id !== p.id);
    dica.textContent = `${plural(n, 'colaborador', 'colaboradores')} de ${sub.value} · ${rotNivel(niv.value)}.` + (outros.length ? ` Já existe ${outros.length === 1 ? 'outro supervisor' : 'outros supervisores'} nesta equipe (${outros.map(x => x.nome).join(', ')}): depois de salvar você escolhe quais colaboradores são de cada um.` : ' Eles passam a ser liderados deste supervisor automaticamente.');
  };
  papelSel.addEventListener('change', atualizar); sub.addEventListener('change', atualizar); niv.addEventListener('change', atualizar); atualizar();
  return { el, valores() {
    if (!ativo()) return { ativo: false, sub: null, niv: null };
    if (!sub.value) return { ativo: true, erro: 'Escolha o subsetor do supervisor.' };
    return { ativo: true, sub: sub.value, niv: niv.value || null };
  } };
}

/* depois de criar o acesso: grava a equipe e, se houver mais de um supervisor no grupo, abre a distribuição */
async function finalizarEquipe(pid, email, eq) {
  try { await recarregar(); } catch { /* ok */ }
  if (eq && eq.ativo && eq.sub) {
    if (!pid) { const x = S.perfis.find(y => String(y.email || '').toLowerCase() === email); pid = x && x.id; }
    if (pid) {
      let r = null;
      if (await acao(async () => { r = await api.definirEquipeGestor(pid, eq.sub, eq.niv); }, null)) {
        try { await recarregar(); } catch { /* ok */ }
        const n = colaboradoresDoGrupo(eq.sub, eq.niv).filter(f => f.gestor_id === pid).length;
        if (r && r.multiplos) { desenharAdmin(); abrirDistribuicao(eq.sub, eq.niv); return; }
        toast(n ? `Equipe definida: ${plural(n, 'colaborador passou', 'colaboradores passaram')} a ser liderado${n === 1 ? '' : 's'} por este supervisor.` : 'Equipe definida. Ainda não há colaboradores nesta equipe.');
      }
    }
  }
  desenharAdmin();
}

/* Equipe automática: vem da aba Colaboradores e Organização (quem tem esta pessoa como gestor) */
function equipeAutomatica(p) {
  const m = new Map();
  pessoas().filter(f => f.gestor_id === p.id && f.id !== p.funcionario_id).forEach(f => {
    const k = (f.subsetor || '—') + ' · ' + (f.nivel || '—'); m.set(k, (m.get(k) || 0) + 1);
  });
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt-BR')).map(([txt, n]) => ({ txt, n }));
}
function celulaEquipe(p) {
  const g = equipeAutomatica(p);
  if (g.length) return h('div', { class: 'equipe-auto' }, g.map(x => h('div', {}, `${x.txt} `, h('small', { class: 'hint', text: `(${x.n})` }))));
  const eu = p.funcionario_id != null ? S.funcionarios.find(f => f.id === p.funcionario_id) : null;
  if (eu && (eu.subsetor || eu.nivel)) return h('div', {}, `${eu.subsetor || '—'} · ${eu.nivel || '—'} `, h('small', { class: 'hint', text: '(sem liderados)' }));
  return h('span', { class: 'hint', text: ehPerfilLider(p) ? 'Sem liderados na aba Organização' : '—' });
}
function avisoEquipes() {
  const sem = S.perfis.filter(p => ehPerfilLider(p) && !p.subsetor);
  const pend = gruposComVariosSupervisores().filter(g => pendentesDoGrupo(g.sub, g.niv).length);
  if (!sem.length && !pend.length) return null;
  return h('div', { class: 'aviso-equipes', id: 'aviso-equipes' },
    sem.length ? h('p', {}, h('strong', { text: `${plural(sem.length, 'supervisor sem equipe definida', 'supervisores sem equipe definida')}: ` }), sem.map(p => p.nome).join(', '), '. Use "Editar" para vincular cada um a um subsetor e nível de atuação.') : null,
    ...pend.map(g => h('p', {}, h('strong', { text: `${g.sub} · ${rotNivel(g.niv)}: ` }), `${plural(pendentesDoGrupo(g.sub, g.niv).length, 'colaborador ainda não está', 'colaboradores ainda não estão')} com nenhum dos ${g.sups.length} supervisores (${g.sups.map(x => x.nome).join(', ')}). `,
      h('button', { class: 'btn sm', type: 'button', 'data-acao': 'distribuir', onclick: () => abrirDistribuicao(g.sub, g.niv) }, 'Distribuir agora'))));
}

/* pop-up: o administrador escolhe quais colaboradores são de cada supervisor do grupo */
function abrirDistribuicao(sub, niv) {
  const sups = supervisoresDoGrupo(sub, niv), lista = colaboradoresDoGrupo(sub, niv), ids = new Set(sups.map(s => s.id));
  if (!sups.length) return toast('Nenhum supervisor está vinculado a esta equipe.', true);
  const sels = new Map();
  const marca = (tr, s) => tr.classList.toggle('pend', !s.value);
  const linhas = lista.map(f => {
    const s = h('select', { class: 'dist-sel', 'data-f': f.id, 'aria-label': `Supervisor de ${f.nome}` }, h('option', { value: '' }, '— Sem supervisor —'), sups.map(x => h('option', { value: x.id }, x.nome)));
    s.value = ids.has(f.gestor_id) ? String(f.gestor_id) : ''; sels.set(f.id, s);
    const fora = f.gestor_id != null && !ids.has(f.gestor_id) ? nomeGestor(f.gestor_id) : '';
    const tr = h('tr', { 'data-f': f.id }, h('td', {}, f.nome, fora ? h('div', { class: 'hint', text: `hoje: ${fora}` }) : null), h('td', { text: f.cargo || '' }), h('td', {}, s));
    marca(tr, s); s.addEventListener('change', () => marca(tr, s));
    return tr;
  });
  const lote = h('select', { id: 'dist-lote', 'aria-label': 'Supervisor para atribuir' }, sups.map(x => h('option', { value: x.id }, x.nome)));
  const pendentes = () => lista.filter(f => !sels.get(f.id).value);
  const aplicar = (modo) => {
    const p = pendentes(); if (!p.length) return toast('Não há colaboradores sem supervisor.');
    p.forEach((f, i) => { const s = sels.get(f.id); s.value = String(modo === 'dividir' ? sups[i % sups.length].id : lote.value); s.dispatchEvent(new Event('change')); });
  };
  const erro = h('div', { class: 'err hidden', role: 'alert' });
  const dlg = modal({ titulo: `Equipe ${sub} · ${rotNivel(niv)}: quem é de quem?`, largo: true,
    corpo: h('div', {},
      h('p', { class: 'hint', text: `Há ${sups.length} supervisores nesta equipe (${sups.map(x => x.nome).join(', ')}). Escolha, para cada colaborador, o supervisor responsável. Cada supervisor passa a ver apenas a escala e os dados dos seus liderados.` }),
      h('div', { class: 'dist-lote' }, h('span', { text: 'Para quem está sem supervisor:' }), lote, h('button', { class: 'btn sm', type: 'button', id: 'dist-aplicar', onclick: () => aplicar('um') }, 'Atribuir todos a este'),
        h('button', { class: 'btn sm', type: 'button', id: 'dist-dividir', onclick: () => aplicar('dividir') }, 'Dividir igualmente')),
      lista.length ? h('div', { class: 'table-wrap' }, h('table', { class: 'mini-table', id: 'dist-tab' }, h('thead', {}, h('tr', {}, ['Colaborador', 'Cargo', 'Supervisor'].map(c => h('th', { text: c })))), h('tbody', {}, linhas)))
        : h('div', { class: 'empty', text: 'Nenhum colaborador cadastrado nesta equipe.' }), erro),
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', type: 'button', id: 'dist-salvar', onclick: async ev => {
      const itens = [];
      lista.forEach(f => { const v = sels.get(f.id).value, cur = f.gestor_id; if (v === '') { if (ids.has(cur)) itens.push({ funcionario_id: f.id, gestor_id: null }); } else if (Number(v) !== cur) itens.push({ funcionario_id: f.id, gestor_id: Number(v) }); });
      const sem = pendentes().length;
      if (sem && !confirm(`${plural(sem, 'colaborador continua', 'colaboradores continuam')} sem supervisor neste grupo. Salvar assim mesmo?`)) return;
      ev.target.disabled = true;
      if (itens.length && !(await acao(() => api.atribuirLiderados(itens), null))) { ev.target.disabled = false; return; }
      try { await recarregar(); } catch { /* ok */ }
      toast(itens.length ? `Distribuição salva (${plural(itens.length, 'alteração', 'alterações')}).` : 'Nada para alterar.'); desenharAdmin(); dlg.close();
    } }, 'Salvar distribuição')] });
}

/* ================= ESCALA DE TRABALHO ================= */
const CODIGOS_ESCALA = [
  { c: 'T', nome: 'Trabalho', cor: '#16a34a' },
  { c: 'F', nome: 'Folga', cor: '#64748b' },
  { c: 'FE', nome: 'Férias', cor: '#0369a1' },
  { c: 'AF', nome: 'Afastamento', cor: '#d97706' }
];
const COR_ESC = Object.fromEntries(CODIGOS_ESCALA.map(x => [x.c, x.cor]));
const REGIMES_ESCALA = ['5x2 (escala)', '12x36 diurno', '12x36 noturno'];
const temEscala = f => !!f && !f.vaga && REGIMES_ESCALA.includes(norm(f.regime));
const SEMANA_LETRA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const chaveEsc = (fid, iso) => fid + '|' + iso;
function estadoEscala() { return { escala: { mes: mesHoje(), dias: new Map(), carregado: '', rasc: new Map(), pincel: 'T', busca: '', sub: '', nivel: '', regime: '', indisponivel: false } }; }
function diasDoMes(mes) {
  const [y, m] = mes.split('-').map(Number), n = new Date(y, m, 0).getDate();
  return Array.from({ length: n }, (_, i) => ({ d: i + 1, iso: `${mes}-${pad(i + 1)}`, dow: new Date(y, m - 1, i + 1).getDay() }));
}
const codEsc = (fid, iso) => { const k = chaveEsc(fid, iso), e = S.escala; return e.rasc.has(k) ? e.rasc.get(k) : (e.dias.get(k) || ''); };
const podeEditarEsc = f => temEscala(f) && !!S.perfil && (ehAdmin() || (pode('escala.editar') && lidero(f)));
const pessoasEscala = () => pessoas().filter(f => temEscala(f) && podeVerFunc(f));
function pintarEsc(fid, iso, cod) {
  const k = chaveEsc(fid, iso), e = S.escala, base = e.dias.get(k) || '';
  if (cod === base) e.rasc.delete(k); else e.rasc.set(k, cod);
}
function linhasEscala() {
  const e = S.escala, t = norm(e.busca);
  return pessoasEscala().filter(f => (!e.sub || f.subsetor === e.sub) && (!e.nivel || f.nivel === e.nivel) && (!e.regime || norm(f.regime) === norm(e.regime)) && (!t || norm(f.nome).includes(t) || norm(f.matricula).includes(t)))
    .sort((a, b) => String(a.subsetor || '').localeCompare(String(b.subsetor || ''), 'pt-BR') || String(a.nivel || '').localeCompare(String(b.nivel || ''), 'pt-BR') || byNome(a, b));
}
const trabalhados = (f, dias) => dias.reduce((n, d) => n + (codEsc(f.id, d.iso) === 'T' ? 1 : 0), 0);

async function carregarEscalaMes(forcar) {
  const e = S.escala; if (!forcar && e.carregado === e.mes) return;
  const mes = e.mes;
  try {
    const r = await api.carregarEscala(mes);
    if (e.mes !== mes) return;
    e.dias = new Map((r.linhas || []).map(x => [chaveEsc(x.funcionario_id, String(x.dia).slice(0, 10)), x.codigo]));
    e.indisponivel = !!r.indisponivel; e.carregado = mes;
  } catch (err) { toast(erroAmigavel(err), true); }
}
function trocarMesEscala(novo) {
  const e = S.escala; if (!novo || novo === e.mes) return;
  if (e.rasc.size && !confirm('Há alterações não salvas nesta escala. Descartar e trocar de mês?')) { atualizarEscala(false); return; }
  e.rasc = new Map(); e.mes = novo; atualizarEscala(true);
}

function viewEscala() {
  ui.escalaCorpo = h('div', { id: 'escala-corpo' });
  ui.horCorpo = h('div', { id: 'horario-corpo' });
  const adm = ehAdmin();
  if (!S.escSub) S.escSub = 'escala';
  const sub = (id, rot) => h('button', { class: 'subtab', type: 'button', role: 'tab', id: 'esc-sub-' + id, 'aria-selected': String(S.escSub === id), onclick: () => trocarSubEscala(id) }, rot);
  ui.escSubs = h('div', { class: 'subtabs', role: 'tablist', 'aria-label': 'Escala de trabalho' }, sub('escala', 'Escala'), sub('horario', 'Horário de trabalho'));
  setTimeout(() => { trocarSubEscala(S.escSub, true); }, 0);
  return h('div', {},
    h('div', { class: 'page-head' }, h('div', {}, h('h1', { text: 'Escala de trabalho' }),
      h('p', { text: adm ? 'Escala mensal (5x2 e 12x36) e horários de trabalho e almoço. Você vê todas as equipes.' : ehColaborador() ? 'Veja a sua escala de cada mês e o seu horário de trabalho.' : 'Escala mensal e horários de trabalho dos seus liderados.' }))),
    ui.escSubs, ui.escalaCorpo, ui.horCorpo);
}
function trocarSubEscala(id) {
  S.escSub = id;
  if (ui.escSubs) ui.escSubs.querySelectorAll('.subtab').forEach(b => b.setAttribute('aria-selected', String(b.id === 'esc-sub-' + id)));
  ui.escalaCorpo.classList.toggle('hidden', id !== 'escala');
  ui.horCorpo.classList.toggle('hidden', id !== 'horario');
  if (id === 'escala') atualizarEscala(true); else desenharHorario();
}

/* ================= Horário de trabalho (sub-aba) ================= */
const estadoHorario = { busca: '', sub: '', nivel: '', regime: '', modo: 'linha', janela: 'dia' };
function horaParaMin(t) { const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || '').trim()); return m ? Number(m[1]) * 60 + Number(m[2]) : null; }
/* "10:00 às 20:00" -> {ini, fim} em minutos; fim > 1440 quando passa da meia-noite. null se não houver horário ("-", vazio) */
function parseIntervalo(txt) {
  const m = /(\d{1,2}:\d{2})\s*(?:às|as|a|-|–|até)\s*(\d{1,2}:\d{2})/i.exec(String(txt || ''));
  if (!m) return null;
  const ini = horaParaMin(m[1]), fim0 = horaParaMin(m[2]);
  if (ini == null || fim0 == null) return null;
  return { ini, fim: fim0 <= ini ? fim0 + 1440 : fim0 };
}
const fmtMin = m => { m = ((m % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); };
function horarioDe(f) {
  const j = parseIntervalo(f.horario_trabalho); let a = parseIntervalo(f.horario_almoco);
  if (j && a) { while (a.ini < j.ini) { a = { ini: a.ini + 1440, fim: a.fim + 1440 }; } if (a.ini >= j.fim) a = null; }
  const dur = j ? j.fim - j.ini - (a ? a.fim - a.ini : 0) : 0;
  return { j, a, dur };
}
/* Quem cada perfil pode ver: colaborador só a si, supervisor só os liderados (e a si), admin tudo (inclusive vagas abertas). */
const pessoasHorario = () => S.funcionarios.filter(f => podeVerFunc(f) && (!f.vaga || ehAdmin()));
function linhasHorario() {
  const e = estadoHorario, t = norm(e.busca);
  return pessoasHorario().filter(f => (!e.sub || f.subsetor === e.sub) && (!e.nivel || f.nivel === e.nivel) && (!e.regime || norm(f.regime) === norm(e.regime)) && (!t || norm(f.nome).includes(t) || norm(f.matricula).includes(t)))
    .sort((a, b) => String(a.subsetor || '').localeCompare(String(b.subsetor || ''), 'pt-BR') || String(a.nivel || '').localeCompare(String(b.nivel || ''), 'pt-BR') || (a.vaga - b.vaga) || byNome(a, b));
}
function desenharHorario() {
  if (!ui.horCorpo || !document.body.contains(ui.horCorpo)) return;
  const e = estadoHorario, base = pessoasHorario();
  const unicos = k => [...new Set(base.map(f => f[k]).filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b), 'pt-BR'));
  const sel = (id, rot, k, lista) => { const x = h('select', { id, onchange: ev => { e[k] = ev.target.value; desenharHorarioConteudo(); } }, h('option', { value: '' }, 'Todos'), lista.map(v => h('option', { value: v }, v))); x.value = e[k] || ''; return h('div', { class: 'field' }, h('label', { for: id, text: rot }), x); };
  const modoBtn = (m, rot) => h('button', { class: 'subtab', type: 'button', id: 'hor-modo-' + m, 'aria-selected': String(e.modo === m), onclick: () => { e.modo = m; ['linha', 'tabela'].forEach(k => { const b = $('#hor-modo-' + k); if (b) b.setAttribute('aria-selected', String(e.modo === k)); }); desenharHorarioConteudo(); } }, rot);
  ui.horConteudo = h('div', { id: 'hor-conteudo' });
  const jan = h('select', { id: 'hor-janela', onchange: ev => { e.janela = ev.target.value; desenharHorarioConteudo(); } }, h('option', { value: 'dia' }, '06:00 – 22:00'), h('option', { value: 'todo' }, '00:00 – 24:00'));
  jan.value = e.janela;
  subst(ui.horCorpo,
    h('div', { class: 'card panel' },
      h('div', { class: 'filters' },
        h('div', { class: 'field' }, h('label', { for: 'hor-busca', text: 'Buscar' }), h('input', { type: 'search', id: 'hor-busca', placeholder: 'Nome ou matrícula', autocomplete: 'off', value: e.busca, oninput: ev => { e.busca = ev.target.value; desenharHorarioConteudo(); } })),
        unicos('subsetor').length > 1 ? sel('hor-f-sub', 'Subsetor', 'sub', unicos('subsetor')) : null,
        unicos('nivel').length > 1 ? sel('hor-f-niv', 'Nível', 'nivel', unicos('nivel')) : null,
        unicos('regime').length > 1 ? sel('hor-f-reg', 'Regime', 'regime', unicos('regime')) : null,
        h('div', { class: 'field' }, h('label', { for: 'hor-janela', text: 'Janela da linha do tempo' }), jan)),
      h('div', { class: 'filters-foot' }, h('button', { class: 'linkbtn', type: 'button', onclick: () => { Object.assign(e, { busca: '', sub: '', nivel: '', regime: '' }); desenharHorario(); } }, 'Limpar filtros'))),
    h('div', { class: 'subtabs', role: 'group', 'aria-label': 'Visualização' }, modoBtn('linha', 'Linha do tempo'), modoBtn('tabela', 'Tabela')),
    ui.horConteudo);
  desenharHorarioConteudo();
}
function desenharHorarioConteudo() {
  if (!ui.horConteudo) return;
  const e = estadoHorario, rows = linhasHorario();
  if (!rows.length) { subst(ui.horConteudo, h('div', { class: 'empty', id: 'hor-vazio', text: pessoasHorario().length ? 'Ninguém corresponde aos filtros.' : ehAdmin() ? 'Nenhum colaborador cadastrado.' : ehColaborador() ? 'Seu horário de trabalho ainda não foi cadastrado.' : 'Você ainda não tem liderados na aba Colaboradores e Organização.' })); return; }
  subst(ui.horConteudo, e.modo === 'tabela' ? tabelaHorario(rows) : linhaDoTempo(rows));
}
const nomeHor = f => f.vaga ? 'Vaga aberta' : f.nome;
function tabelaHorario(rows) {
  const cab = h('tr', {}, ['Colaborador', 'Matrícula', 'Subsetor', 'Nível', 'Regime', 'Entrada', 'Saída', 'Almoço', 'Café', 'Jornada'].map(t => h('th', { text: t })));
  const corpo = rows.map(f => {
    const { j, a, dur } = horarioDe(f);
    return h('tr', { 'data-f': f.id },
      h('td', {}, h('strong', { text: nomeHor(f) })), h('td', { text: f.matricula || '—' }), h('td', { text: f.subsetor || '—' }), h('td', { text: f.nivel || '—' }), h('td', { text: f.regime || '—' }),
      h('td', { text: j ? fmtMin(j.ini) : '—' }), h('td', { text: j ? fmtMin(j.fim) + (j.fim > 1440 ? ' (+1)' : '') : '—' }),
      h('td', { text: a ? `${fmtMin(a.ini)} – ${fmtMin(a.fim)}` : '—' }),
      h('td', { text: f.horario_cafe || '—' }),
      h('td', { text: j ? `${Math.floor(dur / 60)}h${pad(dur % 60)}` : 'sem horário' }));
  });
  return h('div', { class: 'card panel table-wrap' }, h('table', { class: 'tabela', id: 'hor-tabela' }, h('thead', {}, cab), h('tbody', {}, corpo)));
}
function linhaDoTempo(rows) {
  const e = estadoHorario, A = e.janela === 'todo' ? 0 : 360, B = e.janela === 'todo' ? 1440 : 1320, W = B - A;
  const pct = m => ((Math.min(Math.max(m, A), B) - A) / W) * 100;
  /* um intervalo [ini, fim) pode passar da meia-noite: vira dois pedaços dentro de 0..1440 */
  const pedacos = (ini, fim) => { const r = [[ini, Math.min(fim, 1440)]]; if (fim > 1440) r.push([0, fim - 1440]); return r.filter(([x, y]) => y > A && x < B); };
  const barras = (ini, fim, cls, tit) => pedacos(ini, fim).map(([x, y]) => h('div', { class: 'tl-bar ' + cls, style: `left:${pct(x)}%;width:${Math.max(pct(y) - pct(x), 0.4)}%`, title: tit }));
  const horas = []; for (let m = A; m <= B; m += 120) horas.push(m);
  const grade = h('div', { class: 'tl-grid', 'aria-hidden': 'true' }, horas.map(m => h('i', { style: `left:${pct(m)}%` })));
  const eixo = h('div', { class: 'tl-eixo' }, horas.map(m => h('span', { style: `left:${pct(m)}%`, text: fmtMin(m === 1440 ? 1439 : m).replace('23:59', '24:00') })));
  const linhas = []; let grupo = null;
  rows.forEach(f => {
    const g = `${f.subsetor || '—'} · ${f.nivel || '—'}`;
    if (g !== grupo) { grupo = g; const qtd = rows.filter(x => `${x.subsetor || '—'} · ${x.nivel || '—'}` === g).length; linhas.push(h('div', { class: 'tl-grupo' }, h('strong', { text: g }), h('small', { class: 'hint', text: ` ${plural(qtd, 'pessoa', 'pessoas')}` }))); }
    const { j, a } = horarioDe(f);
    const tit = j ? `${nomeHor(f)} · ${fmtMin(j.ini)} às ${fmtMin(j.fim)}${a ? ` · almoço ${fmtMin(a.ini)} às ${fmtMin(a.fim)}` : ''}` : `${nomeHor(f)} · sem horário cadastrado`;
    const faixa = h('div', { class: 'tl-faixa' }, grade.cloneNode(true),
      j ? [barras(j.ini, j.fim, 'jornada', tit), a ? barras(a.ini, a.fim, 'almoco', tit) : null] : h('span', { class: 'tl-sem', text: 'sem horário' }));
    linhas.push(h('div', { class: 'tl-linha' + (f.vaga ? ' vaga' : ''), 'data-f': f.id, title: tit },
      h('div', { class: 'tl-nome' }, h('strong', { text: nomeHor(f) }), h('small', { class: 'hint', text: j ? `${fmtMin(j.ini)} – ${fmtMin(j.fim)}${j.fim > 1440 ? ' (+1)' : ''}` : '—' })), faixa));
  });
  /* quantas pessoas estão em trabalho (fora do almoço) em cada hora */
  const emTrab = m => rows.filter(f => { const { j, a } = horarioDe(f); if (!j) return false; const noInt = i => i && ((m >= i.ini && m < i.fim) || (m + 1440 >= i.ini && m + 1440 < i.fim)); return noInt(j) && !noInt(a); }).length;
  const cob = []; for (let m = A; m < B; m += 60) cob.push(m);
  const cobertura = h('div', { class: 'tl-linha tl-cob' }, h('div', { class: 'tl-nome' }, h('strong', { text: 'Em trabalho' }), h('small', { class: 'hint', text: 'por hora, fora do almoço' })),
    h('div', { class: 'tl-faixa' }, cob.map(m => h('span', { class: 'tl-cob-c', style: `left:${pct(m)}%;width:${(60 / W) * 100}%`, text: String(emTrab(m + 30)) }))));
  const leg = h('div', { class: 'tl-leg' }, h('span', {}, h('i', { class: 'jornada' }), 'Jornada'), h('span', {}, h('i', { class: 'almoco' }), 'Almoço'), h('span', { class: 'hint', text: 'Turnos que passam da meia-noite continuam no início da mesma linha.' }));
  return h('div', { class: 'card panel tl', id: 'hor-linha' }, h('h3', { text: 'Linha do tempo por pessoa' }), leg,
    h('div', { class: 'tl-linha tl-cab' }, h('div', { class: 'tl-nome' }), eixo), ...linhas, cobertura);
}

function atualizarEscala(carregar) {
  if (!ui.escalaCorpo || !document.body.contains(ui.escalaCorpo)) return;
  (async () => {
    if (carregar) await carregarEscalaMes(true);
    if (!document.body.contains(ui.escalaCorpo)) return;
    desenharEscala();
  })();
}

function desenharEscala() {
  const e = S.escala, ed = pessoasEscala().some(podeEditarEsc), base = pessoasEscala();
  const unicos = k => [...new Set(base.map(f => f[k]).filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b), 'pt-BR'));
  const sel = (id, rot, k, lista) => { const s = h('select', { id, onchange: ev => { e[k] = ev.target.value; desenharGradeEscala(); } }, h('option', { value: '' }, 'Todos'), lista.map(v => h('option', { value: v }, v))); s.value = e[k] || ''; return h('div', { class: 'field' }, h('label', { for: id, text: rot }), s); };
  const nav = h('div', { class: 'mes-nav' },
    h('button', { class: 'btn sm', type: 'button', id: 'esc-mes-ant', 'aria-label': 'Mês anterior', onclick: () => trocarMesEscala(somaMes7(e.mes, -1)) }, '‹'),
    h('input', { type: 'month', id: 'esc-mes', value: e.mes, 'aria-label': 'Mês da escala', onchange: ev => trocarMesEscala(ev.target.value) }),
    h('button', { class: 'btn sm', type: 'button', id: 'esc-mes-prox', 'aria-label': 'Próximo mês', onclick: () => trocarMesEscala(somaMes7(e.mes, 1)) }, '›'),
    h('button', { class: 'linkbtn', type: 'button', onclick: () => trocarMesEscala(mesHoje()) }, 'Mês atual'));
  ui.escSalvar = h('button', { class: 'btn primary', type: 'button', id: 'esc-salvar', onclick: salvarEscalaTela }, 'Salvar escala');
  ui.escDescartar = h('button', { class: 'btn', type: 'button', id: 'esc-descartar', onclick: () => { if (!e.rasc.size || confirm('Descartar as alterações não salvas?')) { e.rasc = new Map(); desenharEscala(); } } }, 'Descartar');
  const arq = h('input', { type: 'file', id: 'esc-arquivo', accept: '.xlsx,.xls,.csv', class: 'hidden', onchange: async ev => { const f = ev.target.files && ev.target.files[0]; ev.target.value = ''; if (f) await importarEscala(f); } });
  const acoes = h('div', { class: 'esc-acoes' },
    h('button', { class: 'btn', type: 'button', id: 'esc-exportar', onclick: () => exportarEscala(false) }, 'Exportar Excel'),
    ed ? h('button', { class: 'btn', type: 'button', id: 'esc-modelo', title: 'Planilha-modelo da escala: T = dia trabalhado, F = folga', onclick: baixarModeloEscala }, 'Baixar modelo') : null,
    ed ? h('button', { class: 'btn', type: 'button', id: 'esc-modelo-time', title: 'Planilha do mês já com o seu time, para preencher com T e F', onclick: () => exportarEscala(true) }, 'Modelo com meu time') : null,
    ed ? h('button', { class: 'btn', type: 'button', id: 'esc-importar', onclick: () => arq.click() }, 'Importar Excel') : null, arq,
    ed ? ui.escDescartar : null, ed ? ui.escSalvar : null);
  const pincel = ed ? h('div', { class: 'esc-pincel', role: 'group', 'aria-label': 'Pincel' }, h('span', { class: 'hint', text: 'Pincel (clique ou arraste nos dias):' }),
    ...CODIGOS_ESCALA.map(x => h('button', { type: 'button', class: 'esc-pb', id: 'esc-p-' + x.c, style: `--cor:${x.cor}`, 'aria-pressed': String(e.pincel === x.c), onclick: () => { e.pincel = x.c; atualizarPincel(); } }, `${x.c} · ${x.nome}`)),
    h('button', { type: 'button', class: 'esc-pb', id: 'esc-p-limpar', style: '--cor:#94a3b8', 'aria-pressed': String(e.pincel === ''), onclick: () => { e.pincel = ''; atualizarPincel(); } }, 'Limpar dia')) : h('div', { class: 'esc-pincel' }, ...CODIGOS_ESCALA.map(x => h('span', { class: 'esc-leg', style: `--cor:${x.cor}` }, `${x.c} · ${x.nome}`)));
  ui.escPincel = pincel;
  ui.escGrade = h('div', { id: 'esc-grade' });
  const filtros = h('div', { class: 'card panel' },
    h('div', { class: 'filters' },
      h('div', { class: 'field' }, h('label', { for: 'esc-busca', text: 'Buscar' }),
        h('input', { type: 'search', id: 'esc-busca', placeholder: 'Nome ou matrícula', autocomplete: 'off', value: e.busca, oninput: ev => { e.busca = ev.target.value; desenharGradeEscala(); } })),
      unicos('subsetor').length > 1 ? sel('esc-f-sub', 'Subsetor', 'sub', unicos('subsetor')) : null,
      unicos('nivel').length > 1 ? sel('esc-f-niv', 'Nível', 'nivel', unicos('nivel')) : null,
      unicos('regime').length > 1 ? sel('esc-f-reg', 'Regime', 'regime', unicos('regime')) : null),
    h('div', { class: 'filters-foot' }, h('button', { class: 'linkbtn', type: 'button', onclick: () => { Object.assign(e, { busca: '', sub: '', nivel: '', regime: '' }); desenharEscala(); } }, 'Limpar filtros')));
  subst(ui.escalaCorpo,
    e.indisponivel ? h('div', { class: 'err', style: 'margin-bottom:12px', text: 'O banco de dados ainda não tem a tabela da escala. Rode o arquivo atualizacao_12_escala_e_equipes.sql no Supabase (veja o LEIA-ME) e recarregue a página.' }) : null,
    h('div', { class: 'metas-barra' }, nav, acoes), filtros, pincel, ui.escGrade);
  desenharGradeEscala();
}
function atualizarPincel() { CODIGOS_ESCALA.map(x => x.c).concat(['limpar']).forEach(c => { const b = $('#esc-p-' + c); if (b) b.setAttribute('aria-pressed', String(S.escala.pincel === (c === 'limpar' ? '' : c))); }); }

function desenharGradeEscala() {
  if (!ui.escGrade) return;
  const e = S.escala, dias = diasDoMes(e.mes), rows = linhasEscala(), hoje = hojeISO();
  if (!rows.length) {
    subst(ui.escGrade, h('div', { class: 'empty', id: 'esc-vazio', text: pessoasEscala().length ? 'Ninguém corresponde aos filtros.' : ehAdmin() ? 'Nenhum colaborador está em regime 5x2 (escala), 12x36 Diurno ou 12x36 Noturno. O regime é definido em Colaboradores e Organização.' : ehColaborador() ? 'Você não está em um regime com escala de trabalho.' : 'Nenhum dos seus liderados está em regime 5x2 (escala), 12x36 Diurno ou 12x36 Noturno.' }));
    atualizarBotoesEscala(); return;
  }
  const cab = h('tr', {}, h('th', { class: 'esc-nome', text: 'Colaborador' }), dias.map(d => h('th', { class: 'esc-d' + (d.dow === 0 || d.dow === 6 ? ' fds' : '') + (d.iso === hoje ? ' hoje' : ''), title: `${pad(d.d)}/${e.mes.slice(5)}` }, h('div', { text: String(d.d) }), h('small', { text: SEMANA_LETRA[d.dow] }))), h('th', { class: 'esc-tot', text: 'Dias trab.' }));
  let grupoAtual = null;
  const corpo = [];
  rows.forEach(f => {
    const g = `${f.subsetor || '—'} · ${f.nivel || '—'}`;
    if (g !== grupoAtual && (ehAdmin() || new Set(rows.map(x => `${x.subsetor}|${x.nivel}`)).size > 1)) { grupoAtual = g; corpo.push(h('tr', { class: 'esc-grupo' }, h('td', { colspan: dias.length + 2, text: g }))); }
    const editavel = podeEditarEsc(f);
    corpo.push(h('tr', { 'data-f': f.id },
      h('td', { class: 'esc-nome' }, h('div', { class: 'esc-n1' }, h('strong', { text: f.nome }), editavel ? h('button', { class: 'linkbtn', type: 'button', 'data-acao': 'padrao', onclick: () => abrirPadraoEscala(f) }, 'Padrão') : null), h('small', { text: `${f.regime || ''}${f.matricula ? ' · ' + f.matricula : ''}` })),
      dias.map(d => { const c = codEsc(f.id, d.iso); return h('td', { class: 'esc-c' + (editavel ? ' ed' : '') + (d.dow === 0 || d.dow === 6 ? ' fds' : '') + (c ? ' c-' + c : '') + (e.rasc.has(chaveEsc(f.id, d.iso)) ? ' mud' : ''), 'data-f': f.id, 'data-d': d.iso, style: c ? `--cor:${COR_ESC[c]}` : '', text: c }); }),
      h('td', { class: 'esc-tot', 'data-tot': f.id, text: String(trabalhados(f, dias)) })));
  });
  const rodape = h('tr', { class: 'esc-cob' }, h('td', { class: 'esc-nome', text: 'Em trabalho no dia' }), dias.map(d => h('td', { class: 'esc-cob-c', 'data-cob': d.iso, text: String(rows.filter(f => codEsc(f.id, d.iso) === 'T').length) })), h('td', {}));
  const tab = h('table', { class: 'esc-tab', id: 'esc-tab' }, h('thead', {}, cab), h('tbody', {}, corpo), h('tfoot', {}, rodape));
  let pintando = false;
  const aplicar = td => {
    const fid = Number(td.dataset.f), iso = td.dataset.d, cod = S.escala.pincel;
    if (codEsc(fid, iso) === cod) return;
    pintarEsc(fid, iso, cod);
    const c = codEsc(fid, iso), mud = S.escala.rasc.has(chaveEsc(fid, iso));
    td.className = 'esc-c ed' + (td.classList.contains('fds') ? ' fds' : '') + (c ? ' c-' + c : '') + (mud ? ' mud' : ''); td.style.cssText = c ? `--cor:${COR_ESC[c]}` : ''; td.textContent = c;
    const f = S.funcionarios.find(x => x.id === fid), t = tab.querySelector(`[data-tot="${fid}"]`); if (t && f) t.textContent = String(trabalhados(f, dias));
    const cob = tab.querySelector(`[data-cob="${iso}"]`); if (cob) cob.textContent = String(rows.filter(x => codEsc(x.id, iso) === 'T').length);
    atualizarBotoesEscala();
  };
  tab.addEventListener('mousedown', ev => { const td = ev.target.closest('td.esc-c.ed'); if (!td || ev.button !== 0) return; ev.preventDefault(); pintando = true; aplicar(td); });
  tab.addEventListener('mouseover', ev => { if (!pintando) return; const td = ev.target.closest('td.esc-c.ed'); if (td) aplicar(td); });
  if (ui.escSoltar) window.removeEventListener('mouseup', ui.escSoltar);
  ui.escSoltar = () => { pintando = false; }; window.addEventListener('mouseup', ui.escSoltar);
  subst(ui.escGrade, h('div', { class: 'esc-wrap' }, tab), h('p', { class: 'hint', text: `${plural(rows.length, 'pessoa', 'pessoas')} · "Dias trab." conta os dias marcados como T.` }));
  atualizarBotoesEscala();
}
function atualizarBotoesEscala() {
  const n = S.escala.rasc.size;
  if (ui.escSalvar) { ui.escSalvar.textContent = n ? `Salvar escala (${n})` : 'Salvar escala'; ui.escSalvar.disabled = !n; }
  if (ui.escDescartar) ui.escDescartar.disabled = !n;
}

async function salvarEscalaTela() {
  const e = S.escala; if (!e.rasc.size) return;
  const itens = [...e.rasc.entries()].map(([k, c]) => { const [fid, dia] = k.split('|'); return { funcionario_id: Number(fid), dia, codigo: c || null }; });
  ui.escSalvar.disabled = true;
  const porV = it => !ehAdmin() && porVinculo(S.funcionarios.find(f => f.id === it.funcionario_id));
  const proprios = itens.filter(it => !porV(it)), vinc = itens.filter(porV);
  if (!(await acao(async () => { if (proprios.length) await api.salvarEscala(proprios); if (vinc.length) await api.salvarEscalaVinculada(vinc); }, null))) { atualizarBotoesEscala(); return; }
  itens.forEach(it => { const k = chaveEsc(it.funcionario_id, it.dia); if (it.codigo) e.dias.set(k, it.codigo); else e.dias.delete(k); });
  e.rasc = new Map(); toast(`Escala salva (${plural(itens.length, 'dia alterado', 'dias alterados')}).`); desenharGradeEscala();
}

/* ---- padrão (5x2 ou 12x36) para uma pessoa ou para todos os editáveis na tela ---- */
function abrirPadraoEscala(f) {
  const e = S.escala, dias = diasDoMes(e.mes);
  const tipo = h('select', { id: 'pd-tipo' }, h('option', { value: '5x2' }, '5x2: trabalha 5 dias e folga 2 dias na semana'), h('option', { value: '12x36' }, '12x36: trabalha dia sim, dia não'), h('option', { value: 'limpar' }, 'Limpar o mês'));
  tipo.value = /12x36/i.test(f.regime || '') ? '12x36' : '5x2';
  const ini = h('input', { id: 'pd-ini', type: 'date', value: `${e.mes}-01`, min: `${e.mes}-01`, max: dias[dias.length - 1].iso });
  const campoIni = h('div', { class: 'field' }, h('label', { for: 'pd-ini', text: 'Primeiro dia de trabalho do mês (12x36)' }), ini);
  const DIAS_SEM = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const folgas = DIAS_SEM.map((rot, i) => h('input', { type: 'checkbox', value: String(i) }));
  const campoFolga = h('div', { class: 'field', id: 'pd-folgas' }, h('label', { text: 'Dias de folga na semana (escolha 2)' }),
    h('div', { style: 'display:flex;gap:12px;flex-wrap:wrap' }, DIAS_SEM.map((rot, i) => h('label', { class: 'chk' }, folgas[i], ' ' + rot))));
  const manter = h('input', { type: 'checkbox', id: 'pd-manter', checked: true });
  const todos = h('input', { type: 'checkbox', id: 'pd-todos' });
  const editaveis = linhasEscala().filter(podeEditarEsc);
  const ajusta = () => { campoIni.classList.toggle('hidden', tipo.value !== '12x36'); campoFolga.classList.toggle('hidden', tipo.value !== '5x2'); };
  tipo.addEventListener('change', ajusta); ajusta();
  const dlg = modal({ titulo: `Padrão de escala · ${f.nome}`,
    corpo: h('div', {}, h('div', { class: 'field' }, h('label', { for: 'pd-tipo', text: 'Padrão' }), tipo), campoFolga, campoIni,
      h('label', { class: 'chk' }, manter, ' Não sobrescrever férias e afastamentos'),
      editaveis.length > 1 ? h('label', { class: 'chk' }, todos, ` Aplicar também às outras ${editaveis.length - 1} pessoas editáveis que aparecem na tela`) : null,
      h('p', { class: 'hint', text: 'O padrão é só um ponto de partida: depois você ajusta os dias com o pincel e clica em "Salvar escala".' })),
    rodape: [h('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, 'Cancelar'), h('button', { class: 'btn primary', type: 'button', id: 'pd-aplicar', onclick: () => {
      const diasFolga = folgas.filter(c => c.checked).map(c => Number(c.value));
      if (tipo.value === '5x2' && diasFolga.length !== 2) return toast('Escolha exatamente 2 dias de folga na semana.', true);
      const alvo = todos.checked ? editaveis : [f];
      const base = ini.value ? new Date(ini.value + 'T00:00:00') : new Date(dias[0].iso + 'T00:00:00');
      alvo.forEach(p => dias.forEach(d => {
        const atual = codEsc(p.id, d.iso); if (manter.checked && (atual === 'FE' || atual === 'AF')) return;
        let cod = '';
        if (tipo.value === '5x2') cod = diasFolga.includes(d.dow) ? 'F' : 'T';
        else if (tipo.value === '12x36') { const diff = Math.round((new Date(d.iso + 'T00:00:00') - base) / 864e5); cod = ((diff % 2) + 2) % 2 === 0 ? 'T' : 'F'; }
        pintarEsc(p.id, d.iso, cod);
      }));
      dlg.close(); desenharGradeEscala();
    } }, 'Aplicar')] });
}

/* ---- Excel ---- */
let xlsxPronto = null;
function carregarXlsx() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  if (!xlsxPronto) xlsxPronto = new Promise((ok, falha) => {
    const s = document.createElement('script'); s.src = 'xlsx.full.min.js?v=0.18.5'; s.onload = () => ok(window.XLSX);
    s.onerror = () => { xlsxPronto = null; falha(new Error('Não foi possível carregar o leitor de Excel. Verifique se o arquivo xlsx.full.min.js foi publicado junto com o site.')); };
    document.head.append(s);
  });
  return xlsxPronto;
}
function colunaExcel(n) { let s = ''; n++; while (n > 0) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); } return s; }
/* Modelo oficial da escala (arquivo modelo-escala.xlsx publicado junto com o site). T = dia trabalhado, F = folga. */
function baixarModeloEscala() {
  const a = h('a', { href: 'modelo-escala.xlsx?v=20261228', download: 'modelo-escala.xlsx' });
  document.body.append(a); a.click(); a.remove();
  toast('Modelo baixado. Na aba "Escala", preencha cada dia com T (dia trabalhado) ou F (folga); depois use "Importar Excel".');
}
async function exportarEscala(modelo) {
  let X; try { X = await carregarXlsx(); } catch (err) { return toast(erroAmigavel(err), true); }
  const e = S.escala, dias = diasDoMes(e.mes), rows = modelo ? pessoasEscala().filter(podeEditarEsc).sort(byNome) : linhasEscala();
  if (!rows.length) return toast('Não há ninguém para exportar.', true);
  const cab = ['Matrícula', 'Nome', 'Subsetor', 'Nível', 'Regime', 'Gestor', ...dias.map(d => d.d), 'Dias trabalhados'];
  const aoa = [cab, ...rows.map(f => [f.matricula || '', f.nome, f.subsetor || '', f.nivel || '', f.regime || '', nomeGestor(f.gestor_id) || f.gestor_nome || '', ...dias.map(d => modelo ? '' : codEsc(f.id, d.iso)), modelo ? '' : trabalhados(f, dias)])];
  const ws = X.utils.aoa_to_sheet(aoa);
  const c0 = 6, cF = c0 + dias.length - 1;
  rows.forEach((f, i) => { ws[`${colunaExcel(cF + 1)}${i + 2}`] = { t: 'n', v: modelo ? 0 : trabalhados(f, dias), f: `COUNTIF(${colunaExcel(c0)}${i + 2}:${colunaExcel(cF)}${i + 2},"T")` }; });
  ws['!cols'] = [{ wch: 11 }, { wch: 30 }, { wch: 16 }, { wch: 10 }, { wch: 16 }, { wch: 22 }, ...dias.map(() => ({ wch: 4 })), { wch: 16 }];
  const leg = X.utils.aoa_to_sheet([['Código', 'Significado'], ...CODIGOS_ESCALA.map(x => [x.c, x.nome]), [], ['Dica', 'Também são aceitos: "folga", "férias", "trabalho" e horários como 07:00-16:00 (contam como T). Célula em branco = sem alteração.']]);
  leg['!cols'] = [{ wch: 10 }, { wch: 60 }];
  const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, ws, `Escala ${e.mes}`); X.utils.book_append_sheet(wb, leg, 'Legenda');
  X.writeFile(wb, `${modelo ? 'modelo-escala' : 'escala'}-${e.mes}.xlsx`);
  toast(modelo ? 'Modelo baixado: preencha os dias com T, F, FE ou AF e use "Importar Excel".' : 'Escala exportada.');
}

function codigoDeTexto(v) {   // undefined = em branco (não altera); null = não reconhecido
  if (v == null || v instanceof Date) return undefined;
  const s = norm(String(v)).replace(/[.\s]+/g, ' ').trim();
  if (!s) return undefined;
  const T = ['t', 'trab', 'trabalho', 'trabalha', 'trabalhando', 'p', 'presente', 'sim', '1', 'd', 'n', 'dia', 'noite', 'diurno', 'noturno', 'm', 'manha', 'tarde', 'x'];
  const F = ['f', 'folga', 'fg', 'dsr', 'descanso', 'off', 'nao', '0', '-', '--', '/'];
  const FE = ['fe', 'ferias', 'fer', 'fr'];
  const AF = ['af', 'afastado', 'afastada', 'afastamento', 'licenca', 'lic', 'atestado', 'inss', 'lm'];
  if (T.includes(s)) return 'T'; if (F.includes(s)) return 'F'; if (FE.includes(s)) return 'FE'; if (AF.includes(s)) return 'AF';
  if (/^ferias/.test(s)) return 'FE'; if (/^folg/.test(s)) return 'F'; if (/^(afast|licen|atest)/.test(s)) return 'AF'; if (/^trab/.test(s)) return 'T';
  if (/\d{1,2}\s*(:|h)\s*\d{0,2}/.test(s) || /^\d{1,2}\s*(-|as|a)\s*\d{1,2}$/.test(s)) return 'T';
  return null;
}
function diaDoCabecalho(c) {
  if (typeof c === 'number' && Number.isInteger(c) && c >= 1 && c <= 31) return { d: c };
  if (c instanceof Date) { const x = new Date(c.getTime() + 12 * 3600e3); return { d: x.getUTCDate(), mes: `${x.getUTCFullYear()}-${pad(x.getUTCMonth() + 1)}` }; }
  const s = String(c == null ? '' : c).trim();
  if (/^\d{1,2}$/.test(s) && Number(s) >= 1 && Number(s) <= 31) return { d: Number(s) };
  const m = s.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/); if (m && Number(m[1]) >= 1 && Number(m[1]) <= 31) { const y = m[3] ? (m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3])) : null; return { d: Number(m[1]), mes: y ? `${y}-${pad(Number(m[2]))}` : null }; }
  return null;
}
async function importarEscala(arquivo) {
  let X; try { X = await carregarXlsx(); } catch (err) { return toast(erroAmigavel(err), true); }
  const e = S.escala;
  try {
    const wb = X.read(await arquivo.arrayBuffer(), { type: 'array', cellDates: true });
    const nomeAba = wb.SheetNames.find(n => /^escala/i.test(n)) || wb.SheetNames[0], ws = wb.Sheets[nomeAba];
    const rows = X.utils.sheet_to_json(ws, { header: 1, raw: true, defval: null, blankrows: false });
    let hi = -1, iNome = -1, iMat = -1, colDias = {}, mesCab = null;
    for (let i = 0; i < Math.min(rows.length, 25) && hi < 0; i++) {
      const r = rows[i] || []; let n = -1, m = -1; const cd = {}; let mc = null;
      r.forEach((c, j) => { const t = norm(c); if (['nome', 'colaborador', 'colaboradora', 'funcionario', 'nome completo'].includes(t)) n = j; else if (['matricula', 'mat', 'chapa', 'matr'].includes(t)) m = j; else { const d = diaDoCabecalho(c); if (d) { cd[j] = d.d; if (d.mes && !mc) mc = d.mes; } } });
      if (n >= 0 && Object.keys(cd).length >= 20) { hi = i; iNome = n; iMat = m; colDias = cd; mesCab = mc; }
    }
    /* formato do modelo oficial (modelo-escala.xlsx): nomes na coluna A e, no cabeçalho "Data", uma data por coluna (a escala atravessa meses) */
    let modeloOficial = false;
    if (hi < 0) {
      for (let i = 0; i < Math.min(rows.length, 25) && hi < 0; i++) {
        const r = rows[i] || [], datas = [];
        r.forEach((c, j) => { if (c instanceof Date) { const x = new Date(c.getTime() + 12 * 3600e3); datas.push({ j, d: x.getUTCDate(), mes: `${x.getUTCFullYear()}-${pad(x.getUTCMonth() + 1)}` }); } });
        if (datas.length >= 20 && norm(r[0]) === 'data') {
          const cont = {}; datas.forEach(x => { cont[x.mes] = (cont[x.mes] || 0) + 1; });
          const alvo = cont[e.mes] ? e.mes : Object.keys(cont).sort((a, b) => cont[b] - cont[a])[0];
          hi = i; iNome = 0; mesCab = alvo; modeloOficial = true;
          datas.forEach(x => { if (x.mes === alvo) colDias[x.j] = x.d; });
        }
      }
    }
    if (hi < 0) return toast('Não encontrei o cabeçalho da escala. A planilha precisa ter a coluna "Nome" (e, de preferência, "Matrícula") e uma coluna para cada dia do mês (1, 2, 3...). Use "Baixar modelo".', true);
    let mes = e.mes;
    const mn = nomeAba.match(/(\d{4})-(\d{2})/) || null, mn2 = nomeAba.match(/(\d{2})[\/.-](\d{4})/);
    const doArquivo = mn ? `${mn[1]}-${mn[2]}` : mn2 ? `${mn2[2]}-${mn2[1]}` : mesCab;
    if (doArquivo && doArquivo !== e.mes) {
      if (e.rasc.size) return toast(`A planilha é de ${nomeMes(doArquivo)}. Salve ou descarte as alterações do mês atual antes de importar outro mês.`, true);
      if (!confirm(`A planilha é de ${nomeMes(doArquivo)}. Abrir esse mês e carregar a escala nele?`)) return;
      mes = doArquivo; e.mes = mes; await carregarEscalaMes(true);
    }
    const diasMes = new Set(diasDoMes(mes).map(d => d.d));
    const editaveis = pessoasEscala().filter(podeEditarEsc);
    const mat = x => String(x == null ? '' : x).trim().replace(/\.0+$/, '').replace(/^0+/, '');
    const porMat = new Map(), porNome = new Map();
    editaveis.forEach(f => { if (f.matricula) porMat.set(mat(f.matricula), f); const k = norm(f.nome); porNome.set(k, porNome.has(k) ? null : f); });
    const todos = pessoas();
    const motivo = (n, m) => { const f = todos.find(x => (m && x.matricula && mat(x.matricula) === m) || norm(x.nome) === norm(n)); if (!f) return 'não encontrado no cadastro'; if (!temEscala(f)) return `regime "${f.regime || 'não informado'}" não tem escala`; return 'não é seu liderado'; };
    let pessoasOk = 0, celulas = 0, naoReconhecidos = 0; const ignoradas = [], tocadas = new Set();
    rows.slice(hi + 1).forEach(r => {
      const nome = String(r[iNome] == null ? '' : r[iNome]).trim(), m = iMat >= 0 ? mat(r[iMat]) : '';
      if (!nome && !m) return;
      if (modeloOficial && ['dia', 'feriado', 'n da semana', 'no da semana', 'trabalhando (pessoas)', 'folgando (pessoas)', 'minimo exigido', 'situacao do dia'].includes(norm(nome).replace(/[º°]/g, ''))) return;
      const f = (m && porMat.get(m)) || (nome && porNome.get(norm(nome))) || null;
      if (!f) { ignoradas.push(`${nome || m}: ${motivo(nome, m)}`); return; }
      let alterou = false;
      Object.entries(colDias).forEach(([j, d]) => {
        if (!diasMes.has(d)) return;
        const cod = codigoDeTexto(r[j]); if (cod === undefined) return;
        if (cod === null) { naoReconhecidos++; return; }
        const iso = `${mes}-${pad(d)}`; if (codEsc(f.id, iso) !== cod) { pintarEsc(f.id, iso, cod); celulas++; alterou = true; }
      });
      if (!tocadas.has(f.id)) { tocadas.add(f.id); pessoasOk++; } void alterou;
    });
    desenharEscala();
    toast(`Planilha lida: ${plural(pessoasOk, 'pessoa', 'pessoas')}, ${plural(celulas, 'dia alterado', 'dias alterados')}. Confira e clique em "Salvar escala".`);
    if (ignoradas.length || naoReconhecidos) {
      const dlg = modal({ titulo: 'Importação: o que ficou de fora', corpo: h('div', { id: 'esc-import-relato' },
        naoReconhecidos ? h('p', { text: `${plural(naoReconhecidos, 'célula tinha um valor que não consegui interpretar e foi ignorada', 'células tinham valores que não consegui interpretar e foram ignoradas')}. Use T, F, FE, AF, "folga", "férias" ou horários.` }) : null,
        ignoradas.length ? h('div', {}, h('p', { text: `${plural(ignoradas.length, 'linha não foi aplicada', 'linhas não foram aplicadas')}:` }), h('ul', {}, ignoradas.slice(0, 25).map(t => h('li', { text: t })), ignoradas.length > 25 ? h('li', { text: `… e mais ${ignoradas.length - 25}.` }) : null)) : null),
        rodape: [h('button', { class: 'btn primary', type: 'button', onclick: () => dlg.close() }, 'Entendi')] });
    }
  } catch (err) { toast('Não consegui ler esta planilha: ' + (err && err.message ? err.message : err), true); }
}

/* ================= início ================= */
async function boot() {
  subst($('#app'), centro(h('span', { class: 'spinner' }), ' Carregando...'));
  try {
    if (MODO === 'supabase') {
      await carregarScript(SUPABASE_JS);
      const sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
      api = criarApiSupabase(sb);
    } else api = criarApiDemo();
    let recuperacao = false;
    await api.init(() => { recuperacao = true; renderNovaSenha(); });
    const logado = await api.sessao();
    if (recuperacao) return;
    if (logado) await entrarNoApp(); else renderLogin();
  } catch (e) {
    subst($('#app'), centro(h('h2', { text: 'Não foi possível iniciar' }), h('p', { text: erroAmigavel(e) })));
  }
}
boot();
})();
