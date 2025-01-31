// Enable the side panel when the extension is installed or updated
chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel
    .setOptions({
      enabled: true,
      path: "index.html", // Path to the side panel HTML file
    })
    .catch((error) => console.error(error));
});

// Open the side panel when the extension icon is clicked
chrome.action.onClicked.addListener(() => {
  // Get the current window
  chrome.windows.getCurrent((window) => {
    if (window) {
      // Open the side panel in the current window
      chrome.sidePanel.open({ windowId: window.id });
    } else {
      console.error("No active window found.");
    }
  });
});