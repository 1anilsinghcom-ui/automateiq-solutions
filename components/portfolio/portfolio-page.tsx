'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react'
import { WaveField } from './wave-field'
import { ProfilePanel } from './profile-panel'

type Project = {
  slug: string
  title: string
  data: { status: string; category: string; summary: string; stack: string[]; accent: string }
}

const services = [
  { name: 'Website development', detail: 'Business sites, e-commerce, hotel platforms and custom web apps.', stack: 'Next.js · React · Vercel' },
  { name: 'Mobile app development', detail: 'Useful Android and iOS experiences designed around your customers.', stack: 'React Native · Expo' },
  { name: 'AI automations & agents', detail: 'Connect tools, reduce manual work and respond faster with AI workflows.', stack: 'AI · APIs · Integrations' },
  { name: 'WhatsApp & Instagram automation', detail: 'Lead capture, auto-replies, booking and customer support flows.', stack: 'Messaging · Workflow design' },
  { name: 'Custom software & CRM', detail: 'Dashboards, portals and business systems built around your operations.', stack: 'Full stack · Supabase' },
  { name: 'UI/UX design', detail: 'Clear interfaces that make complex products easy to use.', stack: 'Product design · Figma' },
]

const technologyGroups = [
  { label: 'Build', items: ['React', 'Next.js', 'React Native', 'Expo'] },
  { label: 'Connect', items: ['Firebase', 'Supabase', 'REST APIs', 'AI workflows'] },
  { label: 'Ship', items: ['Figma', 'GitHub', 'Vercel', 'Cursor'] },
]

const whatsappUrl = `https://wa.me/918787018961?text=${encodeURIComponent('Hi Anil, I would like to discuss a project with AutomateIQ.')}`

const marqueeOfferings = [
  '🌐 Business websites',
  '🛒 Online stores',
  '📱 Android & iOS apps',
  '🤖 AI agents & chatbots',
  '💬 WhatsApp automation',
  '📨 Instagram DM automation',
  '📊 CRM & dashboards',
  '📅 Booking systems',
  '🔌 API integrations',
  '🎨 UI/UX design',
  '⚙️ Custom business software',
]

/*
From Uiverse.io by PriyanshuGupta28 - https://uiverse.io/PriyanshuGupta28/slimy-rattlesnake-42
MIT License, Copyright (c) PriyanshuGupta28 (Priyanshu Gupta)
*/
function ServiceMarquee() {
  return <section className="service-marquee-section" aria-labelledby="service-marquee-heading">
    <p className="eyebrow">PRACTICAL DIGITAL SOLUTIONS</p>
    <h2 className="service-marquee-header" id="service-marquee-heading">What can we build for you?</h2>
    <div className="service-marquee">
      <div className="service-marquee-inner">
        {[0, 1].map((copy) => <div className="service-marquee-group" role={copy === 0 ? 'list' : undefined} aria-hidden={copy === 1 ? true : undefined} key={copy}>
          {marqueeOfferings.map((offering) => <span role={copy === 0 ? 'listitem' : undefined} key={offering}>{offering}</span>)}
        </div>)}
      </div>
    </div>
  </section>
}

