# مشروع Kafya — جاهز مع تسجيل الدخول بـ Google

هذا مشروع Next.js كامل، فيه نفس تصميم موقعك الأصلي بالضبط، بالإضافة لزر
"Sign in with Google" شغّال في أعلى الصفحة (الهيدر).

## خطوات التشغيل — اتبعها بالترتيب

### 1) افتح المجلد في VS Code
فك ضغط الملف (لو مضغوط)، وافتح مجلد `kafya` كامل في VS Code
(File > Open Folder).

### 2) افتح Terminal وثبّت المكتبات
```bash
npm install
```

### 3) جيب مفاتيح Google
اتبع هذي الخطوات بالضبط:
1. روح [console.cloud.google.com](https://console.cloud.google.com/)
2. أنشئ مشروع جديد
3. من القائمة: **APIs & Services > Credentials**
4. **Create Credentials > OAuth client ID**
5. لو طلب Consent Screen: اختر External واملأ الاسم والإيميل فقط
6. Application type: **Web application**
7. تحت Authorized redirect URIs أضف بالضبط:
   ```
   http://localhost:3000/api/auth/callback/google
   ```
8. احفظ، وخذ **Client ID** و **Client Secret**

### 4) أنشئ ملف .env.local
انسخ ملف `.env.local.example` وسمّه `.env.local`، واملأ فيه القيم:
```
GOOGLE_CLIENT_ID=... (اللي جبته من جوجل)
GOOGLE_CLIENT_SECRET=... (اللي جبته من جوجل)
NEXTAUTH_SECRET=... (ولّده بأمر: openssl rand -base64 32)
NEXTAUTH_URL=http://localhost:3000
```

### 5) شغّل المشروع
```bash
npm run dev
```
افتح المتصفح على: `http://localhost:3000`

لازم تشوف موقعك بنفس التصميم بالضبط، بس فوق فيه زر **Sign in with Google**
يشتغل فعليًا.

---

## رفعه على GitHub ثم Vercel (لتسليم d2c)

```bash
git init
git add .
git commit -m "kafya with auth"
```
ارفعه لمستودع GitHub جديد، ثم اربطه بـ Vercel:
1. روح [vercel.com](https://vercel.com) → New Project → اختر المستودع
2. في إعدادات المشروع على Vercel، أضف نفس متغيرات `.env.local`
   (لكن غيّر `NEXTAUTH_URL` لرابط مشروعك على Vercel)
3. ارجع لـ Google Console وأضف رابط الإنتاج في Authorized redirect URIs:
   ```
   https://your-project.vercel.app/api/auth/callback/google
   ```

## لو صار خطأ
- **redirect_uri_mismatch**: الرابط في Google Console لازم يطابق تمامًا
- **Configuration error**: تأكد إن `.env.local` معبّى صح وسميته صح (مو .env.local.example)
