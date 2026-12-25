'use client';

import { useEffect, useId, useRef, useState } from 'react';
import styles from './page.module.scss';
import sculpture from './sculpture.webp';

const projects = [
  { name: 'ShoeSphere', category: 'Commerce / 3D experience', description: 'A product experience combining a 3D shoe viewer, product browsing, authentication and persistent cart state.', stack: 'React · Tailwind · Clerk', url: 'https://shoesphere0018.vercel.app/', mode: 'product' },
  { name: 'WorldAtlas', category: 'Geography / Exploration', description: 'Explore countries through an interactive globe and a visual approach to geography.', stack: 'Interactive 3D · Web UI', url: 'https://worldatlas0018.vercel.app/', mode: 'globe' },
  { name: 'E-commerce Website', category: 'Commerce / Web application', description: 'A separate e-commerce website exploring the online shopping experience.', stack: 'Web application', url: 'https://e-commerce-sagarupadhyay.vercel.app/', mode: 'commerce' },
  { name: 'Movie Finding Website', category: 'Entertainment / Discovery', description: 'A movie discovery website built as an exploration of content browsing interfaces.', stack: 'Web UI · Discovery', url: 'https://movie-finding-website.vercel.app/', mode: 'film' },
  { name: 'Employee Management System', category: 'Management / Application', description: 'An employee management application focused on organizing information in a web interface.', stack: 'Web application', url: 'https://employees-management-systemmm.vercel.app/', mode: 'people' },
  { name: 'Kanban Board', category: 'Productivity / Organization', description: 'A board based task organization project exploring visual workflows.', stack: 'Web UI · Productivity', url: 'https://kanban-boarddd.vercel.app/', mode: 'board' },
  { name: 'Snake Game', category: 'Game / Interaction', description: 'A browser game built to practice interactive programming and game logic.', stack: 'JavaScript · Game logic', url: 'https://snake-game-sagarupadhyay.vercel.app/', mode: 'snake' },
];

const phases = [
  { title: 'Explore', label: 'DISCOVERY', text: 'Understand the problem, look at existing ideas and define what the experience needs to do.' },
  { title: 'Design', label: 'INTERFACE', text: 'Map the flow, shape the layout and make interactions clear before writing components.' },
  { title: 'Build', label: 'DEVELOPMENT', text: 'Connect reusable components, application state and data into a working experience.' },
  { title: 'Refine', label: 'ITERATION', text: 'Review the result, fix rough edges and carry the lessons into the next build.' },
];

const navigation = [['Work', '#work'], ['Process', '#process'], ['Toolkit', '#toolkit'], ['Contact', '#contact']];

