import { useEffect, useState } from 'react'

const GITHUB = 'https://github.com/abdulrhman4iss'
const WHATSAPP_NUMBER = '967773360830'
const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

const WaIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"/></svg>
)

const T = {
  en: {
    dir: 'ltr', nav: ['About', 'Skills', 'Projects', 'Order', 'Contact'],
    kicker: 'Software Developer · Laravel · Flutter · React',
    roles: ['I build management systems.', 'I build Flutter apps people love.', 'I craft modern React interfaces.', 'I turn ideas into real products.'],
    heroSub: 'Polished, fast and made for real people — systems, mobile apps and web experiences with a glassy modern touch.',
    seeWork: 'See my work', chatWa: 'Chat on WhatsApp', orderBtn: 'Order a project',
    heroStats: [['Laravel', 'Systems & APIs'], ['Flutter', 'Android apps'], ['React', 'Modern web UI']],
    profileH: 'My GitHub profile', profileTag: 'GitHub profile', live: '● live',
    ghPage: 'View GitHub',
    bioFallback: 'Software developer | Laravel · Flutter · React | Building management systems & practical apps',
    aboutH: 'About me',
    about: [
      <>I'm <strong>issa</strong> (aboodissa on GitHub), a developer focused on <strong>Laravel, Flutter and React</strong>. I care about interfaces that look professional and feel smooth — glassy, modern and easy for anyone to use.</>,
      <>My work is practical and people-facing: an asset-management system with QR codes, a clinic app, a student app my classmates use to download course files their doctors upload, and an offline Arabic debt-notebook app built for a grocery shop owner.</>,
      <>Need a website, an app or a system for your business? Look at the work below, then <a href="#order">order your project</a> — I'll reply on WhatsApp.</>,
    ],
    skillsH: 'Skills',
    skillGroups: ['Backend', 'Mobile', 'Frontend', 'Tools'],
    featuredH: 'Featured projects', allH: 'All GitHub projects', liveGh: '● live from GitHub',
    loading: 'Loading projects from GitHub…', noDesc: 'No description yet.',
    autoNote: 'This list updates automatically whenever I publish a new project on GitHub.',
    orderH: 'Order a project',
    orderSub: 'Tell me what you need and send it straight to my WhatsApp. Websites, apps and management systems — built polished and on time.',
    fName: 'Your name', fNamePh: 'e.g. Ahmed', fType: 'Project type',
    types: ['Website', 'Mobile app', 'Management system', 'Other'],
    fBudget: 'Budget', optional: '(optional)', fBudgetPh: 'e.g. $300',
    fDetails: 'Project details', fDetailsPh: 'Tell me about your project: what should it do, who will use it, any deadline?',
    fSend: 'Send order via WhatsApp',
    fNote: 'This opens WhatsApp with your order ready to send — no account or payment needed here.',
    contactH: 'Contact',
    contactP: 'The fastest way to reach me is WhatsApp. You can also explore all my code on GitHub.',
    waMe: 'WhatsApp me',
    waHello: 'Hello issa 👋 I saw your portfolio and I would like to discuss a project.',
    orderMsg: (f) => ['Hello issa 👋 I would like to order a project.', '', `Name: ${f.name || '-'}`, `Project type: ${f.type}`, f.budget ? `Budget: ${f.budget}` : null, '', 'Details:', f.details || '-'].filter(Boolean).join('\n'),
    featured: [
      { name: 'OUDDA Asset Management System', tag: 'Laravel · PHP · MySQL', desc: 'Smart asset & equipment management system with QR codes, inventory, borrowing, returns, maintenance tracking and full history.', link: `${GITHUB}/OUDDA-Asset-Management-System`, cta: 'View on GitHub' },
      { name: 'Daftar Debts — دفتر الديون', tag: 'Flutter · Offline-first · Arabic', desc: 'A light, modern Arabic debt-notebook app for grocery shop owners. Works fully offline, customer statements as text or PDF, reports, dark mode and in-app updates.', link: `${GITHUB}/daftar-debts`, cta: 'View on GitHub', extra: { label: 'Live web preview', link: 'https://abdulrhman4iss.github.io/daftar-debts/' } },
      { name: 'IT Academic', tag: 'Flutter · Firebase · Supabase Storage', desc: 'Student app used by my classmates: doctors upload course files, students search and download them. Firebase/NoSQL for data, Supabase Storage for files.', link: 'https://drive.google.com/file/d/11tkC7qRYpo1Y8Cl2bGZq-mkfAIaDJNea/view?usp=drivesdk', cta: 'Download the app', note: 'Tip: copy the link and paste it into Chrome for a faster, more reliable download.' },
      { name: 'Clinic', tag: 'Flutter · Dart', desc: 'A Flutter clinic app with a clean, practical interface for everyday clinic workflows.', link: `${GITHUB}/clinic`, cta: 'View on GitHub' },
    ],
  },
  ar: {
    dir: 'rtl', nav: ['عني', 'مهاراتي', 'مشاريعي', 'اطلب مشروعك', 'تواصل'],
    kicker: 'مطوّر برمجيات · Laravel · Flutter · React',
    roles: ['أبني أنظمة إدارة احترافية.', 'أبني تطبيقات Flutter يحبها الناس.', 'أصمّم واجهات React عصرية.', 'أحوّل الأفكار إلى منتجات حقيقية.'],
    heroSub: 'أعمال مصقولة وسريعة ومصنوعة لناس حقيقيين — أنظمة وتطبيقات جوال ومواقع بلمسة زجاجية عصرية.',
    seeWork: 'شاهد أعمالي', chatWa: 'كلّمني واتساب', orderBtn: 'اطلب مشروعك',
    heroStats: [['Laravel', 'أنظمة وواجهات برمجية'], ['Flutter', 'تطبيقات أندرويد'], ['React', 'واجهات ويب عصرية']],
    profileH: 'بروفايلي على GitHub', profileTag: 'بروفايل GitHub', live: '● مباشر',
    ghPage: 'عرض GitHub',
    bioFallback: 'مطوّر برمجيات | Laravel · Flutter · React | أبني أنظمة إدارة وتطبيقات عملية',
    aboutH: 'عني',
    about: [
      <>أنا <strong>issa</strong> ‏(aboodissa على GitHub)، مطوّر متخصص في <strong>Laravel وFlutter وReact</strong>. أهتم بواجهات تبدو احترافية وتتحرك بسلاسة — زجاجية وعصرية وسهلة على أي مستخدم.</>,
      <>أعمالي عملية وقريبة من الناس: نظام إدارة أصول برموز QR، وتطبيق عيادة، وتطبيق طلاب يستخدمه زملائي لتنزيل ملفات المواد التي يرفعها الدكاترة، وتطبيق دفتر ديون عربي يعمل بدون إنترنت صُنع لصاحب بقالة.</>,
      <>تحتاج موقعًا أو تطبيقًا أو نظامًا لعملك؟ شاهد الأعمال بالأسفل ثم <a href="#order">اطلب مشروعك</a> — وسأرد عليك على واتساب.</>,
    ],
    skillsH: 'مهاراتي',
    skillGroups: ['الخادم والأنظمة', 'تطبيقات الجوال', 'الواجهات', 'الأدوات'],
    featuredH: 'مشاريع مميزة', allH: 'كل مشاريع GitHub', liveGh: '● مباشر من GitHub',
    loading: 'جارٍ تحميل المشاريع من GitHub…', noDesc: 'لا يوجد وصف بعد.',
    autoNote: 'هذه القائمة تتحدث تلقائيًا كلما نشرت مشروعًا جديدًا على GitHub.',
    orderH: 'اطلب مشروعك',
    orderSub: 'اكتب ما تحتاجه وأرسله مباشرة إلى واتسابي. مواقع وتطبيقات وأنظمة إدارة — بجودة عالية وفي وقتها.',
    fName: 'اسمك', fNamePh: 'مثال: أحمد', fType: 'نوع المشروع',
    types: ['موقع', 'تطبيق جوال', 'نظام إدارة', 'أخرى'],
    fBudget: 'الميزانية', optional: '(اختياري)', fBudgetPh: 'مثال: 300$',
    fDetails: 'تفاصيل المشروع', fDetailsPh: 'احكِ لي عن مشروعك: ماذا سيفعل؟ من سيستخدمه؟ هل يوجد موعد نهائي؟',
    fSend: 'أرسل الطلب عبر واتساب',
    fNote: 'سيُفتح واتساب وطلبك جاهز للإرسال — بدون حساب أو دفع هنا.',
    contactH: 'تواصل معي',
    contactP: 'أسرع طريقة للوصول إليّ هي واتساب، ويمكنك أيضًا تصفح كل أكوادي على GitHub.',
    waMe: 'راسلني واتساب',
    waHello: 'مرحبًا issa 👋 شاهدت موقعك وأريد مناقشة مشروع.',
    orderMsg: (f) => ['مرحبًا issa 👋 أريد طلب مشروع.', '', `الاسم: ${f.name || '-'}`, `نوع المشروع: ${f.type}`, f.budget ? `الميزانية: ${f.budget}` : null, '', 'التفاصيل:', f.details || '-'].filter(Boolean).join('\n'),
    featured: [
      { name: 'OUDDA — نظام إدارة الأصول', tag: 'Laravel · PHP · MySQL', desc: 'نظام ذكي لإدارة الأصول والمعدات برموز QR: جرد واستعارة وإرجاع وتتبع صيانة وسجل كامل.', link: `${GITHUB}/OUDDA-Asset-Management-System`, cta: 'عرض على GitHub' },
      { name: 'دفتر الديون — Daftar Debts', tag: 'Flutter · بدون إنترنت · عربي', desc: 'تطبيق دفتر ديون عربي خفيف وعصري لأصحاب البقالات. يعمل بالكامل بدون إنترنت، كشوف حساب نصية وPDF، تقارير، وضع ليلي وتحديثات داخل التطبيق.', link: `${GITHUB}/daftar-debts`, cta: 'عرض على GitHub', extra: { label: 'معاينة ويب مباشرة', link: 'https://abdulrhman4iss.github.io/daftar-debts/' } },
      { name: 'IT Academic', tag: 'Flutter · Firebase · Supabase Storage', desc: 'تطبيق طلاب يستخدمه زملائي: الدكاترة يرفعون ملفات المواد والطلاب يبحثون وينزّلونها. Firebase/NoSQL للبيانات وSupabase Storage للملفات.', link: 'https://drive.google.com/file/d/11tkC7qRYpo1Y8Cl2bGZq-mkfAIaDJNea/view?usp=drivesdk', cta: 'تنزيل التطبيق', note: 'نصيحة: انسخ الرابط والصقه في Chrome لتنزيل أسرع وأكثر موثوقية.' },
      { name: 'Clinic — تطبيق عيادة', tag: 'Flutter · Dart', desc: 'تطبيق عيادة بـFlutter بواجهة نظيفة وعملية لسير العمل اليومي في العيادات.', link: `${GITHUB}/clinic`, cta: 'عرض على GitHub' },
    ],
  },
}

