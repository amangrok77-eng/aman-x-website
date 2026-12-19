-- SAMPLE DATA ONLY.
-- Do not treat these rows as real technicians, products, prices, or contact details.
-- Run after the migration if you want to preview assignment and the store.
-- Safe to skip. Delete later with:
--   delete from public.technicians where is_sample = true;
--   delete from public.products where is_sample = true;

insert into public.technicians (display_name, specialties, is_available, is_sample, coverage_note)
select *
from (
  values
    ('فني تجريبي — خدمات منزلية', array['home'], true, true, 'sample'),
    ('فني تجريبي — مشاريع', array['projects'], true, true, 'sample'),
    ('فني تجريبي — شركات', array['companies'], true, true, 'sample'),
    ('فني تجريبي — دعم فني', array['technical_support'], true, true, 'sample')
) as sample(display_name, specialties, is_available, is_sample, coverage_note)
where not exists (
  select 1 from public.technicians where is_sample = true
);

insert into public.products (
  name_ar,
  name_en,
  description_ar,
  description_en,
  category,
  price_amount,
  currency_code,
  is_public,
  is_sample,
  sort_order
)
select *
from (
  values
    (
      'جهاز توجيه',
      'Router',
      'مثال على منتج شبكي. محتوى تجريبي، والسعر غير مضاف.',
      'Example network product. Sample content, with no price.',
      'network',
      null::numeric,
      null::text,
      true,
      true,
      1
    ),
    (
      'نقطة وصول',
      'Access point',
      'مثال على جهاز تغطية. محتوى تجريبي، والسعر غير مضاف.',
      'Example coverage device. Sample content, with no price.',
      'devices',
      null::numeric,
      null::text,
      true,
      true,
      2
    ),
    (
      'كيبل شبكة',
      'Network cable',
      'مثال على مستلزم شبكة. الطول والسعر يضيفهم المالك لاحقًا.',
      'Example network supply. The owner adds the length and price later.',
      'accessories',
      null::numeric,
      null::text,
      true,
      true,
      3
    ),
    (
      'محول شبكة',
      'Network switch',
      'مثال على محول شبكة. محتوى تجريبي للعرض فقط.',
      'Example network switch. Sample content for display only.',
      'network',
      null::numeric,
      null::text,
      true,
      true,
      4
    )
) as sample(
  name_ar,
  name_en,
  description_ar,
  description_en,
  category,
  price_amount,
  currency_code,
  is_public,
  is_sample,
  sort_order
)
where not exists (
  select 1 from public.products where is_sample = true
);
