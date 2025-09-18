# مبدّل دلار ↔ ریال | USD ↔ IRR Converter

## 🇮🇷 فارسی (FA)

### ویژگی‌ها
- تبدیل دوطرفه USD ↔ IRR (با تغییر هرکدام، دیگری خودکار محاسبه می‌شود)
- نرخ تبدیل قابل‌تنظیم (بدون نیاز به API)
- ورودی عددی حرفه‌ای با جداکننده هزارگان و کنترل اعشار (`react-number-format`)
- محاسبات پولی پایدارتر (`currency.js`)
- طراحی ریسپانسیو با Tailwind + پشتیبانی RTL
- رعایت دسترس‌پذیری (`label`, `aria-*`, `aria-describedby`)
- کد ساده، خوانا و مینیمال (مناسب بررسی فنی)

### تکنولوژی‌ها
- React + Vite + TypeScript
- Tailwind CSS
- React Router (v7)
- `react-number-format` (ورودی عددی)
- `currency.js` (محاسبات مالی دقیق‌تر)

### شروع سریع
**پیش‌نیاز:** Node.js 18/20 LTS و npm
```bash
npm install
npm run dev
```
سپس آدرس نمایش‌داده‌شده (معمولاً http://localhost:5173) را در مرورگر باز کنید.

### بیلد
```bash
npm run build
npm run preview
```

### ساختار پروژه (خلاصه)
```
src/
  components/
    Converter.tsx          # منطق و UI اصلی مبدّل
    Label.tsx              # کامپوننت لیبل (RTL + a11y)
    Input.tsx              # NumericInput (رَپر react-number-format)
  routes/
    home.tsx               # صفحه‌ی اصلی (React Router)
```

### نحوهٔ کار (منطق تبدیل)
- Stateها:  
  - `usd: string`، `irr: string`، `rate: string` (رشته برای کنترل حالت خالی/درحال‌تایپ)  
  - `lastEdited: 'usd' | 'irr' | 'rate' | null` (برای جلوگیری از لوپ)
- تبدیل:
  - با تغییر هر فیلد، `lastEdited` همان فیلد می‌شود.
  - در `useEffect`، فقط از «آخرین فیلد ویرایش‌شده» به فیلد مقابل محاسبه می‌شود:
    - `irr = currency(usd).multiply(rate)`
    - `usd = currency(irr).divide(rate)`
- نمایش:
  - **USD** تا ۲ رقم اعشار، **IRR** عدد صحیح.
  - UI ورودی‌ها هزارگان‌دار است، اما مقدار داخلی (`v.value`) تمیز و بدون جداکننده نگه‌داری می‌شود.

### ریسپانسیو + RTL
- کارت: `w-full max-w-sm … xl:max-w-2xl`  
- فاصله‌ها: `p-4 sm:p-6 md:p-8`، `gap-2 sm:gap-3 md:gap-4`  
- تایپوگرافی: `text-sm md:text-base`، تیترها: `text-lg sm:text-xl md:text-2xl`  
- `dir="rtl"` برای فارسی

### دسترس‌پذیری (A11y)
- `Label` با `htmlFor` به `id` ورودی متصل است.
- متن‌های کمکی/خطا با `aria-describedby` لینک شده‌اند.
- در خطا (نرخ نامعتبر) `aria-invalid` روی ورودی ست می‌شود.

### اسکریپت‌ها
- `npm run dev` — اجرا در محیط توسعه
- `npm run build` — بیلد Production
- `npm run preview` — پیش‌نمایش بیلد

### نکات برای بررسی فنی
- **Controlled inputs** با سینک دوسویه
- **بدون لوپ** با `lastEdited`
- TypeScript ساده و روشن
---

## 🇺🇸 English (EN)

### Features
- Two‑way conversion USD ↔ IRR (editing one updates the other)
- Adjustable conversion rate (no external API)
- Professional numeric inputs with thousand separators/decimals (`react-number-format`)
- More reliable money math with `currency.js`
- Responsive Tailwind design with RTL support
- Accessibility best practices (`label`, `aria-*`, `aria-describedby`)
- Clean, minimal code (interview‑friendly)

### Tech Stack
- React + Vite + TypeScript
- Tailwind CSS
- React Router (v7)
- `react-number-format` (numeric input)
- `currency.js` (money calculations)

### Quick Start
**Prerequisites:** Node.js 18/20 LTS and npm
```bash
npm install
npm run dev
```
Open the URL shown in the terminal (usually http://localhost:5173).

### Build
```bash
npm run build
npm run preview
```

### Project Structure (summary)
```
src/
  components/
    Converter.tsx          # core converter logic + UI
    Label.tsx              # label component (RTL + a11y)
    Input.tsx              # NumericInput wrapper (react-number-format)
  routes/
    home.tsx               # Home route (React Router)

```
> 

### How It Works
- State:  
  - `usd: string`, `irr: string`, `rate: string` (strings to handle empty/typing states)  
  - `lastEdited: 'usd' | 'irr' | 'rate' | null` (prevents update loops)
- Conversion:
  - When a field changes, set `lastEdited` to that field.
  - In `useEffect`, compute the opposite field **from the last edited**:
    - `irr = currency(usd).multiply(rate)`
    - `usd = currency(irr).divide(rate)`
- Display:
  - **USD** fixed to 2 decimals, **IRR** as an integer.
  - Inputs show thousand separators, while internal value (`v.value`) stays clean.

### Responsive + RTL
- Card widths: `w-full max-w-sm … xl:max-w-2xl`
- Spacing: `p-4 sm:p-6 md:p-8`, `gap-2 sm:gap-3 md:gap-4`
- Typography: `text-sm md:text-base`, headings `text-lg sm:text-xl md:text-2xl`
- Use `dir="rtl"` for Persian UI

### Accessibility (A11y)
- `Label` connects to input via `htmlFor`/`id`.
- Helper/error text linked using `aria-describedby`.
- Invalid rate sets `aria-invalid` on the input.


### Scripts
- `npm run dev` — development server
- `npm run build` — production build
- `npm run preview` — preview the production build

### Notes for Reviewers
- Controlled inputs with bi‑directional sync
- No update loop thanks to `lastEdited`
- Straightforward TypeScript types
---


