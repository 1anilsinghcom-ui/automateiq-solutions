'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react'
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
          <button className="mobile-menu" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
        </div>
        {mobileOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, href]) => <a key={label} onClick={() => setMobileOpen(false)} href={href}>{label}<ArrowUpRight size={15} /></a>)}<button onClick={() => { setProfileOpen(true); setMobileOpen(false) }}>Founder profile <ArrowUpRight size={15} /></button></nav>}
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

      <section className="about-section" id="about"><div className="section-wrap about-inner"><FounderPhotoCard /><div className="about-right"><p className="eyebrow">THE PERSON BEHIND AUTOMATEIQ</p><h2>Hi, I’m <span>Anil.</span></h2><p className="about-lead">I build useful digital products for people and businesses.</p><p className="about-founder-note">I’m the founder of AutomateIQ Solutions, a software developer and an Assistant Professor (CSE). I work with startups, local businesses and institutions to turn ideas into websites, mobile apps and AI-powered workflows that make everyday work easier.</p><p className="about-founder-note about-founder-note-second">From shaping the first screen to building the system behind it, I care about clear design, dependable technology and products that can grow with the people using them.</p><div className="about-focus"><span>Web & mobile products</span><span>AI automation</span><span>Business systems</span></div><div className="about-actions"><button className="text-link about-founder" onClick={() => setProfileOpen(true)}>More about me <ArrowUpRight size={15} /></button><a className="text-link about-founder" href="https://www.linkedin.com/in/anil-singh-228855160/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a></div></div></div></section>

      <section className="process-section section-wrap" id="approach"><div className="section-heading"><div><p className="eyebrow">CLEAR FROM DAY ONE</p><h2>A good process<br />makes good work<span className="blue-period">.</span></h2></div><p className="section-aside">No mystery. Just thoughtful<br />steps and open collaboration.</p></div><div className="process-steps">{['Discover', 'Plan', 'Design', 'Build', 'Launch & support'].map((step, index) => <div className="process-step" key={step}><span>0{index + 1}</span><h3>{step}</h3>{index < 4 && <ArrowRight size={16} />}</div>)}</div></section>

      <section className="contact-section" id="contact"><div className="contact-inner section-wrap"><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let’s build<br /><span>what’s next.</span></h2><p className="contact-copy">Tell us what you’re working on. We’ll figure out the next step together.</p><div className="contact-actions"><a href="mailto:automateiq.com@gmail.com?subject=Project%20inquiry" className="button button-light">Start a conversation <ArrowUpRight size={16} /></a><a href={whatsappUrl} className="contact-secondary" target="_blank" rel="noopener noreferrer">WhatsApp +91 8787018961 <ArrowUpRight size={15} /></a><a href="https://www.linkedin.com/in/anil-singh-228855160/" className="contact-secondary" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a></div><span className="contact-index">AUTOMATEIQ SOLUTIONS · INDIA</span></div></section>

      <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-logo" aria-hidden="true" /><span>Automate<span className="brand-accent">IQ</span></span></a><span>Automate Smarter. Grow Faster.</span><div><a href="mailto:automateiq.com@gmail.com">Email</a><a href="https://instagram.com/the_automateiq" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://www.linkedin.com/in/anil-singh-228855160/" target="_blank" rel="noopener noreferrer">LinkedIn</a><button onClick={() => setProfileOpen(true)}>Founder profile</button><a href="#home">Back to top ↑</a></div><small>© {new Date().getFullYear()} AutomateIQ Solutions</small></footer>
      <a href={whatsappUrl} className="floating-contact whatsapp-float" aria-label="Chat on WhatsApp at +91 8787018961" target="_blank" rel="noopener noreferrer"><span className="whatsapp-icon"><MessageCircle size={25} strokeWidth={2.3} /></span><span className="whatsapp-label">WhatsApp<small>+91 8787018961</small></span><ArrowUpRight className="whatsapp-arrow" size={16} /></a>
      <ProfilePanel open={profileOpen} onClose={() => setProfileOpen(false)} />
    </main>
  )
}
