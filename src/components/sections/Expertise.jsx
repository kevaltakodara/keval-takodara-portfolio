import { skills } from '../../data/skills';
import SectionHeading from '../ui/SectionHeading';

export default function Expertise() {
  return (
    <section className="section expertise-section" id="expertise">
      <div className="container">
        <SectionHeading
          kicker="02 / TECHNICAL EXPERTISE"
          title={<>Tools of the <span>trade.</span></>}
          description="A practical toolkit built through shipping and maintaining real-world applications."
        />
        <div className="skill-grid">
          {skills.map(({ icon: Icon, title, items }) => (
            <article className="skill-card" key={title}>
              <div className="skill-icon"><Icon size={19} /></div>
              <h3>{title}</h3>
              <div className="skill-pills">{items.map((item) => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
