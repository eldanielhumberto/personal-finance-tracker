create table global_categories (    
  id uuid primary key default uuid_generate_v4(),
  text VARCHAR(60) not null 
);

alter table public.global_categories enable row level security;

create policy "Read global categories"
  on public.global_categories
  for select
  to anon, authenticated
  using (true);


create table categories (
  id uuid primary key default uuid_generate_v4(),
  global_category_id uuid references public.global_categories(id),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  text varchar(60) not null
);


alter table public.categories enable row level security;

create policy "Read categories"
    on public.categories
    for select to authenticated
    using (auth.uid() = user_id);

create policy "Create categories"
    on public.categories
    for insert to authenticated
    with check (auth.uid() = user_id);

create policy "Delete categories"
    on public.categories
    for delete to authenticated
    using (auth.uid() = user_id);

create policy "Update categories"
  on public.categories
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
