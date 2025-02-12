import React, { useEffect, useState } from "react";
import './App.css';
import Image from 'react-bootstrap/Image';
import Ratio from 'react-bootstrap/Ratio';
import DellLogo from "./assets/dell-technologies-logo.svg";

function App() {
  const [activeTab, setActiveTab] = useState({ url: "", title: "" });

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

  return (
    <div className="container">
      <Image id ="dellLogo" src = {DellLogo} className="logo"/>
      {/* <div style={{ width: 500, height: 'auto' }}>
        <embed type="image/svg+xml" src="/assets/brand-delltechnologies.svg"/>
      </div> */}
      <h1>Welcome to the Side Panel!</h1>
      <p>This is a React app running in a Chrome side panel.</p>
      {activeTab && (
        <div>
          <h2>Active Tab Info</h2>
          <p>Title: {activeTab.title || "No active tab detected"}</p>
          <p>URL: {activeTab.url || "No active tab detected"}</p>
        </div>
      )}
    </div>
  );
}

export default App;