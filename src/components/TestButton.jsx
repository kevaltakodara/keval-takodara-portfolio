import PropTypes from 'prop-types';

export default function TestButton({ label, onClick }) {
    return (
        <button onClick={onClick}>{label}</button>
    );
}

TestButton.propTypes = {
    label: PropTypes.string.isRequired,
    onClick: PropTypes.func
}