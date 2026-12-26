import SectionHeading from '../ui/SectionHeading';

const education = [
  { year: '2018 — 2019', title: 'Master of Computer Applications', place: 'Marwadi University, Rajkot' },
  { year: '2015 — 2017', title: 'Bachelor of Computer Applications', place: 'H.J. Doshi Information Technology Institute, Jamnagar' },
  { year: 'AUG 2021', title: 'Laravel Certified Developer', place: 'Official Laravel Certification' },
];

export default function Education() {
  return (
    <section className="section container education-section">
      <SectionHeading kicker="05 / EDUCATION & CERTIFICATION" />
      <div className="education-grid">
        {education.map((item) => (
          <div key={item.title}>
            <span className="edu-year">{item.year}</span>
            <h3>{item.title}</h3>
            <p>{item.place}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
