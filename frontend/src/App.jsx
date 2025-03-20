/* eslint-disable no-undef */
import { useEffect, useState } from "react";
import './App.css';
import Image from 'react-bootstrap/Image';
import DellLogo from "./assets/dell-technologies-logo.svg";
import Up from "./assets/up.svg";
import Down from "./assets/down.svg";
import FeatureList from "./components/List";
import ConfidenceScore from "./components/Score";
import AuthService from "./AuthService";
import { Loading } from "./components/Loading";
import SentimentWheel from "./components/SentimentWheel";
import InfoButton from "./components/InfoButton";

function App() {
  const [activeTab, setActiveTab] = useState({ url: "", title: "" });
  const [product, setProduct] = useState(
    {
      name: "", 
      id: "", 
      sentimentScore: 0, 
      confidenceLevel: 0, 
      positiveFeatures: [],
      negativeFeatures: [],
      neutralFeatures: [],
      sustainabilityScores: {}
    });
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [productFound, setProductFound] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false); 
  const [params, setPrams] = useState({});
  const toggleBox = () => setIsExpanded(!isExpanded); 

  // From the url extract the product name and product id
  const extractProductInfo = (url) => {
    try {
      setProductFound(false);
      setLoading(true);
      setLoadingData(true);
      
      const urlObj = new URL(url);
      const pathSegments = urlObj.pathname.split('/').filter(Boolean);
      const index = pathSegments.findIndex(seg => seg === "apd" || seg === "spd");
  
      if (index > 0) {
        setProductFound(true);
        let productNameSegment = pathSegments[index - 1];
        let realProductName = productNameSegment === "pdp" ? pathSegments[index + 1] : productNameSegment;
  
        let finalProductName = realProductName.replace(/-/g, ' ').toUpperCase();
        let productId = pathSegments[index + 1];
  
        setLoading(false);
        return { name: finalProductName, id: productId };  // Return extracted product info
      }
      return null;
    } catch (error) {
      console.error("Invalid URL:", error);
      return null;
    }
  };
  
  const getParams = async () =>{
    const productInfo = await new Promise((resolve, reject) => {
      chrome.runtime.sendMessage({ type: "getProductInfo" }, (response) => {
        if (response) {
          resolve(response);
        } else {
          reject("Product info not found");
        }
      });
    });
    setPrams(productInfo.params)
  }
  
  // Call the backend to get scores and features
  const fetchProductInfo = async () => {
    if (!product.id) return; // Ensure product ID exists before fetching
  
    try {
      let parameters = params || {
        country: "us",
        customerset: "04",
        language: "en",
        segment: "bsd"
      };
  
      const response = await AuthService.getProductInfo(product.id, parameters);
      console.log("API Response:", response);
  
      const features = response.data.features;
  
      // Convert features object into an array with { feature, score, review_count }
      const featureArray = Object.keys(features).map(feature => ({
        feature,
        score: features[feature].score,
        review_count: features[feature].review_count,
      }));
  
      // Classify features based on score
      const posFeatures = featureArray
        .filter(f => f.score > 0.5)
        .sort((a, b) => b.review_count - a.review_count)
        .slice(0, 5);
  
      const neutFeatures = featureArray
        .filter(f => f.score >= 0.2 && f.score <= 0.5)
        .sort((a, b) => b.review_count - a.review_count)
        .slice(0, 5);
  
      const negFeatures = featureArray
        .filter(f => f.score < 0.2)
        .sort((a, b) => b.review_count - a.review_count)
        .slice(0, 5);
  
      const likedFeatures = posFeatures.map(f => f.feature);
      const dislikedFeatures = negFeatures.map(f => f.feature);
      const mehFeatures = neutFeatures.map(f => f.feature);
  
      // Merge new data with existing product state
      setProduct(prevProduct => ({
        ...prevProduct, // Keep name & id
        sentimentScore: response.data.sentiment_score, 
        confidenceLevel: response.data.confidence_level,
        positiveFeatures: likedFeatures,
        negativeFeatures: dislikedFeatures,
        neutralFeatures: mehFeatures,
        sustainabilityScores: response.data.sustainability_scores
      }));
      setLoadingData(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    // Reset product when tab changes
    const handleTabChange = () => {
      setProduct({       
        name: "", 
        id: "", 
        sentimentScore: 0, 
        confidenceLevel: 0, 
        positiveFeatures: [],
        negativeFeatures: [],
        neutralFeatures: [],
        sustainabilityScores: {}});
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
      if (message.type === "ACTIVE_TAB_UPDATE" && message.url !== activeTab.url) {
        setActiveTab({ url: message.url, title: message.title });
      }
    };

    chrome.runtime.onMessage.addListener(messageListener);

    // Request active tab info on first load
    requestActiveTab();

    // Request parameters
    getParams();

    return () => {
      chrome.runtime?.onMessage?.removeListener(messageListener);
    };
  }, [activeTab.url]);

  useEffect(() => {
    if (product.id) {
      fetchProductInfo();
    }
  }, [params, product.id]); 

  useEffect(() => {
    if (activeTab.url) {
      const extractedProduct = extractProductInfo(activeTab.url);
      if (extractedProduct) {
        setProduct(extractedProduct);
      }
    }
  }, [activeTab.url]);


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
            <SentimentWheel percentage={Math.round(product.sentimentScore)} />
            <div className="info-button-wrapper">
              <InfoButton />
            </div>
          </div>
          <ConfidenceScore Score={product.confidenceLevel} />
          <div className={`features-box ${isExpanded ? 'expanded' : ''}`}>
              <FeatureList likedFeatures={product.positiveFeatures} neutralFeatures={product.neutralFeatures} dislikedFeatures={product.negativeFeatures} />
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