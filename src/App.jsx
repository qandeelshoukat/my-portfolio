import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, ArrowUp,
  Award, BriefcaseBusiness, Check, ChevronDown, Cloud, Code2, Container,
  Database, Download, ExternalLink, GitBranch, Github, GraduationCap, Heart,
  Layers3, Linkedin, Mail, MapPin, Menu, MessageCircle, Phone, Server, ShieldCheck,
  Moon, Sparkles, Sun, Terminal, Wrench, X, Zap,
} from 'lucide-react'
import {
  SiTerraform, SiLinux, SiUbuntu, SiDocker, SiKubernetes, SiHelm, SiGithubactions,
  SiJavascript, SiPython, SiCplusplus, SiReact, SiNodedotjs, SiExpress, SiHtml5, SiCss,
  SiBootstrap, SiMongodb, SiMysql, SiGit, SiGithub, SiSonarqubecloud, SiOpencv,
  SiTensorflow, SiDotnet, SiSharp, SiPytest,
} from 'react-icons/si'
import { VscAzure } from 'react-icons/vsc'
import { FaWindows } from 'react-icons/fa'
import { certifications, education, experiences, profile, projects, skillGroups } from './data/portfolioData'

const toolIconMap = {
  'Microsoft Azure': VscAzure,
  'Azure DevOps': VscAzure,
  'CI/CD Pipelines': GitBranch,
  'CI/CD': GitBranch,
  'Docker Compose': SiDocker,
  'Build Pipelines': GitBranch,
  'Release Pipelines': GitBranch,
  Artifacts: Container,
  'Self-hosted Agents': Server,
  Terraform: SiTerraform,
  Linux: SiLinux,
  Ubuntu: SiUbuntu,
  Windows: FaWindows,
  'Infrastructure as Code': SiTerraform,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  Helm: SiHelm,
  JavaScript: SiJavascript,
  Python: SiPython,
  'C++': SiCplusplus,
  'React.js': SiReact,
  'Node.js': SiNodedotjs,
  'C#': SiSharp,
  '.NET': SiDotnet,
  pytest: SiPytest,
  HTML: SiHtml5,
  CSS: SiCss,
  Bootstrap: SiBootstrap,
  'REST APIs': Server,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Git: SiGit,
  GitHub: SiGithub,
  SonarQube: SiSonarqubecloud,
  JMeter: Zap,
  OpenCV: SiOpencv,
  'TensorFlow fundamentals': SiTensorflow,
  TensorFlow: SiTensorflow,
  dlib: Heart,
  'Machine Learning fundamentals': Sparkles,
}

function ToolIcon({ name, size = 14 }) { const Icon = toolIconMap[name] || Code2; return <Icon size={size} aria-hidden="true" /> }

const iconMap = { cloud: Cloud, container: Container, code: Code2, database: Database, tool: Wrench, sparkles: Sparkles, brain: Heart, briefcase: BriefcaseBusiness, 'git-branch': GitBranch }
const navLinks = [['About', 'about'], ['Skills', 'skills'], ['Experience', 'experience'], ['Projects', 'projects'], ['Education', 'education'], ['Contact', 'contact']]

function Reveal({ children, className = '', delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55, delay, ease: [0.2, 0.65, 0.3, 1] }}>{children}</motion.div>
}

function Navbar({ active, progress, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <>
    <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Qandeel Shaukat home"><span className="brand-mark">QS<span>.</span></span><span className="brand-name">Qandeel Shaukat</span></a>
        <div className="desktop-nav">{navLinks.map(([label, id]) => <a key={id} className={active === id ? 'nav-link active' : 'nav-link'} href={`#${id}`}>{label}</a>)}</div>
        <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}<span>{theme === 'dark' ? 'Light' : 'Dark'}</span></button>
        <a className="nav-cta" href="/resume/DevOps%20Engr..pdf" download><Download size={14} /> <span>Download CV</span></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </nav>
      <AnimatePresence>{menuOpen && <motion.div className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
        {navLinks.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={15} /></a>)}
        <a className="mobile-download" href="/resume/DevOps%20Engr..pdf" download onClick={() => setMenuOpen(false)}><Download size={15} /> Download CV</a>
      </motion.div>}</AnimatePresence>
    </header>
  </>
}

