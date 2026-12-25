import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Cpu, Database, Terminal, ExternalLink, ChevronRight, RotateCw } from 'lucide-react';
import './styles.css';

const PROFILE = {
  name: 'Sayujya Tiwari',
  email: 'shubhtiwari19419@gmail.com',
  gmail: 'https://mail.google.com/mail/?view=cm&fs=1&to=shubhtiwari19419@gmail.com',
  phone: '877-063-2690',
  github: 'https://github.com/Reaven010',
  linkedin: 'https://www.linkedin.com/in/sayujya-tiwari/',
  resume: `${import.meta.env.BASE_URL}resume.pdf`,
};

const projects = [
  {
    name: 'FrontForge',
    type: 'AI · Frontend Generator',
    year: '2026',
    description: 'Prompt-driven frontend generation platform that converts natural-language descriptions into responsive UI components in under 2 seconds.',
    stack: ['JavaScript', 'Gemini API', 'HTML', 'CSS'],
    href: 'https://github.com/Reaven010',
  },
  {
    name: 'Eureka',
    type: 'Full Stack · Club Management',
    year: '2026',
    description: 'Full-stack event and club management platform supporting 50+ concurrent users with a Supabase Realtime admin dashboard and GSAP/Three.js animations.',
    stack: ['React', 'Node.js', 'MySQL', 'Supabase', 'GSAP', 'Three.js'],
    href: 'https://github.com/Reaven010',
  },
  {
    name: 'Sign Language to Audio Converter',
    type: 'Computer Vision · ML',
    year: '2025',
    description: 'Real-time hand gesture recognition system built with MediaPipe and OpenCV (~90% accuracy across 20+ gestures) with text-to-speech output under 1.5s latency.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Text-to-Speech'],
    href: 'https://github.com/Reaven010',
  },
  {
    name: 'Self Healing Agent',
    type: 'AI Agents · GitOps',
    year: '2026',
    description: 'Multi-agent GitOps pipeline using CrewAI, LM Studio, and GitHub API to monitor repository logs, diagnose failures, propose fixes, and validate tests via pytest.',
    stack: ['Python', 'CrewAI', 'LM Studio', 'GitHub API', 'pytest', 'Linux'],
    href: 'https://github.com/Reaven010',
  },
];

const skills = [
  { icon: Code2, title: 'Languages & Web', items: 'C++ (Primary) · Java · JavaScript · Python · HTML · CSS' },
  { icon: Database, title: 'Databases', items: 'MySQL · PostgreSQL · MongoDB · Supabase' },
  { icon: Terminal, title: 'Tools & Frameworks', items: 'Git · GitHub · VS Code · Qt · PySide6 · Docker · NumPy · Pandas · MS Office' },
  { icon: Cpu, title: 'OS & Core Concepts', items: 'Windows · Linux · DSA · DBMS · OOP · Low Level Design' },
];

function Header() {
  const [open, setOpen] = React.useState(false);
  const nav = [
    ['Home', '/'],
    ['Projects', '/projects'],
    ['Experience', '/experience'],
    ['Tools', '/tools'],
  ];
  return (
    <header className="header">
      <Link className="brand" to="/">sayujya<span>.</span></Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav className={open ? 'nav nav-open' : 'nav'}>
        {nav.map(([label, path]) => (
          <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>
            {label}
          </NavLink>
        ))}
        <a className="nav-cta" href={PROFILE.resume} target="_blank" rel="noreferrer">
          Resume <ArrowUpRight size={14} />
        </a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Sayujya Tiwari</span>
      <span>Bhopal, India</span>
      <div className="socials">
        <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
        <a href={PROFILE.gmail} target="_blank" rel="noreferrer" aria-label="Email via Gmail"><Mail size={16} /></a>
      </div>
    </footer>
  );
}

