# أمان إكس

موقع أمان إكس (AMAN X). الاسم من كلمة «الأمان»، والشعار:

> من بيتك لمشروعك وشركتك، AMAN X معك

اللغة الأساسية عربية من اليمين لليسار، بصياغة خليجية. فيه زر يبدّل إلى الإنجليزية إذا احتجت.

الموقع يعرض الخدمات المنزلية، والمشاريع، والشركات، والدعم الفني (مثل أعطال شبكة الإنترنت)، ومتجر المنتجات التقنية. العميل يرسل طلبًا، وإذا فيه فني متاح بنفس التخصص النظام يربطه بالطلب. الفني يجيك للموقع. بيانات الفني ما تنشر في الصفحات.

## التشغيل

تحتاج Node.js 20 أو أحدث.

```bash
npm install
cp .env.example .env.local
npm run dev
```

افتح `http://localhost:3000`.

للبناء والتشغيل الإنتاجي:

```bash
npm run build
npm run start
```

إذا تركت `.env.local` فاضي، الصفحات تشتغل. المتجر يعرض منتجات تجريبية واضحة، ونماذج الإرسال تقول إن الحفظ مو مفعّل. ما ينحفظ شيء.

## متغيرات البيئة

انسخ `.env.example` إلى `.env.local`. لا ترفع `.env.local` إلى Git.

| المتغير | مطلوب | الوظيفة |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | لا | رابط مشروع Supabase، مثل `https://xxxxxxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | لا | مفتاح `anon` العام فقط |
| `NEXT_PUBLIC_SITE_URL` | لا | رابط الموقع النهائي، مثل `https://example.com`. يستخدم لخريطة الموقع وصور المشاركة |

لا تحط مفتاح `service_role` في أي متغير يبدأ بـ `NEXT_PUBLIC_`، ولا داخل كود الواجهة. مفتاح `anon` ينشر مع الموقع، والحماية من سياسات قاعدة البيانات.

Next يقرأ `NEXT_PUBLIC_` وقت التشغيل في `npm run dev`، ويدمجها في البناء عند `npm run build`. بعد ما تعدل `.env.local` أعد تشغيل الأمر. إذا بنيت الموقع بدون المفاتيح، النسخة المنشورة تبقى على المحتوى التجريبي إلى أن تعيد البناء بالمفاتيح.

## ربط Supabase

الخطة المجانية تكفي.

