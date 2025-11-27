/**
 * Auto Email Login Extension
 * Automatically clicks any button or link containing "email" in its text.
 * Handles dynamically loaded content.
 */


//words to search for if "email" cannot be found on page
const fallbackKeywords = [
  "can't use my",
  "lost your",
  "try another way",
  "other sign-in options",
  "sign in another way"
];


//list of strings look for in URL
const loginUrlKeywords = [
  "login",
  "log_in",
  "log-in",
  "signin",
  "sign_in",
  "sign-in"
];


//searches through html elements for the string "email"
function clickEmailLogin() {
  const clickableElements = [...document.querySelectorAll("button, a")];

  const emailElements = clickableElements.filter(el => {
    const text = (el.innerText || "").toLowerCase();
    return text.includes("email") || fallbackKeywords.some(keyword => text.includes(keyword));
  });

  if (emailElements.length > 0) {
    console.log("Login element found (email or fallback):", emailElements[0]);
    emailElements[0].click();
    return true;
  }
  return false;
}

//click the location of the word email on the screen
function runAutoClick() {
  clickEmailLogin();

  const observer = new MutationObserver((mutations, obs) => {
    if (clickEmailLogin()) {
      obs.disconnect();
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
}

//check if the current page is a login page (contains login page terms)
function isLoginPage(url) {
  return loginUrlKeywords.some(keyword => url.includes(keyword));
}

// Save last login page
if (isLoginPage(window.location.href.toLowerCase())) {
  chrome.storage.local.set({ lastLoginPage: window.location.href.toLowerCase() });
}

// Decide whether to run auto-click
function shouldRunAutoClick(callback) {
  const currentUrl = window.location.href.toLowerCase();

  chrome.storage.local.get(["autoClickEnabled", "lastLoginPage"], (result) => {
    const enabled = result.autoClickEnabled ?? true;
    const lastLoginPage = result.lastLoginPage ?? "";

    if (!enabled) return; //if extention is enabled

    if (isLoginPage(currentUrl)) {
      callback();
    } else if (lastLoginPage && currentUrl.includes(new URL(lastLoginPage).hostname)) {
      callback();
    } else {
      console.log("Not a login page or secondary auth page. Auto-click skipped.");
    }
  });
}

// Run the auto-click if allowed
shouldRunAutoClick(runAutoClick);


