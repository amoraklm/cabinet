# کابینت‌سازی ترکمن — وب‌سایت رسمی

وب‌سایت چندصفحه‌ای، فارسی و راست‌به‌چپ برای «کابینت‌سازی ترکمن» (قم)، ساخته‌شده با
**Next.js App Router**، **TypeScript**، **Tailwind CSS v4** و **PostgreSQL / Drizzle ORM**.

هدف تجاری سایت، تبدیل بازدیدکننده به **تماس واقعی یا درخواست مشاورهٔ ثبت‌شده** است.

---

## ۱. اجرای محلی

```bash
npm install
cp .env.example .env      # سپس مقادیر را تنظیم کنید
npx drizzle-kit push      # ساخت جدول درخواست‌های مشاوره
npm run dev               # اجرا روی http://localhost:3000
```

اسکریپت‌های موجود:

| دستور | کار |
| --- | --- |
| `npm run dev` | سرور توسعه |
| `npm run build` | بیلد تولید |
| `npm run start` | اجرای نسخهٔ تولید |
| `npm run typecheck` | بررسی TypeScript |
| `npm run lint` | بررسی ESLint |

### متغیرهای محیطی

```env
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

- `DATABASE_URL` برای ذخیرهٔ درخواست‌های مشاوره و healthcheck لازم است.
- `NEXT_PUBLIC_SITE_URL` دامنهٔ نهایی سایت است و در canonical، Open Graph، `sitemap.xml` و
  `robots.txt` استفاده می‌شود. **پیش از انتشار، دامنهٔ واقعی را جایگزین کنید.**

> پیش از انتشار هیچ کلید یا رمزی نباید در کد قرار بگیرد. تنها متغیر عمومی، نشانی دامنه است.

---

## ۲. معماری پروژه

```text
src/
├── app/
│   ├── page.tsx                 صفحهٔ اصلی
│   ├── about/page.tsx           دربارهٔ ما
│   ├── services/
│   │   ├── page.tsx             فهرست خدمات
│   │   └── [slug]/page.tsx      صفحهٔ اختصاصی هر خدمت (۶ صفحه)
│   ├── portfolio/
│   │   ├── page.tsx             گالری با فیلتر و لایت‌باکس
│   │   └── [slug]/page.tsx      جزئیات طرح (۱۲ صفحه)
│   ├── contact/page.tsx         تماس، نقشه و فرم مشاوره
│   ├── api/health/route.ts      healthcheck دیتابیس
│   ├── api/consultation/route.ts ثبت درخواست مشاوره
│   ├── icon.svg                 فاوآیکون اختصاصی
│   ├── sitemap.ts / robots.ts   SEO فنی
│   └── layout.tsx               RTL، متادیتا، هدر/فوتر، LocalBusiness JSON-LD
├── components/
│   ├── layout/                  هدر، فوتر، نوار تماس موبایل
│   ├── home/                    هیرو و بخش نمونه‌کارهای منتخب
│   ├── sections/                PageHero، CTA، FAQ
│   └── ui/                      آیکون‌ها، لوگو، فرم، گالری، Reveal، …
├── db/                          اتصال Drizzle و اسکیمای PostgreSQL
└── lib/                         دادهٔ مرکزی برند، خدمات، طرح‌ها و اعتبارسنجی
```

### منابع دادهٔ مرکزی

| داده | فایل |
| --- | --- |
| اطلاعات تماس، آدرس، ناوبری، مزیت‌ها، مراحل کار، سبک‌ها، متریال، FAQ | `src/lib/site.ts` |
| شش خدمت و محتوای صفحات خدمات | `src/lib/services.ts` |
| دوازده طرح گالری + دسته‌بندی‌ها | `src/lib/projects.ts` |

برای جایگزینی تصاویر یا افزودن طرح واقعی، فقط همین فایل‌ها و پوشهٔ `public/images/` را
تغییر دهید؛ صفحات به‌صورت خودکار (Static Generation و `generateStaticParams`) به‌روز می‌شوند.

---

## ۳. Design System

- **رنگ‌ها (CSS Variables / Tailwind Theme):** Ivory `#F5F1E8`، Paper `#FBF8F1`،
  Cream `#EFE7D9`، Ink `#1E1D19`، Charcoal `#2A2823`، Walnut `#57402E`، Bronze `#A9825A`،
  Muted `#7C7668`، Line `#E2DACB`.
