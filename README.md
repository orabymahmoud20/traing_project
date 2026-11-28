# Oraby Mahmoud — Portfolio

موقع معرض أعمال مبني بـ **React + Vite**، تصميم داكن فخم بأنيميشن ناعم، متجاوب على الموبايل، وفيه زرار تبديل بين العربي والإنجليزي.

---

## 1) تشغيل الموقع على جهازك

محتاج **Node.js** يكون متسطّب (نسخة 18 أو أحدث). افتح Terminal جوه فولدر المشروع واكتب:

```bash
npm install
npm run dev
```

هيطلعلك لينك زي `http://localhost:5173` — افتحه في المتصفح.

لما تخلص وانت عايز نسخة جاهزة للنشر:

```bash
npm run build
```

هيتعمل فولدر اسمه `dist` — ده الموقع النهائي.

---

## 2) تعديل المحتوى (أهم حاجة)

كل الكلام والأسماء والمشاريع في ملف واحد بس:

```
src/data/portfolio.js
```

جواه هتلاقي:

| الجزء | بيتحكم في إيه |
|---|---|
| `site` | الاسم، العنوان الرئيسي، جملة التعريف، عناوين الأقسام، نصوص الأزرار |
| `projects` | المشاريع الستة: الاسم، الوصف، الوسوم، والملفات اللي جواها |
| `contactLinks` | وسائل التواصل |
| `typeMeta` | أسماء وأنواع الملفات (PPTX / MP4 / PDF ...) |

**أي نص مكتوب بالشكل ده:**

```js
description: {
  ar: "الوصف بالعربي",
  en: "The description in English",
},
```

العربي بيظهر في الوضع العربي، والإنجليزي في وضع EN.

### تغيير اسم مشروع أو وصفه

افتح `projects` ودوّر على المشروع بالـ `id` بتاعه (مثلاً `final-project`)، وعدّل `name` أو `description` أو `tags`.

### إضافة مشروع جديد

انسخ أي مشروع موجود كامل، غيّر الـ `id` والاسم والوصف، وحطه في آخر القايمة. الشبكة هتترتب لوحدها.

---

## 3) إضافة الملفات الحقيقية (فيديو / PDF / صور / عروض)

كل مشروع جواه `items` — كل عنصر بيمثل ملف. العنصر شكله كده:

```js
{ id: "video", type: "video", label: { ar: "فيديو المشروع", en: "Project video" }, href: "" },
```

`href` فاضي `""` = الموقع بيوري مكان مكتوب عليه **"ضيف الملف"**.

عشان تشغّله، عندك طريقتين:

**الطريقة الأولى — الملف على جهازك (أو جوه المشروع):**

1. حط الملف جوه فولدر `public/media/` — مثلاً `public/media/final/video.mp4`
2. اكتب المسار في `href`:

```js
{ id: "video", type: "video", label: { ar: "فيديو المشروع", en: "Project video" }, href: "/media/final/video.mp4" },
```

**الطريقة الثانية — الملف على Google Drive أو أي لينك:**

```js
href: "https://drive.google.com/file/d/xxxxxxxx/view"
```

بس كده. الزرار بيتحول لوحده من "ضيف الملف" لـ "افتح".

> ملاحظة: الفيديوهات الكبيرة يفضل تحطها على YouTube أو Drive مش جوه المشروع، عشان الموقع يفضل سريع.

### صورة غلاف للمشروع

كل مشروع فيه خانة `cover`. لو حطيت مسار صورة:

```js
cover: "/media/final/cover.jpg",
```

هتظهر صورة بدل الرقم الكبير اللي على الكارت.

---

## 4) وسائل التواصل

في `contactLinks`:

```js
{ id: "email", label: { ar: "إيميل", en: "Email" }, value: "", href: "" },
```

الإيميل واللينكد إن فاضيين عن قصد. اكتبهم كده:

```js
{ id: "email", label: { ar: "إيميل", en: "Email" }, value: "oraby@example.com", href: "mailto:oraby@example.com" },
{ id: "linkedin", label: { ar: "لينكد إن", en: "LinkedIn" }, value: "linkedin.com/in/oraby", href: "https://linkedin.com/in/oraby" },
```

