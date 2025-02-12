import React, { useEffect, useState } from "react";
import './App.css';
import Image from 'react-bootstrap/Image';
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