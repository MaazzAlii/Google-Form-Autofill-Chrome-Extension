// ══════════════════════════════════════════════════════
//  InternFill — popup.js
// ══════════════════════════════════════════════════════

const $ = id => document.getElementById(id);

// ── Tab switching ──────────────────────────────────────
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    $(`tab-${tab.dataset.tab}`).classList.add('active');
  });
});

// ── Skills tag input ───────────────────────────────────
let skills = [];

function renderSkills() {
  const container = $('skillsContainer');
  container.querySelectorAll('.skill-tag').forEach(t => t.remove());
  skills.forEach((skill, i) => {
    const tag = document.createElement('div');
    tag.className = 'skill-tag';
    tag.innerHTML = `${skill} <button data-i="${i}">×</button>`;
    tag.querySelector('button').addEventListener('click', e => {
      skills.splice(parseInt(e.target.dataset.i), 1);
      renderSkills();
    });
    container.insertBefore(tag, $('skillsInput'));
  });
}

$('skillsInput').addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault();
    const val = e.target.value.trim().replace(/,$/, '');
    if (val && !skills.includes(val)) { skills.push(val); renderSkills(); }
    e.target.value = '';
  }
  if (e.key === 'Backspace' && e.target.value === '' && skills.length) {
    skills.pop(); renderSkills();
  }
});

$('skillsContainer').addEventListener('click', () => $('skillsInput').focus());

// ── Summary char counter ───────────────────────────────
$('p-summary').addEventListener('input', function () {
  $('summaryCount').textContent = `${this.value.length} / 5000`;
  if (this.value.length > 5000) this.value = this.value.slice(0, 5000);
});

// ── API provider toggle ────────────────────────────────
document.querySelectorAll('.api-option').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.api-option').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
    $('mistral-key-group').style.display = opt.dataset.api === 'mistral' ? '' : 'none';
    $('claude-key-group').style.display  = opt.dataset.api === 'claude'  ? '' : 'none';
  });
});

