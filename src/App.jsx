import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const GITHUB = 'https://github.com/abdulrhman4iss'
const WHATSAPP_NUMBER = '967773360830'
const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

const WaIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"/></svg>
)

const T = {
  en: {
    dir: 'ltr', nav: ['About', 'Skills', 'Projects', 'Start a project'],
    kicker: 'Software Developer · Laravel · Flutter · React',
    roles: ['I build management systems.', 'I build Flutter apps people love.', 'I craft modern React interfaces.', 'I turn ideas into real products.'],
    whoH: 'Who am I?',
    heroSub: 'I build management systems, Flutter apps and web interfaces for shops, clinics, students and small teams — clear, fast and ready to use.',
    avail: 'Available for new projects',
    proof: [['6','selected projects'],['3','published Android apps'],['AR + EN','Arabic-first interfaces']],
    emailMe: 'Email me',
    servicesH: 'What I can build for you',
    services: [['Management systems','Laravel systems for inventory, students, clinics and daily operations — with roles, search and reports.'],['Mobile apps','Flutter Android apps that work offline when needed, with backup and a simple Arabic interface.'],['Websites & interfaces','Fast black-and-white websites and dashboards that explain your work and bring orders to WhatsApp.']],
    projectsIntro: 'Six selected projects. Each one says what it does, who it helps, and where to try or read the code.',
    outcome: 'Result',
    processH: 'How we work',
    process: [['1 · Tell me the idea','Send the goal, who will use it, and any deadline on WhatsApp.'],['2 · I build and show you','You see a working version, not only pictures, and we adjust it together.'],['3 · Launch and support','You receive the live link or app file, with the next steps explained simply.']],
    seeWork: 'See my work', chatWa: 'Chat on WhatsApp', orderBtn: 'Start a project',
    heroStats: [['Laravel', 'Systems & APIs'], ['Flutter', 'Android apps'], ['React', 'Modern web UI']],
    profileH: 'My GitHub profile', profileTag: 'GitHub profile', live: '● live',
    ghPage: 'View GitHub',
    bioFallback: 'Software developer | Laravel · Flutter · React | Building management systems & practical apps',
    aboutH: 'About me',
    about: [
      <>I'm <strong>issa</strong> (aboodissa on GitHub), a developer focused on <strong>Laravel, Flutter and React</strong>. I care about interfaces that look professional and feel smooth — glassy, modern and easy for anyone to use.</>,
      <>My work is practical and people-facing: an asset-management system with QR codes, a clinic app, a student app my classmates use to download course files their doctors upload, and an offline Arabic debt-notebook app for shops and commercial activities.</>,
      <>Need a website, an app or a system for your business? Look at the work below, then <a href="#order">start a project</a> — I'll reply on WhatsApp.</>,
    ],
    skillsH: 'Skills',
    skillGroups: ['Backend', 'Mobile', 'Frontend', 'Tools'],
    featuredH: 'Featured projects', allH: 'All GitHub projects', liveGh: '● live from GitHub',
    loading: 'Loading projects from GitHub…', noDesc: 'No description yet.',
    autoNote: 'This list updates automatically whenever I publish a new project on GitHub.',
    orderH: 'Start a project',
    orderSub: 'Tell me what you need and send it straight to my WhatsApp — or message me directly if you want to ask first. Websites, apps and management systems, built polished and on time.',
    fName: 'Your name', fNamePh: 'e.g. Ahmed', fType: 'Project type',
    types: ['Website', 'Mobile app', 'Management system', 'Other'],
    fBudget: 'Budget', optional: '(optional)', fBudgetPh: 'e.g. $300',
    fDetails: 'Project details', fDetailsPh: 'Tell me about your project: what should it do, who will use it, any deadline?',
    fSend: 'Send order via WhatsApp',
    fNote: 'This opens WhatsApp with your order ready to send — no account or payment needed here.',
    waMe: 'WhatsApp me',
    waHello: 'Hello issa 👋 I saw your portfolio and I would like to discuss a project.',
    orderMsg: (f) => ['Hello issa 👋 I would like to order a project.', '', `Name: ${f.name || '-'}`, `Project type: ${f.type}`, f.budget ? `Budget: ${f.budget}` : null, '', 'Details:', f.details || '-'].filter(Boolean).join('\n'),
    copyLink: 'Copy link', copied: 'Copied!',
    featured: [
      { name: 'OUDDA Asset Management System', tag: 'Laravel · PHP · MySQL', desc: 'Asset and equipment management with QR codes: inventory, borrowing, returns, maintenance and full history.', outcome: 'Every asset has a QR identity and a traceable history.', links: [{ label: 'Code', href: `${GITHUB}/OUDDA-Asset-Management-System` }] },
      { name: 'Daftar Debts — دفتر الديون', tag: 'Flutter · Offline-first · Arabic', desc: 'Arabic debt notebook for all kinds of shops and commercial activities. Works offline, with customer statements, reports and on-device backup at 22:30.', outcome: 'Published and working offline — download the APK or try the web preview.', links: [
        { label: 'Code', href: `${GITHUB}/daftar-debts` },
        { label: 'Download APK', href: 'https://github.com/abdulrhman4iss/daftar-debts/releases/download/v0.4.1/app-arm64-v8a-release.apk' },
        { label: 'Live web preview', href: 'https://abdulrhman4iss.github.io/daftar-debts/' },
      ] },
      { name: 'IT Academic', tag: 'Flutter · Firebase · Supabase Storage', desc: 'Student app used by my classmates: doctors upload course files, students search and download them. Firebase/NoSQL for data, Supabase Storage for files.', outcome: 'Used by classmates to reach course files from one place.', note: 'Copy the link and paste it into Chrome to download — faster and more reliable.', copyHref: 'https://drive.google.com/file/d/11tkC7qRYpo1Y8Cl2bGZq-mkfAIaDJNea/view?usp=drivesdk' },
      { name: 'Clinic', tag: 'Flutter · Dart', desc: 'Flutter clinic app for everyday clinic workflows.', outcome: 'Published Android app — download and try it.', links: [
        { label: 'Code', href: `${GITHUB}/clinic` },
        { label: 'Download APK', href: 'https://github.com/abdulrhman4iss/clinic/releases/download/v1.0.0/app-arm64-v8a-release.apk' },
      ] },
      { name: 'Guess Me — مين أنا؟', tag: 'Flutter · Party game · Arabic', desc: 'Heads Up-style party game with 140 characters: two teams, talk hints, phone tilt for correct or skip, sound and vibration.', outcome: 'Published party game, ready to play with friends.', links: [
        { label: 'Code', href: `${GITHUB}/guess-me` },
        { label: 'Download APK', href: 'https://github.com/abdulrhman4iss/guess-me/releases/download/v0.1.3/app-arm64-v8a-release.apk' },
      ] },
      { name: 'Student Management System', tag: 'Jakarta EE · GlassFish · MySQL', desc: 'University student management system with Admin and Employee roles: students, teachers, courses, enrollments, grades, GPA calculation and reports.', outcome: 'Full roles, weighted GPA and reports in one system.', links: [{ label: 'Code', href: `${GITHUB}/StudentManagementSystem` }] },
    ],
  },
  ar: {
    dir: 'rtl', nav: ['عني', 'مهاراتي', 'مشاريعي', 'ابدأ مشروعك'],
    kicker: 'مطوّر برمجيات · Laravel · Flutter · React',
    roles: ['أبني أنظمة إدارة احترافية.', 'أبني تطبيقات Flutter يحبها الناس.', 'أصمّم واجهات React عصرية.', 'أحوّل الأفكار إلى منتجات حقيقية.'],
    whoH: 'من أنا؟',
    heroSub: 'أبني أنظمة إدارة وتطبيقات Flutter وواجهات ويب للمحلات والعيادات والطلاب والفرق الصغيرة — واضحة وسريعة وجاهزة للاستخدام.',
    avail: 'متاح لمشاريع جديدة',
    proof: [['6','مشاريع مختارة'],['3','تطبيقات أندرويد منشورة'],['عربي + EN','واجهات عربية أولًا']],
    emailMe: 'راسلني بالبريد',
    servicesH: 'ماذا أستطيع أن أبني لك؟',
    services: [['أنظمة إدارة','أنظمة Laravel للمخزون والطلاب والعيادات والعمل اليومي — بصلاحيات وبحث وتقارير.'],['تطبيقات جوال','تطبيقات Flutter لأندرويد تعمل بدون إنترنت عند الحاجة، مع نسخ احتياطي وواجهة عربية بسيطة.'],['مواقع وواجهات','مواقع ولوحات سريعة بالأسود والأبيض تشرح عملك وتوصل الطلبات إلى واتساب.']],
    projectsIntro: 'ستة مشاريع مختارة. كل مشروع يوضح ماذا يفعل، ولمن يفيد، وأين تجربه أو تقرأ الكود.',
    outcome: 'النتيجة',
    processH: 'كيف نشتغل؟',
    process: [['1 · احكِ لي الفكرة','أرسل الهدف ومن سيستخدمه وأي موعد نهائي على واتساب.'],['2 · أبني وأريك','ترى نسخة تعمل فعلًا لا صورًا فقط، ونعدّلها معًا.'],['3 · الإطلاق والدعم','تستلم الرابط الحي أو ملف التطبيق، مع شرح الخطوات التالية ببساطة.']],
    seeWork: 'شاهد أعمالي', chatWa: 'كلّمني واتساب', orderBtn: 'ابدأ مشروعك',
    heroStats: [['Laravel', 'أنظمة وواجهات برمجية'], ['Flutter', 'تطبيقات أندرويد'], ['React', 'واجهات ويب عصرية']],
    profileH: 'بروفايلي على GitHub', profileTag: 'بروفايل GitHub', live: '● مباشر',
    ghPage: 'عرض GitHub',
    bioFallback: 'مطوّر برمجيات | Laravel · Flutter · React | أبني أنظمة إدارة وتطبيقات عملية',
    aboutH: 'عني',
    about: [
      <>أنا <strong>issa</strong> ‏(aboodissa على GitHub)، مطوّر متخصص في <strong>Laravel وFlutter وReact</strong>. أهتم بواجهات تبدو احترافية وتتحرك بسلاسة — زجاجية وعصرية وسهلة على أي مستخدم.</>,
      <>أعمالي عملية وقريبة من الناس: نظام إدارة أصول برموز QR، وتطبيق عيادة، وتطبيق طلاب يستخدمه زملائي لتنزيل ملفات المواد التي يرفعها الدكاترة، وتطبيق دفتر ديون عربي يعمل بدون إنترنت للمحلات والأنشطة التجارية.</>,
      <>تحتاج موقعًا أو تطبيقًا أو نظامًا لعملك؟ شاهد الأعمال بالأسفل ثم <a href="#order">ابدأ مشروعك</a> — وسأرد عليك على واتساب.</>,
    ],
    skillsH: 'مهاراتي',
    skillGroups: ['الخادم والأنظمة', 'تطبيقات الجوال', 'الواجهات', 'الأدوات'],
    featuredH: 'مشاريع مميزة', allH: 'كل مشاريع GitHub', liveGh: '● مباشر من GitHub',
    loading: 'جارٍ تحميل المشاريع من GitHub…', noDesc: 'لا يوجد وصف بعد.',
    autoNote: 'هذه القائمة تتحدث تلقائيًا كلما نشرت مشروعًا جديدًا على GitHub.',
    orderH: 'ابدأ مشروعك',
    orderSub: 'اكتب ما تحتاجه وأرسله مباشرة إلى واتسابي، أو راسلني مباشرة إن أردت الاستفسار أولًا. مواقع وتطبيقات وأنظمة إدارة — بجودة عالية وفي وقتها.',
    fName: 'اسمك', fNamePh: 'مثال: أحمد', fType: 'نوع المشروع',
    types: ['موقع', 'تطبيق جوال', 'نظام إدارة', 'أخرى'],
    fBudget: 'الميزانية', optional: '(اختياري)', fBudgetPh: 'مثال: 300$',
    fDetails: 'تفاصيل المشروع', fDetailsPh: 'احكِ لي عن مشروعك: ماذا سيفعل؟ من سيستخدمه؟ هل يوجد موعد نهائي؟',
    fSend: 'أرسل الطلب عبر واتساب',
    fNote: 'سيُفتح واتساب وطلبك جاهز للإرسال — بدون حساب أو دفع هنا.',
    waMe: 'راسلني واتساب',
    waHello: 'مرحبًا issa 👋 شاهدت موقعك وأريد مناقشة مشروع.',
    orderMsg: (f) => ['مرحبًا issa 👋 أريد طلب مشروع.', '', `الاسم: ${f.name || '-'}`, `نوع المشروع: ${f.type}`, f.budget ? `الميزانية: ${f.budget}` : null, '', 'التفاصيل:', f.details || '-'].filter(Boolean).join('\n'),
    copyLink: 'انسخ الرابط', copied: 'تم النسخ!',
    featured: [
      { name: 'OUDDA — نظام إدارة الأصول', tag: 'Laravel · PHP · MySQL', desc: 'إدارة الأصول والمعدات برموز QR: جرد واستعارة وإرجاع وصيانة وسجل كامل.', outcome: 'لكل أصل هوية QR وسجل يمكن تتبعه.', links: [{ label: 'الكود', href: `${GITHUB}/OUDDA-Asset-Management-System` }] },
      { name: 'دفتر الديون — Daftar Debts', tag: 'Flutter · بدون إنترنت · عربي', desc: 'دفتر ديون عربي لكل المحلات والأنشطة التجارية. يعمل بدون إنترنت، مع كشوف حساب وتقارير ونسخ احتياطي على الجهاز 22:30.', outcome: 'منشور ويعمل بدون إنترنت — نزّل APK أو جرّب معاينة الويب.', links: [
        { label: 'الكود', href: `${GITHUB}/daftar-debts` },
        { label: 'تنزيل APK', href: 'https://github.com/abdulrhman4iss/daftar-debts/releases/download/v0.4.1/app-arm64-v8a-release.apk' },
        { label: 'معاينة ويب', href: 'https://abdulrhman4iss.github.io/daftar-debts/' },
      ] },
      { name: 'IT Academic', tag: 'Flutter · Firebase · Supabase Storage', desc: 'تطبيق طلاب يستخدمه زملائي: الدكاترة يرفعون ملفات المواد والطلاب يبحثون وينزّلونها. Firebase/NoSQL للبيانات وSupabase Storage للملفات.', outcome: 'يستخدمه زملائي للوصول لملفات المواد من مكان واحد.', note: 'انسخ الرابط والصقه في Chrome للتنزيل — أسرع وأكثر موثوقية.', copyHref: 'https://drive.google.com/file/d/11tkC7qRYpo1Y8Cl2bGZq-mkfAIaDJNea/view?usp=drivesdk' },
      { name: 'Clinic — تطبيق عيادة', tag: 'Flutter · Dart', desc: 'تطبيق عيادة بـFlutter لسير العمل اليومي في العيادات.', outcome: 'تطبيق أندرويد منشور — نزّله وجرّبه.', links: [
        { label: 'الكود', href: `${GITHUB}/clinic` },
        { label: 'تنزيل APK', href: 'https://github.com/abdulrhman4iss/clinic/releases/download/v1.0.0/app-arm64-v8a-release.apk' },
      ] },
      { name: 'مين أنا؟ — Guess Me', tag: 'Flutter · لعبة جماعية · عربي', desc: 'لعبة تخمين شخصيات جماعية فيها 140 شخصية: فريقان، تلميحات بالكلام، إمالة الجوال للصح والتخطي، صوت واهتزاز.', outcome: 'لعبة جماعية منشورة وجاهزة للعب مع الأصدقاء.', links: [
        { label: 'الكود', href: `${GITHUB}/guess-me` },
        { label: 'تنزيل APK', href: 'https://github.com/abdulrhman4iss/guess-me/releases/download/v0.1.3/app-arm64-v8a-release.apk' },
      ] },
      { name: 'نظام إدارة الطلاب — Student Management', tag: 'Jakarta EE · GlassFish · MySQL', desc: 'نظام جامعي لإدارة الطلاب بصلاحيات مدير وموظف: طلاب ومعلمون ومقررات وتسجيل ودرجات وحساب المعدل وتقارير.', outcome: 'صلاحيات كاملة ومعدل موزون وتقارير في نظام واحد.', links: [{ label: 'الكود', href: `${GITHUB}/StudentManagementSystem` }] },
    ],
  },
}

