/* eslint-disable no-undef */
import { useEffect, useState, useRef } from "react";
import './App.css';
import Image from 'react-bootstrap/Image';
import DellLogo from "./assets/dell-technologies-logo.svg";
import FeatureList from "./components/List";
import ConfidenceScore from "./components/Score";
import AuthService from "./AuthService";
import { Loading } from "./components/Loading";
import SentimentWheel from "./components/SentimentWheel";
import InfoButton from "./components/InfoButton";
import SustainabilityTabs from "./components/Tabs";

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
  const [productInfo, setProductInfo] = useState({});
  const hasFetched = useRef(false);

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
        let productCode = pathSegments[index + 2];
  
        setLoading(false);
        return { name: finalProductName, id: productId, code: productCode };  // Return extracted product info
      }
      return null;
    } catch (error) {
      console.error("Invalid URL:", error);
      return null;
    }
  };
  
  // Call the backend to get scores and features
  const fetchProductInfo = async () => {
    try {
      const response = await AuthService.getProductInfo(product.id, product.code, productInfo.params);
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

  const resetProductState = () => {
    setProduct({       
      name: "", 
      id: "", 
      sentimentScore: 0, 
      confidenceLevel: 0, 
      positiveFeatures: [],
      negativeFeatures: [],
      neutralFeatures: [],
      sustainabilityScores: {}
    });
    setLoadingData(false);
    setProductFound(false);
  };

  // 1. Setup listeners (runs once)
  useEffect(() => {
    // Tab change listener
    const handleTabChange = () => {
      resetProductState();
    };

    chrome.tabs?.onActivated.addListener(handleTabChange);
    return () => {
      chrome.tabs?.onActivated.removeListener(handleTabChange);
    };
  }, []);

  // 2. Handle active tab changes (runs when activeTab.url changes)
  useEffect(() => {
    const requestActiveTab = () => {
      chrome.tabs?.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs.length > 0 && tabs[0].url !== activeTab.url) {
          setActiveTab({ url: tabs[0].url, title: tabs[0].title });
        }
      });
    };

    const messageListener = (message) => {
      if (message.type === "ACTIVE_TAB_UPDATE" && message.url !== activeTab.url) {
        setActiveTab({ url: message.url, title: message.title });
      }
      else if (message.type === "setProductInfo") {
        setProductInfo(message);
      }
    };

    chrome.runtime.onMessage.addListener(messageListener);
    requestActiveTab();
    chrome.runtime.sendMessage({ type: "getProductInfo" });

    return () => {
      chrome.runtime?.onMessage?.removeListener(messageListener);
    };
  }, [activeTab.url]);

  // 3. Handle product extraction and data fetching (runs when activeTab.url or productInfo.params changes)
  useEffect(() => {
    if (!activeTab.url) return;

    // Reset state when URL changes
    resetProductState();
    setLoading(true);
    setLoadingData(true);
    setProductFound(false);
    hasFetched.current = false;

    const extractedProduct = extractProductInfo(activeTab.url);
    if (extractedProduct) {
      setProduct(prev => ({
        ...prev,
        ...extractedProduct
      }));
      setProductFound(true);
    }
    setLoading(false);
  }, [activeTab.url]);

  // 4. Fetch product data when we have all required info
  useEffect(() => {
    console.log("Sending request to the backend with params: ", product.id, productInfo.params)
    if (!hasFetched.current && product.id && productInfo.params) {
      hasFetched.current = true;
      fetchProductInfo();
    }
  }, [product.id, productInfo.params]);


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
          <div className="wheel-with-text">
            <div className="wheel-container">
              <SentimentWheel percentage={Math.round(product.sentimentScore)} />
              <div className="info-button-wrapper">
                <InfoButton informationText="This score is calculated by performing a sentiment analysis of the reviews left by users using Azure AI by Microsoft."/>
              </div>
            </div>
            <strong>Users that believe this product is satisfactory.</strong>
          </div>

          <ConfidenceScore Score={product.confidenceLevel} className='confidence-score' />
          <div className='features-box'>
              <FeatureList likedFeatures={product.positiveFeatures} neutralFeatures={product.neutralFeatures} dislikedFeatures={product.negativeFeatures} />
          </div> 
          {/* dummy values for sustainability tabs, fill in actual scores */
            console.log(product.sustainabilityScores.percentile, product.sustainabilityScores.tdp, product.sustainabilityScores.energyPoints, product.sustainabilityScores.performancePoints)}
          <SustainabilityTabs overallScore={product.sustainabilityScores.percentile} tdp={product.sustainabilityScores.tdp} energyPoints={product.sustainabilityScores.energyPoints} performancePoints={product.sustainabilityScores.performancePoints}/>
          {/* <SustainabilityTabs overallScore={20} tdp={40} energyPoints={60} performancePoints={80}/> */}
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