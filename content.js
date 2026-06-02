const FLASH_INTERVAL = 500;
let originalTitle = document.title.replace(/^❗ /, '');
let flashInterval = null;
let isFlashing = false;
const INDICATOR = '❗ ';
let showIndicator = false;

function getCleanTitle() {
  return document.title.replace(/^❗ /, '');
}

function startContinuousFlash() {
  if (isFlashing) return;

  isFlashing = true;
  originalTitle = getCleanTitle();
  showIndicator = false;

  flashInterval = setInterval(() => {
    if (isFlashing) {
      showIndicator = !showIndicator;
      document.title = showIndicator ? INDICATOR + originalTitle : originalTitle;
    }
  }, FLASH_INTERVAL);
}

function stopFlashing() {
  if (flashInterval) {
    clearInterval(flashInterval);
    flashInterval = null;
  }
  isFlashing = false;
  originalTitle = getCleanTitle();
  document.title = originalTitle;
}

document.addEventListener('DOMContentLoaded', () => {
  originalTitle = getCleanTitle();
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    originalTitle = getCleanTitle();
  });
} else {
  originalTitle = getCleanTitle();
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'flash') {
    if (!isFlashing) {
      originalTitle = getCleanTitle();
      startContinuousFlash();
    }
    sendResponse({ success: true });
  } else if (request.action === 'stop-flash') {
    stopFlashing();
    sendResponse({ success: true });
  }
});
