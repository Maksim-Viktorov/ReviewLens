import Image from 'react-bootstrap/Image';
import PropTypes from "prop-types";
import Check from "../assets/alert-check-cir.svg";
import Cross from "../assets/close-cir.svg";

import '../styles/List.css';

const FeatureList = ({ likedFeatures, neutralFeatures, dislikedFeatures}) => {
    return(
        <div className='features'>
            {likedFeatures.map((LikedFeature, index) => (
                <span key={index} className='likedFeature'>
                    <Image className = 'icon' src={Check} alt = 'check icon'/>{LikedFeature}
                </span>
            ))}
            {neutralFeatures.map((NeutralFeature, index) => (
                <span key={index} className='neutralFeatures'>
                    <Image className = 'icon' src={Cross} alt = 'cross icon'/>{NeutralFeature}
                </span>
            ))}
            {dislikedFeatures.map((DislikedFeature, index) => (
                <span key={index} className='dislikedFeature'>
                    <Image className = 'icon' src={Cross} alt = 'cross icon'/>{DislikedFeature}
                </span>
            ))}
        </div>
    );
}

FeatureList.propTypes = {
  likedFeatures: PropTypes.arrayOf(PropTypes.string).isRequired,
  dislikedFeatures: PropTypes.arrayOf(PropTypes.string).isRequired,
};


export default FeatureList;