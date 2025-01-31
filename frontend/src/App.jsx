import React, { useEffect, useState } from "react";
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState(null);

  useEffect(() => {
    // Send a message to the content script to get the active tab
    window.postMessage({ action: "getActiveTab" }, "*");

    // Listen for responses from the content script
    const handleMessage = (event) => {
      if (event.source !== window) return;

      if (event.data.action === "getActiveTabResponse" && event.data.tab) {
        setActiveTab(event.data.tab);
      }
    };

    window.addEventListener("message", handleMessage);

    // Clean up the event listener
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  return (
    <div>
      <h1>Welcome to the Side Panel!</h1>
      <p>This is a React app running in a Chrome side panel.</p>
      {activeTab && (
        <div>
          <h2>Active Tab Info</h2>
          <p>Title: {activeTab.title}</p>
          <p>URL: {activeTab.url}</p>
        </div>
      )}
    </div>
  );
}

export default App;