const fallbackRepos = [
  { id: 1, name: 'OUDDA-Asset-Management-System', description: 'Smart asset management with QR codes — Laravel, PHP, MySQL.', language: 'PHP', html_url: `${GITHUB}/OUDDA-Asset-Management-System` },
  { id: 2, name: 'daftar-debts', description: 'Offline Arabic debt-notebook app for all commercial activities — Flutter.', language: 'Dart', html_url: `${GITHUB}/daftar-debts` },
  { id: 3, name: 'clinic', description: 'Flutter clinic app.', language: 'Dart', html_url: `${GITHUB}/clinic` },
  { id: 4, name: 'guess-me', description: 'Heads Up-style Flutter party game «مين أنا؟» — 140 characters, two teams, phone tilt.', language: 'Dart', html_url: `${GITHUB}/guess-me` },
  { id: 5, name: 'StudentManagementSystem', description: 'Jakarta EE student management system — Admin/Employee roles, grades, GPA, reports.', language: 'Java', html_url: `${GITHUB}/StudentManagementSystem` },
]

const skillItems = [
  ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'Blade'],
  ['Flutter', 'Dart', 'Firebase', 'Supabase', 'Offline-first'],
  ['React', 'JavaScript', 'HTML & CSS', 'Glass UI', 'Responsive'],
  ['Git & GitHub', 'GitHub Actions', 'Vercel', 'QR systems', 'PDF'],
]

