import PropTypes from 'prop-types';

export default function SectionHeading({ kicker, title, description }) {
  const heading = (
    <>
      {kicker ? <div className="section-kicker">{kicker}</div> : null}
      {title ? <h2>{title}</h2> : null}
    </>
  );

  if (!description) return heading;

  return (
    <div className="section-head">
      <div>{heading}</div>
      <p>{description}</p>
    </div>
  );
}

SectionHeading.propTypes = {
  kicker: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
};
