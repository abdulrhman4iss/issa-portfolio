import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const GITHUB = 'https://github.com/abdulrhman4iss'
const WHATSAPP_NUMBER = '967773360830'
const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

const featured = [
  {
    name: 'OUDDA Asset Management System',
    tag: 'Laravel · PHP · MySQL',
    desc: 'Smart asset & equipment management system with QR codes, inventory, borrowing, returns, maintenance tracking and full history.',
    link: `${GITHUB}/OUDDA-Asset-Management-System`,
    cta: 'View on GitHub',
  },
  {
    name: 'Daftar Debts — دفتر الديون',
    tag: 'Flutter · Offline-first · Arabic',
    desc: 'A light, modern Arabic debt-notebook app for grocery shop owners. Works fully offline, customer statements as text or PDF, reports, dark mode and in-app updates.',
    link: `${GITHUB}/daftar-debts`,
    cta: 'View on GitHub',
    extra: { label: 'Live web preview', link: 'https://abdulrhman4iss.github.io/daftar-debts/' },
  },
  {
    name: 'IT Academic',
    tag: 'Flutter · Firebase · Supabase Storage',
    desc: 'Student app used by my classmates: doctors upload course files, students search and download them. Firebase/NoSQL for data, Supabase Storage for files.',
    link: 'https://drive.google.com/file/d/11tkC7qRYpo1Y8Cl2bGZq-mkfAIaDJNea/view?usp=drivesdk',
    cta: 'Download the app',
    note: 'Tip: copy the link and paste it into Chrome for a faster, more reliable download.',
  },
  {
    name: 'Clinic',
    tag: 'Flutter · Dart',
    desc: 'A Flutter clinic app with a clean, practical interface for everyday clinic workflows.',
    link: `${GITHUB}/clinic`,
    cta: 'View on GitHub',
  },
]

const fallbackRepos = [
  { id: 1, name: 'OUDDA-Asset-Management-System', description: 'Smart asset management with QR codes — Laravel, PHP, MySQL.', language: 'PHP', stargazers_count: 1, forks_count: 1, html_url: `${GITHUB}/OUDDA-Asset-Management-System` },
  { id: 2, name: 'daftar-debts', description: 'Offline Arabic debt-notebook app for grocery shops — Flutter.', language: 'Dart', stargazers_count: 0, forks_count: 0, html_url: `${GITHUB}/daftar-debts` },
  { id: 3, name: 'clinic', description: 'Flutter clinic app.', language: 'Dart', stargazers_count: 1, forks_count: 0, html_url: `${GITHUB}/clinic` },
]

const skills = [
  { group: 'Backend', items: ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'Blade'] },
  { group: 'Mobile', items: ['Flutter', 'Dart', 'Firebase', 'Supabase', 'Offline-first apps'] },
  { group: 'Frontend', items: ['React', 'JavaScript', 'HTML & CSS', 'Glassmorphism UI', 'Responsive design'] },
  { group: 'Tools', items: ['Git & GitHub', 'GitHub Actions', 'GitHub Pages', 'QR systems', 'PDF generation'] },
]

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

const fadeUp = { hidden: { opacity: 0, y: 28 }, show: (i=0) => ({ opacity: 1, y: 0, transition: { duration: .65, delay: i * .08, ease: [0.22, 1, 0.36, 1] } }) }
const viewport = { once: true, amount: 0.18 }

const fallbackProfile = {
  avatar_url: 'https://github.com/abdulrhman4iss.png',
  name: 'aboodissa', login: 'abdulrhman4iss',
  bio: 'Software developer | Laravel · Flutter · React | Building management systems & practical apps',
  public_repos: '—', followers: '—', following: '—',
}

