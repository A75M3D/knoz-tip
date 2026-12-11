# Knooz Tibb

منصة تعليمية عربية لطلاب الطب مبنية على Vite + React + TypeScript + Tailwind CSS.

## التقنية

- React + TypeScript + Vite
- Tailwind CSS
- Lucide React
- Firebase Authentication / Firestore / Storage (تهيئة اختيارية)
- Dexie.js فوق IndexedDB للتقدم المحلي والعمل دون اتصال
- vite-plugin-pwa لتثبيت التطبيق وتشغيله offline

## التشغيل

```bash
npm install
npm run dev
npm run build
```

## Firebase

انسخ `.env.example` إلى `.env.local` وأضف قيم Firebase عند جاهزية المشروع. التطبيق يعمل تلقائياً بالبيانات التجريبية إذا لم توجد القيم، لذلك يمكن تطوير الواجهة قبل إنشاء مشروع Firebase.

طبقة البيانات التجريبية موجودة في `src/lib/data.ts`، والتخزين المحلي في `src/lib/db.ts`. يمكن استبدال استدعاءات mock بمستودعات Firestore دون تعديل مكونات الواجهة.