/*
From Uiverse.io by rubyreapergaming - https://uiverse.io/rubyreapergaming/breezy-rattlesnake-66
MIT License, Copyright (c) StealthWorm (thierry), rubyreapergaming
*/
function StarButton({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="uiverse-star-button" href={href}>
    <strong>{children}</strong>
    <span className="uiverse-star-container" aria-hidden="true"><span className="uiverse-stars" /></span>
    <span className="uiverse-star-glow" aria-hidden="true"><span className="uiverse-star-circle" /><span className="uiverse-star-circle" /></span>
  </a>
}

/*
From Uiverse.io by Gaurav-WebDev - https://uiverse.io/Gaurav-WebDev/happy-monkey-54
MIT License, Copyright (c) kamehame-ha, kamehame-ha (kameHame HA), Gaurav-WebDev (Gaurav Sharma)
*/
function FeaturedWork() {
  return <div className="featured-work uiverse-work-cards">
    <article className="featured-project uiverse-work-card uiverse-work-card-red">
      <div className="featured-visual sevasetoo-visual">
        <a className="site-preview-frame" href="https://sevasetoo.com/" target="_blank" rel="noopener noreferrer" aria-label="Open the live Sevasetoo website">
          <Image src="/brand/sevasetoo-home-preview.webp" alt="Preview of the live Sevasetoo homepage with its service search and city selector" fill sizes="(max-width: 760px) 82vw, 370px" />
        </a>
        <span className="featured-visual-label">LIVE WEBSITE PREVIEW</span>
      </div>
      <div className="featured-project-copy"><p className="eyebrow">HOME SERVICES · LIVE WEBSITE</p><h3>Sevasetoo</h3><p>A bilingual home-services website for Delhi NCR. Visitors can find a service by name or location and send a request without signing in.</p><div className="featured-tags"><span>Service discovery</span><span>English + Hindi</span><span>Request flow</span></div><div className="featured-links"><a href="https://sevasetoo.com/" target="_blank" rel="noopener noreferrer">Visit live site <ArrowUpRight size={16} /></a><a href="https://www.linkedin.com/feed/update/urn:li:activity:7535386410707509248/" target="_blank" rel="noopener noreferrer">Project post <ArrowUpRight size={16} /></a></div></div>
    </article>
    <article className="featured-project uiverse-work-card uiverse-work-card-blue">
      <div className="featured-visual palace-visual">
        <a className="site-preview-frame" href="https://the-white-stone-palace.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Open The White Stone Palace website">
          <Image src="/brand/white-stone-palace-preview.png" alt="Preview of The White Stone Palace homepage with hotel branding and enquiry options" fill sizes="(max-width: 760px) 82vw, 370px" />
        </a>
        <span className="featured-visual-label">LIVE WEBSITE PREVIEW</span>
      </div>
      <div className="featured-project-copy"><p className="eyebrow">HOSPITALITY · LIVE PREVIEW</p><h3>The White Stone Palace</h3><p>A hotel website for Naini, Prayagraj, with room details, banquet information, a gallery and direct stay enquiries.</p><div className="featured-tags"><span>Rooms & banquet</span><span>Gallery</span><span>Direct enquiries</span></div><div className="featured-links"><a href="https://the-white-stone-palace.vercel.app/" target="_blank" rel="noopener noreferrer">Visit live site <ArrowUpRight size={16} /></a></div></div>
    </article>
    <article className="featured-project uiverse-work-card uiverse-work-card-green">
      <div className="featured-visual aktu-visual">
        <a className="site-preview-frame" href="https://aktu-hub-uoz5.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Open the AKTUHub website">
          <Image src="/brand/aktu-hub-preview.png" alt="Preview of the AKTUHub homepage showing academic tools and enrollment processing" fill sizes="(max-width: 760px) 82vw, 370px" />
        </a>
        <span className="featured-visual-label">LIVE WEB APP PREVIEW</span>
      </div>
      <div className="featured-project-copy"><p className="eyebrow">EDUCATION · LIVE WEB APP</p><h3>AKTUHub</h3><p>A browser-based toolkit for AKTU students and faculty, with enrollment document processing and practical academic utilities.</p><div className="featured-tags"><span>Enrollment docs</span><span>PDF tools</span><span>Student & faculty</span></div><div className="featured-links"><a href="https://aktu-hub-uoz5.vercel.app/" target="_blank" rel="noopener noreferrer">Visit live site <ArrowUpRight size={16} /></a></div></div>
    </article>
    <article className="featured-project featured-project-app uiverse-work-card uiverse-work-card-red">
      <div className="featured-visual health-visual">
        <div className="app-preview-stack">
          <div className="app-preview-screen app-preview-screen--left"><Image src="/brand/health-mitra-wellness.jpg" alt="Health Mitra diet and wellness screen" fill sizes="150px" /></div>
          <div className="app-preview-screen app-preview-screen--center"><Image src="/brand/health-mitra-nearby.jpg" alt="Health Mitra nearby care search screen" fill sizes="160px" /></div>
          <div className="app-preview-screen app-preview-screen--right"><Image src="/brand/health-mitra-track.jpg" alt="Health Mitra health tracking screen" fill sizes="150px" /></div>
        </div>
        <span className="featured-visual-label">REAL APP SCREENS · IN DEVELOPMENT</span>
      </div>
      <div className="featured-project-copy"><p className="eyebrow">HEALTHCARE · IN DEVELOPMENT</p><h3>Health Mitra</h3><p>A cross-platform health companion with tracking, medicine reminders and nearby care search, designed for English and Hindi users.</p><div className="featured-tags"><span>React Native</span><span>Expo</span><span>English + Hindi</span></div><div className="featured-links"><a href="https://www.linkedin.com/feed/update/urn:li:activity:7535702787926507521/" target="_blank" rel="noopener noreferrer">View project post <ArrowUpRight size={16} /></a></div><small>App has not launched. Screens show demo data.</small></div>
    </article>
    <article className="featured-project featured-project-app uiverse-work-card uiverse-work-card-blue">
      <div className="featured-visual exam-visual">
        <div className="app-preview-stack">
          <div className="app-preview-screen app-preview-screen--left"><Image src="/brand/examcomrade-tests.png" alt="ExamComrade mock tests screen" fill sizes="150px" /></div>
          <div className="app-preview-screen app-preview-screen--center"><Image src="/brand/examcomrade-home.png" alt="ExamComrade student dashboard preview" fill sizes="160px" /></div>
          <div className="app-preview-screen app-preview-screen--right"><Image src="/brand/examcomrade-progress.png" alt="ExamComrade progress and result screen" fill sizes="150px" /></div>
        </div>
        <span className="featured-visual-label">REAL APP SCREENS · IN DEVELOPMENT</span>
      </div>
      <div className="featured-project-copy"><p className="eyebrow">EDUCATION · IN DEVELOPMENT</p><h3>ExamComrade</h3><p>An exam preparation app for SSC CGL aspirants, bringing mock tests, previous papers, focused practice and progress review together.</p><div className="featured-tags"><span>React Native</span><span>Mock tests</span><span>Progress</span></div><div className="featured-links"><a href="#contact">Ask for a preview <ArrowUpRight size={16} /></a></div><small>App has not launched. Screens show demo data.</small></div>
    </article>
  </div>
}

/*
From Uiverse.io by alexruix - https://uiverse.io/alexruix/heavy-elephant-39
MIT License, Copyright (c) alexruix (Alex Ruiz)
*/
function FounderPhotoCard() {
  return <div className="about-photo founder-magic-card">
    <div className="about-photo-inner founder-magic-card-inner">
      <Image src="/brand/anil-singh-portrait.png" alt="Anil Singh, founder of AutomateIQ Solutions" fill sizes="(max-width: 650px) 88vw, 42vw" />
      <div className="about-photo-caption"><span>FOUNDER / DEVELOPER</span><strong>Anil Singh</strong></div>
    </div>
  </div>
}

/*
From Uiverse.io by david-mohseni - https://uiverse.io/david-mohseni/brave-shrimp-86
MIT License, Copyright (c) david-mohseni (David Mohseni)
*/
function SocialLinks({ menuOpen }: { menuOpen: boolean }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    let nextIndex = 0
    let lastChange = 0
    let idleTimer: ReturnType<typeof setTimeout> | undefined
    const onScroll = () => {
      const now = Date.now()
      if (now - lastChange > 380) {
        setActiveIndex(nextIndex)
        nextIndex = (nextIndex + 1) % 3
        lastChange = now
      }
      clearTimeout(idleTimer)
      idleTimer = setTimeout(() => setActiveIndex(null), 1100)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(idleTimer) }
  }, [])

  return <ul className={`uiverse-social-links${menuOpen ? ' is-menu-open' : ''}`} aria-label="Connect with Anil">
    <li><a className={`uiverse-social-icon uiverse-social-linkedin${activeIndex === 0 ? ' is-scroll-active' : ''}`} href="https://www.linkedin.com/in/anil-singh-228855160/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><span className="uiverse-social-tooltip" aria-hidden="true">LinkedIn</span><svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6 0h3.6v1.6c.5-1 1.8-1.9 3.7-1.9 4 0 4.7 2.5 4.7 5.8V21h-3.8v-5.8c0-1.4 0-3.1-2-3.1s-2.3 1.5-2.3 3V21H9.3V9Z" /></svg></a></li>
    <li><a className={`uiverse-social-icon uiverse-social-instagram${activeIndex === 1 ? ' is-scroll-active' : ''}`} href="https://www.instagram.com/the_automateiq/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><span className="uiverse-social-tooltip" aria-hidden="true">Instagram</span><svg width="21" height="21" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z" /></svg></a></li>
    <li><a className={`uiverse-social-icon uiverse-social-whatsapp${activeIndex === 2 ? ' is-scroll-active' : ''}`} href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +91 8787018961"><span className="uiverse-social-tooltip" aria-hidden="true">WhatsApp</span><MessageCircle size={21} aria-hidden="true" /></a></li>
  </ul>
}

