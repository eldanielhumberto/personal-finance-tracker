begin;

set local role authenticated;

select set_config(
  'request.jwt.claims',
  '{"sub":"dbe14dcc-803e-4c77-b341-33fac9548932","role":"authenticated"}',
  true
);

select auth.uid();
select * from public.effective_categories;

rollback;


create or replace view public.effective_categories
with (security_invoker = true) as
select
  c.id as override_id,
  g.text as global_category_id,
  coalesce(c.text, g.text) as text,
  'global'::text as source
from public.global_categories g
left join public.categories c
  on c.global_category_id = g.text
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