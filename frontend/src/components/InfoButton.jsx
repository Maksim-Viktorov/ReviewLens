import { useState } from "react";
import Button from "react-bootstrap/Button";
import InfoIcon from "../assets/info-button.svg";
import "../styles/InfoButton.css";

const InfoButton = () => {
    const [showInfo, setShowInfo] = useState(false);
  
    const handleClick = () => {
      setShowInfo(!showInfo); // Toggle the info box visibility
    };
  
    return (
      <div className="info-button-container">
        <Button
          variant="link"
          onClick={handleClick}
          className="info-button"
        >
          <img src={InfoIcon} alt="Info" className="info-icon" />
        </Button>
        {showInfo && (
          <div className="info-box">
            The sentiment analysis of this product is based on the reviews left by other users.
          </div>
        )}
      </div>
    );
  };
  
  export default InfoButton;