const fallbackRepos = [
  { id: 1, name: 'OUDDA-Asset-Management-System', description: 'Smart asset management with QR codes — Laravel, PHP, MySQL.', language: 'PHP', html_url: `${GITHUB}/OUDDA-Asset-Management-System` },
  { id: 2, name: 'daftar-debts', description: 'Offline Arabic debt-notebook app for grocery shops — Flutter.', language: 'Dart', html_url: `${GITHUB}/daftar-debts` },
  { id: 3, name: 'clinic', description: 'Flutter clinic app.', language: 'Dart', html_url: `${GITHUB}/clinic` },
]

const skillItems = [
  ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'Blade'],
  ['Flutter', 'Dart', 'Firebase', 'Supabase', 'Offline-first'],
  ['React', 'JavaScript', 'HTML & CSS', 'Glass UI', 'Responsive'],
  ['Git & GitHub', 'GitHub Actions', 'Vercel', 'QR systems', 'PDF'],
]

function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)')
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); setTimeout(() => { e.target.style.transitionDelay = '0s' }, 800) } }),
      { threshold: 0.08 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}


const fallbackProfile = {
  avatar_url: 'https://github.com/abdulrhman4iss.png',
  name: 'aboodissa', login: 'abdulrhman4iss', bio: '',
}


function Particles() {
  useEffect(() => {
    const cv = document.getElementById('stars'); if (!cv) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = cv.getContext('2d'); let w, h, raf, pts = []
    const resize = () => { w = cv.width = innerWidth; h = cv.height = innerHeight
      const n = Math.min(90, Math.floor(w * h / 22000))
      pts = Array.from({length:n}, () => ({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.4+.3,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,a:Math.random()*.5+.15})) }
    resize(); addEventListener('resize', resize)
    const tick = () => { ctx.clearRect(0,0,w,h)
      for (const q of pts) { q.x+=q.vx; q.y+=q.vy; if(q.x<0||q.x>w)q.vx*=-1; if(q.y<0||q.y>h)q.vy*=-1
        ctx.beginPath(); ctx.arc(q.x,q.y,q.r,0,7); ctx.fillStyle=`rgba(127,178,229,${q.a})`; ctx.shadowColor='rgba(127,178,229,.8)'; ctx.shadowBlur=6; ctx.fill() }
      raf=requestAnimationFrame(tick) }
    tick(); return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize) }
  }, [])
  return <canvas id="stars" aria-hidden="true" />
}