function SectionHeading({ eyebrow, title, detail, number }) {
  return <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" />{eyebrow}</div><h2>{title}</h2>{detail && <p className="section-detail">{detail}</p>}</div>{number && <span className="section-number">{number}</span>}</div>
}

function Hero() {
  return <section className="hero section-wrap" id="home">
    <div className="hero-copy">
      <div className="availability"><span className="status-dot" /> OPEN TO OPPORTUNITIES <span className="availability-separator">/</span> LAHORE, PK</div>
      <h1>Hi, I’m <span className="hero-name">Qandeel<br className="desktop-break" /> Shaukat<span className="name-period">.</span></span></h1>
      <p className="hero-role">DevOps Engineer <span>&</span> Full-Stack Developer</p>
      <p className="hero-description">I design dependable cloud infrastructure, automate software delivery, and build full-stack applications that turn complex workflows into reliable products.</p>
      <div className="hero-actions"><a className="button button-primary" href="#projects">Explore Selected Work <ArrowDownRight size={17} /></a><a className="button button-secondary" href="/resume/DevOps%20Engr..pdf" download><Download size={16} /> Download Resume</a></div>
      <div className="hero-meta"><a className="social-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} /></a><a className="social-link" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={17} /></a><a className="social-link" href={`mailto:${profile.email}`} aria-label="Email Qandeel"><Mail size={17} /></a><span className="hero-meta-divider" /><span className="location"><MapPin size={14} /> Lahore, Pakistan</span></div>
    </div>
    <div className="hero-visual" aria-label="Illustrative terminal showing a deployment workflow">
      <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
      <div className="terminal-card">
        <div className="terminal-top"><div className="window-dots"><i /><i /><i /></div><span className="terminal-label"><Terminal size={13} /> qandeel@portfolio: ~</span><span className="terminal-menu">•••</span></div>
        <div className="terminal-content"><div className="terminal-line"><span className="terminal-muted">01</span><span><b className="prompt">$</b> whoami</span></div><div className="terminal-output">devops-engineer <span className="terminal-muted">|</span> full-stack-dev</div><div className="terminal-line"><span className="terminal-muted">02</span><span><b className="prompt">$</b> cat focus.json</span></div><div className="terminal-code"><span className="syntax-brace">{'{'}</span><br /><span className="indent"><span className="syntax-key">"cloud"</span>: <span className="syntax-value">"Azure"</span>,</span><br /><span className="indent"><span className="syntax-key">"automation"</span>: <span className="syntax-value">"CI/CD"</span>,</span><br /><span className="indent"><span className="syntax-key">"build"</span>: <span className="syntax-value">"reliable"</span></span><br /><span className="syntax-brace">{' }'}</span></div><div className="terminal-line terminal-last"><span className="terminal-muted">03</span><span><b className="prompt">$</b> ./ship-it.sh <span className="cursor" /></span></div></div>
        <div className="terminal-status"><span><span className="status-dot" /> SYSTEMS READY</span><span>main&nbsp; / &nbsp;deploy</span></div>
      </div>
      <div className="floating-chip chip-cloud"><Cloud size={15} /><span>Cloud infrastructure</span></div><div className="floating-chip chip-code"><Code2 size={15} /><span>Clean code, shipped</span></div>
      <div className="visual-index">01 — 08</div>
    </div>
    <div className="hero-highlights" aria-label="Professional highlights">
      <div className="hero-highlight"><span className="highlight-value">03</span><span className="highlight-label">Technical internships<br /><small>Systems Limited & Unity</small></span></div>
      <div className="hero-highlight"><span className="highlight-value">3.29</span><span className="highlight-label">CGPA · BS Computer Science<br /><small>Lahore Garrison University</small></span></div>
      <div className="hero-highlight"><span className="highlight-value">PK</span><span className="highlight-label">Based in Lahore<br /><small>Open to opportunities</small></span></div>
    </div>
    <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ChevronDown size={15} /></a>
  </section>
}