const GhIcon = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.28.41.36 1.06.36 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
)

const Arrow = () => <span className="arrow" aria-hidden="true">↗</span>

const ThemeIcon = ({ dark }) => dark ? (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
) : (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>
)

function CopyLink({ href, copyLabel, copiedLabel }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(href) }
    catch {
      const ta = document.createElement('textarea')
      ta.value = href; document.body.appendChild(ta); ta.select()
      document.execCommand('copy'); ta.remove()
    }
    setDone(true); setTimeout(() => setDone(false), 2000)
  }
  return (
    <div className="copy-row">
      <input className="copy-input" readOnly value={href} dir="ltr" onFocus={(e) => e.target.select()} aria-label={copyLabel} />
      <button type="button" className="btn small" onClick={copy}>{done ? copiedLabel : copyLabel}</button>
    </div>
  )
}

function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)')
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return }
    const io = new IntersectionObserver(
      (entries) => entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.transitionDelay = `${Math.min(i, 6) * 40}ms`
        e.target.classList.add('in'); io.unobserve(e.target)
      }),
      { threshold: 0.01, rootMargin: '0px 0px 12% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

/* One glass pill that slides itself to the active item (mobile bar + side nav) */
function SlidingNav({ className, labels, ids, active, onPick, ariaLabel, side = false, dir }) {
  const navRef = useRef(null)
  const [box, setBox] = useState(null)
  const [ready, setReady] = useState(false)
  const prevDir = useRef(dir)

  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return
    // On a language switch the whole row mirrors: snap the pill to the
    // active item instead of sliding it across from the old direction.
    const snapped = prevDir.current !== dir
    prevDir.current = dir
    if (snapped) setReady(false)
    let raf = 0
    const measure = () => {
      const el = nav.querySelector('a.active')
      if (!el || !el.offsetWidth) return
      // Rect-based position: correct in RTL and LTR alike, and after the
      // dir flip has reflowed the row (offsetLeft alone was measured
      // before the flip and left the pill over the wrong item).
      const nr = nav.getBoundingClientRect()
      const er = el.getBoundingClientRect()
      setBox({ x: er.left - nr.left, y: er.top - nr.top, w: er.width, h: er.height })
      raf = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)))
    }
    measure()
    // Re-measure once the browser has painted the mirrored layout and
    // once fonts settle, so the pill never keeps pre-switch geometry.
    raf = requestAnimationFrame(measure)
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    if (ro) { ro.observe(nav); nav.querySelectorAll('a').forEach((a) => ro.observe(a)) }
    addEventListener('resize', measure)
    if (document.fonts?.ready) document.fonts.ready.then(measure)
    return () => { cancelAnimationFrame(raf); if (ro) ro.disconnect(); removeEventListener('resize', measure) }
  }, [active, labels, dir])

  return (
    <nav ref={navRef} className={className} aria-label={ariaLabel} dir={dir}>
      <span
        className={`nav-indicator${ready ? ' ready' : ''}`}
        aria-hidden="true"
        style={box ? { transform: `translate(${box.x}px, ${box.y}px)`, width: box.w, height: box.h, opacity: 1 } : { opacity: 0 }}
      />
      {labels.map((label, i) => (
        <a
          key={ids[i]}
          className={active === ids[i] ? 'active' : ''}
          href={`#${ids[i]}`}
          aria-current={active === ids[i] ? 'true' : undefined}
          onClick={() => onPick(ids[i])}
        >
          {side ? <><span className="nav-line" /><span className="nav-text">{label}</span></> : label}
        </a>
      ))}
    </nav>
  )
}


