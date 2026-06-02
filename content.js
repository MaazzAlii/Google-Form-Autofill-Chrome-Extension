// ══════════════════════════════════════════════════════
//  InternFill — content.js
//  Injected into Google Forms pages
// ══════════════════════════════════════════════════════

// ── Listen for messages from popup ──────────────────
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.action === 'GET_FORM_FIELDS') {
    sendResponse({ fields: extractFields() });
  }
  if (msg.action === 'APPLY_FILL') {
    const filled = applyMappings(msg.mappings, msg.highlight);
    sendResponse({ filled });
  }
  if (msg.action === 'CLEAR_FIELDS') {
    clearAllFields();
    sendResponse({ ok: true });
  }
  return true; // keep channel open for async
});

// ── Extract all fields from the form ─────────────────
function extractFields() {
  const fields = [];

  // Google Forms uses div[role="listitem"] for each question block
  const items = document.querySelectorAll('[role="listitem"]');

  items.forEach((item, idx) => {
    // Get the question label
    const labelEl = item.querySelector('[data-params], .freebirdFormviewerComponentsQuestionBaseTitle, .M7eMe');
    const label = (labelEl?.textContent || '').trim();
    if (!label) return;

    // Text input
    const textInput = item.querySelector('input[type="text"], input[type="email"], input[type="tel"], input[type="url"], input[type="number"]');
    if (textInput) {
      fields.push({ index: fields.length + 1, domIndex: idx, label, type: 'text', el: null });
      return;
    }

    // Textarea (long answer)
    const textarea = item.querySelector('textarea');
    if (textarea) {
      fields.push({ index: fields.length + 1, domIndex: idx, label, type: 'textarea', el: null });
      return;
    }

    // Radio buttons
    const radios = item.querySelectorAll('[role="radio"]');
    if (radios.length > 0) {
      const options = Array.from(radios).map(r =>
        (r.getAttribute('data-value') || r.querySelector('.ulDsOb, .Od2TWd')?.textContent || '').trim()
      ).filter(Boolean);
      fields.push({ index: fields.length + 1, domIndex: idx, label, type: 'radio', options });
      return;
    }

    // Checkboxes
    const checkboxes = item.querySelectorAll('[role="checkbox"]');
    if (checkboxes.length > 0) {
      const options = Array.from(checkboxes).map(c =>
        (c.getAttribute('data-value') || c.querySelector('.ulDsOb, .Od2TWd')?.textContent || '').trim()
      ).filter(Boolean);
      fields.push({ index: fields.length + 1, domIndex: idx, label, type: 'checkbox', options });
      return;
    }

    // Dropdown (select)
    const dropdown = item.querySelector('[role="listbox"], .quantumWizMenuPaperselectEl');
    if (dropdown) {
      const opts = Array.from(item.querySelectorAll('[role="option"]')).map(o => o.textContent.trim()).filter(Boolean);
      fields.push({ index: fields.length + 1, domIndex: idx, label, type: 'dropdown', options: opts });
      return;
    }
  });

  return fields;
}

// ── Apply AI mappings to the form ─────────────────────
function applyMappings(mappings, highlight) {
  if (!mappings || !mappings.length) return 0;

  // Build a fresh list of question items
  const items = document.querySelectorAll('[role="listitem"]');
  const fieldBlocks = [];

  items.forEach((item, idx) => {
    const labelEl = item.querySelector('[data-params], .freebirdFormviewerComponentsQuestionBaseTitle, .M7eMe');
    const label = (labelEl?.textContent || '').trim();
    if (label) fieldBlocks.push({ item, label });
  });

  let filledCount = 0;

  mappings.forEach(({ index, value }) => {
    if (!value || value === '') return;
    const block = fieldBlocks[index - 1];
    if (!block) return;

    const { item } = block;
    const filled = fillBlock(item, value, highlight);
    if (filled) filledCount++;
  });

  return filledCount;
}