- **تایپوگرافی:** Vazirmatn Variable (self-host از `@fontsource-variable/vazirmatn`)،
  مقیاس `.display` / `.display-sm` / `.title-md` / `.lead` / `.body-text` با فاصلهٔ خط مناسب فارسی.
- **شعاع گوشه:** ۲ تا ۶ پیکسل (زبان معماری، بدون کارت‌های گرد).
- **سایه:** ملایم و کم‌مصرف؛ جداسازی بصری عمدتاً با خطوط نازک (`--color-line`).
- **Buttonها:** `.btn-primary`، `.btn-outline`، `.btn-light`، `.btn-on-dark`، `.btn-sm`.
- **فرم‌ها:** `.field-label`، `.field-input`، `.field-error`، `.field-hint` با حالت focus و invalid.
- **شبکه و کانتینر:** `.container-page` (حداکثر ۱۳۴۰px)، `.container-narrow`، `.section-y`.
- **حرکت:** Reveal با IntersectionObserver + احترام کامل به `prefers-reduced-motion`.

همهٔ صفحات از همین توکن‌ها استفاده می‌کنند؛ استایل صفحه‌به‌صفحه به‌صورت پراکنده نوشته نشده است.

### دسترس‌پذیری

- RTL کامل (`<html lang="fa" dir="rtl">`)، لینک پرش به محتوا، `aria-current` در ناوبری،
  `aria-expanded` برای منوی موبایل، مدیریت Escape و قفل اسکرول در منو/لایت‌باکس،
  برچسب برای همهٔ فیلدها، `aria-invalid` و پیام خطای متصل، کنتراست متن‌های اصلی،
  و `focus-visible` مشخص.

---

## ۴. فرم مشاوره — رفتار واقعی

- اعتبارسنجی سمت کاربر و **همان اعتبارسنجی در سرور** (`src/lib/validation.ts`): نام حداقل ۲ نویسه،
  موبایل ایرانی `09xxxxxxxxx` با پذیرش ارقام فارسی/عربی، طول توضیحات حداکثر ۸۰۰ نویسه.
- ارسال به `POST /api/consultation` و ذخیره در جدول `consultation_requests`.
- پیام موفقیت **فقط پس از درج واقعی رکورد** و همراه با کد پیگیری نمایش داده می‌شود. در صورت خطای
  دیتابیس یا شبکه، پیام خطای شفاف و راه تماس مستقیم نشان داده می‌شود (هیچ موفقیت کاذبی وجود ندارد).
- فیلد honeypot برای جلوگیری از ارسال ربات‌ها.

مشاهدهٔ درخواست‌های ثبت‌شده:

```bash
psql "$DATABASE_URL" -c "select id, name, phone, service, created_at from consultation_requests order by created_at desc limit 20;"
```

---

## ۵. SEO

- Title و Description اختصاصی برای همهٔ صفحات + canonical + Open Graph + Twitter.
- `sitemap.xml` و `robots.txt` پویا از مسیر `src/app`.
- Structured Data: `LocalBusiness` / `HomeAndConstructionBusiness`، `WebSite`، `Service` و
  `BreadcrumbList`، `FAQPage`. **فقط اطلاعات واقعی** (نام، تلفن، نشانی، حوزهٔ فعالیت) درج شده
  است؛ هیچ امتیاز، نظر مشتری یا آمار ساختگی وجود ندارد.
