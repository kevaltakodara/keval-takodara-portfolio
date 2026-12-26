import { ArrowDownRight, ArrowUpRight, Download, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <>
      <section className="hero container" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> AVAILABLE FOR THE NEXT CHALLENGE</div>
          <h1>Building reliable<br /><span>software that</span><br />solves real problems<span className="accent">.</span></h1>
          <p className="hero-lead">I&apos;m Keval — a Senior Laravel & PHP Developer with 7+ years of experience turning complex business requirements into scalable web applications.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
            <a className="btn btn-ghost" href="/public-resume.pdf" target="_blank" rel="noreferrer"><Download size={16} /> Download résumé</a>
          </div>
          <div className="hero-meta">
            <span><MapPin size={14} /> Ahmedabad, India</span>
            <span className="meta-dot" />
            <span>7+ years in software development</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="code-window">
            <div className="window-bar"><div><i /><i /><i /></div><span>developer.php</span><span className="window-lang">PHP</span></div>
            <div className="code-body">
              <div className="line"><b>01</b><span><em>&lt;?php</em></span></div>
              <div className="line"><b>02</b><span><strong>class</strong> <i>Developer</i></span></div>
              <div className="line"><b>03</b><span>{'{'}</span></div>
              <div className="line indent"><b>04</b><span><strong>public</strong> <i>$focus</i> = <em>&apos;Backend Engineering&apos;</em>;</span></div>
              <div className="line indent"><b>05</b><span><strong>public</strong> <i>$craft</i> = [</span></div>
              <div className="line indent2"><b>06</b><span><em>&apos;Scalable APIs&apos;</em>,</span></div>
              <div className="line indent2"><b>07</b><span><em>&apos;Clean Architecture&apos;</em>,</span></div>
              <div className="line indent2"><b>08</b><span><em>&apos;Reliable Systems&apos;</em>,</span></div>
              <div className="line indent"><b>09</b><span>];</span></div>
              <div className="line"><b>10</b><span>{'}'}</span></div>
              <div className="line"><b>11</b><span className="cursor-line">&nbsp;</span></div>
            </div>
            <div className="code-footer"><span><span className="status-dot" /> SYSTEMS THINKING</span><span>EST. 2019</span></div>
          </div>
          <div className="float-chip chip-top"><span className="chip-icon">⌘</span><span>Clean architecture</span></div>
          <div className="float-chip chip-bottom"><span className="chip-icon green">↗</span><span>Performance focused</span></div>
        </div>
        <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <ArrowDownRight size={14} /></a>
      </section>
      <section className="metrics-band">
        <div className="container metrics">
          <div><strong>7<span>+</span></strong><small>YEARS EXPERIENCE</small></div>
          <div><strong>06</strong><small>FEATURED PROJECTS</small></div>
          <div><strong>05</strong><small>CORE ENGINEERING AREAS</small></div>
          <div><strong>30<span>%</span></strong><small>REPORTED QUERY / CACHE GAIN*</small></div>
        </div>
      </section>
    </>
  );
}
