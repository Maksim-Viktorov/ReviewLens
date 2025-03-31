import '../styles/Score.css';
import PropTypes from "prop-types";

const ConfidenceScore = ({Score}) => {
    return(
        <div className='fullBlock'>
            <span className='score'>
                {Score}%
            </span>
            <p className='text'><strong>Confidence Level    (based on review volume)</strong></p>
        </div>

    );
}

ConfidenceScore.propTypes = {
    Score: PropTypes.number.isRequired,
};

export default ConfidenceScore;  