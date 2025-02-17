/* eslint-disable no-undef */
import { useEffect, useState } from "react";
import './App.css';
import Image from 'react-bootstrap/Image';
import DellLogo from "./assets/dell-technologies-logo.svg";
import AuthServiceReviews from "./AuthServiceReviews";
import { Loading } from "./components/Loading";

function App() {
  const [activeTab, setActiveTab] = useState({ url: "", title: "" });
  const [product, setProduct] = useState({name: "", id: ""});
  const [loading, setLoading] = useState(false)
  const [productFound, setProductFound] = useState(false)


  const extractProductInfo = (url) => {
    try {
      setProductFound(false)
      setLoading(true)
      console.log(url)
      const urlObj = new URL(url);
      const pathSegments = urlObj.pathname.split('/').filter(Boolean); // Remove empty segments

      // Find the index of "apd" or "spd"
      const index = pathSegments.findIndex(seg => seg === "apd" || seg === "spd");

      console.log(index);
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
      }

      return null; // Return null if "apd" or "spd" not found

    } catch (error) {
        console.error("Invalid URL:", error);
        return null;
    }
  };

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
          const response = await AuthServiceReviews.getProductInfo(product.id);
          console.log(response.data);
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
      <h2>
        {product.name || "No product detected"}
      </h2>
      {product.name && (
        <div>
          <p>I am a fish.
          See me swim.
          I am the water.
          Be the water.
          Be everything.</p>
        </div>
      )}
      </> }
    </div>
  );
}

export default App;