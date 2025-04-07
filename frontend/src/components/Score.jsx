import '../styles/Score.css';
import PropTypes from "prop-types";

const ConfidenceScore = ({ Score }) => {
    return (
        <div className='fullBlock'>
            <span className='score' data-testid='confidence-score'>
                {Score}%
            </span>
            <p className='text' data-testid='confidence-text'><strong>Confidence Level</strong>{'  '}(based on review volume)</p>
        </div>

    );
}

ConfidenceScore.propTypes = {
    Score: PropTypes.number.isRequired,
};

export default ConfidenceScore;