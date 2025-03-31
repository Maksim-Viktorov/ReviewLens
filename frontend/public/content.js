// Listen for messages from the side panel
window.addEventListener("message", (event) => {
  if (event.source !== window) return;

  // Forward the message to the background script
  if (event.data.action === "getActiveTab") {
    chrome.runtime.sendMessage({ action: "getActiveTab" }, (response) => {
      // Send the response back to the side panel
      window.postMessage({ action: "getActiveTabResponse", tab: response.tab }, "*");
    });
  }
});
