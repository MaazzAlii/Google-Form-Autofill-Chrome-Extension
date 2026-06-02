# 🤖 InternFill — AI-Powered Google Form AutoFill

A Chrome Extension that automatically fills internship Google Forms using your saved profile and AI (Mistral or Claude).

---

## 📦 How to Install (Chrome)

1. **Download / unzip** this folder somewhere on your computer
2. Open Chrome and go to: `chrome://extensions/`
3. Turn ON **Developer Mode** (toggle in top-right corner)
4. Click **"Load unpacked"**
5. Select this folder (`form-autofill-extension`)
6. The 🤖 InternFill icon will appear in your Chrome toolbar

---

## ⚙️ Setup (First Time)

### Step 1 — Add your AI API Key
- Click the extension icon → go to **⚙️ Settings**
- Choose **Mistral AI** or **Claude (Anthropic)**
- Paste your API key
- Click **Save Settings**

> **Get Mistral API key:** https://console.mistral.ai/
> **Get Claude API key:** https://console.anthropic.com/

### Step 2 — Fill in your Profile
- Click the extension icon → go to **👤 Profile**
- Fill in all your details:
  - Name, Email, Phone
  - University, Degree, GPA, Graduation Year
  - Field / Specialization (e.g. "AI / ML Engineer")
  - Skills (press Enter after each)
  - CV Link, LinkedIn, GitHub
  - Personal Summary (important! used for open-ended questions)
- Click **Save Profile**

---

## 🪄 How to Use

1. Open any **Google Form** for an internship application
2. Click the 🤖 InternFill icon in your toolbar
3. You'll see **"✓ Google Form detected"** in green
4. Click **⚡ Auto-Fill This Form**
5. Watch the AI fill everything in!

---

## 🧠 What the AI Does

| Field Type       | What happens                                      |
|-----------------|---------------------------------------------------|
| Text / Email    | Fills from your profile directly                  |
| Dropdowns       | AI picks the closest matching option              |
| Radio buttons   | AI selects the most relevant choice               |
| Checkboxes      | AI checks all relevant options                    |
| Open questions  | AI writes a 2–3 sentence answer from your summary |

---

## 📝 Tips for Best Results

- **Write a detailed Personal Summary** — this is what the AI uses for questions like *"Why do you want this internship?"* or *"Tell us about yourself"*
- Include your goals, interests, and what makes you stand out
- List all your skills — the AI uses them for skill-related fields
- Keep your CV link and LinkedIn/GitHub updated

---

## 🔒 Privacy

- All your profile data is stored **locally** in your browser (Chrome storage)
- API keys are stored locally — never sent anywhere except directly to the AI API
- Only form field labels are sent to the AI (not the full page)

---

## 🗂 File Structure

```
form-autofill-extension/
├── manifest.json      — Extension config
├── popup.html         — Extension popup UI
├── popup.js           — Popup logic + AI API calls
├── content.js         — Runs on Google Forms, reads & fills fields
├── background.js      — Service worker
└── icons/             — Extension icons
```
