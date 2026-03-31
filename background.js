chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === "openVideo") {
    chrome.windows.create({
      url: chrome.runtime.getURL("video.html"),
      type: "popup",
      width: 500,
      height: 400
    });
  }

  if (msg.action === "quizResult") {
    // forward to content script
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: "updateDebt",
        score: msg.score
      });
    });
  }
});