import '../styles/Score.css';
import PropTypes from "prop-types";

const ConfidenceScore = ({Score}) => {
    return(
        <div className='fullBlock'>
            <span className='score'>
                {Score}%
            </span>
            <span className='text'>
                Confidence Score
            </span>
        </div>
    );
}

ConfidenceScore.propTypes = {
    Score: PropTypes.number.isRequired,
};

export default ConfidenceScore;  