function useFx() {
  useEffect(() => {
    const glow = document.getElementById('cursor-glow'); const bar = document.getElementById('progress')
    let raf = 0
    const move = (e) => { if (!glow || e.pointerType === 'touch') return
      cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { glow.style.transform = `translate(${e.clientX-260}px,${e.clientY-260}px)`; glow.style.opacity = 1 }) }
    const scroll = () => { if (bar) { const d = document.documentElement; bar.style.transform = `scaleX(${d.scrollTop / Math.max(1, d.scrollHeight - innerHeight)})` } }
    addEventListener('pointermove', move, {passive:true}); addEventListener('scroll', scroll, {passive:true}); scroll()
    const tilt = (e) => { const c = e.currentTarget, r = c.getBoundingClientRect()
      const x = (e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5
      c.style.transform = `perspective(900px) rotateX(${-y*5}deg) rotateY(${x*5}deg) translateY(-2px)`
      c.style.setProperty('--mx', `${(x+.5)*100}%`); c.style.setProperty('--my', `${(y+.5)*100}%`) }
    const untilt = (e) => { e.currentTarget.style.transform = '' }
    const mag = (e) => { const c=e.currentTarget,r=c.getBoundingClientRect()
      c.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)` }
    const unmag = (e) => { e.currentTarget.style.transform='' }
    const cards=[...document.querySelectorAll('.tilt')], btns=[...document.querySelectorAll('.magnetic')]
    cards.forEach(c=>{c.addEventListener('pointermove',tilt);c.addEventListener('pointerleave',untilt)})
    btns.forEach(c=>{c.addEventListener('pointermove',mag);c.addEventListener('pointerleave',unmag)})
    return () => { removeEventListener('pointermove',move); removeEventListener('scroll',scroll)
      cards.forEach(c=>{c.removeEventListener('pointermove',tilt);c.removeEventListener('pointerleave',untilt)})
      btns.forEach(c=>{c.removeEventListener('pointermove',mag);c.removeEventListener('pointerleave',unmag)}) }
  })
}

function GitHubProfile({ t }) {
  const [profile, setProfile] = useState(fallbackProfile)
  const [liveProfile, setLiveProfile] = useState(false)
  useEffect(() => {
    fetch('https://api.github.com/users/abdulrhman4iss', { headers: { Accept: 'application/vnd.github+json' } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((d) => { setProfile({ ...fallbackProfile, ...d }); setLiveProfile(true) })
      .catch(() => {})
  }, [])
  return (
    <div className="glass card profile-card reveal tilt">
      <div className="avatar-wrap"><img className="avatar" src={profile.avatar_url} alt="issa GitHub" /></div>
      <div className="profile-main">
        <h3 dir="ltr">{profile.name || 'aboodissa'} <span className="muted">@{profile.login}</span></h3>
        <div className="card-links">
          <a className="btn small primary" href={GITHUB} target="_blank" rel="noreferrer">{t.ghPage}</a>
        </div>
      </div>
    </div>
  )
}

function OrderForm({ t }) {
  const [form, setForm] = useState({ name: '', type: t.types[0], budget: '', details: '' })
  useEffect(() => { setForm((f) => ({ ...f, type: t.types[0] })) }, [t])
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const submit = (e) => { e.preventDefault(); window.open(waLink(t.orderMsg(form)), '_blank', 'noopener') }
  return (
    <form className="glass order-form reveal" onSubmit={submit}>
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
  const [theme, setTheme] = useState(() => localStorage.getItem('issa-theme') || 'dark')
  const [lang, setLang] = useState(() => localStorage.getItem('issa-lang') || 'en')
  const [repos, setRepos] = useState(null)
  const [live, setLive] = useState(false)
  const [active, setActive] = useState('')
  const [role, setRole] = useState(0)
  useFx()
  const t = T[lang]
  useReveal(repos)
  useEffect(() => { const id=setInterval(()=>setRole(r=>(r+1)%4),3400); return ()=>clearInterval(id) },[])
  useEffect(() => { const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:'-38% 0px -55% 0px'}); ['about','skills','projects','order','contact'].forEach(id=>{const el=document.getElementById(id); if(el)io.observe(el)}); return ()=>io.disconnect() },[])
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('issa-theme', theme) }, [theme])
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
    localStorage.setItem('issa-lang', lang)
  }, [lang, t.dir])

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

  const navIds = ['about', 'skills', 'projects', 'order', 'contact']

  return (
    <>
      <div className="bg" aria-hidden="true">
        <span className="orb o1" /><span className="orb o2" /><span className="orb o3" />
        <span className="grid-overlay" /><Particles />
      </div>

      <div id="progress" aria-hidden="true" /><div id="cursor-glow" aria-hidden="true" />
      <header className="nav glass" dir="ltr">
        <a className="logo" href="#top">&gt;_ issa</a>
        <nav>
          {t.nav.map((label, i) => <a key={navIds[i]} className={active===navIds[i]?'active':''} href={`#${navIds[i]}`}>{label}</a>)}
        </nav>
        <div className="nav-controls">
          <div className="lang-switch" role="group" aria-label="Language">
            <button className={lang === 'ar' ? 'on' : ''} onClick={() => setLang('ar')}>عربي</button>
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
          </div>
          <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Theme">
            {theme === 'dark' ? '☀' : '🌙'}
          </button>
          <a className="btn small primary nav-gh" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <p className="hero-kicker hero-anim"><span className="dot" />{t.kicker}</p>
          <h1 className="hero-anim" dir="ltr" style={{ animationDelay: '.08s' }}>
            <span className="prompt">&gt;_</span> <span className="grad">issa</span>
          </h1>
          <p key={role} className="typing role-fade">{t.roles[role]}</p>
          <p className="hero-sub hero-anim" style={{ animationDelay: '.24s' }}>{t.heroSub}</p>
          <div className="hero-cta hero-anim" style={{ animationDelay: '.32s' }}>
            <a className="btn primary big magnetic" href="#projects">{t.seeWork}</a>
            <a className="btn wa big magnetic" href={waLink(t.waHello)} target="_blank" rel="noreferrer"><WaIcon size={20} />{t.chatWa}</a>
            <a className="btn big magnetic" href="#order">{t.orderBtn}</a>
          </div>
          <div className="hero-stats glass hero-anim" style={{ animationDelay: '.4s' }}>
            {t.heroStats.map(([a, b]) => <div key={a}><strong dir="ltr">{a}</strong><span>{b}</span></div>)}
          </div>
        </section>

        <div className="marquee" dir="ltr" aria-hidden="true"><div className="marquee-track">{[...skillItems.flat(),...skillItems.flat()].map((x,i)=><span key={i}>{x}<i>✦</i></span>)}</div></div>

        <section id="profile" className="section"><h2 className="reveal">{t.profileH}</h2><GitHubProfile t={t} /></section>

        <section id="about" className="section">
          <h2 className="reveal">{t.aboutH}</h2>
          <div className="glass card reveal">{t.about.map((p, i) => <p key={i}>{p}</p>)}</div>
        </section>

        <section id="skills" className="section">
          <h2 className="reveal">{t.skillsH}</h2>
          <div className="grid skills-grid">
            {skillItems.map((items, i) => (
              <div className="glass card reveal tilt" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
                <h3>{t.skillGroups[i]}</h3>
                <div className="chips">{items.map((x) => <span className="chip" key={x} dir="ltr">{x}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <h2 className="reveal">{t.featuredH}</h2>
          <div className="grid">
            {t.featured.map((p, i) => (
              <article className="glass card project reveal tilt" key={p.name} style={{ transitionDelay: `${i * 0.08}s` }}>
                <p className="tag" dir="ltr">{p.tag}</p>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                {p.note && <p className="note">{p.note}</p>}
                <div className="card-links">
                  <a className="btn small primary" href={p.link} target="_blank" rel="noreferrer">{p.cta}</a>
                  {p.extra && <a className="btn small" href={p.extra.link} target="_blank" rel="noreferrer">{p.extra.label}</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h2 className="reveal">{t.allH} {live && <span className="live">{t.liveGh}</span>}</h2>
          {!repos ? <p className="muted reveal">{t.loading}</p> : (
            <div className="grid repos">
              {repos.map((r, i) => (
                <a className="glass card repo reveal tilt" key={r.id} href={r.html_url} target="_blank" rel="noreferrer" style={{ transitionDelay: `${(i % 6) * 0.06}s` }}>
                  <h3 dir="ltr">{r.name}</h3>
                  <p>{r.description || t.noDesc}</p>
                  <p className="repo-meta">
                    {r.language && <span className="chip" dir="ltr">{r.language}</span>}
                  </p>
                </a>
              ))}
            </div>
          )}
          <p className="muted reveal">{t.autoNote}</p>
        </section>

        <section id="order" className="section">
          <h2 className="reveal">{t.orderH}</h2>
          <p className="section-sub reveal">{t.orderSub}</p>
          <OrderForm t={t} />
        </section>

        <section id="contact" className="section">
          <h2 className="reveal">{t.contactH}</h2>
          <div className="glass card reveal contact">
            <p>{t.contactP}</p>
            <div className="card-links">
              <a className="btn wa" href={waLink(t.waHello)} target="_blank" rel="noreferrer"><WaIcon size={19} />{t.waMe}</a>
              <a className="btn" href={GITHUB} target="_blank" rel="noreferrer" dir="ltr">github.com/abdulrhman4iss</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span className="logo" dir="ltr">&gt;_ issa</span>
        <span>© {new Date().getFullYear()} issa · Laravel · Flutter · React</span>
      </footer>

      <a className="wa-float" href={waLink(t.waHello)} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <WaIcon size={30} />
      </a>
    </>
  )
}
