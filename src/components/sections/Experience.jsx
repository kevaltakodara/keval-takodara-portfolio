import { MapPin } from 'lucide-react';
import { experience } from '../../data/experience';
import SectionHeading from '../ui/SectionHeading';

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <SectionHeading
          kicker="04 / CAREER PATH"
          title={<>The journey <span>so far.</span></>}
          description="Growing through hands-on delivery, collaboration and ownership across different teams and products."
        />
        <div className="timeline">
          {experience.map((item, index) => (
            <article className="timeline-item" key={item.company + item.date}>
              <div className="timeline-marker">{String(index + 1).padStart(2, '0')}</div>
              <div className="timeline-content">
                <div className="timeline-top">
                  <div>
                    <h3>{item.role}</h3>
                    <div className="company">{item.company}</div>
                  </div>
                  <span className="date">{item.date}</span>
                </div>
                <p>{item.details}</p>
                <div className="location"><MapPin size={13} />{item.place}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
