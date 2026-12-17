import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Terminal, Server, Cloud, ShieldCheck, Activity, Workflow, Database, Cpu, ExternalLink, Phone } from 'lucide-react';
import './style.css';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: 'Linux Administration', group: 'Systems', icon: Server },
  { name: 'Docker & Compose', group: 'Containers', icon: Workflow },
  { name: 'Kubernetes & Helm', group: 'Orchestration', icon: Cpu },
  { name: 'AWS', group: 'Cloud', icon: Cloud },
  { name: 'Jenkins & GitHub', group: 'CI/CD', icon: Workflow },
  { name: 'Terraform & Ansible', group: 'Automation', icon: Terminal },
  { name: 'Prometheus & Grafana', group: 'Monitoring', icon: Activity },
  { name: 'MySQL & MariaDB', group: 'Databases', icon: Database },
  { name: 'HAProxy, NGINX & Apache', group: 'Networking', icon: ShieldCheck },
];

const projects = [
  { number: '01', title: 'Infrastructure Monitoring & Alerting', category: 'OBSERVABILITY', description: 'Configured Prometheus and Grafana monitoring, built infrastructure dashboards, and set CPU and memory alert rules with Discord webhook notifications.', stack: ['Prometheus', 'Grafana', 'Discord'] },
  { number: '02', title: 'Multi Container Application Deployment', category: 'CONTAINERS', description: 'Containerized and deployed a multi service application with Docker Compose for repeatable deployment, environment isolation, and simpler service management.', stack: ['Docker', 'Docker Compose', 'Linux'] },
  { number: '03', title: 'Kubernetes Workload Administration', category: 'ORCHESTRATION', description: 'Worked with Pods, Deployments, ReplicaSets, StatefulSets, Services, ConfigMaps, Secrets, Namespaces, and Helm based deployment configurations.', stack: ['Kubernetes', 'Helm', 'Docker'] },
  { number: '04', title: 'AWS Infrastructure Automation', category: 'CLOUD & IaC', description: 'Created AWS CloudFormation templates to provision cloud resources consistently and apply infrastructure as code practices.', stack: ['AWS', 'CloudFormation', 'IaC'] },
  { number: '05', title: 'Python Backup Automation', category: 'AUTOMATION', description: 'Developed a Python script to automate backup processing and uploads to Amazon S3.', stack: ['Python', 'AWS S3', 'Automation'] },
  { number: '06', title: 'Linux Monitoring & Automation', category: 'SYSTEMS', description: 'Developed Linux monitoring and automation scripts to simplify recurring system administration tasks and improve operational consistency.', stack: ['Linux', 'Bash', 'Shell scripting'] },
];

const experience = [
  { date: '2025 — PRESENT', role: 'DevOps Engineer', company: 'MicroTech', place: 'Lahore, Pakistan', points: ['Manage high availability and load balancing with HAProxy and NGINX for reliable application delivery.', 'Deploy and maintain APIs and web services on NGINX and Apache across Linux production environments.', 'Troubleshoot production infrastructure, including MySQL connectivity, replication, and performance issues.', 'Manage database backup, restore, archival, and automated data purging through scheduled jobs.', 'Build Prometheus and Grafana dashboards and configure CPU and RAM alerts with Discord notifications.', 'Write Bash and PowerShell scripts to automate recurring operational work.'] },
  { date: 'APR 2024 — JUL 2025', role: 'DevOps Engineer & Linux Administration Support', company: 'Cyberwing.pk', place: 'Lahore, Pakistan', points: ['Configured and maintained Linux based DevOps lab environments for server administration, containerization, and deployment exercises.', 'Supported Linux server setup, service configuration, containerized applications, and CI/CD workflow troubleshooting.', 'Assisted with environment maintenance, monitoring, automation, and operational support across technical labs.', 'Maintained technical and administrative records for DevOps training operations.'] },
];

const certifications = ['Red Hat Certified System Administrator (RHCSA)', 'Cybersecurity Essentials, Cisco Networking Academy', 'Certified Ethical Hacker (CEH), EC Council', 'DevOps Certification, Cyberwing.pk'];