function About() {
  return <section className="section section-wrap" id="about"><SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Engineering with <span className="text-accent">purpose.</span></>} number="01" />
    <div className="about-grid"><Reveal className="about-main"><p className="about-lead">I’m a computer science graduate drawn to the systems that make great software dependable.</p><p>My experience spans DevOps and cloud modernization internships at Systems Limited, where I worked with Azure DevOps, CI/CD, containers, infrastructure automation, and enterprise source-control migration. I’ve also built full-stack applications that solve practical problems across healthcare and business operations.</p><p>I enjoy moving between application code and the infrastructure around it—understanding how the pieces connect, then making the whole workflow a little more reliable.</p><div className="personal-note"><span className="note-mark"><Zap size={16} /></span><span>Passionate about building reliable systems, automating workflows, and continuously improving my engineering skills.</span></div></Reveal>
      <Reveal className="about-aside" delay={0.1}><div className="aside-card"><div className="aside-card-header"><span className="aside-dot" /> CURRENTLY EXPLORING</div><div className="explore-item"><span className="explore-icon"><Cloud size={17} /></span><div><strong>Cloud & DevOps</strong><small>Reliable delivery, infrastructure as code</small></div><ArrowUpRight size={15} /></div><div className="explore-item"><span className="explore-icon"><Layers3 size={17} /></span><div><strong>Full-stack systems</strong><small>Thoughtful products, end to end</small></div><ArrowUpRight size={15} /></div><div className="explore-item"><span className="explore-icon"><Sparkles size={17} /></span><div><strong>Applied AI / ML</strong><small>Exploring useful, human-centered AI</small></div><ArrowUpRight size={15} /></div><div className="aside-card-footer"><MapPin size={14} /> BASED IN LAHORE, PAKISTAN</div></div></Reveal>
    </div>
  </section>
}

function Skills() {
  return <section className="section section-wrap" id="skills"><SectionHeading eyebrow="MY TOOLKIT" title={<>Tools I work <span className="text-accent">with.</span></>} detail="A practical toolkit built through internships, coursework, and hands-on projects." number="02" />
    <div className="skills-grid">{skillGroups.map((group, index) => { const Icon = iconMap[group.icon]; return <Reveal key={group.title} delay={index * 0.045}><article className="skill-card"><div className="skill-card-top"><span className="skill-icon"><Icon size={18} /></span><span className="skill-count"><span>CAPABILITY</span>{String(index + 1).padStart(2, '0')}</span></div><h3>{group.title}</h3><p className="skill-summary">{group.summary}</p><div className="skill-primary">{group.primary.map(skill => <span className="skill-primary-item" key={skill}><ToolIcon name={skill} size={13} />{skill}</span>)}</div><div className="skill-tags">{group.skills.filter(skill => !group.primary.includes(skill)).map(skill => <span className="skill-tag" key={skill}><ToolIcon name={skill} size={11} />{skill}</span>)}</div></article></Reveal> })}</div>
  </section>
}

function Experience() {
  return <section className="section section-wrap" id="experience"><SectionHeading eyebrow="WHERE I’VE LEARNED" title={<>Experience in <span className="text-accent">practice.</span></>} detail="Internship experience across cloud modernization and digital infrastructure." number="03" />
    <div className="timeline">{experiences.map((item, index) => <Reveal key={item.role} className="timeline-entry" delay={index * 0.08}><div className="timeline-marker"><span /></div><article className="experience-card"><div className="experience-top"><div><div className="experience-kind"><BriefcaseBusiness size={13} /> {item.kind}</div><h3>{item.role}</h3><p className="experience-company">{item.company === item.role ? item.team : <>{item.company} <span>·</span> {item.team}</>}</p></div><span className="experience-date">{item.dates}</span></div><ul className="experience-points">{item.points.map(point => <li key={point}><span className="point-bullet" />{point}</li>)}</ul><div className="experience-foot"><span className="experience-location"><MapPin size={13} /> Lahore, Pakistan</span><span className="experience-index">0{index + 1} / 03</span></div></article></Reveal>)}</div>
  </section>
}

