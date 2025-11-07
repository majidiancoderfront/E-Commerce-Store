# فروشگاه اینترنتی - E-Commerce Store

یک فروشگاه اینترنتی مدرن و کامل ساخته شده با Next.js، TypeScript، Zustand و Bootstrap.

## ✨ ویژگی‌ها

### 🛍️ عملکردهای اصلی
- ✅ TypeScript برای قابلیت اطمینان و مدیریت کد
- ✅ فراخوانی محصولات از Fake Store API
- ✅ مدیریت سبد خرید با Zustand (با پشتیبانی از localStorage)
- ✅ رابط کاربری واکنش‌گرا با Bootstrap
- ✅ انیمیشن‌های زیبا با Framer Motion
- ✅ جستجوی محصولات
- ✅ صفحات جزئیات محصول
- ✅ مدیریت سبد خرید (افزودن، ویرایش، حذف)

### 🎨 طراحی و تجربه کاربری
- ✅ تم تاریک/روشن (Dark/Light Theme)
- ✅ طراحی مدرن و جذاب با گرادیان‌های رنگی
- ✅ فونت فارسی Yekan Bakh
- ✅ رابط کاربری کاملاً واکنش‌گرا برای موبایل و دسکتاپ
- ✅ انیمیشن‌های نرم و حرفه‌ای

### 👤 سیستم احراز هویت
- ✅ صفحه ورود (Login)
- ✅ صفحه ثبت‌نام (Register)
- ✅ مدیریت جلسه کاربر با localStorage
- ✅ محافظت از صفحات حساس

### 📦 پنل کاربری کامل
- ✅ داشبورد با آمار و اطلاعات کلی
- ✅ مدیریت اطلاعات شخصی
- ✅ تاریخچه سفارشات
- ✅ مدیریت آدرس‌ها (افزودن، ویرایش، حذف)
- ✅ تغییر رمز عبور
- ✅ تنظیمات حساب کاربری

### 🛒 فرآیند خرید
- ✅ سبد خرید با قابلیت ویرایش
- ✅ صفحه تکمیل سفارش (Checkout)
- ✅ ذخیره سفارشات در پنل کاربری
- ✅ نمایش وضعیت سفارشات

### 📄 صفحات اضافی
- ✅ صفحه درباره ما (About Us)
- ✅ صفحه اعتماد مشتریان (Testimonials)
- ✅ صفحه اصلی با Hero Section

### 🔒 امنیت و بهینه‌سازی
- ✅ اعتبارسنجی ورودی‌ها
- ✅ Security Headers
- ✅ بهینه‌سازی تصاویر با Next.js Image
- ✅ Error Boundary برای مدیریت خطاها

## 🚀 نصب و راه‌اندازی

### پیش‌نیازها
- Node.js 18.x یا بالاتر
- npm یا yarn

### مراحل نصب

1. کلون کردن پروژه:
```bash
git clone https://github.com/your-username/e-commerce-store.git
cd e-commerce-store
```

2. نصب وابستگی‌ها:
```bash
npm install
```

3. اجرای پروژه در حالت توسعه:
```bash
npm run dev
```

4. باز کردن [http://localhost:3000](http://localhost:3000) در مرورگر.

### ساخت برای Production

```bash
npm run build
npm start
```

## 📁 ساختار پروژه

```
e-commerce-store/
├── app/                    # صفحات و روت‌های Next.js
│   ├── about/              # صفحه درباره ما
│   ├── cart/               # صفحه سبد خرید
│   ├── checkout/           # صفحه تکمیل سفارش
│   ├── dashboard/          # پنل کاربری
│   ├── login/              # صفحه ورود
│   ├── register/           # صفحه ثبت‌نام
│   ├── products/           # صفحات محصولات
│   └── testimonials/       # صفحه اعتماد مشتریان
├── components/             # کامپوننت‌های قابل استفاده مجدد
│   ├── Header.tsx         # هدر سایت
│   ├── Footer.tsx         # فوتر سایت
│   ├── ProductCard.tsx    # کارت محصول
│   └── ...
├── contexts/               # Context API
│   ├── AuthContext.tsx    # مدیریت احراز هویت
│   └── ThemeContext.tsx    # مدیریت تم
├── store/                  # مدیریت وضعیت با Zustand
│   └── cartStore.ts       # استور سبد خرید
├── lib/                    # توابع و ابزارهای کمکی
│   ├── api.ts             # توابع API
│   └── validation.ts      # اعتبارسنجی
├── types/                  # تعاریف TypeScript
│   └── index.ts
├── styles/                 # استایل‌های CSS
│   ├── globals.css        # استایل‌های عمومی
│   └── fonts.css          # فونت‌های سفارشی
└── public/                 # فایل‌های استاتیک
    └── assets/
        └── fonts/         # فایل‌های فونت
```

## 🛠️ تکنولوژی‌های استفاده شده

- **Next.js 14** - فریمورک React با App Router
- **TypeScript** - تایپ‌های استاتیک
- **Zustand** - مدیریت وضعیت
- **Bootstrap 5** - فریمورک CSS
- **Framer Motion** - انیمیشن‌ها
- **React Icons** - آیکون‌ها
- **Fake Store API** - API محصولات

## 📝 اسکریپت‌های موجود

- `npm run dev` - اجرای پروژه در حالت توسعه
- `npm run build` - ساخت پروژه برای production
- `npm run start` - اجرای پروژه در حالت production
- `npm run lint` - بررسی کد با ESLint

## 🌐 API استفاده شده

این پروژه از [Fake Store API](https://fakestoreapi.com/) برای دریافت اطلاعات محصولات استفاده می‌کند.

## 📄 لایسنس

این پروژه به صورت رایگان و open source منتشر شده است.

## 👨‍💻 توسعه‌دهنده

ساخته شده با ❤️ mjfrontdev

---

**نکته**: این یک پروژه نمونه است و برای استفاده در production نیاز به تنظیمات اضافی دارد.

