import { ArrowUpRight, ExternalLink, Mail } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container contact-inner">
        <SectionHeading
          kicker="06 / GET IN TOUCH"
          title={<>Have a challenging<br />problem? <span>Let&apos;s talk.</span></>}
        />
        <p>I&apos;m always open to discussing interesting engineering problems, backend opportunities and ways to build better software.</p>
        <a className="btn btn-primary contact-btn" href="mailto:kevaltakodara@gmail.com">Start a conversation <ArrowUpRight size={17} /></a>
        <div className="contact-links">
          <a href="mailto:kevaltakodara@gmail.com"><Mail size={16} /> kevaltakodara@gmail.com</a>
          <a href="https://www.linkedin.com/in/keval-takodara-958b3a146" target="_blank" rel="noreferrer"><span className="social-mark">in</span> LinkedIn <ExternalLink size={12} /></a>
          <span className="github-soon"><span className="social-mark">GH</span> GitHub profile coming soon</span>
        </div>
      </div>
    </section>
  );
}
