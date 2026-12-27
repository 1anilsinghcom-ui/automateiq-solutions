'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { ArrowUpRight, X } from 'lucide-react'

export function ProfilePanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', closeOnEscape); document.body.style.overflow = '' }
  }, [open, onClose])

  if (!open) return null
  return <div className="panel-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><aside className="profile-panel" role="dialog" aria-modal="true" aria-labelledby="profile-title"><button className="panel-close" onClick={onClose} aria-label="Close founder profile"><X size={20} /></button><p className="eyebrow">THE PERSON BEHIND THE WORK</p><div className="profile-portrait"><Image src="/brand/anil-singh-portrait.png" alt="Anil Singh" fill sizes="105px" /></div><h2 id="profile-title">Anil Singh</h2><p className="profile-role">Founder, AutomateIQ Solutions<br />Software Developer · Assistant Professor (CSE)</p><p className="profile-bio">I build websites, mobile apps and AI automations for businesses and institutions. My focus is on products that are clear to use, dependable in practice and ready to grow.</p><div className="profile-expertise"><span className="eyebrow">AREAS OF FOCUS</span><div>{['Websites', 'Mobile apps', 'AI automation', 'Business software', 'UI/UX'].map((skill) => <span key={skill}>{skill}</span>)}</div></div><div className="profile-links"><a href="mailto:automateiq.com@gmail.com">Email Anil <ArrowUpRight size={15} /></a><a href="https://www.linkedin.com/in/anil-singh-228855160/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a><a href="#contact" onClick={onClose}>Start a project <ArrowUpRight size={15} /></a></div></aside></div>
}
