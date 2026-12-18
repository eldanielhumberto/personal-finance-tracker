select
  t.id,
  coalesce(t.custom_category_id::text, t.global_category_id::text) as category_id,
  case
    when t.custom_category_id is not null then 'custom'
    else 'global'
  end as category_source
from public.transactions t
left join public.categories c_override
  on t.global_category_id is not null
 and c_override.global_category_id = t.global_category_id
 and c_override.user_id = t.user_id
left join public.categories c_custom
  on t.custom_category_id is not null
 and c_custom.id = t.custom_category_id
 and c_custom.user_id = t.user_id;