function Mark() {
  return <svg viewBox="0 0 42 36" aria-hidden="true" className={styles.mark}><path d="M7 2h33l-4 7H13l-2 4h23l-8 20H1l4-8h20l2-5H5L7 2Z" fill="currentColor" /></svg>;
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

function Contours() {
  return <svg className={styles.contours} viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {Array.from({ length: 31 }, (_, i) => {
      const points = Array.from({ length: 101 }, (_, j) => {
        const x = j * 16 - 80;
        const y = 320 + i * 13 + Math.sin(x / 195 + i * .11) * (48 + i * 1.8) + Math.cos(x / 315 - i * .18) * 64;
        return `${j ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join(' ');
      return <path key={i} d={points} />;
    })}
  </svg>;
}

function Diagram({ mode }: { mode: string }) {
  const id = useId();
  return <svg viewBox="0 0 660 380" className={styles.diagram} aria-hidden="true">
    <defs>
      <pattern id={id} width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#65757a" /></pattern>
    </defs>
    <rect width="660" height="380" fill={`url(#${id})`} opacity=".52" />
    <g fill="none" stroke="#35474c" strokeWidth="1">
      <circle cx="330" cy="190" r="150" /><circle cx="330" cy="190" r="125" /><circle cx="330" cy="190" r="87" />
      <path d="M35 190H625M330 20V360" strokeDasharray="5 7" />
    </g>
    {mode === 'globe' ? <g className={styles.diagramInk} fill="none" strokeWidth="1.5">
      <circle cx="330" cy="190" r="116" /><ellipse cx="330" cy="190" rx="58" ry="116" /><ellipse cx="330" cy="190" rx="100" ry="116" />
      {[ -70, -35, 0, 35, 70 ].map(y => <ellipse key={y} cx="330" cy={190 + y} rx={Math.sqrt(116 ** 2 - y ** 2)} ry="9" />)}
      <path d="m259 133 29 7 12 24-14 17 18 22-13 29m59-102 31 9 15 19-19 20 9 20-25 29-18-13 6-32-18-17Z" strokeWidth="3" />
    </g> : mode === 'board' || mode === 'commerce' || mode === 'people' || mode === 'film' ? <g className={styles.diagramInk} fill="none" strokeWidth="2">
      {[0, 1, 2].map((n) => <g key={n} transform={`translate(${175 + n * 104} 100)`}><rect width="92" height="180" rx="3" /><path d="M0 23H92M12 12H48" />
        {[0, 1, 2].map(k => <rect key={k} x="12" y={38 + k * 43} width="68" height="31" rx="2" opacity={1 - k * .2} />)}</g>)}
    </g> : <g className={styles.diagramInk} fill="none" strokeWidth="2.5">
      <path d="M177 228 203 200 233 148 252 151 286 191 317 204 385 199 431 211 470 242 473 256 190 256 176 247Z" />
      <path d="M177 235q107 14 293 0M233 159l49 12m-58 6 53 12m-62 5 49 12m48 2 48 6" />
      <path d="M175 264H474M168 252v20m310-20v20M194 132v126m-8-122h16" opacity=".5" strokeWidth="1" />
      {mode === 'snake' && <path d="M230 125h100v30h70v-35h45" strokeWidth="9" />}
    </g>}
    <g fill="#02d2e3"><circle cx="480" cy="190" r="4" /><circle cx="330" cy="40" r="3" /><circle cx="180" cy="190" r="3" /></g>
    <path className={styles.scanLine} d="M45 0V380" stroke="#02d2e3" strokeWidth="1" opacity=".45" />
  </svg>;
}

export default function Home() {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const project = projects[active];

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let x = 0, y = 0;
    const paint = () => {
      frame = 0;
      hero.style.setProperty('--pointer-x', `${x}px`);
      hero.style.setProperty('--pointer-y', `${y}px`);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = hero.getBoundingClientRect();
      x = ((e.clientX - r.left) / r.width - .5) * 22;
      y = ((e.clientY - r.top) / r.height - .5) * 16;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const reset = () => { x = 0; y = 0; if (!frame) frame = requestAnimationFrame(paint); };
    hero.addEventListener('pointermove', move, { passive: true });
    hero.addEventListener('pointerleave', reset);
    return () => { hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', reset); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const range = document.documentElement.scrollHeight - innerHeight;
        document.documentElement.style.setProperty('--progress', `${range > 0 ? scrollY / range : 0}`);
        if (heroRef.current && !reduced) heroRef.current.style.setProperty('--recede', `${Math.min(scrollY / Math.max(1, innerHeight), 1) * .06}`);
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    const observer = !reduced && 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.setAttribute('data-visible', 'true'); observer?.unobserve(entry.target); } });
    }, { threshold: .12 }) : null;
    document.querySelectorAll('[data-reveal]').forEach(el => observer?.observe(el));
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', escape);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); window.removeEventListener('keydown', escape); cancelAnimationFrame(frame); observer?.disconnect(); };
  }, []);

  const select = (index: number) => setActive((index + projects.length) % projects.length);
  return <main>
    <div className={styles.progress} aria-hidden="true" />
    <section className={styles.hero} id="home" ref={heroRef}>
      <div className={styles.heroInner}>
        <Contours />
        <header className={styles.header}>
          <a href="#home" className={styles.brand} aria-label="Sagar Upadhyay home"><Mark /><span> SAGAR<br />SYSTEMS</span></a>
          <span className={styles.headerEdition}>DEVELOPER PORTFOLIO <i>/</i> 2026</span>
          <button data-menu-toggle className={styles.menuButton} aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'} <span>{menuOpen ? '×' : '+'}</span></button>
          <nav id="primary-nav" data-open-class={styles.navOpen} aria-label="Primary navigation" className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
            {navigation.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
        </header>
        <div className={styles.heroContent}>
          <div className={styles.identity}>
            <p className={styles.eyebrow}><span className={styles.dot} /> AVAILABLE FOR INTERNSHIPS</p>
            <h1>Sagar<br />Upadhyay<span>.</span></h1>
            <p className={styles.role}>FRONTEND DEVELOPER <span>/</span> CREATIVE BUILDER</p>
            <p className={styles.intro}>I build interactive web experiences where design, code and curiosity meet.</p>
            <a className={styles.primary} href="#work">Explore my work <Arrow /></a>
          </div>
          <div className={styles.art} aria-hidden="true">
            <div className={styles.artGrid} />
            <div className={styles.orbit} /><div className={styles.orbitInner} />
            <div className={styles.sculpture}><img src={sculpture.src} alt="" width={sculpture.width} height={sculpture.height} fetchPriority="high" /></div>
            <span className={styles.artTag}>FIG. 01 <b>/</b> CODE STAR</span>
            <span className={styles.artCross}>+</span>
            <span className={styles.artCoord}>28°36′ N<br />77°12′ E</span>
          </div>
        </div>
        <div className={styles.heroFoot}><a href="#work"><span className={styles.down}>↓</span> SCROLL TO EXPLORE</a><span>DELHI, INDIA <i>/</i> REMOTE</span><span>PROFILE_001</span></div>
      </div>
    </section>

    <section className={styles.work} id="work">
      <div className={styles.checker} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.sectionTop}><span><i /> 01 / SELECTED WORK</span><span>PROJECT INDEX — 0{projects.length}</span></div>
        <div className={styles.workLayout}>
          <div className={styles.workCopy}>
            <p data-project-index className={styles.darkEyebrow}>PROJECT TELEMETRY / 0{active + 1}</p>
            <h2 data-project-name>{project.name}<span>.</span></h2>
            <p data-project-category className={styles.category}>{project.category}</p>
            <p data-project-description className={styles.workDescription}>{project.description}</p>
            <p data-project-stack className={styles.stack}>{project.stack}</p>
            <a data-project-link className={styles.darkButton} href={project.url} target="_blank" rel="noreferrer">View live project <Arrow diagonal /></a>
          </div>
          <div className={styles.instrument}>
            <div className={styles.instrumentHead}><span>SYS / VISUALIZATION</span><span><i className={styles.liveDot} /> ACTIVE</span></div>
            {projects.map((p, i) => <div key={p.name} data-project-diagram hidden={i !== active}><Diagram mode={p.mode} /></div>)}
            <div className={styles.instrumentFoot}><span data-project-figure>FIG. 0{active + 1} / SCHEMATIC</span><span>NOT TO SCALE</span></div>
          </div>
        </div>
        <div className={styles.projectSelector} aria-label="Choose a project">
          {projects.map((p, i) => <button type="button" key={p.name} data-project={JSON.stringify(p)} data-selected-class={styles.selected} className={active === i ? styles.selected : ''} aria-pressed={active === i} onClick={() => select(i)}><span>0{i + 1}</span>{p.name}</button>)}
        </div>
      </div>
    </section>

    <section className={styles.process} id="process">
      <div className={styles.container}>
        <div className={styles.sectionTop}><span><i /> 02 / BUILD PROCESS</span><span>METHOD / 04 STAGES</span></div>
        <div className={styles.processHeading}><h2>From idea<br />to <em>interface.</em></h2><p>My approach to turning a rough idea into a working experience.</p></div>
        <div className={styles.phases}>
          {phases.map((phase, i) => <article key={phase.title} className={styles.phase} data-reveal>
            <div className={styles.phaseNumber}>0{i + 1}<span>+</span></div>
            <div><p className={styles.darkEyebrow}>{phase.label}</p><h3>{phase.title}</h3></div>
            <p>{phase.text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className={styles.toolkit} id="toolkit">
      <Contours />
      <div className={styles.container}>
        <div className={styles.sectionTop}><span><i /> 03 / THE TOOLKIT</span><span>PROFILE / SKILLS</span></div>
        <div className={styles.toolkitLayout}>
          <div><h2>Tools of<br />the <em>trade.</em></h2><p>Built through projects and continuous learning. Currently studying BA (Hons.) Political Science at Delhi University School of Open Learning.</p></div>
          <div className={styles.toolRows}>
            {[
              ['01', 'Frontend', 'HTML / CSS / JavaScript / TypeScript / React / Tailwind CSS'],
              ['02', 'Workflow', 'Git / GitHub / Vercel'],
              ['03', 'Application', 'React Context / useReducer / localStorage / Clerk / APIs'],
              ['04', 'Learning next', 'Full-stack development / AI integration'],
            ].map(([n, title, text]) => <div className={styles.toolRow} key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}
          </div>
        </div>
      </div>
    </section>

    <footer className={styles.footer} id="contact">
      <div className={styles.container}>
        <div className={styles.sectionTop}><span><i /> 04 / CONTACT</span><span>END OF TRANSMISSION</span></div>
        <div className={styles.contactLayout}><h2>Let’s build<br />something<span>.</span></h2><div><p>I’m looking for a web development or software engineering internship.</p><a className={styles.primary} href="https://www.linkedin.com/in/sagar-upadhyay-a0113333b/" target="_blank" rel="noreferrer">Connect on LinkedIn <Arrow diagonal /></a></div></div>
        <div className={styles.footerBottom}><a href="#home" className={styles.brand}><Mark /><span>SAGAR<br />SYSTEMS</span></a><span>© {new Date().getFullYear()} SAGAR UPADHYAY</span><div><a href="https://github.com/sagarupadhyay0018" target="_blank" rel="noreferrer">GitHub ↗</a><a href="#home">Back to top ↑</a></div></div>
      </div>
    </footer>
  </main>;
}
