document.addEventListener("DOMContentLoaded", () => {
  if (!chrome?.storage?.local) {
    console.warn("chrome.storage.local not available. Open popup via extension icon.");
    return;
  }

  const toggleSwitch = document.getElementById("toggleSwitch");
  const statusText = document.getElementById("status");

  // Load current state
  chrome.storage.local.get(["autoClickEnabled"], (result) => {
    const enabled = result.autoClickEnabled ?? true;
    toggleSwitch.checked = enabled;
    updateStatus(enabled);
  });

  function updateStatus(enabled) {
    statusText.textContent = enabled ? "Email login is ON" : "Email login is OFF";
  }

  // Toggle switch event
  toggleSwitch.addEventListener("change", () => {
    const enabled = toggleSwitch.checked;
    chrome.storage.local.set({ autoClickEnabled: enabled }, () => {
      updateStatus(enabled);
    });
  });
});
