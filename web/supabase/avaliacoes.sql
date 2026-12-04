-- Avaliações dos protótipos (/avaliar e /ed). Cole no SQL Editor do projeto Supabase da Frente.
-- O site só consegue INSERIR; para ler as respostas, use o Table Editor do dashboard.
create table if not exists public.avaliacoes (
  id bigint generated always as identity primary key,
  criado_em timestamptz not null default now(),
  pagina text not null check (char_length(pagina) between 1 and 80),
  voto text not null check (voto in ('gostei', 'ajustes', 'nao')),
  comentario text check (char_length(comentario) <= 1000),
  nome text check (char_length(nome) <= 80)
);

alter table public.avaliacoes enable row level security;

drop policy if exists "anon pode inserir avaliacoes" on public.avaliacoes;
create policy "anon pode inserir avaliacoes" on public.avaliacoes
  for insert to anon with check (true);

revoke all on public.avaliacoes from anon, authenticated;
grant insert on public.avaliacoes to anon;