function ProjectArtwork({ project }) {
  const ArtIcon = iconMap[project.icon]
  return <div className={`project-art art-${project.accent}${project.images?.length ? ' has-project-image' : ''}`}>
    {project.images?.length === 1
      ? <img className="project-art-image" src={project.images[0]} alt={`${project.name} screenshot`} />
      : project.images?.length > 1
        ? <div className="project-art-collage"><img className="project-art-image collage-main" src={project.images[0]} alt={`${project.name} main screenshot`} /><img className="project-art-image collage-secondary" src={project.images[1]} alt={`${project.name} secondary screenshot`} /></div>
        : <><div className="art-grid" /><div className="art-emblem"><ArtIcon size={41} strokeWidth={1.2} /></div><div className="art-orb" /></>}
    <div className="art-topline"><span>CASE STUDY / {project.number}</span><span><ArrowUpRight size={16} /></span></div>
    <div className="art-bottomline"><span>{project.category}</span><span className="art-lines"><i /><i /><i /></span></div>
  </div>
}

function ProjectDialog({ project, onClose }) {
  useEffect(() => { const onKey = event => { if (event.key === 'Escape') onClose() }; window.addEventListener('keydown', onKey); document.body.classList.add('modal-open'); return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('modal-open') } }, [onClose])
  return <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}><motion.article className="project-modal" initial={{ opacity: 0, y: 22, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} role="dialog" aria-modal="true" aria-labelledby="project-modal-title"><div className="modal-top"><span>PROJECT / {project.number}</span><button className="icon-button" onClick={onClose} aria-label="Close project details"><X size={19} /></button></div><ProjectArtwork project={project} /><div className="modal-body"><div className="eyebrow">{project.category}</div><h2 id="project-modal-title">{project.name}</h2><p>{project.description}</p>{project.images?.length && <div className="project-gallery" aria-label={`${project.name} screenshots`}>{project.images.map((image, index) => <img key={image} src={image} alt={`${project.name} screenshot ${index + 1}`} />)}</div>}<h3>What it includes</h3><ul className="modal-features">{project.features.map(feature => <li key={feature}><Check size={14} />{feature}</li>)}</ul><h3>Technology</h3><div className="skill-tags">{project.stack.map(item => <span className="skill-tag" key={item}><ToolIcon name={item} size={11} />{item}</span>)}</div><div className="modal-links">{project.repository && <ProjectLink href={project.repository} label="View Repository" />}{project.demo && <ProjectLink href={project.demo} label={project.images?.length ? 'View LinkedIn Post' : 'Live demo'} />}</div></div></motion.article></motion.div>
}

function ProjectLink({ href, label }) { return href ? <a className="button button-secondary" href={href} target="_blank" rel="noreferrer">{label}<ExternalLink size={15} /></a> : <span className="button button-disabled" aria-label={`${label} link has not been added yet`}>{label}<ExternalLink size={15} /><small>Not added</small></span> }

