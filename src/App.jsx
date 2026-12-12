import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Code2, FileText, Github, Layers3, Linkedin, Mail, Package } from 'lucide-react';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { credentials, profile, skills } from './data/profile';
import { projectsData } from './data/projectsData';

const homeTitle = 'Kollu Swamy Prasad | Full-stack developer';
const homeDescription = 'Computer Science student at Lovely Professional University. Explore Swamy Slabs, MSRS Gifts Shop and RMP Book.';
const featured = projectsData.filter((project) => project.featured);

function PageEffects() {
  const { pathname, hash, key } = useLocation();
  const initialKey = useRef(key);
  useEffect(() => {
    const project = projectsData.find(({ slug }) => pathname === '/projects/' + slug);
    const title = project ? `${project.title} | ${profile.name}` : pathname === '/' ? homeTitle : `Page not found | ${profile.name}`;
    document.title = title;
    document.querySelector('meta[name="description"]').content = project?.overview ?? homeDescription;
    document.querySelector('link[rel="canonical"]').href = profile.url + (project ? pathname : '/');
    document.querySelector('meta[name="robots"]').content = project || pathname === '/' ? 'index, follow' : 'noindex, follow';
    const frame = requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(hash.slice(1));
        if (target) {
          target.focus({ preventScroll: true });
          target.scrollIntoView();
          return;
        }
      }
      window.scrollTo(0, 0);
      if (key !== initialKey.current) document.getElementById('page-title')?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
  return null;
}

function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="wordmark" to="/" aria-label="Kollu Swamy Prasad home"><span className="monogram">KS</span><span>Swamy Prasad</span></Link>
        <nav aria-label="Main navigation">
          <Link to="/#projects">Work</Link>
          <Link to="/#about">About</Link>
          <Link to="/#contact" className="nav-contact">Contact <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </nav>
      </div>
    </header>
  );
}