const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/* MotionSites-style touches (TikTok @shaker.ameen): a thin scroll
   progress line and an infinite marquee band — black/white only,
   no purple AI look, paused for reduced-motion users. */
function ScrollProgress() {
  const ref = useRef(null)
  useEffect(() => {
    let raf = 0, max = 1
    const measure = () => { max = Math.max(1, document.documentElement.scrollHeight - innerHeight) }
    const paint = () => {
      raf = 0
      const p = Math.min(1, scrollY / max)
      if (ref.current) ref.current.style.transform = `scaleX(${p})`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint) }
    measure(); paint()
    const onResize = () => { measure(); onScroll() }
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onResize)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); if (raf) cancelAnimationFrame(raf) }
  }, [])
  return <div ref={ref} className="scroll-progress" aria-hidden="true" />
}

function Marquee() {
  const words = ['Laravel', 'Flutter', 'React', 'Systems', 'Mobile Apps', 'Web UI']
  const row = [...words, ...words]
  return (
    <div className="marquee" aria-hidden="true" dir="ltr">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <span className="marquee-half" key={half}>
            {row.map((w, i) => <span className="marquee-item" key={i}>{w}<span className="marquee-dot">✦</span></span>)}
          </span>
        ))}
      </div>
    </div>
  )
}

/* The person follows your click / cursor anywhere on the page
   (RAZE hero, TikTok @workflowai1): the portrait layer (.person)
   travels toward the pointer with a spring lag and leans into it,
   while the ghost type and logo drift less / opposite for depth.
   Mouse: follows continuously. Touch: follows the tap/drag, holds
   a moment on release so the move is visible, then springs home.
   The follow lives on .person, NOT on .avatar, so the GSAP scroll
   zoom on .avatar can never overwrite it. */