function Projects({ onSelect }) {
  return <section className="section section-wrap" id="projects"><SectionHeading eyebrow="SELECTED WORK" title={<>Built to solve <span className="text-accent">real problems.</span></>} detail="Selected engineering projects across DevOps, cloud migration, microservices, AI, and full-stack development." number="04" />
    <div className="projects-grid">{projects.map((project, index) => <Reveal key={project.number} className={`project-wrap${project.featured ? ` featured-project featured-${project.imageSide || 'left'}` : ''}`} delay={index * 0.07}><button className="project-card" onClick={() => onSelect(project)} aria-label={`View details for ${project.name}`}><ProjectArtwork project={project} /><div className="project-info"><div className="project-title-line"><span className="project-number">{project.number}</span><h3>{project.name}</h3><ArrowUpRight className="project-arrow" size={18} /></div><p>{project.summary}</p><div className="skill-tags">{project.stack.slice(0, 4).map(tag => <span className="skill-tag" key={tag}><ToolIcon name={tag} size={11} />{tag}</span>)}{project.stack.length > 4 && <span className="skill-tag more-tag">+{project.stack.length - 4}</span>}</div><div className="project-card-footer"><span>EXPLORE PROJECT</span><ArrowRight size={14} /></div></div></button></Reveal>)}</div><p className="project-note"><span className="note-dash" /> Selected project repositories and supporting posts are linked where available.</p>
  </section>
}

function Education() {
  const [selectedCertificate, setSelectedCertificate] = useState(null)
  return <section className="section section-wrap" id="education"><SectionHeading eyebrow="FOUNDATIONS & LEARNING" title={<>Learning that keeps <span className="text-accent">going.</span></>} number="05" />
    <div className="credentials-grid"><Reveal><article className="education-card"><div className="credential-icon"><GraduationCap size={21} /></div><div className="credential-meta">EDUCATION <span>·</span> 2026</div><h3>{education.degree}</h3><p>{education.school}</p><div className="education-facts"><span><Check size={13} /> Completed {education.completed}</span><span className="cgpa-value">CGPA <strong>{education.cgpa}</strong></span></div></article></Reveal><div className="certifications"><div className="certifications-head"><div><div className="eyebrow">CONTINUOUS LEARNING</div><h3>Certifications & projects</h3></div><Award size={19} /></div><div className="cert-list">{certifications.map(item => <button className="cert-item cert-button" key={item.name} type="button" onClick={() => setSelectedCertificate(item)} aria-label={`View ${item.name} certificate`}><span className={`cert-mark cert-${item.tone}`}>{item.mark}</span><div><strong>{item.name}</strong><small>{item.issuer}</small></div><span className="cert-placeholder">VIEW<br />CERTIFICATE</span></button>)}</div><p className="cert-note">Select a certificate to view its image. Add your image in public/certifications and update its path in portfolioData.js.</p></div></div>
    <AnimatePresence>{selectedCertificate && <CertificateViewer certificate={selectedCertificate} onClose={() => setSelectedCertificate(null)} />}</AnimatePresence>
  </section>
}

function CertificateViewer({ certificate, onClose }) {
  useEffect(() => {
    const onKey = event => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.classList.add('modal-open')
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('modal-open') }
  }, [onClose])
  const [imageUnavailable, setImageUnavailable] = useState(false)
  return <motion.div className="modal-backdrop certificate-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}><motion.section className="certificate-modal" role="dialog" aria-modal="true" aria-labelledby="certificate-title" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .98 }}><div className="modal-top"><span>CERTIFICATE / {certificate.issuer}</span><button className="icon-button" onClick={onClose} aria-label="Close certificate viewer"><X size={19} /></button></div><div className="certificate-viewer-body">{!imageUnavailable ? <img className="certificate-image" src={certificate.image} alt={`${certificate.name} certificate`} onError={() => setImageUnavailable(true)} /> : <div className="certificate-empty"><Award size={32} /><h3 id="certificate-title">{certificate.name}</h3><p>Add the certificate image to <strong>public/certifications</strong> using the filename configured for this certificate to display it here.</p></div>}</div><div className="certificate-caption"><div><h2 id="certificate-title">{certificate.name}</h2><p>{certificate.issuer}</p></div><span className="certificate-caption-mark">{certificate.mark}</span></div></motion.section></motion.div>
}