// ── Toast ──────────────────────────────────────────────
function showToast(msg = '✓ Saved!') {
  const t = $('saveToast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

// ── Load saved data ────────────────────────────────────
chrome.storage.local.get(['profile', 'settings'], ({ profile, settings }) => {
  if (profile) {
    $('p-name').value       = profile.name       || '';
    $('p-email').value      = profile.email      || '';
    $('p-phone').value      = profile.phone      || '';
    $('p-university').value = profile.university || '';
    $('p-degree').value     = profile.degree     || '';
    $('p-gpa').value        = profile.gpa        || '';
    $('p-gradyear').value   = profile.gradyear   || '';
    $('p-field').value      = profile.field      || '';
    $('p-field-custom').value = profile.fieldCustom || '';
    $('p-cv').value         = profile.cv         || '';
    $('p-linkedin').value   = profile.linkedin   || '';
    $('p-github').value     = profile.github     || '';
    $('p-portfolio').value  = profile.portfolio  || '';
    $('p-summary').value    = profile.summary    || '';
    $('summaryCount').textContent = `${(profile.summary || '').length} / 5000`;
    skills = profile.skills || [];
    renderSkills();
  }

  if (settings) {
    $('s-mistral-key').value = settings.mistralKey || '';
    $('s-claude-key').value  = settings.claudeKey  || '';
    $('s-autofill').checked  = settings.autofill   || false;
    $('s-showlog').checked   = settings.showLog    !== false;
    $('s-aianswers').checked = settings.aiAnswers  !== false;
    $('s-highlight').checked = settings.highlight  !== false;
    const provider = settings.provider || 'mistral';
    document.querySelectorAll('.api-option').forEach(o => {
      o.classList.toggle('selected', o.dataset.api === provider);
    });
    $('mistral-key-group').style.display = provider === 'mistral' ? '' : 'none';
    $('claude-key-group').style.display  = provider === 'claude'  ? '' : 'none';
  }
});

// ── Save profile ───────────────────────────────────────
$('saveProfileBtn').addEventListener('click', () => {
  const profile = {
    name:        $('p-name').value.trim(),
    email:       $('p-email').value.trim(),
    phone:       $('p-phone').value.trim(),
    university:  $('p-university').value.trim(),
    degree:      $('p-degree').value.trim(),
    gpa:         $('p-gpa').value.trim(),
    gradyear:    $('p-gradyear').value.trim(),
    field:       $('p-field').value,
    fieldCustom: $('p-field-custom').value.trim(),
    cv:          $('p-cv').value.trim(),
    linkedin:    $('p-linkedin').value.trim(),
    github:      $('p-github').value.trim(),
    portfolio:   $('p-portfolio').value.trim(),
    summary:     $('p-summary').value.trim(),
    skills,
  };
  chrome.storage.local.set({ profile }, () => showToast('✓ Profile saved!'));
});

// ── Clear profile ──────────────────────────────────────
$('clearProfileBtn').addEventListener('click', () => {
  if (!confirm('Clear all profile data?')) return;
  chrome.storage.local.remove('profile', () => {
    ['p-name','p-email','p-phone','p-university','p-degree','p-gpa',
     'p-gradyear','p-cv','p-linkedin','p-github','p-portfolio','p-summary'].forEach(id => {
      $(id).value = '';
    });
    $('p-field').value = '';
    $('p-field-custom').value = '';
    skills = [];
    renderSkills();
    showToast('✓ Profile cleared');
  });
});

// ── Save settings ──────────────────────────────────────
$('saveSettingsBtn').addEventListener('click', () => {
  const provider = document.querySelector('.api-option.selected')?.dataset.api || 'mistral';
  const settings = {
    provider,
    mistralKey: $('s-mistral-key').value.trim(),
    claudeKey:  $('s-claude-key').value.trim(),
    autofill:   $('s-autofill').checked,
    showLog:    $('s-showlog').checked,
    aiAnswers:  $('s-aianswers').checked,
    highlight:  $('s-highlight').checked,
  };
  chrome.storage.local.set({ settings }, () => showToast('✓ Settings saved!'));
});

// ── Check page status ──────────────────────────────────
function checkPageStatus() {
  chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
    const tab = tabs[0];
    const url = tab?.url || '';
    const dot  = $('statusDot');
    const text = $('statusText');
    const bar  = document.querySelector('.status-bar');

    if (url.includes('docs.google.com/forms') || url.includes('forms.gle')) {
      dot.className  = 'status-dot green';
      text.textContent = '✓ Google Form detected — ready to fill!';
      bar.className  = 'status-bar success';
      $('fillBtn').disabled = false;
    } else {
      dot.className  = 'status-dot orange';
      text.textContent = 'Navigate to a Google Form to use AutoFill';
      bar.className  = 'status-bar warning';
      $('fillBtn').disabled = true;
    }
  });
}
checkPageStatus();
$('refreshBtn').addEventListener('click', checkPageStatus);

// ── Log box helpers ────────────────────────────────────
function log(msg, type = 'info') {
  const box = $('logBox');
  box.style.display = 'block';
  const line = document.createElement('div');
  line.className = `log-${type}`;
  line.textContent = `› ${msg}`;
  box.appendChild(line);
  box.scrollTop = box.scrollHeight;
}

function setProgress(pct) {
  $('progressBar').style.display = 'block';
  $('progressFill').style.width = `${pct}%`;
}

// ── Auto-Fill button ───────────────────────────────────
$('fillBtn').addEventListener('click', async () => {
  const { profile, settings } = await new Promise(res =>
    chrome.storage.local.get(['profile', 'settings'], res)
  );

  if (!profile || !profile.name) {
    showToast('⚠️ Please fill in your profile first!');
    document.querySelector('[data-tab="profile"]').click();
    return;
  }

  const provider = settings?.provider || 'mistral';
  const apiKey   = provider === 'mistral' ? settings?.mistralKey : settings?.claudeKey;

  if (!apiKey) {
    showToast(`⚠️ Add your ${provider === 'mistral' ? 'Mistral' : 'Claude'} API key in Settings`);
    document.querySelector('[data-tab="settings"]').click();
    return;
  }

  // Reset UI
  $('logBox').innerHTML = '';
  $('logBox').style.display = settings?.showLog !== false ? 'block' : 'none';
  setProgress(5);
  $('fillBtn').disabled = true;
  $('fillBtn').textContent = '⏳ Filling...';

  log('Reading form fields...', 'info');

  chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
    chrome.tabs.sendMessage(tabs[0].id, {
      action: 'GET_FORM_FIELDS'
    }, async response => {
      if (!response || !response.fields) {
        log('Could not read form. Try refreshing the page.', 'warn');
        resetFillBtn();
        return;
      }

      const fields = response.fields;
      log(`Found ${fields.length} field(s)`, 'ok');
      setProgress(20);

      try {
        const mappings = await getAIMappings(fields, profile, settings, apiKey, provider);
        setProgress(70);
        log('AI mapped all fields — applying...', 'ok');

        chrome.tabs.sendMessage(tabs[0].id, {
          action: 'APPLY_FILL',
          mappings,
          highlight: settings?.highlight !== false
        }, result => {
          setProgress(100);
          const filled = result?.filled || 0;
          log(`Done! Filled ${filled} field(s) ✓`, 'ok');
          showToast(`✓ Filled ${filled} fields!`);
          resetFillBtn();
        });

      } catch (err) {
        log(`AI error: ${err.message}`, 'warn');
        showToast('⚠️ AI error — check API key');
        resetFillBtn();
      }
    });
  });
});

