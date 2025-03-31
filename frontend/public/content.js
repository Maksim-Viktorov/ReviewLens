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

Dell = typeof Dell === "object" ? Dell : {};
Dell.Metrics = typeof Dell.Metrics === "object" ? Dell.Metrics : {};
Dell.Metrics = new Proxy(Dell.Metrics, {
  set(obj, prop, value) {
    obj[prop] = value;
    console.log("Dell.Metrics." + prop + " = " + value);
    if (prop === "sc") {
      chrome.runtime.sendMessage("lhngdhekjiihpjhfmfahbkkmmkimndnf", {
        type: "setProductInfo",
        params: {
          country: value.country,
          customerset: value.customerset,
          language: value.language,
          segment: value.segment
        }
      });
      Dell.Metrics = obj;
    }
    return true;
  }
});