function Contact() {
  return <section className="section section-wrap contact-section" id="contact"><SectionHeading eyebrow="HAVE A PROJECT IN MIND?" title={<>Let’s build something <span className="text-accent">great together.</span></>} detail="Have an opportunity, a question, or an interesting problem? I’d love to hear from you." number="06" />
    <div className="contact-grid"><Reveal className="contact-details"><div className="contact-intro">Good work starts with a conversation. Reach out through any of these channels.</div><a className="contact-method" href={`mailto:${profile.email}`}><span className="contact-icon"><Mail size={18} /></span><span><small>EMAIL</small><strong>{profile.email}</strong></span><ArrowUpRight size={16} /></a><a className="contact-method" href={`tel:${profile.phone.replace(/[\s-]/g, '')}`}><span className="contact-icon"><Phone size={18} /></span><span><small>PHONE</small><strong>{profile.phone}</strong></span><ArrowUpRight size={16} /></a><a className="contact-method" href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin size={18} /></span><span><small>LINKEDIN</small><strong>Connect professionally</strong></span><ArrowUpRight size={16} /></a><a className="contact-method" href={profile.github} target="_blank" rel="noreferrer"><span className="contact-icon"><Github size={18} /></span><span><small>GITHUB</small><strong>Explore my work</strong></span><ArrowUpRight size={16} /></a><div className="contact-location"><MapPin size={15} /> Lahore, Pakistan <span className="location-line" /> PKT · UTC+5</div></Reveal>
      <Reveal className="contact-cta" delay={0.1}><div className="contact-cta-orbit" /><div className="contact-cta-icon"><Mail size={21} /></div><div className="eyebrow">A DIRECT LINE</div><h3>Prefer a direct hello?</h3><p>Email is the easiest way to reach me. Share a little about the opportunity, project, or question you have in mind.</p><a className="button button-primary" href={`mailto:${profile.email}`}>Email Qandeel <ArrowUpRight size={16} /></a><div className="contact-cta-foot"><span className="status-dot" /> AVAILABLE VIA EMAIL <span>·</span> LAHORE, PAKISTAN</div></Reveal>
    </div>
  </section>
}

function Footer() {
  const quickLinks = [['About', 'about'], ['Skills', 'skills'], ['Experience', 'experience'], ['Projects', 'projects'], ['Education', 'education'], ['Contact', 'contact']]
  return <footer className="site-footer"><div className="footer-main section-wrap"><div className="footer-brand"><a className="brand" href="#home"><span className="brand-mark">QS<span>.</span></span><span className="brand-name">Qandeel Shaukat</span></a><p>Building reliable systems.<br />Making software work better.</p></div><div className="footer-nav"><span className="footer-label">EXPLORE</span><div>{quickLinks.map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}</div></div><div className="footer-social"><span className="footer-label">ELSEWHERE</span><div><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17} /></a></div></div><a className="back-top" href="#home"><ArrowUp size={16} /> Back to top</a></div><div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} Qandeel Shaukat. All rights reserved.</span><span><span className="footer-status" /> Designed & built with intention</span></div></footer>
}

export default function App() {
  const { scrollYProgress } = useScroll()
  const [progress, setProgress] = useState(0)
  const [theme, setTheme] = useState(() => window.localStorage.getItem('portfolio-theme') || 'light')
  const [active, setActive] = useState('home')
  const [selectedProject, setSelectedProject] = useState(null)
  const toggleTheme = () => setTheme(current => current === 'dark' ? 'light' : 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])
  useEffect(() => scrollYProgress.on('change', value => setProgress(value)), [scrollYProgress])
  useEffect(() => {
    const sections = ['home', ...navLinks.map(([, id]) => id)].map(id => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(entries => { const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (visible) setActive(visible.target.id) }, { rootMargin: '-28% 0px -58% 0px', threshold: [0, 0.1, 0.3, 0.6] })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return <><Navbar active={active} progress={progress} theme={theme} onToggleTheme={toggleTheme} /><main><Hero /><About /><Skills /><Experience /><Projects onSelect={setSelectedProject} /><Education /><Contact /></main><Footer /><AnimatePresence>{selectedProject && <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />}</AnimatePresence></>
}