- عبارت‌های هدف در محتوای صفحات: کابینت، کابینت MDF، کابینت فلزی، ساخت کابینت آشپزخانه،
  کمد دیواری، کابینت کلاسیک/نئوکلاسیک/مدرن، نصب و تعمیر کابینت، سفارش کابینت، کابینت‌سازی در قم.
- Alt تصاویر توصیفی و مرتبط است؛ تصاویر خارج از viewport اولیه با `next/image` به‌صورت lazy
  بارگذاری می‌شوند.

---

## ۶. شفافیت محتوای تصویری (مهم)

تصاویر گالری و بخش‌های خدماتی، عکس‌های **مرجع سبک و متریال** از منابع استاک با مجوز آزاد
(Pexels) هستند و در رابط کاربری با برچسب «طرح نمایشی / تصویر مرجع» مشخص شده‌اند؛ آن‌ها به‌عنوان
پروژهٔ اجراشدهٔ واقعی معرفی نمی‌شوند. برای انتشار نهایی، عکس‌های واقعی پروژه‌ها و کارگاه را در
`public/images/` قرار داده و مسیرها را در `src/lib/projects.ts`، `src/lib/services.ts` و
`src/lib/site.ts` جایگزین کنید.

اطلاعات ثبت‌نشده (مانند ساعات کاری رسمی، سال دقیق شروع فعالیت یا شبکه‌های اجتماعی) با
«Placeholder شفاف» مشخص شده‌اند و نباید بدون تأیید کارفرما به ادعا تبدیل شوند.

---

## ۷. انتشار

### Vercel (پیشنهادی)

1. مخزن را به Vercel متصل کنید.
2. متغیرهای `DATABASE_URL` (PostgreSQL) و `NEXT_PUBLIC_SITE_URL` را در Environment Variables ثبت کنید.
3. `npx drizzle-kit push` را روی دیتابیس تولید اجرا کنید.
4. Build Command پیش‌فرض (`next build`) کافی است.

### هر هاست Node.js

```bash
npm ci
npx drizzle-kit push
npm run build
npm run start   # PORT پیش‌فرض ۳۰۰۰
```

برای میزبانی کاملاً استاتیک، صفحات محتوایی قابل export هستند، اما **فرم مشاوره به یک سرور
Node و PostgreSQL نیاز دارد**؛ اگر بک‌اند حذف شود باید فرم به سرویس دیگری متصل یا غیرفعال شود
تا پیام موفق کاذب نمایش داده نشود.

---

## ۸. گزارش تست

| مورد | وضعیت |
| --- | --- |
| `next typegen` | ✅ |
| `tsc --noEmit` | ✅ |
| `next build` (تولید صفحه‌های استاتیک) | ✅ |
| healthcheck `/api/health` با اتصال PostgreSQL | ✅ |
| ثبت واقعی فرم مشاوره در دیتابیس | ✅ (پس از `drizzle-kit push`) |
| RTL، منوی موبایل، فیلتر و لایت‌باکس گالری | پیاده‌سازی و بررسی کد ✅ — تست تعاملی نهایی در مرورگر توسط کارفرما انجام شود |
| پاسخ ۲۰۰ برای همهٔ صفحات، ۴۰۴ برای مسیر نامعتبر و ۲۰۰ برای تصاویر | ✅ (crawl با curl) |

### محدودیت‌ها و کارهای بعدی

- تصاویر واقعی پروژه‌ها و پرترهٔ کارگاه باید جایگزین تصاویر مرجع شوند.
- نقشه، موقعیت تقریبی میدان توحید را نشان می‌دهد؛ برای پین دقیق، مختصات کارگاه را ثبت کنید.
- ساعات کاری رسمی، سال شروع فعالیت و لینک شبکه‌های اجتماعی پس از تأیید کارفرما اضافه شود.
- اتصال به سرویس پیامک/واتساپ برای اطلاع فوری از درخواست جدید (اختیاری).