function App() {
  const root = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [year] = useState(new Date().getFullYear());

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    let rafId;
    const raf = (time) => { lenis.raf(time); rafId = requestAnimationFrame(raf); };
    rafId = requestAnimationFrame(raf);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro.from('.nav-inner', { y: -24, opacity: 0, duration: 0.8 })
        .from('.eyebrow, .hero-title-line, .hero-copy, .hero-actions', { y: 34, opacity: 0, duration: 0.85, stagger: 0.12 }, '-=0.45')
        .from('.portrait-wrap', { scale: 0.92, opacity: 0, rotate: 3, duration: 1.1 }, '-=0.75');

      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.from(element, { y: 42, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 86%', once: true } });
      });
      gsap.utils.toArray('.skill-card').forEach((element, index) => {
        gsap.from(element, { y: 28, opacity: 0, duration: 0.65, delay: (index % 3) * 0.07, scrollTrigger: { trigger: element, start: 'top 90%', once: true } });
      });
      gsap.from('.project-row', { x: -35, opacity: 0, duration: 0.7, stagger: 0.12, scrollTrigger: { trigger: '.projects-list', start: 'top 82%', once: true } });
    }, root);

    return () => { ctx.revert(); lenis.destroy(); cancelAnimationFrame(rafId); };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  return (
    <div ref={root}>
      <div className="grain" aria-hidden="true" />
      <header className="site-header">
        <nav className="nav-inner container">
          <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">MA</span><span>MUHAMMAD ALI<span className="brand-dot">.</span></span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {['About', 'Expertise', 'Experience', 'Projects', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
            <a className="nav-cta" href="mailto:muhammadali2002kwl@gmail.com">Let's talk <ArrowUpRight size={14} /></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero section-pad" id="home">
          <div className="hero-grid container">
            <div className="hero-content">
              <div className="eyebrow"><span className="status-dot" /> DEVOPS ENGINEER <span className="eyebrow-line" /> LAHORE, PAKISTAN</div>
              <h1 className="hero-title"><span className="hero-title-line">Building</span><span className="hero-title-line title-outline">reliable</span><span className="hero-title-line">infrastructure<span className="accent">.</span></span></h1>
              <p className="hero-copy">I’m Muhammad Ali, a DevOps Engineer focused on Linux infrastructure, deployment automation, cloud technologies, and production reliability.</p>
              <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={16} /></a><a className="text-link" href="#about">More about me <ArrowDown size={15} /></a></div>
              <div className="hero-meta"><span><b>01</b> / DEVOPS & AUTOMATION</span><span>LINUX · CLOUD · CI/CD</span></div>
            </div>
            <div className="hero-visual">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="portrait-wrap"><img src="/images/muhammad-ali.webp" alt="Muhammad Ali, DevOps Engineer" /><div className="portrait-shade" /></div>
              <div className="portrait-label"><span className="label-icon"><Terminal size={15} /></span><span><b>MUHAMMAD ALI</b><small>DEVOPS ENGINEER</small></span><span className="label-live">AVAILABLE</span></div>
              <div className="floating-code"><span className="code-top"><i /> <i /> <i /> <small>deployment.yml</small></span><code><em>apiVersion:</em> apps/v1<br/><em>kind:</em> Deployment<br/><em>replicas:</em> <b>3</b><br/><em>status:</em> <strong>Running</strong></code></div>
              <div className="visual-index">FIG. 01 <span>INFRASTRUCTURE / PEOPLE</span></div>
            </div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro section-pad" id="about">
          <div className="container">
            <div className="section-kicker reveal"><span>01 / ABOUT</span><span>THE PERSON BEHIND THE SYSTEMS</span></div>
            <div className="intro-layout">
              <h2 className="intro-heading reveal">Turning complex systems into <span>reliable operations.</span></h2>
              <div className="intro-body reveal"><p>I’m a DevOps Engineer with hands on experience supporting Linux based production infrastructure, application and API deployments, high availability, load balancing, MySQL administration, monitoring, and backup automation.</p><p>I enjoy improving how systems are deployed, observed, maintained, and recovered. My work brings together practical operations, scripting, and automation across Linux and Windows environments.</p><a className="inline-link" href="https://www.linkedin.com/in/mralinadeem2000" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15} /></a></div>
            </div>
            <div className="stats-strip reveal"><div><strong>Linux</strong><span>PRODUCTION SYSTEMS</span></div><div><strong>CI/CD</strong><span>DEPLOYMENT WORKFLOWS</span></div><div><strong>IaC</strong><span>INFRASTRUCTURE AUTOMATION</span></div><div><strong>24/7</strong><span>RELIABILITY MINDSET</span></div></div>
          </div>
        </section>

        <section className="expertise section-pad" id="expertise">
          <div className="container">
            <div className="section-kicker reveal"><span>02 / EXPERTISE</span><span>TOOLS I WORK WITH</span></div>
            <div className="section-heading-row reveal"><h2>Technical <span>toolkit.</span></h2><p>A practical set of tools for building, deploying, automating, and operating modern infrastructure.</p></div>
            <div className="skills-grid">{skills.map(({name, group, icon: Icon}) => <div className="skill-card" key={name}><div className="skill-icon"><Icon size={19} /></div><div><span>{group}</span><h3>{name}</h3></div><ArrowUpRight className="skill-arrow" size={16} /></div>)}</div>
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <div className="container">
            <div className="section-kicker reveal"><span>03 / EXPERIENCE</span><span>WHERE I’VE CONTRIBUTED</span></div>
            <div className="section-heading-row reveal"><h2>Work <span>history.</span></h2><p>Hands on engineering and operational support across production infrastructure and technical environments.</p></div>
            <div className="timeline">{experience.map((job, index) => <article className="timeline-item reveal" key={job.company}><div className="timeline-date">{job.date}</div><div className="timeline-marker"><span /></div><div className="timeline-content"><div className="job-top"><div><h3>{job.role}</h3><h4>{job.company} <span> / {job.place}</span></h4></div><span className="job-index">0{index + 1}</span></div><ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul></div></article>)}</div>
          </div>
        </section>

        <section className="projects section-pad" id="projects">
          <div className="container">
            <div className="section-kicker reveal"><span>04 / SELECTED PROJECTS</span><span>BUILDING AND IMPROVING SYSTEMS</span></div>
            <div className="section-heading-row reveal"><h2>Work in <span>practice.</span></h2><p>A selection of hands on projects across observability, containers, Kubernetes, cloud, and automation.</p></div>
            <div className="projects-list">{projects.map((project) => <article className="project-row" key={project.number}><span className="project-number">{project.number}</span><div className="project-main"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div><span className="project-arrow"><ArrowUpRight size={22} /></span></article>)}</div>
          </div>
        </section>

        <section className="credentials section-pad">
          <div className="container credentials-grid">
            <div><div className="section-kicker reveal"><span>05 / CREDENTIALS</span><span>LEARNING & DEVELOPMENT</span></div><h2 className="reveal">Always learning.<br/><span>Always improving.</span></h2><p className="credential-note reveal">Certifications and formal learning that support my work across systems, infrastructure, and security.</p></div>
            <div className="cert-list reveal">{certifications.map((cert, index) => <div className="cert-item" key={cert}><span>0{index + 1}</span><p>{cert}</p><ShieldCheck size={17} /></div>)}</div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="container">
            <div className="section-kicker reveal"><span>06 / CONTACT</span><span>HAVE A ROLE OR PROJECT IN MIND?</span></div>
            <div className="contact-main reveal"><p className="contact-overline">LET'S BUILD SOMETHING RELIABLE</p><h2>Have a challenge?<br/><span>Let's talk.</span></h2><div className="contact-links"><a className="contact-email" href="mailto:muhammadali2002kwl@gmail.com">muhammadali2002kwl@gmail.com <ArrowUpRight size={20} /></a><a className="contact-email" href="tel:+923107890700">0310 7890700 <ArrowUpRight size={20} /></a></div></div>
            <div className="contact-bottom"><span>LAHORE, PAKISTAN</span><div className="social-links"><a href="https://www.linkedin.com/in/mralinadeem2000" target="_blank" rel="noreferrer"><Linkedin size={16}/> LINKEDIN <ExternalLink size={12}/></a><a href="https://github.com/EngineerMuhammadAli977" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB <ExternalLink size={12}/></a><a href="mailto:muhammadali2002kwl@gmail.com"><Mail size={16}/> EMAIL <ExternalLink size={12}/></a><a href="tel:+923107890700"><Phone size={16}/> PHONE <ExternalLink size={12}/></a></div></div>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="container"><a className="brand" href="#home"><span className="brand-mark">MA</span><span>MUHAMMAD ALI<span className="brand-dot">.</span></span></a><span>DESIGNED & BUILT WITH PURPOSE</span><span>© {year} MUHAMMAD ALI</span></div></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
