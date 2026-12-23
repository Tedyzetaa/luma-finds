-- Luma Finds — migração inicial para Supabase
-- Rode este script no SQL Editor do seu projeto Supabase
-- (https://app.supabase.com/project/_/sql/new)

-- 1) Extensão para gerar UUIDs (já vem habilitada na maioria dos projetos
--    Supabase, mas não custa garantir)
create extension if not exists pgcrypto;

-- 2) Tabela de produtos
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  descricao text not null default '',
  categoria text not null default 'Geral',
  preco_exibicao text not null default '',
  imagem text not null,
  imagens text[] not null default '{}',
  link_redirecionamento text not null,
  destaque boolean not null default false,
  ativo boolean not null default true,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create index if not exists products_categoria_idx on public.products (categoria);
create index if not exists products_ativo_idx on public.products (ativo);
create index if not exists products_criado_em_idx on public.products (criado_em desc);

-- 3) Row Level Security
-- O backend do Next.js acessa a tabela com a service role key (que ignora
-- RLS), então essas políticas são uma segunda camada de proteção — úteis
-- caso a tabela venha a ser lida diretamente do browser com a chave anon
-- no futuro. Elas NÃO são o mecanismo principal de controle de acesso hoje.
alter table public.products enable row level security;

drop policy if exists "Leitura pública de produtos ativos" on public.products;
create policy "Leitura pública de produtos ativos"
  on public.products for select
  to anon, authenticated
  using (ativo = true);

-- 4) Trigger para manter atualizado_em em dia em qualquer UPDATE
create or replace function public.set_atualizado_em()
returns trigger as $$
begin
  new.atualizado_em = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_products_atualizado_em on public.products;
create trigger trg_products_atualizado_em
  before update on public.products
  for each row
  execute function public.set_atualizado_em();

-- 5) Sem seed: o catálogo começa vazio e é alimentado pelo painel admin.

-- 6) Bucket de Storage para as imagens enviadas pelo painel admin
insert into storage.buckets (id, name, public)
values ('produtos-imagens', 'produtos-imagens', true)
on conflict (id) do nothing;

-- Leitura pública das imagens (o bucket já é público, mas a policy reforça)
drop policy if exists "Leitura pública de imagens de produtos" on storage.objects;
create policy "Leitura pública de imagens de produtos"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'produtos-imagens');

-- Upload/edição/remoção passam pela rota /api/upload usando a service role
-- key no servidor, que ignora RLS — não é necessário criar policies de
-- insert/update/delete para o cliente aqui.
