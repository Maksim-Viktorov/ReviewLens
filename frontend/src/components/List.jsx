import Image from 'react-bootstrap/Image';
import PropTypes from "prop-types";
import Check from "../assets/alert-check-cir.svg";
import Cross from "../assets/close-cir.svg";
import Line from "../assets/remove-cir.svg";
import CircleUpArrow from "../assets/arrow-cir-up.svg";
import CircleDownArrow from "../assets/arrow-cir-down.svg";
import CircleRightArrow from "../assets/arrow-cir-right.svg";
import CircleLeftArrow from "../assets/arrow-cir-left.svg";
import UpArrow from "../assets/arrow-up.svg";
import DownArrow from "../assets/arrow-down.svg";
import RightArrow from "../assets/arrow-right.svg";
import LeftArrow from "../assets/arrow-left.svg";

import '../styles/List.css';

const FeatureList = ({ likedFeatures, neutralFeatures, dislikedFeatures}) => {
    return(
        <div className='features'>
            <div className="featuresTitle">Features:</div>
            {likedFeatures.map((LikedFeature, index) => (
                <span key={index} className='likedFeature'>
                    <Image className = 'icon' src={UpArrow} alt = 'check icon'/>{LikedFeature}
                </span>
            ))}
            {neutralFeatures.map((NeutralFeature, index) => (
                <span key={index} className='neutralFeature'>
                    {/* <Image className = 'icon' src={RightArrow} alt = 'line in circle icon'/>*/}{NeutralFeature}
                </span>
            ))}
            {dislikedFeatures.map((DislikedFeature, index) => (
                <span key={index} className='dislikedFeature'>
                    <Image className = 'icon' src={DownArrow} alt = 'cross icon'/>{DislikedFeature}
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