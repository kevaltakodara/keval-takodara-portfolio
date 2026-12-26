import SectionHeading from '../ui/SectionHeading';

export default function About() {
  return (
    <section className="section container about-section" id="about">
      <SectionHeading kicker="01 / ABOUT ME" />
      <div className="about-grid">
        <h2>Engineering with<br /><span>purpose & precision.</span></h2>
        <div className="about-text">
          <p className="large-copy">I enjoy working where business complexity meets thoughtful engineering.</p>
          <p>Over the last 7+ years, I&apos;ve worked across healthcare, eCommerce, content management and business platforms. My strongest focus is backend development with PHP and Laravel — designing APIs, structuring workflows, integrating external services and making applications dependable in production.</p>
          <p>I care about maintainable code, clear ownership and understanding the problem behind the feature. I also enjoy sharing knowledge, reviewing code and helping teams raise their engineering standards.</p>
          <div className="about-tags"><span>Backend-first</span><span>Problem solver</span><span>Team mentor</span></div>
        </div>
      </div>
    </section>
  );
}
