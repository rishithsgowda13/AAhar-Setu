const elements = {
  masterToggle: document.getElementById('masterToggle'),
  eyePower: document.getElementById('eyePower'),
  condition: document.getElementById('condition'),
  zoom: document.getElementById('zoom'),
  contrast: document.getElementById('contrast'),
  brightness: document.getElementById('brightness'),
  blur: document.getElementById('blur'),
  zoomVal: document.getElementById('zoomVal'),
  contrastVal: document.getElementById('contrastVal'),
  brightnessVal: document.getElementById('brightnessVal'),
  blurVal: document.getElementById('blurVal'),
  applyBtn: document.getElementById('applyBtn'),
  resetBtn: document.getElementById('resetBtn'),
  status: document.getElementById('status')
};

// Default settings
const defaultSettings = {
  enabled: true,
  eyePower: 0,
  condition: 'myopia',
  zoom: 100,
  contrast: 100,
  brightness: 100,
  blur: 0
};

// Load saved settings
chrome.storage.sync.get(['eyepSettings'], (result) => {
  const settings = result.eyepSettings || defaultSettings;
  updateUI(settings);
});

function updateUI(settings) {
  elements.masterToggle.checked = settings.enabled;
  elements.eyePower.value = settings.eyePower;
  elements.condition.value = settings.condition;
  elements.zoom.value = settings.zoom;
  elements.contrast.value = settings.contrast;
  elements.brightness.value = settings.brightness;
  elements.blur.value = settings.blur;
  
  updateDisplayValues();
  updateStatus(settings.enabled);
}

function updateDisplayValues() {
  elements.zoomVal.textContent = `${elements.zoom.value}%`;
  elements.contrastVal.textContent = `${elements.contrast.value}%`;
  elements.brightnessVal.textContent = `${elements.brightness.value}%`;
  elements.blurVal.textContent = `${elements.blur.value}px`;
}

function updateStatus(enabled) {
  elements.status.textContent = enabled ? 'Active' : 'Disabled';
  elements.status.style.color = enabled ? '#00d2ff' : '#ff4b2b';
}

// Event Listeners for Sliders
['zoom', 'contrast', 'brightness', 'blur'].forEach(key => {
  elements[key].addEventListener('input', updateDisplayValues);
});

elements.applyBtn.addEventListener('click', () => {
  const settings = {
    enabled: elements.masterToggle.checked,
    eyePower: parseFloat(elements.eyePower.value) || 0,
    condition: elements.condition.value,
    zoom: parseInt(elements.zoom.value),
    contrast: parseInt(elements.contrast.value),
    brightness: parseInt(elements.brightness.value),
    blur: parseFloat(elements.blur.value)
  };

  chrome.storage.sync.set({ eyepSettings: settings }, () => {
    // Notify active tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          func: applyFiltersToPage,
          args: [settings]
        });
      }
    });
    
    // Also notify content script via messaging for other tabs to pick up on reload/update
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach(tab => {
        chrome.tabs.sendMessage(tab.id, { action: 'updateFilters', settings });
      });
    });
  });
});

elements.resetBtn.addEventListener('click', () => {
  updateUI(defaultSettings);
  elements.applyBtn.click();
});

elements.masterToggle.addEventListener('change', () => {
  updateStatus(elements.masterToggle.checked);
});

// This function is injected into the page
function applyFiltersToPage(settings) {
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

  // Calculate zoom based on eye power if needed, otherwise use slider
  // For simplicity, we use the slider's value which can be influenced by eye power logic later
  const zoomFactor = settings.zoom / 100;
  const filterStr = `contrast(${settings.contrast}%) brightness(${settings.brightness}%) blur(${settings.blur}px)`;

  styleEl.textContent = `
    html {
      filter: ${filterStr} !important;
      zoom: ${zoomFactor} !important;
      transition: filter 0.3s ease, zoom 0.3s ease !important;
    }
  `;
}
