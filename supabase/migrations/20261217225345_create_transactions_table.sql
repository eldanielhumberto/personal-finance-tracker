create type transaction_type as enum ('amount', 'expense');

create table transactions (
    id uuid primary key default uuid_generate_v4(),
    user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
    type public.transaction_type not null,
    amount real not null,
    category varchar(60) not null unique references public.categories(text) on delete cascade,
    description text not null,
    created_at date
);

alter table public.transactions enable row level security;

create policy "Read transactions"
    on public.transactions
    for select to authenticated
    using (auth.uid() = user_id);

create policy "Create transactions"
    on public.transactions
    for insert to authenticated
    with check (auth.uid() = user_id);

create policy "Delete transactions"
    on public.transactions
    for delete to authenticated
    using (auth.uid() = user_id);

create policy "Update transactions"
  on public.transactions
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
