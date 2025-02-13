import React, { useEffect, useState } from "react";
import './App.css';
import Image from 'react-bootstrap/Image';
import DellLogo from "./assets/dell-technologies-logo.svg";

function App() {
  const [activeTab, setActiveTab] = useState({ url: "", title: "" });
  const [productName, setProductName] = useState("");
  const [productId, setProductId] = useState("");


  const extractProductInfo = (url) => {
    try {
      console.log(url)
      const urlObj = new URL(url);
      const pathSegments = urlObj.pathname.split('/').filter(Boolean); // Remove empty segments

      // Find the index of "apd" or "spd"
      const index = pathSegments.findIndex(seg => seg === "apd" || seg === "spd");

      console.log(index);
      if (index > 0) {
          let productNameSegment = pathSegments[index - 1]; // Product name is the segment before "apd" or "spd"

          // Replace hyphens with spaces and capitalize words
          setProductName(productNameSegment
              .replace(/-/g, ' ') 
              .replace(/\b\w/g, char => char.toUpperCase())); 
          
          setProductId(pathSegments[index + 1]);
          console.log(pathSegments[index - 1], pathSegments[index + 1]);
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
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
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
      chrome.runtime.onMessage.removeListener(messageListener);
    };
  }, []);


  useEffect(() => {
    if (activeTab.url) {
      setProductName(extractProductInfo(activeTab.url));
    }
  }, [activeTab.url]); 


  return (
    <div className="container">
      <header>
        <Image id ="dellLogo" src = {DellLogo} className="logo"/>
      </header>
      <h2>
        {activeTab.title || "No active tab detected"}
      </h2>
      {activeTab && (
        <div>
          {/* <h2>Active Tab Info</h2>
          <p>Title: {activeTab.title || "No active tab detected"}</p>
          <p>URL: {activeTab.url || "No active tab detected"}</p> */}
        </div>
      )}
    </div>
  );
}

export default App;