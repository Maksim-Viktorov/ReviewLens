import Table from 'react-bootstrap/Table';
import Image from 'react-bootstrap/Image';
import PropTypes from "prop-types";
import Check from "../assets/alert-check-cir.svg";
import Cross from "../assets/close-cir.svg";

import '../styles/Table.css';

const FeatureTable = ({ likedFeatures, dislikedFeatures }) => {
  // the if statement allows all the disliked features to be displayed if there are more disliked features than liked features
  if (likedFeatures.length >= dislikedFeatures.length) {
    return (
      <div>
        <Table className='table'>
          <thead>
            <tr>
              <th className='heading'>Liked Features:</th>
              <th className='heading'>Disliked Features:</th>
            </tr>
          </thead>
          <tbody>
            {likedFeatures.map((LikedFeature, index) => (
              <tr key={index}>
                <td className='likedFeature' data-testid={`liked-feature-${index}`}>
                  <Image className='icon' src={Check} alt='check icon' />
                  {LikedFeature}
                </td>
                <td className='dislikedFeature' data-testid={`disliked-feature-${index}`}>
                  <Image className='icon' src={Cross} alt='cross icon' />
                  {dislikedFeatures[index]}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    );
  } else {
    return (
      <div>
        <Table className='table'>
          <thead>
            <tr>
              <th>Liked Features:</th>
              <th>Disliked Features:</th>
            </tr>
          </thead>
          <tbody>
            {dislikedFeatures.map((DislikedFeature, index) => (
              <tr key={index}>
                <td className='likedFeature' data-testid={`liked-feature-${index}`}>
                  <Image className='icon' src={Check} alt='check icon' />
                  {likedFeatures[index]}
                </td>
                <td className='dislikedFeature' data-testid={`disliked-feature-${index}`}>
                  <Image className='icon' src={Cross} alt='cross icon' />
                  {DislikedFeature}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    );
  }
}

FeatureTable.propTypes = {
  likedFeatures: PropTypes.arrayOf(PropTypes.string).isRequired,
  dislikedFeatures: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default FeatureTable;