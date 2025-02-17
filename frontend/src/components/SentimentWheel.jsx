import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const SentimentWheel = ({percentage}) => {
    return (
        <CircularProgressbar value={percentage} text={`${percentage}%`} />
    );
}
export default SentimentWheel;