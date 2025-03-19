/* eslint-disable no-undef */
import { useEffect, useState } from "react";
import './App.css';
import Image from 'react-bootstrap/Image';
import DellLogo from "./assets/dell-technologies-logo.svg";
import Up from "./assets/up.svg";
import Down from "./assets/down.svg";
// import FeatureTable from "./components/Table";
import FeatureList from "./components/List";
import ConfidenceScore from "./components/Score";
import AuthServiceReviews from "./AuthServiceReviews";
import AuthServiceSustainability from "./AuthServiceSustainability";
import { Loading } from "./components/Loading";
import SentimentWheel from "./components/SentimentWheel";
import InfoButton from "./components/InfoButton";

function App() {
  const [activeTab, setActiveTab] = useState({ url: "", title: "" });
  const [product, setProduct] = useState({name: "", id: ""});
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [productFound, setProductFound] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false); 
  const toggleBox = () => setIsExpanded(!isExpanded); 

  const [score, setScore] = useState(0);
  const [posFeatures, setPosFeatures] = useState([]);
  const [negFeatures, setNegFeatures] = useState([]);
  const [confScore, setConfScore] = useState(0);

  /*const getSustainabilityScore = async () => {
    const productInfo = await new Promise((resolve, reject) => {
      chrome.runtime.sendMessage({ type: "getProductInfo" }, (response) => {
        if (response) {
          resolve(response);
        } else {
          reject("Product info not found");
        }
      });
    });
    const response = await AuthServiceSustainability.getScore(
      productInfo.productID, productInfo.params
    );
    console.log("Sustainability score:", response.data);
    return response.data;
  }*/

  const extractProductInfo = (url) => {
    try {
      setProductFound(false);
      setLoading(true);
      setLoadingData(true);
      console.log(url)
      const urlObj = new URL(url);
      const pathSegments = urlObj.pathname.split('/').filter(Boolean); // Remove empty segments

      // Find the index of "apd" or "spd"
      const index = pathSegments.findIndex(seg => seg === "apd" || seg === "spd");

      //console.log(index);
      if (index > 0) {
        setProductFound(true)
          let productNameSegment = pathSegments[index - 1]; // Product name is the segment before "apd" or "spd"
          let realProductName = productNameSegment === "pdp"? pathSegments[index + 1]:  productNameSegment;

          // Replace hyphens with spaces and capitalize words
          let finalProductName = realProductName
              .replace(/-/g, ' ') 
              .toUpperCase(); 
          
          let productId = pathSegments[index + 1];
          setLoading(false)
          setProduct({name: finalProductName, id: productId});
          
          //console.log(productName, pathSegments[index + 1]);
          // return finalProductName; // Return the product name
      }

      return null; // Return null if "apd" or "spd" not found

    } catch (error) {
        console.error("Invalid URL:", error);
        return null;
    }
  };

  useEffect(() => {
    // Reset product when tab changes
    const handleTabChange = () => {
      setProduct({name: "", id: ""});
      setPosFeatures([]);
      setNegFeatures([]);
      setScore(0);
      setConfScore(0);
      setLoadingData(false);
      setProductFound(false);
      setIsExpanded(false);
    };

    chrome.tabs?.onActivated.addListener(handleTabChange);
    
    return () => {
      chrome.tabs?.onActivated.removeListener(handleTabChange);
    };
  }, []);

  useEffect(() => {
    // Function to request the current active tab
    const requestActiveTab = () => {
      chrome.tabs?.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs.length > 0) {
          setActiveTab({ url: tabs[0].url, title: tabs[0].title });
        }
      });
    };

    // Listener for messages from the Chrome extension
    const messageListener = (message) => {
      if (message.type === "ACTIVE_TAB_UPDATE") {
        setActiveTab({ url: message.url, title: message.title });
      }
    };

    chrome.runtime.onMessage.addListener(messageListener);

    // Request active tab info on first load
    requestActiveTab();
    //getSustainabilityScore();

    return () => {
      chrome.runtime?.onMessage?.removeListener(messageListener);
    };
  }, []);


  useEffect(() => {
    if (activeTab.url) {
      const extractedProductName = extractProductInfo(activeTab.url);
      if (extractedProductName) {
        setProduct({name :extractedProductName});
        console.log(product.name);
      }
    }
  }, [activeTab.url]);


  useEffect(() => {
    const fetchProductInfo = async () => {
      if (!product.id) return; // Ensure product id exists
      try {
          const productInfo = await new Promise((resolve, reject) => {
            chrome.runtime.sendMessage({ type: "getProductInfo" }, (response) => {
              if (response) {
                resolve(response); // Get productInfo which contains params
              } else {
                reject("Product info not found");
              }
            });
          });
          let params;
          if(!productInfo.params || productInfo.params === undefined){
            params = {country: "us",
              customerset: "04",
              language: "en",
              segment: "bsd"
            }
          }
          else{
            params = productInfo.params
          }
          console.log(params);
          const response = await AuthServiceReviews.getProductInfo(product.id, params);
          console.log(response.data);
          setScore(response.data.score);
          const features = response.data.features;
          const positiveFeatures = Object.keys(features).filter(feature => features[feature] === "positive");
          setPosFeatures(positiveFeatures);
          const negativeFeatures = Object.keys(features).filter(feature => features[feature] === "negative");
          setNegFeatures(negativeFeatures);
          setConfScore(response.data.confidenceLevel);
          setLoadingData(false);
      } catch (error) {
          console.error("Error fetching data:", error);
      }
  };

  fetchProductInfo();

  }, [product.id]);

  

  return (
    <div className="container">
      <header>
        <Image id ="dellLogo" src = {DellLogo} className="logo"/>
      </header>
      {loading ? <><Loading text={productFound?"Analysing Product" :"Select a Product"} speed={productFound?-2:-5}/> </>: 
      <>
      <h1>
        {product.name || "No product detected"}
      </h1>
      {!loadingData && (
        <div className="sentiment-components">
          <div className="wheel-container">
            <SentimentWheel percentage={Math.round(score)} />
            <div className="info-button-wrapper">
              <InfoButton />
            </div>
          </div>
          <ConfidenceScore Score={confScore} />
          <div className={`features-box ${isExpanded ? 'expanded' : ''}`}>
              <FeatureList likedFeatures={posFeatures} dislikedFeatures={negFeatures} />
          </div>
          <button className="expand-button" onClick={() => toggleBox()}>
            {isExpanded ? (
              <div className="expand-box">
                <Image src ={Up} className="expand-icon"/>
                <div className="expand-text">Show Less</div>
              </div>) : (
              <div className="expand-box">
                <Image src ={Down} className="expand-icon"/>
                <div className="expand-text">Show More</div>
              </div>)}
          </button>
        </div>
      )}
      {loadingData && (
        <h3>Calculating the score...</h3>
      )}
      </> }
    </div>
  );
}

export default App;