function GitHubProfile() {
  const [profile, setProfile] = useState(fallbackProfile)
  const [liveProfile, setLiveProfile] = useState(false)
  useEffect(() => {
    fetch('https://api.github.com/users/abdulrhman4iss', { headers: { Accept: 'application/vnd.github+json' } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((d) => { setProfile({ ...fallbackProfile, ...d }); setLiveProfile(true) })
      .catch(() => {})
  }, [])
  const stats = [
    [profile.public_repos, 'Public repos'], [profile.followers, 'Followers'], [profile.following, 'Following'],
  ]
  return (
    <motion.div className="glass card profile-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport} whileHover={{ y: -4 }}>
      <img className="avatar" src={profile.avatar_url} alt="issa GitHub profile" />
      <div className="profile-main">
        <p className="tag">GitHub profile {liveProfile && <span className="live">● live</span>}</p>
        <h3>{profile.name || 'aboodissa'} <span className="muted">@{profile.login}</span></h3>
        <p>{profile.bio || fallbackProfile.bio}</p>
        <div className="profile-stats">
          {stats.map(([n, label]) => <div key={label}><strong>{n}</strong><span>{label}</span></div>)}
        </div>
        <div className="card-links">
          <a className="btn small primary" href={GITHUB} target="_blank" rel="noreferrer">GitHub page</a>
          <a className="btn small" href={`${GITHUB}/abdulrhman4iss`} target="_blank" rel="noreferrer">Profile README</a>
        </div>
      </div>
    </motion.div>
  )
}

function OrderForm() {
  const [form, setForm] = useState({ name: '', type: 'Website', budget: '', details: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const lines = [
      'Hello issa 👋 I would like to order a project.',
      '',
      `Name: ${form.name || '-'}`,
      `Project type: ${form.type}`,
      form.budget ? `Budget: ${form.budget}` : null,
      '',
      'Details:',
      form.details || '-',
    ].filter(Boolean)
    window.open(waLink(lines.join('\n')), '_blank', 'noopener')
  }

  return (
    <form className="glass order-form reveal" onSubmit={submit}>
      <label>
        Your name
        <input value={form.name} onChange={set('name')} placeholder="e.g. Ahmed" required />
      </label>
      <label>
        Project type
        <select value={form.type} onChange={set('type')}>
          <option>Website</option>
          <option>Mobile app</option>
          <option>Management system</option>
          <option>Other</option>
        </select>
      </label>
      <label>
        Budget <span className="optional">(optional)</span>
        <input value={form.budget} onChange={set('budget')} placeholder="e.g. $300" />
      </label>
      <label className="full">
        Project details
        <textarea value={form.details} onChange={set('details')} rows="4" placeholder="Tell me about your project: what should it do, who will use it, any deadline?" required />
      </label>
      <button type="submit" className="btn wa full">
        Send order via WhatsApp
      </button>
      <p className="form-note">This opens WhatsApp with your order ready to send — no account or payment needed here.</p>
    </form>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('issa-theme') || 'dark')
  const [repos, setRepos] = useState(null)
  const [live, setLive] = useState(false)
  useReveal()
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('issa-theme', theme) }, [theme])

  useEffect(() => {
    fetch('https://api.github.com/users/abdulrhman4iss/repos?sort=updated&per_page=100', {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((data) => {
        const hidden = new Set(['abdulrhman4iss', 'issa-portfolio', 'CS', 'navigator-website', 'SoundBlast'])
        const list = data.filter((r) => !r.fork && !hidden.has(r.name))
        setRepos(list)
        setLive(true)
      })
      .catch(() => setRepos(fallbackRepos))
  }, [])

  return (
    <>
      <div className="bg" aria-hidden="true"><span className="orb o1" /><span className="orb o2" /><span className="orb o3" /></div>

      <header className="nav glass">
        <a className="logo" href="#top">&gt;_ issa</a>
        <nav>
          <a href="#profile">Profile</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#order">Order</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="btn small theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">{theme === 'dark' ? '☀ Light' : '🌙 Dark'}</button>
        <a className="btn small" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
      </header>

      <main id="top">
        <section className="hero">
          <motion.p className="hero-kicker" variants={fadeUp} custom={0} initial="hidden" animate="show">Software Developer · Laravel · Flutter · React</motion.p>
          <motion.h1 variants={fadeUp} custom={1} initial="hidden" animate="show"><span className="prompt">&gt;_</span> issa</motion.h1>
          <motion.p className="hero-sub" variants={fadeUp} custom={2} initial="hidden" animate="show">
            I build management systems, practical mobile apps and modern web experiences —
            polished, fast and made for real people. <span className="ar">أبني أنظمة وتطبيقات عملية بتصميم جميل.</span>
          </motion.p>
          <motion.div className="hero-cta" variants={fadeUp} custom={3} initial="hidden" animate="show">
            <a className="btn primary" href="#projects">See my work</a>
            <a className="btn wa" href={waLink('Hello issa 👋 I saw your portfolio and I would like to discuss a project.')} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
            <a className="btn" href="#order">Order a project</a>
          </motion.div>
          <motion.div className="hero-stats glass" variants={fadeUp} custom={4} initial="hidden" animate="show">
            <div><strong>Laravel</strong><span>Systems & APIs</span></div>
            <div><strong>Flutter</strong><span>Android apps</span></div>
            <div><strong>React</strong><span>Modern web UI</span></div>
          </motion.div>
        </section>

        <section id="profile" className="section"><motion.h2 variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport}>My GitHub profile</motion.h2><GitHubProfile /></section>

        <section id="about" className="section">
          <h2 className="reveal">About me</h2>
          <div className="glass card reveal">
            <p>
              I'm <strong>issa</strong> (aboodissa on GitHub), a developer focused on{' '}
              <strong>Laravel, Flutter and React</strong>. I care about interfaces that look
              professional and feel smooth — glassy, modern and easy for anyone to use.
            </p>
            <p>
              My work is practical and people-facing: an asset-management system with QR codes,
              a clinic app, a student app my classmates use to download course files their doctors
              upload, and an offline Arabic debt-notebook app built for a grocery shop owner.
              I also have more Flutter projects in daily use and React projects in preparation.
            </p>
            <p>
              Need a website, an app or a system for your business? Look at the work below,
              then <a href="#order">order your project</a> — I'll reply on WhatsApp.
            </p>
          </div>
        </section>

        <section id="skills" className="section">
          <h2 className="reveal">Skills</h2>
          <div className="grid skills-grid">
            {skills.map((s, i) => (
              <motion.div className="glass card" key={s.group} variants={fadeUp} custom={i} initial="hidden" whileInView="show" viewport={viewport} whileHover={{ y: -6, scale: 1.015 }}>
                <h3>{s.group}</h3>
                <div className="chips">{s.items.map((i) => <span className="chip" key={i}>{i}</span>)}</div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <h2 className="reveal">Featured projects</h2>
          <div className="grid">
            {featured.map((p, i) => (
              <motion.article className="glass card project" key={p.name} variants={fadeUp} custom={i} initial="hidden" whileInView="show" viewport={viewport} whileHover={{ y: -7, scale: 1.015 }}>
                <p className="tag">{p.tag}</p>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                {p.note && <p className="note">{p.note}</p>}
                <div className="card-links">
                  <a className="btn small primary" href={p.link} target="_blank" rel="noreferrer">{p.cta}</a>
                  {p.extra && <a className="btn small" href={p.extra.link} target="_blank" rel="noreferrer">{p.extra.label}</a>}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section">
          <h2 className="reveal">All GitHub projects {live && <span className="live">● live from GitHub</span>}</h2>
          {!repos ? (
            <p className="muted reveal">Loading projects from GitHub…</p>
          ) : (
            <div className="grid repos">
              {repos.map((r, i) => (
                <motion.a className="glass card repo" key={r.id} href={r.html_url} target="_blank" rel="noreferrer" variants={fadeUp} custom={i % 6} initial="hidden" whileInView="show" viewport={viewport} whileHover={{ y: -6, scale: 1.015 }}>
                  <h3>{r.name}</h3>
                  <p>{r.description || 'No description yet.'}</p>
                  <p className="repo-meta">
                    {r.language && <span className="chip">{r.language}</span>}
                    <span>★ {r.stargazers_count}</span>
                    <span>⑂ {r.forks_count}</span>
                  </p>
                </motion.a>
              ))}
            </div>
          )}
          <p className="muted reveal">This list updates automatically whenever I publish a new project on GitHub.</p>
        </section>

        <section id="order" className="section">
          <h2 className="reveal">Order a project · <span className="ar">اطلب مشروعك</span></h2>
          <p className="section-sub reveal">Tell me what you need and send it straight to my WhatsApp. Websites, apps and management systems — built polished and on time.</p>
          <OrderForm />
        </section>

        <section id="contact" className="section">
          <h2 className="reveal">Contact</h2>
          <div className="glass card reveal contact">
            <p>The fastest way to reach me is WhatsApp. You can also explore all my code on GitHub.</p>
            <div className="card-links">
              <a className="btn wa" href={waLink('Hello issa 👋')} target="_blank" rel="noreferrer">WhatsApp me</a>
              <a className="btn" href={GITHUB} target="_blank" rel="noreferrer">github.com/abdulrhman4iss</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span className="logo">&gt;_ issa</span>
        <span>© {new Date().getFullYear()} issa · Laravel · Flutter · React</span>
      </footer>

      <a
        className="wa-float"
        href={waLink('Hello issa 👋 I saw your portfolio and I would like to discuss a project.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.3.7 4.6 1.9 6.6L4 29l7.7-1.9c1.3.7 2.8 1 4.3 1 6.6 0 12-5.3 12-11.9C28 8.3 22.6 3 16 3zm0 21.6c-1.5 0-2.9-.4-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3a9.6 9.6 0 0 1-1.5-5.1C7.5 10.2 11.3 6.4 16 6.4s8.5 3.8 8.5 8.5-3.8 9.7-8.5 9.7zm4.7-6.9c-.3-.1-1.5-.8-1.8-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a13.4 13.4 0 0 1-6.6-5.8c-.2-.4.2-.4.6-1.3.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 4.1a15.7 15.7 0 0 0 6.2 6.4c2.3 1.4 3.2 1.5 4.4 1.3.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8l-.8-.4z"/></svg>
      </a>
    </>
  )
}
