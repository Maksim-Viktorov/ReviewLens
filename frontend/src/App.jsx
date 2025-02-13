import React, { useEffect, useState } from "react";
import SentimentWheel from './components/SentimentWheel'; // Sentiment wheel imported into the widget
import './App.css';


function App() {
  const [activeTab, setActiveTab] = useState({ url: "", title: "" });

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

    chrome.runtime?.onMessage?.addListener(messageListener);

    // Request active tab info on first load
    requestActiveTab();


    return () => {
      chrome.runtime?.onMessage?.removeListener(messageListener);
    };
  }, []);

  return (
    <div>
      
    <h1>REVIEW LENS</h1>
    <p>PROTOTYPE V1.0</p>
    
     {/* Sentiment Wheel component */}
    <div>
      <SentimentWheel percentage={0.5}/>
    </div>

    </div>
  );
}

export default App;