1. أنشئ مشروعًا على [Supabase](https://supabase.com).
2. من SQL Editor شغّل الملف `supabase/migrations/20261218120000_initial_schema.sql` مرة واحدة.
3. اختياري للمعاينة فقط: شغّل `supabase/seed.sample.sql`. هذا الملف فنيين ومنتجات تجريبية، مو بيانات حقيقية. احذفه قبل التشغيل الفعلي بالأوامر الموجودة داخل الملف.
4. من Project Settings ثم API انسخ Project URL ومفتاح `anon` `public`.
5. حطهم في `.env.local`.
6. أعد تشغيل الموقع.

إذا احتجت تعيد الهجرة من الصفر، الأوامر المعطّلة في أول ملف الهجرة تحذف الجداول. لا تشغّلها على قاعدة فيها طلبات حقيقية إلا وأنت قاصد.

### الجداول

| الجدول | الوظيفة | الزائر |
| --- | --- | --- |
| `technicians` | الفنيون الداخليون، تخصصاتهم، وتوفرهم | ما يقدر يقرأهم |
| `service_requests` | طلبات الخدمة | يرسل عن طريق الدالة فقط، وما يقرأ الطلبات |
| `products` | منتجات المتجر | يقرأ الصفوف اللي `is_public = true` |
| `contact_messages` | رسائل التواصل | يرسل عن طريق الدالة فقط، وما يقرأ الرسائل |

أمان الصفوف (RLS) مفعّل على الجداول الأربعة. صلاحيات `anon` و `authenticated` هي قراءة المنتجات العامة فقط. ما فيه سياسة تسمح لهم يقرأون أو يعدّلون الفنيين أو الطلبات أو الرسائل.

الإرسال يتم بدالتين `security definer`:

- `submit_service_request` تحفظ الطلب وترجع `{ ok, reference_code, status }` بدون اسم الفني أو رقمه.
- `submit_contact_message` تحفظ الرسالة وترجع `{ ok }`.

قبل الحفظ، دالة التفعيل تختار فنيًا إذا كان `is_available = true` ونوع الطلب موجود داخل `specialties`. الاختيار للأقل تعيينًا مؤخرًا. إذا ما فيه فني، الحالة تبقى `new`. الفني يقدر يغطي أكثر من تخصص، والقيم المسموحة:

- `home` خدمات منزلية
- `projects` مشاريع
- `companies` شركات
- `technical_support` الدعم الفني

أنواع العطل المسموحة: `internet_network`، `connection`، `device_setup`، `other`. الدعم الفني يتطلب نوع عطل.

إضافة فني من محرر SQL. الرقم داخلي واختياري، وما يظهر في الموقع. لا تكتب رقمًا غير حقيقي:

```sql
insert into public.technicians (display_name, specialties, is_available, coverage_note)
values ('اسم الفني', array['technical_support'], true, 'ملاحظة داخلية عن التغطية');
```

إضافة منتج. خلّ `price_amount` فاضي إلى أن يكون عندك سعر فعلي، وخلّ `currency_code` رمز ISO من ثلاث حروف مثل ما تبي العملة، أو خله فاضي:

```sql
insert into public.products (
  name_ar, name_en, description_ar, description_en, category,
  price_amount, currency_code, is_public, is_sample, sort_order
) values (
  'اسم المنتج',
  'Product name',
  'وصف المنتج',
  'Product description',
  'network',
  null,
  null,
  true,
  false,
  10
);
```

التصنيفات المعروفة في الواجهة: `network` و `devices` و `accessories`. أي تصنيف ثاني قصير يظهر كنص كما هو.

حذف بيانات المعاينة:

```sql
delete from public.technicians where is_sample = true;
delete from public.products where is_sample = true;
```

الطلبات والرسائل تشوفها من Table Editor في Supabase بحسابك. ما فيه لوحة إدارة داخل الموقع، وما فيه حسابات للعملاء.

مثال تحقق إن القراءة العامة تقتصر على المنتجات. استبدل القيم من `.env.local`:

```bash
curl "$NEXT_PUBLIC_SUPABASE_URL/rest/v1/products?select=name_ar&is_public=eq.true" \
  -H "apikey: $NEXT_PUBLIC_SUPABASE_ANON_KEY" \
  -H "Authorization: Bearer $NEXT_PUBLIC_SUPABASE_ANON_KEY"
```

نفس المفتاح على `service_requests` أو `technicians` أو `contact_messages` لازم يرفض القراءة.

شكل رقم الجوال المقبول: من 8 إلى 15 رقم، مع `+` اختياري في البداية. الأرقام العربية تتحول لأرقام إنجليزية قبل الحفظ. هذا شكل للصيغة فقط، مو رقم للنشاط: `12345678`.

## المحتوى التجريبي

المنتجات التجريبية في الواجهة موجودة في `src/lib/sample-products.ts`. تستخدم في حالتين بس:

- متغيرات Supabase مو موجودة أو الرابط غير صالح.
- الربط موجود بس قراءة المنتجات فشلت.

كل منتج تجريبي عليه `is_sample` وبدون سعر، والواجهة تبين شارة «تجريبي» وتنبيه فوق الشبكة.

إذا الربط شغال والجدول فاضي، الصفحة تقول ما فيه منتجات منشورة، وما تعرض العينات بدالها.

## الشعار والألوان

`public/brand/aman-x-logo.jpg` هو ملف الشعار المعتمد. استخدمه كما هو، ولا تعيد رسمه ولا تبدل رسم الأيقونة أو الكلمة.

`public/brand/aman-x-icon.png` أيقونة التطبيق الأصلية، وتستخدم كأيقونة المتصفح فقط.

الألوان مأخوذة من ملف الشعار:

| الاستخدام | اللون |
| --- | --- |
| كحلي النص | `#2A3948` |
| تركواز | `#20AFB3` |
| درجة وسطى | `#58D1BE` |
| نعناعي | `#8DF2CA` |
| خلفية الشعار والصفحة | `#FEFEF9` |

أزرار النص الأبيض تستخدم `#0C6E76`، وهي نفس العائلة بدرجة أغمق عشان النص يقرأ بوضوح على الخلفية الفاتحة.

## الصفحات

- `/` الرئيسية
- `/services` الخدمات
- `/support` طلب دعم فني، ونفس النموذج لباقي الخدمات عبر `?service=home` أو `projects` أو `companies` أو `technical_support`
- `/store` المتجر
- `/about` عن أمان إكس
- `/contact` تواصل، ومع `?product=` يجهز موضوع الرسالة

اللغة في كوكي اسمه `locale`. الرابط نفسه يفتح بالعربي إلى أن الزائر يبدّل اللغة.

## بيانات يضيفها المالك

الموقع يتركها فاضية عمدًا، وما يحط بدالها رقم أو عنوان أو سعر أو شهادة أو إحصائية:

- رقم الجوال الرسمي
- البريد الرسمي
- العنوان أو نطاق التغطية
- ساعات العمل
- السجل التجاري، إذا رغب بعرضه
- حسابات التواصل، إذا رغب
- أسعار المنتجات والعملة
- صور المنتجات إذا رغب. ما فيه حقل صورة حاليًا
- أسماء الفنيين وتخصصاتهم وتوفرهم. أرقامهم تبقى داخل الجدول إذا احتجتها، وما تنشر في الموقع
- طريقة الدفع إذا أراد بيعًا من المتجر. الدفع الإلكتروني غير مبني في هالنسخة، والاستفسار عن المنتج يروح لنموذج التواصل

## المستودع

GitHub مو مربوط حاليًا. المستودع الخاص موجود على Origin:

https://origin.cursor.com/git/aman-grok/tmp-5968be2afe82e512

الاسم الحالي مسودة. إذا تبي اسمًا ثابتًا، حدده وبعدها ينشر المستودع بهالاسم.

---

# AMAN X

Arabic-first website for AMAN X. The name comes from «الأمان». The slogan is:

> من بيتك لمشروعك وشركتك، AMAN X معك

The interface is Gulf Arabic, right to left, with an English switch. It presents home services, projects, companies, technical support (for example internet network faults), and a tech store. A customer submits a request. If an available technician matches the specialty, the database links them. Technician details are not shown on the site.

## Run

Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

```bash
npm run build
npm run start
```

With an empty `.env.local`, pages still render. The store shows labeled sample products, and the forms say that saving is not enabled.

## Environment

Copy `.env.example` to `.env.local`. Do not commit `.env.local`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | No | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No | The anon public key only |
| `NEXT_PUBLIC_SITE_URL` | No | Public site URL for the sitemap and social images |

Never put the `service_role` key in a `NEXT_PUBLIC_` variable or in client code. The anon key is public by design. Row level security is what limits it.

Restart `npm run dev` after editing `.env.local`. For production, the values are read at `npm run build`. Rebuild after you add them.

## Supabase

The free plan is enough.

1. Create a project at [Supabase](https://supabase.com).
2. In the SQL editor, run `supabase/migrations/20261218120000_initial_schema.sql` once.
3. Optional preview only: run `supabase/seed.sample.sql`. Those rows are samples. Delete them before real use. The delete statements are in that file.
4. Copy the project URL and the anon public key into `.env.local`.
5. Restart the site.

`technicians`, `service_requests`, and `contact_messages` are not readable by anonymous visitors. `products` are readable only when `is_public` is true. Inserts go through `submit_service_request` and `submit_contact_message`. The request function returns a reference code and a status of `assigned` or `new`. It does not return the technician.

Assignment picks an available technician whose `specialties` array contains the service type, preferring the one assigned least recently. Specialties are `home`, `projects`, `companies`, and `technical_support`.

Read requests in the Supabase table editor with your own account. There is no admin UI and no customer login in this site.

A format-only phone example, not a business number, is `12345678`: 8 to 15 digits, optional leading `+`.

To confirm the public key cannot read requests, call the REST API for `service_requests` with the anon key. It should be denied. The same key can select public products.

## Sample content

`src/lib/sample-products.ts` is used only when Supabase is not configured or the product read fails. Sample rows have no price and are badged in the UI. A connected database with zero products shows an empty store, not the samples.

## Brand

`public/brand/aman-x-logo.jpg` is the approved logo file. Use that file. Do not redraw it.

`public/brand/aman-x-icon.png` is the original app icon and is used only as the browser icon.

Colors sampled from the logo: navy `#2A3948`, turquoise `#20AFB3`, mid `#58D1BE`, mint `#8DF2CA`, background `#FEFEF9`. White button text uses `#0C6E76` so the contrast stays readable.

## Pages

- `/` home
- `/services` services
- `/support` technical support request, also used for the other services
- `/store` store
- `/about` about
- `/contact` contact

The language cookie is `locale`. Shared links open in Arabic until the visitor switches.

## Owner details still to add

The site leaves these blank on purpose. Do not invent them:

- Official mobile number
- Official email
- Address or coverage area
- Working hours
- Commercial registration, if it should be shown
- Social accounts, if they should be shown
- Product prices and currency
- Product images, if wanted. There is no image column yet
- Technician names, specialties, and availability. Internal phone numbers stay in the table and are not published
- A payment method if the store should sell directly. Checkout is not built. Product questions go to the contact form

## Repository

GitHub is not connected. The private repository is on Origin:

https://origin.cursor.com/git/aman-grok/tmp-5968be2afe82e512

The current name is a draft. Publishing a permanent name can be done when you choose one.