function Eyebrow({ children }) {
  return <div className="eyebrow"><span className="eyebrow-line" />{children}</div>;
}

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="section-title">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function useScrollReveal() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);

    const sections = Array.from(document.querySelectorAll('.section-focus'));
    const updateActiveSection = () => {
      if (!sections.length) return;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        const last = sections[sections.length - 1];
        sections.forEach((sec) => sec.classList.toggle('is-active', sec === last));
        return;
      }
      const mid = (window.innerHeight || 800) * 0.5;
      let best = sections[0];
      let bestDist = Infinity;
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const dist = Math.abs(center - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = sec;
        }
      });
      sections.forEach((sec) => {
        sec.classList.toggle('is-active', sec === best);
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });

    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return () => {
        window.removeEventListener('scroll', updateActiveSection);
        window.removeEventListener('resize', updateActiveSection);
      };
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-above');
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
            if (entry.boundingClientRect.top < 0) {
              entry.target.classList.add('is-above');
            } else {
              entry.target.classList.remove('is-above');
            }
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    els.forEach((el) => {
      el.classList.remove('is-visible', 'is-above');
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [pathname]);
}

function ProjectCard({ project, index }) {
  return (
    <article className="project-card reveal" style={{ '--reveal-delay': `${index * 95}ms` }}>
      <div className="project-top">
        <span className="project-index">0{index + 1}</span>
        <span>{project.year}</span>
      </div>
      <div className="project-type">{project.type}</div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="tags">
        {project.stack.map((s) => <span key={s}>{s}</span>)}
      </div>
      <a className="text-link" href={project.href} target="_blank" rel="noreferrer">
        Repository <ArrowUpRight size={14} />
      </a>
    </article>
  );
}

