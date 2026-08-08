# MailMind AI — Intelligent Email Assistant 🤖✉️

An AI-powered email management web application that helps professionals and students manage their inbox more efficiently through intelligent email analysis.

![Built with](https://img.shields.io/badge/Built%20With-HTML%20%7C%20CSS%20%7C%20JavaScript-blue)
![AI](https://img.shields.io/badge/AI-Google%20Gemini-orange)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### Core Features
| Feature | Description |
|---------|-------------|
| 📧 **Email Summarization** | AI generates concise 2-3 sentence summaries of lengthy emails |
| 🤖 **Smart Reply Generation** | 3 reply suggestions in different tones (Professional, Friendly, Brief) |
| 🚨 **Priority Detection** | Automatic HIGH/MEDIUM/LOW priority assignment with reasoning |
| ✅ **Task & Deadline Extraction** | Identifies action items, deadlines, and urgent tasks |
| 🛡️ **Spam/Phishing Detection** | Scores emails 0-100 for spam risk with specific red flags |

### Bonus Features
| Feature | Description |
|---------|-------------|
| 🌐 **Multi-language Support** | Auto-detects email language and responds accordingly |
| 💬 **Sentiment Analysis** | Analyzes emotional tone (Positive/Negative/Urgent/Formal/Friendly) |
| 📅 **Meeting & Event Extraction** | Detects calendar events, dates, times, and locations |
| 🔊 **Voice Summary** | Text-to-speech reads AI summaries aloud (Web Speech API) |
| 📋 **One-click Reply Copy** | Copy generated replies to clipboard instantly |
| ⏰ **Follow-up Reminders** | Extracted deadlines highlighted as urgent alerts |

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- A **Google Gemini API key** (free tier) — [Get one here](https://aistudio.google.com/apikey)

### Running the App

1. **Clone or download** this repository
2. **Start a local server** (required for ES modules):
   ```bash
   # Using Python
   python -m http.server 8000

   # Or using Node.js
   npx serve .

   # Or using VS Code Live Server extension
   ```
3. **Open** `http://localhost:8000` in your browser
4. **Enter your Gemini API key** when prompted (stored locally in your browser)
5. **Click any email** → Click **"Analyze with AI"** to see the magic! ✨

### Demo Emails
The app comes with **8 realistic sample emails** pre-loaded:
- 🚨 Urgent project deadline
- 📅 Meeting invitation with Zoom link
- ⚠️ Phishing attempt (fake bank alert)
- 📰 Tech newsletter digest
- 💼 Client product feedback
- 📋 HR policy announcement
- 🎰 Lottery scam
- 🏔️ Personal trip planning

## 🏗️ Architecture

```
hackathon/
├── index.html          → Main HTML shell (3-column layout)
├── css/
│   ├── index.css       → Design system (tokens, reset, utilities)
│   ├── sidebar.css     → Sidebar navigation
│   ├── inbox.css       → Email list panel
│   ├── detail.css      → Email detail & AI analysis
│   └── modal.css       → API key modal & toasts
├── js/
│   ├── app.js          → Main controller & state management
│   ├── gemini.js       → Gemini API client & prompt engineering
│   ├── emails.js       → 8 sample demo emails
│   ├── ui.js           → DOM rendering & interactions
│   └── utils.js        → Helper utilities
└── README.md           → This file
```

### Tech Stack
- **Frontend**: Vanilla HTML5, CSS3, ES6+ JavaScript
- **AI Engine**: Google Gemini 2.0 Flash API
- **Voice**: Web Speech Synthesis API
- **Design**: Custom glassmorphism dark theme
- **No frameworks or build tools required**

## 🎨 Design

- **Dark glassmorphism** theme with frosted glass panels
- **Violet-to-cyan** gradient accents
- **Micro-animations** for smooth interactions
- **Responsive** layout for desktop and tablet
- **Inter** font from Google Fonts

## 🧠 Prompt Engineering

The AI analysis uses carefully crafted prompts with:
- **Structured JSON output** for consistent parsing
- **System instructions** establishing expert email analyst role
- **Temperature 0.3** for deterministic, reliable analysis
- **Single consolidated API call** for efficient token usage
- **Explicit JSON schema** in prompts to prevent hallucination

## 📄 License

MIT License — built for the hackathon challenge.