function TiltHero({ children }) {
  const zoneRef = useRef(null)
  const innerRef = useRef(null)
  const st = useRef({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, raf: 0, down: false, timer: 0, last: 0 })

  const loop = (now) => {
    const a = st.current
    const dt = Math.min(2, Math.max(0.25, (now - (a.last || now)) / 16.667)); a.last = now
    const damp = Math.pow(0.78, dt)
    a.vx = (a.vx + (a.tx - a.x) * 0.12 * dt) * damp
    a.vy = (a.vy + (a.ty - a.y) * 0.12 * dt) * damp
    a.x += a.vx * dt; a.y += a.vy * dt
    const el = innerRef.current
    if (el) {
      el.style.transform = `translate3d(${(a.x * 18).toFixed(1)}px, ${(a.y * 12).toFixed(1)}px, 0) rotateY(${(a.x * 14).toFixed(2)}deg) rotateX(${(-a.y * 11).toFixed(2)}deg)`
      el.style.setProperty('--px', a.x.toFixed(3))
      el.style.setProperty('--py', a.y.toFixed(3))
    }
    if (Math.abs(a.tx - a.x) + Math.abs(a.ty - a.y) + Math.abs(a.vx) + Math.abs(a.vy) > 0.002) {
      a.raf = requestAnimationFrame(loop)
    } else {
      a.raf = 0; a.last = 0; a.x = a.tx; a.y = a.ty
      if (el && !a.tx && !a.ty) { el.style.transform = ''; el.style.removeProperty('--px'); el.style.removeProperty('--py') }
    }
  }
  const kick = () => { if (!st.current.raf) st.current.raf = requestAnimationFrame(loop) }
  const aim = (e) => {
    if (scrollY > innerHeight * 1.3) return
    const clamp = (v) => Math.max(-1, Math.min(1, v))
    st.current.tx = clamp((e.clientX / innerWidth) * 2 - 1)
    st.current.ty = clamp((e.clientY / innerHeight) * 2 - 1)
    kick()
  }
  const home = () => { st.current.tx = 0; st.current.ty = 0; kick() }

  useEffect(() => {
    if (reducedMotion()) return
    const a = st.current
    const onMove = (e) => { if (e.pointerType !== 'touch' || a.down) aim(e) }
    const onDown = (e) => { a.down = true; clearTimeout(a.timer); aim(e) }
    const onUp = (e) => {
      a.down = false
      if (e.pointerType === 'touch') { clearTimeout(a.timer); a.timer = setTimeout(home, 1200) }
    }
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('pointerdown', onDown, { passive: true })
    addEventListener('pointerup', onUp, { passive: true })
    addEventListener('pointercancel', onUp, { passive: true })
    document.documentElement.addEventListener('mouseleave', home)
    return () => {
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerdown', onDown)
      removeEventListener('pointerup', onUp)
      removeEventListener('pointercancel', onUp)
      document.documentElement.removeEventListener('mouseleave', home)
      clearTimeout(a.timer)
      if (a.raf) cancelAnimationFrame(a.raf)
    }
  }, [])

  return (
    <div ref={zoneRef} className="tilt-zone">
      <div ref={innerRef} className="tilt-inner">{children}</div>
    </div>
  )
}

