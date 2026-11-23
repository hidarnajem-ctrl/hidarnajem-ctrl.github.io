# موقع المطوّر — Hidar Najm

موقع ثابت (HTML/CSS) بالإنجليزية لتطبيقاتك: Crown Domino و Arrow Exit.

## الصفحات
- `index.html` الرئيسية · `games/` صفحة الألعاب + صفحة لكل لعبة (مع زر Google Play)
- `blog/` المدونة + 4 مقالات
- `about.html` · `contact.html` · `privacy-policy.html` · `terms.html` · `delete-data.html` · `404.html`
- `sitemap.xml` · `robots.txt` · `app-ads.txt` (مطلوب لـ AdMob)

## التعديل
لا تعدّل ملفات HTML في الجذر مباشرة. عدّل المصدر في `_src/pages/` ثم شغّل:

```
node _src/build.js
```

الاسم والبريد والدومين وروابط Google Play في أعلى `_src/build.js` (كائن `SITE`) — غيّرها مرة واحدة فتتحدّث في كل الصفحات.

## معاينة محلية
```
node _src/serve.js
```
ثم افتح http://localhost:8080

## إضافة مقال جديد
انسخ أي ملف من `_src/pages/blog/`، غيّر الـ JSON في أوله والمحتوى، أضف بطاقة له في `_src/pages/blog/index.html`، ثم شغّل البناء.

## إضافة تطبيق جديد
أضفه في `SITE.apps` داخل `_src/build.js`، وانسخ صفحة لعبة من `_src/pages/games/`.

## النشر
ارفع كل محتويات المجلد (يمكن تجاهل `_src` و `.claude`) إلى الاستضافة (GitHub Pages أو Netlify أو Cloudflare Pages). يجب أن يكون `app-ads.txt` في جذر الدومين، وضع نفس الدومين في حقل "Website" في Play Console.