function HeroPortrait() {
  const stageRef = React.useRef(null);
  const revealRef = React.useRef(null);
  const ringRef = React.useRef(null);
  const dotRef = React.useRef(null);
  const trailRef = React.useRef(null);
  const [active, setActive] = React.useState(false);

  const state = React.useRef({
    tx: 190, ty: 180, tr: 0,
    cx: 190, cy: 180, cr: 0,
    dx: 190, dy: 180,
    rx: 190, ry: 180,
    raf: 0,
  });

  React.useEffect(() => {
    const s = state.current;
    const tick = () => {
      s.cx += (s.tx - s.cx) * 0.22;
      s.cy += (s.ty - s.cy) * 0.22;
      s.cr += (s.tr - s.cr) * 0.18;
      s.dx += (s.tx - s.dx) * 0.38;
      s.dy += (s.ty - s.dy) * 0.38;
      s.rx += (s.tx - s.rx) * 0.12;
      s.ry += (s.ty - s.ry) * 0.12;

      const r = Math.max(0, s.cr);
      if (revealRef.current) {
        const cp = `circle(${r.toFixed(1)}px at ${s.cx.toFixed(1)}px ${s.cy.toFixed(1)}px)`;
        revealRef.current.style.clipPath = cp;
        revealRef.current.style.webkitClipPath = cp;
      }
      if (ringRef.current) {
        ringRef.current.style.left = `${s.cx.toFixed(1)}px`;
        ringRef.current.style.top = `${s.cy.toFixed(1)}px`;
        ringRef.current.style.width = `${(r * 2).toFixed(1)}px`;
        ringRef.current.style.height = `${(r * 2).toFixed(1)}px`;
        ringRef.current.style.opacity = r > 2 ? '1' : '0';
      }
      if (dotRef.current) {
        dotRef.current.style.left = `${s.dx.toFixed(1)}px`;
        dotRef.current.style.top = `${s.dy.toFixed(1)}px`;
        dotRef.current.style.opacity = s.tr > 0 ? '1' : '0';
      }
      if (trailRef.current) {
        trailRef.current.style.left = `${s.rx.toFixed(1)}px`;
        trailRef.current.style.top = `${s.ry.toFixed(1)}px`;
        trailRef.current.style.opacity = s.tr > 0 ? '0.9' : '0';
      }

      s.raf = requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(s.raf);
  }, []);

  const updatePointer = (clientX, clientY) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    state.current.tx = clientX - rect.left;
    state.current.ty = clientY - rect.top;
    state.current.tr = Math.min(rect.width, rect.height) * 0.32;
  };

  return (
    <div className="portrait-wrap">
      <div
        ref={stageRef}
        className={active ? 'portrait-stage is-active' : 'portrait-stage'}
        onPointerEnter={(e) => {
          setActive(true);
          updatePointer(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => updatePointer(e.clientX, e.clientY)}
        onPointerLeave={() => {
          setActive(false);
          state.current.tr = 0;
        }}
        onClick={(e) => {
          if (e.pointerType === 'touch') {
            if (state.current.tr > 0) {
              state.current.tr = 0;
            } else {
              updatePointer(e.clientX, e.clientY);
            }
          }
        }}
      >
        <img
          className="portrait-layer"
          src={`${import.meta.env.BASE_URL}portrait-silhouette.png`}
          alt="Sayujya Tiwari silhouette"
          draggable="false"
        />
        <div ref={revealRef} className="portrait-reveal" style={{ clipPath: 'circle(0px at 50% 50%)', WebkitClipPath: 'circle(0px at 50% 50%)' }}>
          <img
            className="portrait-layer"
            src={`${import.meta.env.BASE_URL}portrait-art.png`}
            alt="Sayujya Tiwari cel-shaded portrait"
            draggable="false"
          />
        </div>
        <div ref={ringRef} className="portrait-ring" style={{ opacity: 0 }} />
        <div ref={trailRef} className="portrait-dot-trail" style={{ opacity: 0 }} />
        <div ref={dotRef} className="portrait-dot" style={{ opacity: 0 }} />
      </div>
      <p className="portrait-hint">Hover over portrait to reveal</p>
    </div>
  );
}

function FlippableIdCard() {
  const [flipped, setFlipped] = React.useState(false);

  return (
    <>
      <div className="id-flip-scene">
        <div className={flipped ? 'id-flip-inner is-flipped' : 'id-flip-inner'}>
          {/* FRONT: Recruiter Essentials */}
          <div className="id-face id-face-front" aria-hidden={flipped}>
            <div className="id-card-top">
              <span>ID // ST-2028</span>
              <div className="id-top-right">
                <span className="id-status"><i className="status-dot" /> Open to SWE &amp; ML</span>
                <button
                  type="button"
                  className="id-flip-btn"
                  onClick={() => setFlipped(true)}
                  aria-label="Flip ID card to see summary and details"
                >
                  Flip <RotateCw size={12} />
                </button>
              </div>
            </div>

            <div className="id-card-body">
              <div className="id-front-main">
                <div>
                  <h1>Sayujya Tiwari</h1>
                  <p className="id-role">B.Tech CSE · VIT Bhopal University (&apos;28)</p>
                  <p className="id-headline">
                    Building full-stack web platforms, computer vision pipelines, and AI-powered applications.
                  </p>
                </div>
              </div>

              <div className="id-metrics">
                <div className="id-metric">
                  <span>Experience</span>
                  <strong>CASDIC – DRDO · Full Stack Dev</strong>
                </div>
                <div className="id-metric">
                  <span>CGPA</span>
                  <strong>8.88 / 10.0</strong>
                </div>
                <div className="id-metric">
                  <span>DSA &amp; Rating</span>
                  <strong>700+ Solved · 1465 LeetCode</strong>
                </div>
                <div className="id-metric">
                  <span>Core Stack</span>
                  <strong>C++ · Python · JS · React</strong>
                </div>
              </div>

              <div className="id-card-footer">
                <div className="hero-actions">
                  <Link className="button button-primary" to="/projects">
                    View projects <ArrowUpRight size={15} />
                  </Link>
                  <a className="button button-quiet" href={PROFILE.resume} target="_blank" rel="noreferrer">
                    Resume <ArrowUpRight size={15} />
                  </a>
                </div>
                <div className="id-links">
                  <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
                  <a href={PROFILE.gmail} target="_blank" rel="noreferrer" aria-label="Email via Gmail"><Mail size={16} /></a>
                </div>
              </div>
            </div>
          </div>

          {/* BACK: Summary & Secondary Details */}
          <div className="id-face id-face-back" aria-hidden={!flipped}>
            <div className="id-card-top">
              <span>DETAILS // BACK</span>
              <button
                type="button"
                className="id-flip-btn"
                onClick={() => setFlipped(false)}
                aria-label="Flip ID card back to front"
              >
                Front <RotateCw size={12} />
              </button>
            </div>

            <div className="id-card-body">
              <div className="id-summary-label">Summary</div>
              <p className="id-summary">
                Motivated Computer Science undergraduate at VIT Bhopal with hands-on experience in full-stack web development, computer vision, and AI-powered applications. Proficient in C++, JavaScript, and Python with a strong foundation in Data Structures and Algorithms (700+ problems solved). Demonstrated ability to build scalable, real-time web platforms and ML-integrated systems.
              </p>

              <div className="id-back-grid">
                <div className="id-back-box">
                  <span>Contact &amp; Location</span>
                  <p>{PROFILE.email}<br />{PROFILE.phone} · Bhopal, India</p>
                </div>
                <div className="id-back-box">
                  <span>Certifications &amp; Hackathons</span>
                  <p>IBM SWE · Google Data · HackerRank Python · Cisco Cyber · Adobe Hackathon</p>
                </div>
                <div className="id-back-box">
                  <span>Schooling (2023)</span>
                  <p>DAV Calderys Public School, Katni · Class X &amp; XII (CBSE)</p>
                </div>
                <div className="id-back-box">
                  <span>OS &amp; Foundations</span>
                  <p>Windows · Linux · DSA · DBMS · OOP · Low Level Design</p>
                </div>
              </div>

              <div className="id-card-footer">
                <Link className="text-link" to="/experience">
                  Full experience &amp; certs <ArrowUpRight size={14} />
                </Link>
                <a className="button button-quiet" href={PROFILE.gmail} target="_blank" rel="noreferrer">
                  Email me <Mail size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="id-hint">Click &ldquo;Flip&rdquo; on the card for full summary, contact &amp; credentials</p>
    </>
  );
}

function WaveDivider({ fill = '#0a0b0d', stroke = 'rgba(125, 211, 252, 0.5)' }) {
  const wrapRef = React.useRef(null);
  const pathRef = React.useRef(null);
  const lineRef = React.useRef(null);
  const badgeRef = React.useRef(null);

  React.useEffect(() => {
    let lastY = window.scrollY;
    let vel = 0;
    let currentBend = 28;
    let raf = 0;

    const tick = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;

      vel = vel * 0.88 + Math.max(-35, Math.min(35, delta * 2.2)) * 0.12;

      let posBend = 24;
      if (wrapRef.current) {
        const rect = wrapRef.current.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const progress = Math.max(-1, Math.min(1, (rect.top / vh) * 2 - 1));
        posBend = progress * 36;
      }

      const targetBend = Math.max(-52, Math.min(52, posBend + vel));
      currentBend += (targetBend - currentBend) * 0.18;

      const ctrlY = (55 - currentBend).toFixed(2);
      const areaD = `M 0,55 Q 720,${ctrlY} 1440,55 L 1440,110 L 0,110 Z`;
      const lineD = `M 0,55 Q 720,${ctrlY} 1440,55`;

      if (pathRef.current) pathRef.current.setAttribute('d', areaD);
      if (lineRef.current) lineRef.current.setAttribute('d', lineD);
      if (badgeRef.current) {
        const offset = (-currentBend * 0.5).toFixed(2);
        const tilt = (currentBend * 0.28).toFixed(2);
        badgeRef.current.style.transform = `translate(-50%, calc(-50% + ${offset}px)) rotate(${tilt}deg)`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={wrapRef} className="wave-divider" aria-hidden="true">
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
        <path ref={pathRef} d="M 0,55 Q 720,25 1440,55 L 1440,110 L 0,110 Z" fill={fill} />
        <path ref={lineRef} d="M 0,55 Q 720,25 1440,55" fill="none" stroke={stroke} strokeWidth="1.5" />
      </svg>
      <div ref={badgeRef} className="wave-badge">ST</div>
    </div>
  );
}

function ScrollHighlightText({ text, accentWords = [] }) {
  const containerRef = React.useRef(null);
  const words = React.useMemo(() => text.split(' '), [text]);
  const accentSet = React.useMemo(() => new Set(accentWords), [accentWords]);

  React.useEffect(() => {
    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.88;
      const end = vh * 0.28;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
      const spans = el.children;
      const total = spans.length;
      for (let i = 0; i < total; i++) {
        const threshold = i / total;
        const local = Math.max(0, Math.min(1, (progress - threshold * 0.78) / 0.22));
        spans[i].style.opacity = (0.22 + local * 0.78).toFixed(2);
      }
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [words]);

  return (
    <p ref={containerRef} className="scroll-highlight">
      {words.map((word, idx) => {
        const clean = word.replace(/[.,]/g, '');
        return (
          <span
            key={idx}
            className={accentSet.has(clean) ? 'is-accent' : undefined}
            style={{ opacity: 0.22 }}
          >
            {word}{idx < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </p>
  );
}

function Home() {
  return (
    <>
      <main className="page-enter">
        <div className="hero-band section-focus anim-hero is-active">
          <section className="hero wrap">
            <div>
              <FlippableIdCard />
            </div>
            <HeroPortrait />
          </section>
          <WaveDivider />
        </div>

        <section className="section wrap statement-section section-focus anim-statement">
          <ScrollHighlightText
            text="I'm Sayujya. I build full-stack web platforms, computer vision pipelines, and AI-powered systems with a strong foundation in Data Structures and Algorithms."
            accentWords={['full-stack', 'computer', 'vision', 'AI-powered', 'Data', 'Structures', 'Algorithms']}
          />
          <Link className="text-link" to="/experience">
            More about me <ArrowUpRight size={14} />
          </Link>
        </section>

        <section className="section wrap section-focus anim-projects">
          <div className="reveal">
            <SectionTitle
              eyebrow="Selected Work"
              title="Recent projects"
              description="Full-stack web applications, computer vision pipelines, and developer automation."
            />
          </div>
          <div className="project-grid">
            {projects.slice(0, 3).map((p, i) => <ProjectCard key={p.name} project={p} index={i} />)}
          </div>
          <Link className="text-link more-link reveal" to="/projects">
            All projects <ArrowUpRight size={14} />
          </Link>
        </section>

        <section className="section section-muted section-focus anim-skills">
          <div className="wrap">
            <div className="reveal">
              <SectionTitle
                eyebrow="Technical Stack"
                title="Languages & tools"
                description="Core languages, databases, and frameworks used across coursework, internships, and personal projects."
              />
            </div>
            <div className="skill-grid">
              {skills.map(({ icon: Icon, title, items }, i) => (
                <div className="skill-card reveal" style={{ '--reveal-delay': `${i * 90}ms` }} key={title}>
                  <Icon size={19} />
                  <h3>{title}</h3>
                  <p>{items}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section wrap split-section section-focus anim-background">
          <div className="split-left">
            <SectionTitle eyebrow="Background" title="Engineering fundamentals" />
            <p className="body-copy">
              Strong foundation in Data Structures and Algorithms, Object-Oriented Programming, DBMS, and Low Level Design—paired with hands-on experience shipping real-time web apps and ML pipelines.
            </p>
            <Link className="text-link" to="/experience">
              Experience &amp; education <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="stat-panel split-right">
            <div className="reveal" style={{ '--reveal-delay': '80ms' }}><strong>8.88</strong><span>CGPA · VIT Bhopal</span></div>
            <div className="reveal" style={{ '--reveal-delay': '160ms' }}><strong>700<span>+</span></strong><span>DSA problems solved</span></div>
            <div className="reveal" style={{ '--reveal-delay': '240ms' }}><strong>1465</strong><span>LeetCode rating</span></div>
            <div className="reveal" style={{ '--reveal-delay': '320ms' }}><strong>2028</strong><span>Expected graduation</span></div>
          </div>
        </section>

        <section className="cta-band section-focus anim-cta">
          <div className="wrap cta-inner">
            <div>
              <Eyebrow>Contact</Eyebrow>
              <h2>Open to internships and engineering roles.</h2>
            </div>
            <a className="button button-primary" href={PROFILE.gmail} target="_blank" rel="noreferrer">
              {PROFILE.email} <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ProjectsPage() {
  return (
    <>
      <main className="page wrap page-enter">
        <Eyebrow>Selected Work</Eyebrow>
        <h1 className="page-heading">Projects<span>.</span></h1>
        <p className="page-intro">
          Selected engineering projects across full-stack development, computer vision, and agentic developer tools.
        </p>
        <div className="project-grid all-projects">
          {projects.map((p, i) => <ProjectCard key={p.name} project={p} index={i} />)}
        </div>
      </main>
      <Footer />
    </>
  );
}

function ExperiencePage() {
  return (
    <>
      <main className="page wrap page-enter">
        <Eyebrow>Background</Eyebrow>
        <h1 className="page-heading">Experience &amp; education<span>.</span></h1>
        <p className="page-intro">
          Work experience, academic background, competitive programming, and verified certifications.
        </p>

        <section className="timeline-section reveal">
          <h2 className="small-heading">Experience</h2>
          <article className="timeline-item">
            <div className="timeline-date">MAY 2026 — JUL 2026</div>
            <div>
              <h3>Full Stack Developer</h3>
              <h4>CASDIC – DRDO · Bengaluru, Karnataka</h4>
              <p>
                Built AI/ML models for clustering and classification of randomly generated datasets using Python and Scikit-learn. Performed data preprocessing, feature engineering, model training, and performance evaluation, collaborating with DRDO researchers in a research-driven environment.
              </p>
              <div className="tags">
                <span>Python</span>
                <span>Scikit-learn</span>
                <span>Data Analysis</span>
              </div>
            </div>
          </article>
        </section>

        <section className="timeline-section reveal">
          <h2 className="small-heading">Education</h2>
          <article className="timeline-item">
            <div className="timeline-date">EXPECTED MAY 2028</div>
            <div>
              <h3>B.Tech · Computer Science Engineering</h3>
              <h4>VIT Bhopal University</h4>
              <p>CGPA: 8.88 / 10.0 · Bhopal, Madhya Pradesh</p>
            </div>
          </article>
          <article className="timeline-item">
            <div className="timeline-date">2023</div>
            <div>
              <h3>Class X and XII · CBSE</h3>
              <h4>DAV Calderys Public School</h4>
              <p>Katni, Madhya Pradesh</p>
            </div>
          </article>
        </section>

        <section className="timeline-section reveal">
          <h2 className="small-heading">Coding Profile</h2>
          <article className="timeline-item">
            <div className="timeline-date">COMPETITIVE PROGRAMMING</div>
            <div>
              <h3>700+ DSA Problems Solved</h3>
              <h4>LeetCode Contest Rating: 1465</h4>
              <p>
                Consistent problem-solving across competitive programming platforms, plus participation in the Adobe Hackathon (Certificate: unstop.com).
              </p>
            </div>
          </article>
        </section>

        <section className="timeline-section reveal">
          <h2 className="small-heading">Certifications</h2>
          <div className="cert-grid">
            <a href="https://www.coursera.org/verify/VMOSZWAVQTL4" target="_blank" rel="noreferrer">
              <span>IBM</span>
              <strong>Introduction to Software Engineering</strong>
              <ExternalLink size={15} />
            </a>
            <a href="https://coursera.org/verify/84OM20AY46PV" target="_blank" rel="noreferrer">
              <span>GOOGLE</span>
              <strong>Foundations: Data, Data, Everywhere</strong>
              <ExternalLink size={15} />
            </a>
            <a href="https://hackerrank.com/certificates/f286e31abe23" target="_blank" rel="noreferrer">
              <span>HACKERRANK</span>
              <strong>Python</strong>
              <ExternalLink size={15} />
            </a>
            <a href="https://www.credly.com/badges/89857891-adf0-45d5-b147-e97d7124835c" target="_blank" rel="noreferrer">
              <span>CISCO</span>
              <strong>Introduction to Cybersecurity</strong>
              <ExternalLink size={15} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ToolsPage() {
  return (
    <>
      <main className="page wrap page-enter">
        <Eyebrow>Technical Stack</Eyebrow>
        <h1 className="page-heading">Tools<span>.</span></h1>
        <p className="page-intro">
          Languages, databases, frameworks, and core CS concepts I use regularly.
        </p>
        <div className="tools-list">
          {skills.map(({ icon: Icon, title, items }, i) => (
            <div className="tool-row reveal" style={{ '--reveal-delay': `${i * 90}ms` }} key={title}>
              <span>0{i + 1}</span>
              <Icon size={18} />
              <h2>{title}</h2>
              <p>{items}</p>
            </div>
          ))}
        </div>
        <div className="note-card reveal">
          <span>CURRENT FOCUS</span>
          <p>
            Deepening skills in C++ systems &amp; DSA, backend engineering, and applied ML workflows.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}

function NotFound() {
  return (
    <>
      <main className="not-found wrap page-enter">
        <Eyebrow>404</Eyebrow>
        <h1>Page not found.</h1>
        <Link className="button button-primary" to="/">
          Back home <ChevronRight size={15} />
        </Link>
      </main>
      <Footer />
    </>
  );
}

function Preloader() {
  const [leaving, setLeaving] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);

  React.useEffect(() => {
    document.body.style.overflow = 'hidden';
    const minWait = new Promise((res) => setTimeout(res, 2000));
    const pageLoad = new Promise((res) => {
      if (document.readyState === 'complete') {
        res();
      } else {
        window.addEventListener('load', res, { once: true });
      }
    });

    let leaveTimer = 0;
    Promise.all([minWait, pageLoad]).then(() => {
      setLeaving(true);
      document.body.style.overflow = '';
      leaveTimer = setTimeout(() => setHidden(true), 460);
    });

    return () => {
      clearTimeout(leaveTimer);
      document.body.style.overflow = '';
    };
  }, []);

  if (hidden) return null;

  return (
    <div className={leaving ? 'preloader is-leaving' : 'preloader'} aria-label="Loading portfolio">
      <div className="preloader-stage">
        <div className="preloader-ring" aria-hidden="true" />
        <div className="preloader-emblem">
          S<span>T</span>
        </div>
      </div>
      <div className="preloader-meta">
        <span className="preloader-label">Sayujya Tiwari</span>
        <div className="preloader-bar" aria-hidden="true">
          <div className="preloader-bar-fill" />
        </div>
      </div>
    </div>
  );
}

function AppRoutes() {
  const { pathname } = useLocation();
  useScrollReveal();
  return (
    <div className="app-shell">
      <Preloader />
      <Header />
      <div key={pathname} className="route-stage">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