أي عنصر `href` بتاعه فاضي مش بيظهر في الموقع خالص.

---

## 5) النشر على GitHub و Vercel (نفس الطريقة اللي عملتها قبل كده)

### أ) رفع الكود على GitHub

اعمل Repository جديد على GitHub اسمه مثلاً `oraby-portfolio` (من غير README)، وبعدها في الـ Terminal جوه فولدر المشروع:

```bash
git init
git add .
git commit -m "portfolio"
git branch -M main
git remote add origin https://github.com/orabymahmoud20/oraby-portfolio.git
git push -u origin main
```

### ب) النشر على Vercel

1. افتح [vercel.com](https://vercel.com) وادخل بحسابك.
2. **Add New → Project** واختار الـ repository اللي رفعته.
3. الإعدادات (غالبًا Vercel بيظبطها لوحده):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. اضغط **Deploy**.

هيطلعلك لينك زي `oraby-portfolio.vercel.app` — ده موقعك.

> كل مرة تعدّل حاجة: `git add .` ثم `git commit -m "update"` ثم `git push` — وVercel هيعمل نشر جديد لوحده.

---

## 6) حاجات مهمة تعرفها

- **الملفات اللي جوه `public/media/`** هي اللي بتظهر بالمسار `/media/...`.
- **`node_modules` و `dist`** مش محتاج ترفعهم على GitHub (موجودين في `.gitignore`).
- زرار اللغة فوق على الشمال بينقل بين العربي والإنجليزي، والاتجاه بيتقلب لوحده.
- التصميم بيحترم إعداد "تقليل الحركة" في نظام التشغيل (لو المستخدم مفعّله، الأنيميشن بيقل).
- كل النصوص والألوان متجمّعة في `src/styles.css` (الألوان فوق خالص في `:root`).


---

## 7) التقنيات والأنيميشن

- **React + Vite** — الأساس.
- **Framer Motion** — كل حركات الدخول (العنوان، السكاشن، المودال). لو عايز تخفف الحركة: غيّر `duration` في `src/components/Reveal.jsx`.
- **Lenis** — التمرير الناعم. بيتفعّل على الكمبيوتر بس، وبيتقفل تلقائيًا على الموبايل ولو المستخدم مفعّل "تقليل الحركة" في نظامه.
- **React Three Fiber + drei** — الجسم ثلاثي الأبعاد في الصفحة الرئيسية بس.

### المشهد ثلاثي الأبعاد (`src/components/HeroScene.jsx`)

- **مفيش ملف `.glb` خالص** — الجسم بيترسم من كود (`torusKnotGeometry`)، فحجمه صفر تقريبًا ومش محتاج تحميل نموذج.
- بيتحمّل بـ `React.lazy` بعد ما الصفحة تظهر، فمش بيبطّئ أول تحميل.
- بيتوقف خالص على الشاشات أصغر من 861px (`.hero-visual { display: none }`) ولو المستخدم مفعّل تقليل الحركة.
- الرسم بيتوقف كمان لما الهيرو يخرج من الشاشة (`frameloop` في `HeroScene.jsx`).

**عايز تشيله؟** امسح بلوك `<HeroScene />` من `src/components/Hero.jsx`.

**عايز تغيّر الشكل؟** في `HeroScene.jsx` غيّر السطر:

```jsx
<torusKnotGeometry args={[0.72, 0.22, 220, 32]} />
```

مثلاً `<icosahedronGeometry args={[1, 1]} />` أو `<sphereGeometry args={[1, 64, 64]} />`.

**عايز تحط موديل جاهز (.glb) بعدين؟** حط الملف في `public/models/` (خليه أقل من 2–3 ميجا)، وبعدها:

```jsx
import { useGLTF } from "@react-three/drei";
const { scene } = useGLTF("/models/object.glb");
return <primitive object={scene} />;
```

**ملاحظة عن الحجم:** مكتبة three لوحدها بتضيف حوالي 240 كيلوبايت (مضغوطة) — بس بتتحمّل في ملف منفصل وبيتأجل تحميله، فالموقع بيفتح بسرعة عادي.


---

## 8) الملفات والصور اللي في الموقع

```
public/media/
├── models/   whale.glb · orca.glb  ← الحوت في الصفحة الرئيسية والأوركا في قسم التواصل
├── profile/  portrait.jpg          ← صورتك في قسم "عني"
├── covers/   final · game · ict · research · steam · web   ← كفر كل مشروع
├── final/    alef-bot.html · scene-1..7.jpg · deck-cover.jpg · roadmap.jpg
├── game/     farah-fox.pptx · screen-1..4.jpg
├── ict/      clean-the-feed.html
├── research/ ict-research.xlsx
└── web/      l1/ (quiz.html · study-guide.pptx · notes.doc · lecture.docx · slide-1..2.jpg)
              l3/ (deck.pptx · slide-1..4.jpg)
```

الكفرات في `covers/` معمولة من المشاريع نفسها: صورة من فيديو STEAM، وشاشة من لعبة Clean the Feed، وشاشة الكويز، وشاشة عنوان لعبة Farah Fox، وصفحة أولى من شيت البحث. كفرات الشاشات بتتحط في برواز جوّه الكارت، والباقي بيملا الكارت.

**الملفات الكبيرة (الفيديوهات + عرض المشروع النهائي + عرض HTML) مرفوعة على Google Drive وبتتفتح بلينك** — كده حجم المشروع فضل صغير (حوالي ١٠ ميجا) والرفع على Vercel سريع.

**الحيتان** بقت في كل الموقع: طبقة واحدة ثابتة ورا المحتوى (`src/components/SeaLayer.jsx` + `SeaScene.jsx`) فيها الحوت والأوركا. مع السكرول بيلفوا الصفحة كلها، وبيتبعوا الماوس ويحاولوا يلفوا مع اتجاه حركتهم، ولو الماوس خرج من الصفحة بيرجعوا لنص الشاشة.

- على الموبايل: مفيش ماوس، فالحركة بتيجي من السكرول، والرسم بيقف لما مفيش حركة (توفير بطارية)، والحوت بس اللي بيظهر.
- لو الجهاز مفعّل "تقليل الحركة" الطبقة مش بتتحمل خالص.
- بيتحملوا بعد ما الصفحة تفتح، ولو الملف مش راضي يفتح الصفحة بتشتغل عادي من غيرهم.

> الموديلين الاتنين من Sketchfab برخصة "Sketchfab Standard" اللي بتطلب ذكر صاحب العمل: الحوت لـ assetfactory والأوركا لـ Rio2.

**الألوان** كلها في أول `src/styles.css`: `--violet` (الأزرق الأساسي #1CAAFF)، `--navy` (#10288C)، `--lav` (#CBE2FE)، وخلفيات `--bg` و `--bg-2`.

عايز تغيّر صورة؟ استبدل الملف بنفس الاسم في `public/media/` — مفيش حاجة تانية تتغير.

> لو شاركت فولدر Drive مع حد تاني، اتأكد إن الملفات لسه "Anyone with the link" وإلا اللينكات هتوقف.

---

## هيكل المشروع

```
oraby-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── media/            ← حط هنا الفيديوهات والصور والملفات
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles.css        ← كل التصميم
│   ├── i18n.jsx
│   ├── lib/
│   │   └── scroll.js     ← ربط Lenis
│   ├── data/
│   │   └── portfolio.js  ← كل المحتوى
│   └── components/
│       ├── Background.jsx
│       ├── Nav.jsx
│       ├── Hero.jsx
│       ├── HeroScene.jsx  ← الجسم ثلاثي الأبعاد
│       ├── ErrorBoundary.jsx
│       ├── Marquee.jsx
│       ├── Work.jsx
│       ├── ProjectCard.jsx
│       ├── ProjectModal.jsx
│       ├── About.jsx
│       ├── Contact.jsx
│       ├── Footer.jsx
│       ├── Reveal.jsx
│       └── ScrollProgress.jsx
└── README.md
```
#   t r a i n g _ p r o j e c t _ f i n a l  
 #   t r a i n g _ p r o j e c t _ f i n a l  
 