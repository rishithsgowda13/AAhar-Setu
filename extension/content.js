// Content script to apply filters on page load
function initializeFilters() {
  chrome.storage.sync.get(['eyepSettings'], (result) => {
    if (result.eyepSettings) {
      applyFilters(result.eyepSettings);
    }
  });
}

function applyFilters(settings) {
  const styleId = 'eyep-vision-filter';
  let styleEl = document.getElementById(styleId);
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = styleId;
    document.head.appendChild(styleEl);
  }

  if (!settings.enabled) {
    styleEl.textContent = '';
    document.documentElement.style.zoom = '1';
    return;
  }

  const zoomFactor = settings.zoom / 100;
  const filterStr = `contrast(${settings.contrast}%) brightness(${settings.brightness}%) blur(${settings.blur}px)`;

  styleEl.textContent = `
    html {
      filter: ${filterStr} !important;
      zoom: ${zoomFactor} !important;
    }
  `;
}

// Listen for updates from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'updateFilters') {
    applyFilters(request.settings);
  }
});

// Run on start
initializeFilters();
