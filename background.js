// ══════════════════════════════════════════════════════
//  InternFill — background.js
// ══════════════════════════════════════════════════════

chrome.runtime.onMessage.addListener((msg, sender) => {
  // Forward auto-fill trigger from content script to popup (if open)
  if (msg.action === 'TRIGGER_AUTOFILL') {
    // Content script wants autofill — handled in content.js directly
    // Background just stays alive as required by Manifest V3
  }
});

// Keep service worker alive during long API calls
chrome.runtime.onConnect.addListener(port => {
  port.onDisconnect.addListener(() => {});
});
