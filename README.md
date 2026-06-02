# 🤖 InternFill — AI Chrome Extension to Auto Fill Google Forms for Internships

> **Stop wasting hours copy-pasting your name, email, university, and motivation answers into every internship application form. InternFill uses AI to read any Google Form and fill every field automatically — in seconds.**

[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=googlechrome&logoColor=white)](https://github.com/yourusername/internfill-ai-google-form-autofill)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-green)](https://developer.chrome.com/docs/extensions/mv3/)
[![AI Powered](https://img.shields.io/badge/AI-Mistral%20%7C%20Claude-purple)](https://mistral.ai)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 🔍 The Problem

Every student applying for internships knows this pain:

- You open an internship Google Form
- It asks: *"Tell us about yourself"*, *"Why do you want this internship?"*, *"What are your relevant skills?"*
- You copy-paste from the last form
- You manually select your university from a dropdown. Again.
- You type your email. Again. Your phone number. Again.
- You spend 20 minutes on a form that should take 2.

**If you apply to 10–50 internships, you're wasting days just filling forms — not even writing applications.**

---

## ✅ The Solution

**InternFill** is a free, open-source Chrome Extension that:

1. **Saves your profile once** — name, email, phone, university, GPA, degree, field, skills, CV link, LinkedIn, GitHub, and a detailed personal bio
2. **Reads any Google Form** — scans every question: text fields, dropdowns, radio buttons, checkboxes, long-answer questions
3. **Uses AI to match and fill** — Mistral AI or Claude picks the right answer for every field automatically
4. **Generates custom answers** — for open-ended questions like *"Why do you want to join?"*, the AI writes a genuine, detailed answer using your personal bio — not a generic template

---

## ✨ Features

| Feature | Description |
|---|---|
| ⚡ One-click auto-fill | Fill an entire Google Form in under 5 seconds |
| 🧠 AI-powered field matching | Mistral AI or Claude selects the best answer for dropdowns, radios, checkboxes |
| ✍️ AI answer generation | Open-ended questions answered using your 5000-char personal bio |
| 🎯 Smart field detection | Detects text inputs, textareas, dropdowns, radio buttons, checkboxes |
| 💜 Field highlight effect | Purple glow shows which fields were auto-filled |
| 🔁 Choose your AI | Switch between Mistral AI and Claude Anthropic in Settings |
| 🔒 100% local storage | Your profile and API keys stay in your browser — never on any server |
| 🗑️ Clear & retry | Instantly clear all filled fields and try again |
| 📋 Fill log | Real-time log shows exactly what the AI is doing |

---

## 🖼️ Screenshots

### Popup — Fill Tab
> The main screen when you open the extension on a Google Form. Shows green "Form detected" status and the one-click fill button.

```
┌─────────────────────────────────┐
│ 🤖 InternFill  AI-powered fill  │
├──────────┬──────────┬───────────┤
│ 🪄 Fill  │ 👤 Profile│ ⚙️ Settings│
├─────────────────────────────────┤
│ ✅ Google Form detected!        │
│                                 │
│ ✨ Click below — AI will read   │
│    every question and fill the  │
│    best answer from your profile│
│                                 │
│  [  ⚡ Auto-Fill This Form  ]   │
│  [  🗑️ Clear Filled Fields   ]  │
└─────────────────────────────────┘
```

### Profile Tab
> Where you save your info once. AI bio field supports up to 5000 characters.

```
┌─────────────────────────────────┐
│ Personal Info                   │
│ Name: Ahmad Khan                │
│ Email: ahmad@email.com          │
│                                 │
│ Education                       │
│ University: NUST, Islamabad     │
│ GPA: 3.8 / 4.0  Grad: 2026     │
│                                 │
│ Skills: [Python] [TensorFlow]   │
│         [C++] [React] +         │
│                                 │
│ Links: CV | LinkedIn | GitHub   │
│                                 │
│ Bio (5000 chars) ▼              │
│ ┌─────────────────────────────┐ │
│ │ I am a final-year CS student│ │
│ │ at NUST with a passion for  │ │
│ │ AI/ML systems...            │ │
│ └─────────────────────────────┘ │
│  [  💾 Save Profile  ]          │
└─────────────────────────────────┘
```

### Settings Tab
> API key input and behavior toggles.

```
┌─────────────────────────────────┐
│ AI Provider                     │
│ [🟠 Mistral AI] [🟣 Claude]     │
│                                 │
│ Mistral API Key: ••••••••       │
│                                 │
│ Behavior                        │
│ Auto-fill on load       [OFF]   │
│ Show fill log           [ON]    │
│ AI-generated answers    [ON]    │
│ Highlight filled fields [ON]    │
│                                 │
│  [  💾 Save Settings  ]         │
└─────────────────────────────────┘
```

---

## 🚀 Installation

### Option A — Load Unpacked (Free, Recommended)

1. **Download this repo** → click the green `Code` button → `Download ZIP`
2. **Unzip** the folder anywhere on your computer
3. Open Chrome → go to `chrome://extensions/`
4. Enable **Developer Mode** (toggle in the top-right corner)
5. Click **"Load unpacked"**
6. Select the unzipped `internfill-ai-google-form-autofill` folder
7. Pin the 🤖 extension icon to your Chrome toolbar

> ✅ Works on Chrome, Brave, Edge, and any Chromium-based browser

---

## ⚙️ Setup

### Step 1 — Get a Free API Key

**Mistral AI (recommended — free tier available)**
1. Go to [console.mistral.ai](https://console.mistral.ai)
2. Sign up for free
3. Go to **API Keys** → create a new key
4. Copy the key

**Claude by Anthropic (alternative)**
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up and add credits
3. Go to **API Keys** → create a new key

### Step 2 — Add Key to Extension
- Open InternFill → **⚙️ Settings**
- Select your provider (Mistral or Claude)
- Paste your API key
- Click **Save Settings**

### Step 3 — Fill Your Profile
- Open InternFill → **👤 Profile**
- Fill in every field you can
- **Bio / Personal Summary** is the most important field — write as much as possible (up to 5000 characters)
  - Include your projects, achievements, career goals, why you're interested in your field, what makes you different
  - The more you write, the better the AI answers open-ended questions like *"Why do you want this internship?"*
- Click **Save Profile**

---

## 🎯 How to Use

1. Open any **Google Form** (internship application, scholarship, program, etc.)
2. Click the 🤖 **InternFill** icon in Chrome toolbar
3. See the green **"✓ Google Form detected"** status
4. Click **⚡ Auto-Fill This Form**
5. Watch the log as the AI fills every field
6. Review the filled form, make any small edits, and submit!

---

## 🧠 How the AI Fills Each Field Type

| Field Type | What the AI does |
|---|---|
| **Name / Email / Phone** | Fills directly from your profile |
| **University / Degree / GPA** | Fills directly from your profile |
| **Dropdown** | Reads all options, picks the closest match to your field/background |
| **Radio buttons** | Selects the most relevant option using AI reasoning |
| **Checkboxes** | Checks all options that match your skills or interests |
| **"Tell us about yourself"** | Writes a personalized 3–5 sentence answer from your bio |
| **"Why do you want this internship?"** | Generates a genuine, specific answer from your bio |
| **"What are your goals?"** | Draws from your career goals in your bio |
| **"What are your relevant skills?"** | Pulls from your skills list + bio |
| **CV / Portfolio / GitHub links** | Pastes your saved links directly |

---

## 💡 Tips for Best Results

### Write a Detailed Bio
The bio field (5000 characters) is the heart of InternFill. Treat it like a master document about yourself. Include:

```
- Your degree and university
- Your main technical skills and tools
- 2–3 projects you've built (name, what it does, tech used)
- Internship or work experience (if any)
- Why you're interested in AI / your field
- Your career goals (short-term and long-term)
- Any achievements, competitions, or certifications
- Soft skills (leadership, teamwork, problem-solving examples)
- Why you enjoy what you study
```

**Example:**
> *"I am a final-year Computer Science student at NUST Islamabad, specializing in Artificial Intelligence and Machine Learning. I have built a real-time face recognition attendance system using OpenCV and Python that is now used by 3 departments at my university. I also developed an NLP-based chatbot for a local e-commerce startup during a freelance project, achieving 87% intent accuracy. I have strong skills in Python, TensorFlow, PyTorch, and React. I am passionate about applying AI to solve real-world problems in Pakistan's tech sector. My goal is to join a company where I can contribute to AI product development while continuing to grow as an ML engineer. I am a quick learner, have led a 5-person FYP team, and regularly contribute to open source on GitHub."*

With a bio like this, the AI can answer almost any open-ended question convincingly.

---

## 🔒 Privacy & Security

- **Your data never leaves your browser** — profile data is stored in `chrome.storage.local`
- **API keys are stored locally** — only used to call the AI API directly from your browser
- **Only field labels are sent to AI** — the actual form content (URLs, company names) is not sent
- **No backend, no database, no tracking** — this is a purely client-side extension
- **Open source** — you can read every line of code

---

## 🗂️ File Structure

```
internfill-ai-google-form-autofill/
├── manifest.json       Chrome Extension config (Manifest V3)
├── popup.html          Extension popup UI
├── popup.js            Popup logic, profile/settings management, AI API calls
├── content.js          Injected into Google Forms — reads & fills fields
├── background.js       Service worker (Manifest V3 requirement)
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

---

## 🛠️ Tech Stack

- **Manifest V3** Chrome Extension API
- **Vanilla JS** — no build tools, no dependencies, runs as-is
- **Mistral AI API** (`mistral-large-latest`) — primary AI provider
- **Anthropic Claude API** (`claude-haiku`) — alternative AI provider
- **Chrome Storage API** — local profile and settings persistence

---

## ❓ FAQ

**Does it work on all Google Forms?**
Yes — it works on any form at `docs.google.com/forms/`. It reads the form structure dynamically, so it works on forms it has never seen before.

**Will it work for scholarship forms, event registrations, etc.?**
Yes. It works on any Google Form, not just internship applications.

**What if the AI picks the wrong dropdown option?**
Review the form after auto-fill and fix anything incorrect. The AI is usually accurate but not perfect — always review before submitting.

**Is my API key safe?**
Yes. It's stored in Chrome's local storage on your device only. It's sent directly to Mistral/Anthropic's API — InternFill has no server.

**Can I use this without an API key?**
No — the AI matching requires an API call. Mistral AI has a generous free tier.

**Does it auto-submit the form?**
No. InternFill fills the form but never submits it. You always review and submit manually.

---

## 🤝 Contributing

Pull requests are welcome! Ideas for improvement:

- [ ] Support for Typeform, JotForm, Microsoft Forms
- [ ] Multiple profiles (apply as different personas)
- [ ] Form history — remember which forms you've filled
- [ ] Chrome Web Store publication
- [ ] Firefox extension support

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

## ⭐ If this saved you time, give it a star!

> Built for students tired of copy-pasting their bio into every single internship form.