/* Skill chip you can drag with a finger; springs back like water on release */
function DragChip({ children }) {
  const ref = useRef(null)
  const st = useRef(null)

  useEffect(() => () => { if (st.current?.raf) cancelAnimationFrame(st.current.raf) }, [])

  const springBack = (x, y, vx, vy) => {
    const el = ref.current
    if (!el) return
    const a = { x, y, vx, vy, raf: 0 }
    st.current = a
    const step = () => {
      a.vx = (a.vx - a.x * 0.11) * 0.78
      a.vy = (a.vy - a.y * 0.11) * 0.78
      a.x += a.vx; a.y += a.vy
      el.style.transform = `translate3d(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px, 0) rotate(${(a.x * 0.04).toFixed(2)}deg)`
      if (Math.abs(a.x) + Math.abs(a.y) + Math.abs(a.vx) + Math.abs(a.vy) > 0.4) {
        a.raf = requestAnimationFrame(step)
      } else {
        el.style.transform = ''; el.classList.remove('dragging')
        el.parentElement?.classList.remove('has-drag')
        st.current = null
      }
    }
    a.raf = requestAnimationFrame(step)
  }

  const down = (e) => {
    if (reducedMotion() || e.button > 0) return
    const el = ref.current
    if (st.current?.raf) cancelAnimationFrame(st.current.raf)
    el.setPointerCapture(e.pointerId)
    el.classList.add('dragging')
    el.parentElement?.classList.add('has-drag')
    st.current = { sx: e.clientX, sy: e.clientY, x: 0, y: 0, lx: e.clientX, ly: e.clientY, vx: 0, vy: 0, raf: 0 }
  }
  const move = (e) => {
    const a = st.current
    if (!a || a.raf) return
    const clamp = (v) => Math.max(-130, Math.min(130, v))
    a.x = clamp(e.clientX - a.sx); a.y = clamp(e.clientY - a.sy)
    a.vx = (e.clientX - a.lx) * 0.55; a.vy = (e.clientY - a.ly) * 0.55
    a.lx = e.clientX; a.ly = e.clientY
    ref.current.style.transform = `translate3d(${a.x}px, ${a.y}px, 0) rotate(${(a.x * 0.04).toFixed(2)}deg) scale(1.12)`
  }
  const up = () => {
    const a = st.current
    if (!a || a.raf) return
    springBack(a.x, a.y, Math.max(-14, Math.min(14, a.vx)), Math.max(-14, Math.min(14, a.vy)))
  }

  return (
    <span ref={ref} className="chip drag-chip" dir="ltr" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      {children}
    </span>
  )
}

