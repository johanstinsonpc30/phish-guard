chrome.tabs.query({ active: true, currentWindow: true }, async ([tab]) => {
  const data = (await chrome.storage.session.get(String(tab.id)))[tab.id];
  const status = document.getElementById("status");
  if (!data) { status.textContent = "No data for this page"; return; }
  document.getElementById("url").textContent = data.url;
  if (data.reasons.length) {
    status.textContent = "Suspicious";
    status.className = "warn";
    const ul = document.getElementById("reasons");
    data.reasons.forEach(r => {
      const li = document.createElement("li");
      li.textContent = r;
      ul.appendChild(li);
    });
  } else {
    status.textContent = "Looks safe";
    status.className = "safe";
  }
});