function External({ href, children, className = '', ...props }) {
  return <a {...props} className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function Tags({ items }) {
  return <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function ProjectVisual({ project }) {
  return project.thumbnail ? (
    <div className={`project-visual ${project.theme}`}>
      <img src={project.thumbnail} alt={`${project.title} interface preview`} width="960" height="540" loading="lazy" decoding="async" />
    </div>
  ) : (
    <div className="project-visual retail workflow" aria-hidden="true">
      <div><Layers3 /><span>Storefront</span></div><ArrowRight className="workflow-arrow" />
      <div><Package /><span>Stock ledger</span></div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <article className="project-card">
      <ProjectVisual project={project} />
      <div className="card-body">
        <div className="card-label"><span>0{index + 1} / {project.status}</span></div>
        <h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p>{project.overview}</p>
        <Tags items={project.tags} />
        <div className="project-links">
          <Link to={`/projects/${project.slug}`} aria-label={`${project.title} case study`}>Case study <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <External href={project.github} aria-label={`${project.title} source`}>Source <Github size={16} aria-hidden="true" /></External>
        </div>
      </div>
    </article>
  );
}

function Home() {
  return (
    <>
      <section className="hero shell" aria-labelledby="page-title">
        <div className="intro">
          <p className="eyebrow"><span className="status-dot" /> Full-stack developer · Computer Science student</p>
          <h1 id="page-title" tabIndex={-1}>Kollu Swamy<br className="hero-break" /> Prasad<span>.</span></h1>
          <p className="hero-copy">I build web apps that make everyday work easier, from product enquiries and billing to retail inventory and booking.</p>
          <div className="actions">
            <Link className="button primary" to="/#projects">Explore projects <ArrowDown size={19} aria-hidden="true" /></Link>
            <a className="button secondary" href={`mailto:${profile.email}?subject=R%C3%A9sum%C3%A9%20request`}><FileText size={18} aria-hidden="true" /> Request résumé</a>
          </div>
        </div>
        <aside className="portrait-card" aria-label="Profile">
          <div className="portrait-top"><span>01 / PROFILE</span><Code2 size={20} aria-hidden="true" /></div>
          <div className="portrait-photo"><img src="/kollu-swamy-prasad.jpg" alt="Kollu Swamy Prasad" width="800" height="800" fetchPriority="high" /></div>
          <div className="portrait-bottom"><strong>From India</strong><span>React · Node.js · Django</span></div>
        </aside>
      </section>

      <section className="shell section" id="projects" tabIndex={-1} aria-labelledby="work-title">
        <div className="section-head"><div><p className="eyebrow">01 / Portfolio</p><h2 id="work-title">Selected work</h2></div><External className="text-link" href={profile.github}>More on GitHub <ArrowUpRight size={18} aria-hidden="true" /></External></div>
        <div className="projects-grid">{featured.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
        <details className="archive"><summary>Earlier prototypes</summary><ul>
          {projectsData.filter((project) => !project.featured).map((project) => <li key={project.slug}><Link to={`/projects/${project.slug}`}>{project.title} <ArrowUpRight size={16} aria-hidden="true" /></Link><span>{project.type}</span></li>)}
        </ul></details>
      </section>

      <section className="shell section" id="about" tabIndex={-1} aria-labelledby="about-title">
        <div className="section-head"><div><p className="eyebrow">02 / Background</p><h2 id="about-title">How I work</h2></div></div>
        <div className="about-grid">
          <div className="panel">
            <h3>From a workflow to working software</h3>
            <p>I study Computer Science and Engineering at Lovely Professional University. I’m especially interested in the parts of an app where the interface meets real work: a quote request, an invoice review or a stock update.</p>
            <div id="experience"><h4>Core Java training · LPU</h4><p className="fine">Jun–Jul 2025 · Practiced object-oriented programming, collections and file handling by working on a Java Swing billing and document management project.</p></div>
          </div>
          <div className="panel" id="skills"><h3>Technical toolkit</h3>{skills.map(([title, items]) => <div className="skill-row" key={title}><h4>{title}</h4><Tags items={items} /></div>)}</div>
        </div>
        <div id="gallery"><details className="archive"><summary>Certificates</summary><ul>{credentials.map(({ label, href }) => <li key={label}><External href={href}>{label} certificate <ArrowUpRight size={16} aria-hidden="true" /></External></li>)}</ul></details></div>
      </section>

      <section className="shell section" id="contact" tabIndex={-1} aria-labelledby="contact-title">
        <div className="contact-panel">
          <div><p className="eyebrow">03 / Contact</p><h2 id="contact-title">Let’s talk.</h2><p>For software roles, internships or a conversation about any of these projects.</p></div>
          <div className="actions">
            <a href={`mailto:${profile.email}`} className="button primary"><Mail size={18} aria-hidden="true" /> Email me</a>
            <External href={profile.linkedin} className="button secondary"><Linkedin size={17} aria-hidden="true" /> LinkedIn</External>
            <External href={profile.github} className="button secondary"><Github size={17} aria-hidden="true" /> GitHub</External>
          </div>
        </div>
      </section>
    </>
  );
}

function ProjectDetail() {
  const { slug } = useParams();
  const project = projectsData.find((item) => item.slug === slug);
  if (!project) return <NotFound />;
  return (
    <article className="shell detail">
      <Link className="text-link back" to="/#projects"><ArrowLeft size={18} aria-hidden="true" /> Back to selected work</Link>
      <p className="eyebrow">{project.type} · {project.status}</p>
      <h1 id="page-title" tabIndex={-1}>{project.title}</h1>
      <p className="hero-copy">{project.overview}</p>
      <Tags items={project.tags} />
      <div className="actions">
        {project.live && <External className="button primary" href={project.live}>Visit {project.status === 'Prototype' ? 'prototype' : 'website'} <ArrowUpRight size={18} aria-hidden="true" /></External>}
        <External className="button secondary" href={project.github}><Github size={18} aria-hidden="true" /> View source</External>
      </div>
      <ProjectVisual project={project} />
      <div className="about-grid detail-content">
        {project.challenge && <div className="panel"><h2>The problem</h2><p>{project.challenge}</p><h2>The approach</h2><p>{project.approach}</p></div>}
        <div className="panel"><h2>What to explore</h2><ul className="evidence">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
      </div>
    </article>
  );
}

function NotFound() {
  return <section className="shell detail"><p className="eyebrow">404 / Not found</p><h1 id="page-title" tabIndex={-1}>Page not found.</h1><p>That page isn’t in the current portfolio.</p><Link className="button primary" to="/#projects">View selected work <ArrowRight size={18} aria-hidden="true" /></Link></section>;
}

function App() {
  return (
    <BrowserRouter>
      <PageEffects />
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}><Routes><Route index element={<Home />} /><Route path="/projects/recipe-community" element={<Navigate replace to="/#projects" />} /><Route path="/projects/:slug" element={<ProjectDetail />} /><Route path="*" element={<NotFound />} /></Routes></main>
      <footer className="shell footer"><span>© {new Date().getFullYear()} {profile.name}</span><Link to="/">Back to top ↑</Link></footer>
    </BrowserRouter>
  );
}
export default App;
