function checkUrl(url) {
  const reasons = [];
  try {
    const u = new URL(url);
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(u.hostname)) reasons.push("Uses an IP address as host");
    if (url.includes("@")) reasons.push("Contains '@'");
    if (url.length > 75) reasons.push("Very long URL");
    if (u.hostname.split(".").length > 4) reasons.push("Many subdomains");
    if (u.protocol !== "https:") reasons.push("Not using HTTPS");
  } catch (e) {}
  return reasons;
}

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status !== "complete" || !tab.url) return;
  if (!tab.url.startsWith("http")) return;
  console.log("Checked:", tab.url, "->", checkUrl(tab.url));
  const reasons = checkUrl(tab.url);
  chrome.storage.session.set({ [tabId]: { url: tab.url, reasons } });
  chrome.action.setBadgeText({ tabId, text: reasons.length ? "!" : "OK" });
  chrome.action.setBadgeBackgroundColor({
    tabId,
    color: reasons.length ? "#d93025" : "#188038"
  });
});