function OrderForm({ t }) {
  const [form, setForm] = useState({ name: '', type: t.types[0], budget: '', details: '' })
  useEffect(() => { setForm((f) => ({ ...f, type: t.types[0] })) }, [t])
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const submit = (e) => { e.preventDefault(); window.open(waLink(t.orderMsg(form)), '_blank', 'noopener') }
  return (
    <form className="order-form reveal" onSubmit={submit}>
      <label>{t.fName}<input value={form.name} onChange={set('name')} placeholder={t.fNamePh} required /></label>
      <label>{t.fType}
        <select value={form.type} onChange={set('type')}>
          {t.types.map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      <label>{t.fBudget} <span className="optional">{t.optional}</span>
        <input value={form.budget} onChange={set('budget')} placeholder={t.fBudgetPh} />
      </label>
      <label className="full">{t.fDetails}
        <textarea value={form.details} onChange={set('details')} rows="4" placeholder={t.fDetailsPh} required />
      </label>
      <button type="submit" className="btn wa full"><WaIcon size={20} />{t.fSend}</button>
      <p className="form-note">{t.fNote}</p>
    </form>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => (localStorage.getItem('issa-theme') === 'light' ? 'light' : 'dark'))
  const [lang, setLang] = useState(() => (localStorage.getItem('issa-lang') === 'ar' ? 'ar' : 'en'))
  const [repos, setRepos] = useState(null)
  const [live, setLive] = useState(false)
  const [active, setActive] = useState('about')
  const t = T[lang]
  useReveal(repos)

  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('issa-theme', theme) }, [theme])
  // Layout effect: flip lang/dir before paint so the header never
  // renders one frame in the old direction with the new labels.
  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
    localStorage.setItem('issa-lang', lang)
  }, [lang, t.dir])

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-30% 0px -60% 0px' }
    )
    ;['about', 'skills', 'projects', 'order'].forEach((id) => {
      const el = document.getElementById(id); if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const glow = document.getElementById('spotlight')
    if (!glow || matchMedia('(pointer: coarse)').matches) return
    let raf = 0, x = 0, y = 0
    const paint = () => { raf = 0; glow.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)` }
    const move = (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(paint) }
    addEventListener('pointermove', move, { passive: true })
    return () => { removeEventListener('pointermove', move); if (raf) cancelAnimationFrame(raf) }
  }, [])

  /* High-FPS pass: native scroll + one rAF-throttled transform
     update for the hero zoom, only while the hero is on screen.
     No GSAP/Lenis runtime: far less JS to parse, and no JS-driven
     scrolling fighting the phone touch compositor. */
  useEffect(() => {
    if (reducedMotion()) return
    const avatar = document.querySelector('.avatar')
    const ghost = document.querySelector('.hero-ghost')
    if (!avatar || !ghost) return
    let raf = 0, idle = 0
    const paint = () => {
      raf = 0
      const p = Math.min(1, scrollY / 600)
      avatar.style.transform = p ? `translate3d(0, ${(p * 14).toFixed(1)}px, 0) scale(${(1 + p * 0.18).toFixed(3)})` : ''
      ghost.style.transform = p ? `scale(${(1 + p * 0.35).toFixed(3)})` : ''
      ghost.style.opacity = p ? String(0.55 - p * 0.3) : ''
    }
    const onScroll = () => {
      if (scrollY > 700) { if (raf) cancelAnimationFrame(raf); raf = 0; return }
      avatar.style.willChange = ghost.style.willChange = 'transform'
      clearTimeout(idle)
      idle = setTimeout(() => { avatar.style.willChange = ghost.style.willChange = '' }, 180)
      if (!raf) raf = requestAnimationFrame(paint)
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => { removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); clearTimeout(idle) }
  }, [])

  useEffect(() => {
    fetch('https://api.github.com/users/abdulrhman4iss/repos?sort=updated&per_page=100', {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((data) => {
        const hidden = new Set(['abdulrhman4iss', 'issa-portfolio', 'CS', 'navigator-website', 'SoundBlast'])
        setRepos(data.filter((r) => !r.fork && !hidden.has(r.name)))
        setLive(true)
      })
      .catch(() => setRepos(fallbackRepos))
  }, [])

  const navIds = ['about', 'skills', 'projects', 'order']
  const controls = (
    <div className="controls">
      <div className="lang-switch" role="group" aria-label="Language">
        <button className={lang === 'ar' ? 'on' : ''} onClick={() => setLang('ar')}>عربي</button>
        <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
      </div>
      <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Theme">
        <ThemeIcon dark={theme === 'dark'} />
      </button>
    </div>
  )

  return (
    <>
      <ScrollProgress />
      <div id="spotlight" aria-hidden="true" />

      <header className="mobile-bar">
        <div className="mobile-row">
          <a className="logo" href="#top" dir="ltr">&gt;_ issa</a>
          {controls}
        </div>
        <SlidingNav className="mobile-nav" labels={t.nav} ids={navIds} active={active} onPick={setActive} ariaLabel="Sections" dir={t.dir} />
      </header>

      <div className="layout" id="top">
        <aside className="side">
          <div className="side-top">
            <div className="side-controls">{controls}</div>
            <TiltHero>
              <span className="hero-ghost" aria-hidden="true" dir="ltr">ISSA</span>
              <span className="person"><img className="avatar" src="https://github.com/abdulrhman4iss.png?size=384" alt="issa" draggable="false" decoding="async" fetchPriority="high" /></span>
              <h1 dir="ltr"><span className="prompt">&gt;_</span> issa</h1>
            </TiltHero>
            <h2 className="side-title" dir="ltr">Laravel · Flutter · React</h2>
            <p className="avail"><span className="avail-dot" aria-hidden="true" />{t.avail}</p>
            <p className="who-h">{t.whoH}</p>
            <p className="side-sub">{t.heroSub}</p>
            <div className="hero-cta">
              <a className="btn primary" href="#order">{t.orderBtn}<Arrow /></a>
              <a className="btn outline" href="#projects">{t.seeWork}</a>
            </div>
            <Marquee />
            <SlidingNav className="side-nav" labels={t.nav} ids={navIds} active={active} onPick={setActive} ariaLabel="Sections" side dir={t.dir} />
          </div>
          <div className="side-bottom">
            <a className="social gh-social" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><GhIcon size={26} /></a>
            <a className="social wa-social" href={waLink(t.waHello)} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WaIcon size={25} /></a>
            <a className="btn small outline" href={GITHUB} target="_blank" rel="noreferrer">{t.ghPage}<Arrow /></a>
          </div>
        </aside>

        <main className="content">
          <section id="about" className="section">
            <h3 className="sec-head reveal"><span className="sec-num" dir="ltr">01</span>{t.aboutH}</h3>
            <div className="prose reveal">{t.about.map((p, i) => <p key={i}>{p}</p>)}</div>
            <div className="proof reveal">{t.proof.map(([n,d]) => <div key={d}><strong dir="ltr">{n}</strong><span>{d}</span></div>)}</div>
            <h4 className="sub-h reveal">{t.servicesH}</h4>
            <div className="services">{t.services.map(([h,d]) => <article className="service reveal" key={h}><h5>{h}</h5><p>{d}</p></article>)}</div>
          </section>

          <section id="skills" className="section">
            <h3 className="sec-head reveal"><span className="sec-num" dir="ltr">02</span>{t.skillsH}</h3>
            {skillItems.map((items, i) => (
              <div className="skill-row reveal" key={i}>
                <h4>{t.skillGroups[i]}</h4>
                <div className="chips">{items.map((x) => <DragChip key={x}>{x}</DragChip>)}</div>
              </div>
            ))}
          </section>

          <section id="projects" className="section">
            <h3 className="sec-head reveal"><span className="sec-num" dir="ltr">03</span>{t.featuredH}</h3>
            <p className="sec-intro reveal">{t.projectsIntro}</p>
            <ul className="project-list">
              {t.featured.map((p, i) => (
                <li key={p.name} className="reveal">
                  <article className="project">
                    <span className="proj-num" aria-hidden="true" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
                    <h4>{p.name}</h4>
                    <p>{p.desc}</p>
                    {p.outcome && <p className="outcome"><strong>{t.outcome}:</strong> {p.outcome}</p>}
                    <div className="chips">
                      {p.tag.split(' · ').map((x) => <span className="chip" key={x} dir="ltr">{x}</span>)}
                    </div>
                    {p.links && (
                      <div className="project-actions">
                        {p.links.map((l) => (
                          <a key={l.href} className="btn small" href={l.href} target="_blank" rel="noreferrer">{l.label}<Arrow /></a>
                        ))}
                      </div>
                    )}
                    {p.copyHref && <p className="note">{p.note}</p>}
                    {p.copyHref && <CopyLink href={p.copyHref} copyLabel={t.copyLink} copiedLabel={t.copied} />}
                  </article>
                </li>
              ))}
            </ul>

            <h3 className="sec-head sub reveal">{t.allH} {live && <span className="live">{t.liveGh}</span>}</h3>
            {!repos ? <p className="muted">{t.loading}</p> : (
              <ul className="project-list compact">
                {repos.map((r) => (
                  <li key={r.id} className="reveal">
                    <a className="project" href={r.html_url} target="_blank" rel="noreferrer">
                      <h4 dir="ltr">{r.name}<Arrow /></h4>
                      <p>{r.description || t.noDesc}</p>
                      {r.language && <div className="chips"><span className="chip" dir="ltr">{r.language}</span></div>}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <p className="muted small">{t.autoNote}</p>
          </section>

          <section id="order" className="section">
            <h3 className="sec-head reveal"><span className="sec-num" dir="ltr">04</span>{t.orderH}</h3>
            <p className="prose reveal">{t.orderSub}</p>
            <h4 className="sub-h reveal">{t.processH}</h4>
            <ol className="process">{t.process.map(([h,d]) => <li className="reveal" key={h}><strong>{h}</strong><span>{d}</span></li>)}</ol>
            <OrderForm t={t} />
            <div className="card-links reveal">
              <a className="btn wa" href={waLink(t.waHello)} target="_blank" rel="noreferrer"><WaIcon size={20} />{t.waMe}</a>
              <a className="btn outline" href={GITHUB} target="_blank" rel="noreferrer" dir="ltr"><GhIcon size={20} />github.com/abdulrhman4iss</a>
              <a className="btn outline" href="mailto:abdulrhman4issa@gmail.com">{t.emailMe}</a>
            </div>
          </section>

          <footer>
            <span className="logo" dir="ltr">&gt;_ issa</span>
            <span>© {new Date().getFullYear()} issa · Laravel · Flutter · React</span>
          </footer>
        </main>
      </div>

      <a className="wa-float" href={waLink(t.waHello)} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <WaIcon size={28} />
      </a>
    </>
  )
}
