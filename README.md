# اپوچینو | Appuccino — Coming Soon
صفحه استاتیک فارسی، راست‌چین، واکنش‌گرا؛ بدون نیاز به بک‌اند؛ تنها فونت استعداد از Google Fonts بارگذاری می‌شود. لوگو از فایل اصلی ارسالی (نسخه زرد و مشکی) و لوگوی نوشتاری SVG استفاده شده است. تصویرسازی SVG و انیمیشن‌ها تزئینی‌اند و نشان‌دهنده وضعیت واقعی ایجنت‌ها نیستند.

## اجرای محلی
فایل index.html را در مرورگر باز کنید. فایل CSS نهایی از قبل ساخته شده است. اگر تغییری در کلاس‌های Tailwind یا CSS دادید، با Node.js اجرا کنید:

```sh
npm install
npm run build
```

## انتشار در GitHub Pages
1. یک repository عمومی به نام appuccino-landing (یا USERNAME.github.io) بسازید.
2. محتوای ZIP را در ریشه ریپو قرار دهید. index.html باید در ریشه باشد؛ پوشه assets هم کنار آن باشد. .nojekyll را نیز نگه دارید.
3. Settings > Pages > Build and deployment: Deploy from a branch، شاخه main و / (root)، سپس Save.
4. ابتدا آدرس پیش‌فرض سایت را تست کنید.

## اتصال appuccino.ir در Cloudflare
1. در تنظیمات حساب GitHub > Pages > Add a domain، دامنه را با TXT ارائه‌شده تأیید کنید و TXT را نگه دارید.
2. در Repository > Settings > Pages > Custom domain مقدار appuccino.ir را وارد کنید و Save بزنید. GitHub فایل CNAME را ایجاد می‌کند؛ آن را نگه دارید و در نسخه محلی git pull کنید.
3. در Cloudflare > DNS > Records این رکوردها را با TTL Auto و DNS only اضافه کنید:

| Type | Name | Target |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | appuccino-ir.github.io |

نام حساب فعلی appuccino-ir است؛ نام ریپو نباید در CNAME قرار گیرد. فقط رکوردهای متعارض قبلی وب‌سایت را جایگزین کنید، نه MX یا TXT ایمیل. اگر رکوردهای AAAA قدیمی دارید، حذف یا با مقادیر رسمی GitHub هماهنگ کنید. پس از تأیید DNS، Enforce HTTPS را فعال کنید؛ ممکن است تا ۲۴ ساعت طول بکشد. اگر بعداً Cloudflare Proxy را روشن کردید، از Full (strict) استفاده کنید، نه Flexible.

- [GitHub custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [Domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

برای استفاده تجاری عملیاتی، Cloudflare Pages نیز گزینه‌ای مناسب‌تر برای بررسی است. این صفحه فعلاً یک معرفی موقت است.

## به‌روزرسانی نسخه دوم
فوتر سینمایی با تصاویر اختصاصی شفاف WebP و لوگوی نوشتاری SVG اصلی و متن انتخابی ساخته شده است. فونت Estedad از Google Fonts با وزن متغیر 100–900 و font-display: swap بارگذاری می‌شود؛ در صورت نبود دسترسی، مرورگر از فونت جایگزین استفاده می‌کند.
برای به‌روزرسانی سایت فعلی، فایل‌های ZIP را در همان ریپو جایگزین و commit کنید. فایل CNAME موجود را نگه دارید؛ نسخه حاضر برای appuccino.ir تنظیم شده و CNAME را هم دارد. نیازی به تغییر DNS یا ساخت ریپوی جدید نیست.