// ── Fill a single question block ──────────────────────
function fillBlock(item, value, highlight) {
  // Text / email / tel / url / number
  const textInput = item.querySelector('input[type="text"], input[type="email"], input[type="tel"], input[type="url"], input[type="number"]');
  if (textInput) {
    setNativeValue(textInput, value);
    if (highlight) glowField(textInput);
    return true;
  }

  // Textarea
  const textarea = item.querySelector('textarea');
  if (textarea) {
    setNativeValue(textarea, value);
    if (highlight) glowField(textarea);
    return true;
  }

  // Radio
  const radios = item.querySelectorAll('[role="radio"]');
  if (radios.length > 0) {
    const targetVal = value.toLowerCase().trim();
    let matched = false;
    radios.forEach(r => {
      const txt = (r.getAttribute('data-value') || r.querySelector('.ulDsOb, .Od2TWd')?.textContent || '').trim().toLowerCase();
      if (!matched && (txt === targetVal || txt.includes(targetVal) || targetVal.includes(txt))) {
        r.click();
        matched = true;
        if (highlight) glowField(r);
      }
    });
    return matched;
  }

  // Checkbox (value is comma-separated list)
  const checkboxes = item.querySelectorAll('[role="checkbox"]');
  if (checkboxes.length > 0) {
    const targets = value.split(',').map(v => v.trim().toLowerCase());
    let anyChecked = false;
    checkboxes.forEach(c => {
      const txt = (c.getAttribute('data-value') || c.querySelector('.ulDsOb, .Od2TWd')?.textContent || '').trim().toLowerCase();
      const shouldCheck = targets.some(t => txt === t || txt.includes(t) || t.includes(txt));
      if (shouldCheck && c.getAttribute('aria-checked') !== 'true') {
        c.click();
        anyChecked = true;
        if (highlight) glowField(c);
      }
    });
    return anyChecked;
  }

  // Dropdown
  const dropdownBtn = item.querySelector('[role="listbox"], .quantumWizMenuPaperselectEl');
  if (dropdownBtn) {
    dropdownBtn.click();
    setTimeout(() => {
      const options = document.querySelectorAll('[role="option"]');
      const targetVal = value.toLowerCase().trim();
      options.forEach(opt => {
        const txt = opt.textContent.trim().toLowerCase();
        if (txt === targetVal || txt.includes(targetVal) || targetVal.includes(txt)) {
          opt.click();
          if (highlight) glowField(dropdownBtn);
        }
      });
    }, 300);
    return true;
  }

  return false;
}

// ── React/Angular compatible value setter ─────────────
function setNativeValue(el, value) {
  const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
    el.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype,
    'value'
  )?.set;

  if (nativeInputValueSetter) {
    nativeInputValueSetter.call(el, value);
  } else {
    el.value = value;
  }

  el.dispatchEvent(new Event('input',  { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}

// ── Highlight glow effect ─────────────────────────────
function glowField(el) {
  el.style.transition = 'box-shadow 0.3s';
  el.style.boxShadow  = '0 0 0 3px rgba(108, 92, 231, 0.4)';
  setTimeout(() => { el.style.boxShadow = ''; }, 3000);
}

// ── Clear all fields ──────────────────────────────────
function clearAllFields() {
  document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], textarea').forEach(el => {
    setNativeValue(el, '');
    el.style.boxShadow = '';
  });
  document.querySelectorAll('[role="radio"][aria-checked="true"], [role="checkbox"][aria-checked="true"]').forEach(el => {
    el.click();
  });
}

// ── Auto-fill on load (if setting enabled) ────────────
chrome.storage.local.get(['settings', 'profile'], ({ settings, profile }) => {
  if (settings?.autofill && profile?.name) {
    // Small delay to ensure form is rendered
    setTimeout(() => {
      chrome.runtime.sendMessage({ action: 'TRIGGER_AUTOFILL' });
    }, 1500);
  }
});
