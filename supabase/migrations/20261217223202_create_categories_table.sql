create table categories (
  text VARCHAR(60) PRIMARY KEY
);

alter table public.categories enable row level security;
create policy "Read categories"
  on public.categories
  for select
  to anon, authenticated
  using (true);