function resetFillBtn() {
  $('fillBtn').disabled = false;
  $('fillBtn').innerHTML = '<span>⚡</span> Auto-Fill This Form';
}

// ── Clear button ───────────────────────────────────────
$('clearBtn').addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
    chrome.tabs.sendMessage(tabs[0].id, { action: 'CLEAR_FIELDS' }, () => {
      showToast('✓ Fields cleared');
    });
  });
});

// ── AI Mapping ─────────────────────────────────────────
async function getAIMappings(fields, profile, settings, apiKey, provider) {
  const fieldLabel = f => {
    let parts = [`Label: "${f.label}"`];
    if (f.type) parts.push(`Type: ${f.type}`);
    if (f.options && f.options.length) parts.push(`Options: [${f.options.join(' | ')}]`);
    return parts.join(', ');
  };

  const fieldList = fields.map((f, i) => `${i + 1}. ${fieldLabel(f)}`).join('\n');
  const effectiveField = profile.fieldCustom || profile.field || 'Not specified';
  const skillsList = (profile.skills || []).join(', ') || 'Not specified';

  const systemPrompt = `You are an expert internship application assistant. Given a user's detailed profile/bio and a list of form fields, return ONLY a valid JSON array of objects. Each object must have:
- "index": the 1-based field number (integer)
- "value": the best answer string for that field

Rules:
- For dropdown/radio fields, pick the closest matching option from the provided list — use the EXACT option text
- For checkboxes, return a comma-separated list of option texts to check
- For open-ended questions (why do you want this, tell us about yourself, motivation, goals, strengths, relevant experience, projects, achievements, career goals, why this company, etc.) — write a DETAILED personalized 3-5 sentence answer using facts, projects, and experiences from the user's full bio. Make it sound natural, specific, and genuine — not generic. Reference real details from their bio.
- For short factual fields (name, email, phone, university, GPA, year, links) fill directly from profile data
- For unknown or irrelevant fields use an empty string ""
- Never invent facts not present in the profile
- Return ONLY the JSON array, no explanation, no markdown, no backticks`;

  const userPrompt = `My profile:
Name: ${profile.name}
Email: ${profile.email}
Phone: ${profile.phone}
University: ${profile.university}
Degree: ${profile.degree}
GPA: ${profile.gpa}
Graduation Year: ${profile.gradyear}
Field / Specialization: ${effectiveField}
Skills: ${skillsList}
CV Link: ${profile.cv}
LinkedIn: ${profile.linkedin}
GitHub: ${profile.github}
Portfolio: ${profile.portfolio}
Summary: ${profile.summary}

Form fields to fill:
${fieldList}

Return a JSON array with the answer for each field.`;

  let responseText;

  if (provider === 'mistral') {
    const res = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'mistral-large-latest',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user',   content: userPrompt }
        ],
        temperature: 0.2,
        max_tokens: 3000
      })
    });
    if (!res.ok) throw new Error(`Mistral API ${res.status}: ${await res.text()}`);
    const data = await res.json();
    responseText = data.choices?.[0]?.message?.content || '';

  } else {
    // Claude
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 3000,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }]
      })
    });
    if (!res.ok) throw new Error(`Claude API ${res.status}: ${await res.text()}`);
    const data = await res.json();
    responseText = data.content?.[0]?.text || '';
  }

  // Parse JSON
  const cleaned = responseText.replace(/```json|```/g, '').trim();
  return JSON.parse(cleaned);
}