export function PortfolioPage({ projects }: { projects: Project[] }) {
  const [profileOpen, setProfileOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const links = [['Work', '#work'], ['Services', '#services'], ['Approach', '#approach'], ['About', '#about']]

  useEffect(() => {
    const mobile = window.matchMedia('(hover: none), (pointer: coarse), (max-width: 760px)')
    const targets = document.querySelectorAll<HTMLElement>('.uiverse-work-card, .founder-magic-card, .project-card, .service-row')
    let observer: IntersectionObserver | null = null

    const updateMotion = () => {
      observer?.disconnect()
      targets.forEach((target) => target.classList.remove('mobile-motion-active'))
      if (!mobile.matches) return

      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => entry.target.classList.toggle('mobile-motion-active', entry.isIntersecting))
      }, { rootMargin: '-20% 0px -20% 0px' })
      targets.forEach((target) => observer?.observe(target))
    }

    updateMotion()
    mobile.addEventListener('change', updateMotion)
    return () => {
      mobile.removeEventListener('change', updateMotion)
      observer?.disconnect()
      targets.forEach((target) => target.classList.remove('mobile-motion-active'))
    }
  }, [])

  return (
    <main className="portfolio-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="AutomateIQ home"><span className="brand-logo" aria-hidden="true" /><span>Automate<span className="brand-accent">IQ</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
        <div className="header-actions">
          <button className="profile-link" onClick={() => setProfileOpen(true)}>Profile <ArrowUpRight size={14} /></button>
          <a className="nav-cta" href="#contact">Start a project <ArrowUpRight size={15} /></a>
          {/*
          From Uiverse.io by gharsh11032000 - https://uiverse.io/gharsh11032000/loud-puma-8
          MIT License, Copyright (c) gharsh11032000 (Harsh Gupta)
          */}
          <div className={`uiverse-nav-menu${mobileOpen ? ' is-open' : ''}`} onKeyDown={(event) => { if (event.key === 'Escape') setMobileOpen(false) }}>
            <button type="button" className="uiverse-nav-link" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-controls="mobile-navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}><span>Menu</span><svg viewBox="0 0 360 360" aria-hidden="true"><path d="M325.607,79.393c-5.857-5.857-15.355-5.858-21.213,0.001l-139.39,139.393L25.607,79.393 c-5.857-5.857-15.355-5.858-21.213,0.001c-5.858,5.858-5.858,15.355,0,21.213l150.004,150c2.813,2.813,6.628,4.393,10.606,4.393 s7.794-1.581,10.606-4.394l149.996-150C331.465,94.749,331.465,85.251,325.607,79.393z" /></svg></button>
            <nav className="uiverse-nav-submenu" id="mobile-navigation" aria-label="Mobile navigation">
              {links.map(([label, href]) => <a className="uiverse-nav-submenu-link" key={label} onClick={() => setMobileOpen(false)} href={href}>{label}</a>)}
              <a className="uiverse-nav-submenu-link" onClick={() => setMobileOpen(false)} href="#contact">Start a project</a>
              <button className="uiverse-nav-submenu-link" onClick={() => { setProfileOpen(true); setMobileOpen(false) }}>Founder profile</button>
              <a className="uiverse-nav-submenu-link" href="https://www.linkedin.com/in/anil-singh-228855160/" target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)}>LinkedIn</a>
              <a className="uiverse-nav-submenu-link" href="https://www.instagram.com/the_automateiq/" target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)}>Instagram</a>
              <a className="uiverse-nav-submenu-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)}>WhatsApp</a>
            </nav>
          </div>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="wave-fallback" aria-hidden="true"><span className="wave-fallback-ring wave-fallback-ring-one" /><span className="wave-fallback-ring wave-fallback-ring-two" /><span className="wave-fallback-cloud" /></div>
        <WaveField />
        <div className="hero-topline"><span><span className="status-dot" /> Independent digital product studio</span><span>Based in India · Working worldwide</span></div>
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">AUTOMATEIQ SOLUTIONS <span>®</span></p>
          <h1>Build. Automate.<br /><span className="hero-highlight">Grow faster.</span></h1>
          <p className="hero-description">Websites, mobile apps, AI automations and custom business tools—built to save time and help your business grow.</p>
          <div className="hero-buttons"><StarButton href="#services">What we build</StarButton><StarButton href="#contact">Start a project</StarButton></div>
        </div>
        <div className="hero-bottom"><span>Move your cursor to amplify the waves</span><a href="#intro">Scroll to explore <ArrowDown size={14} /></a><span>01 / 05</span></div>
      </section>

      <section className="intro-section section-wrap" id="intro">
        <p className="eyebrow">FOUNDER-LED. PRODUCT-FOCUSED.</p>
        <div className="intro-copy"><h2>Good technology should feel <span>effortless.</span></h2><p>We partner with ambitious teams to turn complex ideas into clear, useful digital products—from the first sketch to the last mile.</p><button className="text-link" onClick={() => setProfileOpen(true)}>Meet Anil Singh <ArrowUpRight size={15} /></button></div>
        <div className="intro-index"><span>01</span><span>Studio note</span></div>
      </section>

      <ServiceMarquee />

      <section className="work-section section-wrap" id="work">
        <div className="section-heading"><div><p className="eyebrow">A FEW THINGS WE’VE MADE</p><h2>Selected work<span className="blue-period">.</span></h2></div><p className="section-aside">Thoughtful products.<br />Made for the real world.</p></div>
        <FeaturedWork />
        {projects.length > 0 && <div className="project-grid additional-projects">{projects.map((project, index) => <article className={`project-card project-card-${index % 3}`} key={project.slug}><div className="project-visual" style={{ '--project-accent': project.data.accent } as React.CSSProperties}><div className="mock-window"><div className="mock-toolbar"><span /><span /><span /></div><div className="mock-body"><span className="mock-kicker">{project.data.category}</span><b>{project.title}</b><i /><i /><div className="mock-shape" /></div></div><span className="project-counter">0{index + 1}</span></div><div className="project-meta"><div><p className="eyebrow">{project.data.category}</p><h3>{project.title}</h3><p>{project.data.summary}</p></div><a href="#contact" aria-label={`Discuss a project like ${project.title}`}><ArrowUpRight size={19} /></a></div><div className="project-tags">{project.data.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>}
      </section>

      <section className="services-section" id="services"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow">FROM FIRST THOUGHT TO FIRST USER</p><h2>What we build<span className="blue-period">.</span></h2></div><p className="section-aside">Small, focused teams.<br />Useful things, built well.</p></div><div className="service-list">{services.map((service, index) => <article className="service-row" key={service.name}><span className="service-number">0{index + 1}</span><h3>{service.name}</h3><p>{service.detail}</p><span className="service-stack">{service.stack}</span><ArrowUpRight className="service-arrow" size={19} /></article>)}</div></div></section>

      <section className="tech-section section-wrap"><div className="tech-intro"><p className="eyebrow">THE RIGHT TOOLS, FOR THE RIGHT REASONS</p><h2>Technology in<br />service of <span>people.</span></h2><p>We choose the stack around the problem—not the other way around.</p></div><div className="tech-groups">{technologyGroups.map((group) => <div className="tech-group" key={group.label}><span className="eyebrow">{group.label}</span><div>{group.items.map((item) => <span className="tech-chip" key={item}>{item}</span>)}</div></div>)}</div></section>

      <section className="about-section" id="about"><div className="section-wrap about-inner"><FounderPhotoCard /><div className="about-right"><p className="eyebrow">THE PERSON BEHIND AUTOMATEIQ</p><h2>Hi, I’m <span>Anil.</span></h2><p className="about-lead">I build useful digital products for people and businesses.</p><p className="about-founder-note">I’m the founder of AutomateIQ Solutions, a software developer and an Assistant Professor (CSE). I work with startups, local businesses and institutions to turn ideas into websites, mobile apps and AI-powered workflows that make everyday work easier.</p><div className="about-focus"><span>Web & mobile products</span><span>AI automation</span><span>Business systems</span></div><div className="about-actions"><button className="text-link about-founder" onClick={() => setProfileOpen(true)}>More about me <ArrowUpRight size={15} /></button></div></div></div></section>

      <section className="process-section section-wrap" id="approach"><div className="section-heading"><div><p className="eyebrow">CLEAR FROM DAY ONE</p><h2>A good process<br />makes good work<span className="blue-period">.</span></h2></div><p className="section-aside">No mystery. Just thoughtful<br />steps and open collaboration.</p></div><div className="process-steps">{['Discover', 'Plan', 'Design', 'Build', 'Launch & support'].map((step, index) => <div className="process-step" key={step}><span>0{index + 1}</span><h3>{step}</h3>{index < 4 && <ArrowRight size={16} />}</div>)}</div></section>

      <section className="contact-section" id="contact"><div className="contact-inner section-wrap"><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let’s build<br /><span>what’s next.</span></h2><p className="contact-copy">Tell us what you’re working on. We’ll figure out the next step together.</p><div className="contact-actions"><a href="mailto:automateiq.com@gmail.com?subject=Project%20inquiry" className="button button-light">Start a conversation <ArrowUpRight size={16} /></a><a href={whatsappUrl} className="contact-secondary" target="_blank" rel="noopener noreferrer">WhatsApp +91 8787018961 <ArrowUpRight size={15} /></a><a href="https://www.linkedin.com/in/anil-singh-228855160/" className="contact-secondary" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a></div><span className="contact-index">AUTOMATEIQ SOLUTIONS · INDIA</span></div></section>

      <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-logo" aria-hidden="true" /><span>Automate<span className="brand-accent">IQ</span></span></a><span>Automate Smarter. Grow Faster.</span><div><a href="mailto:automateiq.com@gmail.com">Email</a><a href="https://instagram.com/the_automateiq" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://www.linkedin.com/in/anil-singh-228855160/" target="_blank" rel="noopener noreferrer">LinkedIn</a><button onClick={() => setProfileOpen(true)}>Founder profile</button><a href="#home">Back to top ↑</a></div><small>© {new Date().getFullYear()} AutomateIQ Solutions</small></footer>
      <SocialLinks menuOpen={mobileOpen} />
      <a href={whatsappUrl} className="floating-contact whatsapp-float" aria-label="Chat on WhatsApp at +91 8787018961" target="_blank" rel="noopener noreferrer"><span className="whatsapp-icon"><MessageCircle size={25} strokeWidth={2.3} /></span><span className="whatsapp-label">WhatsApp<small>+91 8787018961</small></span><ArrowUpRight className="whatsapp-arrow" size={16} /></a>
      <ProfilePanel open={profileOpen} onClose={() => setProfileOpen(false)} />
    </main>
  )
}
