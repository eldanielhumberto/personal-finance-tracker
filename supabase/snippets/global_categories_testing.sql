create or replace view public.effective_categories
with (security_invoker = true) as
select
  c.id as override_id,
  g.text as global_category_id,
  coalesce(c.text, g.text) as text,
  'global'::text as source
from public.global_categories g
left join public.categories c
  on c.global_category_id = g.id
 and c.user_id = auth.uid()

union all

select
  c.id as override_id,
  null::varchar(60) as global_category_id,
  c.text as text,
  'custom'::text as source
from public.categories c
where c.user_id = auth.uid()
  and c.global_category_id is null;