/* ============================================================
   App Controller — State Management & Orchestration
   ============================================================ */

import sampleEmails from './emails.js';
import {
  analyzeEmail,
  generateReplies,
  generateDraftFromPrompt,
  polishQuickReply,
  getApiKey,
  setApiKey,
  validateApiKey
} from './gemini.js';

import {
  renderSidebar,
  renderInboxList,
  renderDetailWelcome,
  renderEmailDetail,
  renderTaskManager,
  updateInboxHeader,
  showApiKeyModal,
  showComposerModal,
  showToast,
  initTabs,
} from './ui.js';

import { debounce, uid } from './utils.js';

// ============================================================
// Application State
// ============================================================

const state = {
  emails: [...sampleEmails],
  activeCategory: 'all',
  activeEmailId: null,
  searchQuery: '',
  analysisCache: {},   // emailId -> analysis result
  repliesCache: {},    // emailId -> replies result
  isAnalyzing: false,
};

// ============================================================
// Initialization
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  init();
});

function init() {
  // Pre-fill analysisCache with pre-computed demo analyses for instant demo mode!
  state.emails.forEach(e => {
    if (e.demoAnalysis) state.analysisCache[e.id] = e.demoAnalysis;
    if (e.demoReplies) state.repliesCache[e.id] = e.demoReplies;
  });

  // Check for API key on launch
  if (!getApiKey()) {
    showApiKeyModal(handleApiKeySubmit);
  }

  // Initial render
  render();

  // Bind search input
  const searchInput = document.getElementById('inbox-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', debounce((e) => {
      state.searchQuery = e.target.value.toLowerCase();
      render();
    }, 200));
  }

  // Bind settings button
  const settingsBtn = document.getElementById('settings-btn');
  if (settingsBtn) {
    settingsBtn.addEventListener('click', () => {
      showApiKeyModal(handleApiKeySubmit);
    });
  }

  // Bind compose button
  const composeBtn = document.getElementById('compose-btn');
  if (composeBtn) {
    composeBtn.addEventListener('click', () => {
      showComposerModal(handleComposerGenerate, handleSaveComposerDraft);
    });
  }

  // Init tab switching
  initTabs();

  console.log('✨ MailMind AI initialized with instant demo mode');
}

// ============================================================
// API Key Handling
// ============================================================

async function handleApiKeySubmit(key) {
  setApiKey(key);
  showToast('info', 'Validating API key...', 'Connecting to Gemini AI...');

  const valid = await validateApiKey();
  if (valid) {
    showToast('success', 'API key validated!', 'Connected to Gemini AI successfully');
  } else {
    showToast('warning', 'Could not validate key', 'Saved key, but live API calls might fail if key is invalid.');
  }
}

// ============================================================
// Filtering
// ============================================================

function getFilteredEmails() {
  let filtered = [...state.emails];

  switch (state.activeCategory) {
    case 'inbox':
      filtered = filtered.filter(e => e.category !== 'spam');
      break;
    case 'important':
      filtered = filtered.filter(e => e.category === 'important');
      break;
    case 'spam':
      filtered = filtered.filter(e => e.category === 'spam');
      break;
    case 'tasks':
      filtered = filtered.filter(e => {
        const a = state.analysisCache[e.id] || e.demoAnalysis;
        return a && a.tasks && a.tasks.length > 0;
      });
      break;
    // 'all' shows all emails
  }

  if (state.searchQuery) {
    filtered = filtered.filter(e =>
      e.from.name.toLowerCase().includes(state.searchQuery) ||
      e.from.email.toLowerCase().includes(state.searchQuery) ||
      e.subject.toLowerCase().includes(state.searchQuery) ||
      e.body.toLowerCase().includes(state.searchQuery)
    );
  }

  return filtered;
}

// ============================================================
// Render Orchestration
// ============================================================

function render() {
  const filtered = getFilteredEmails();

  // 1. Sidebar
  renderSidebar(state.emails, state.analysisCache, state.activeCategory, handleCategoryClick);

  // 2. Inbox list & header
  renderInboxList(filtered, state.activeEmailId, handleEmailClick);
  updateInboxHeader(filtered.length, state.activeCategory);

  // 3. Detail panel or Task Manager
  if (state.activeCategory === 'tasks') {
    renderTaskManager(state.emails, state.analysisCache, (emailId) => {
      state.activeCategory = 'all';
      state.activeEmailId = emailId;
      render();
    });
  } else if (state.activeEmailId) {
    const email = state.emails.find(e => e.id === state.activeEmailId);
    if (email) {
      const analysis = state.analysisCache[email.id] || email.demoAnalysis || null;
      const replies = state.repliesCache[email.id] || email.demoReplies || null;
      
      renderEmailDetail(
        email,
        analysis,
        replies,
        () => handleAnalyze(email),
        (quickNotes) => handleQuickReply(email, quickNotes),
        state.isAnalyzing
      );
      initTabs();
    }
  } else {
    renderDetailWelcome();
  }
}

// ============================================================
// Event Handlers
// ============================================================

function handleCategoryClick(category) {
  state.activeCategory = category;
  if (category === 'tasks') {
    state.activeEmailId = null;
  }
  render();
}

function handleEmailClick(emailId) {
  state.activeEmailId = emailId;
  const email = state.emails.find(e => e.id === emailId);
  if (email) email.unread = false;
  render();
}

/**
 * Run live Gemini analysis (or use instant demo if no API key).
 */
async function handleAnalyze(email) {
  if (state.isAnalyzing) return;

  const apiKey = getApiKey();

  // If no API key, load pre-computed demo analysis instantly!
  if (!apiKey) {
    showToast('info', 'Instant Demo Mode', 'Using pre-computed AI analysis. Add your Gemini API key in settings for live API calls.');
    if (email.demoAnalysis) state.analysisCache[email.id] = email.demoAnalysis;
    if (email.demoReplies) state.repliesCache[email.id] = email.demoReplies;
    render();
    return;
  }

  // Live API call with Gemini
  state.isAnalyzing = true;
  render();

  try {
    showToast('info', 'Analyzing email with Gemini AI...', 'Processing summary, priority, tasks & sentiment');
    const analysis = await analyzeEmail(email);
    state.analysisCache[email.id] = analysis;

    showToast('info', 'Generating smart replies...', 'Creating 3 reply suggestions');
    const replies = await generateReplies(email, analysis);
    state.repliesCache[email.id] = replies;

    state.isAnalyzing = false;
    render();
    showToast('success', 'AI Analysis Complete!', 'Summary, priority, tasks, and replies updated live.');
  } catch (error) {
    // Fallback to demo analysis if API call hits error/quota
    console.warn('API error, falling back to demo analysis:', error);
    if (email.demoAnalysis) state.analysisCache[email.id] = email.demoAnalysis;
    if (email.demoReplies) state.repliesCache[email.id] = email.demoReplies;
    state.isAnalyzing = false;
    render();
    showToast('warning', 'Live API call failed', `${error.message}. Displaying demo analysis.`);
  }
}

/**
 * Handle AI Quick Reply polisher.
 */
async function handleQuickReply(email, quickNotes) {
  const apiKey = getApiKey();
  if (!apiKey) {
    showToast('info', 'Quick Reply Polished', `Polished Response: "Hi ${email.from.name}, ${quickNotes} Thanks & Best regards!"`);
    return;
  }

  try {
    showToast('info', 'Polishing reply with AI...');
    const polished = await polishQuickReply(quickNotes, email);
    
    // Add polished response into replies cache under professional tone
    if (!state.repliesCache[email.id]) {
      state.repliesCache[email.id] = { professional: '', friendly: '', brief: '' };
    }
    state.repliesCache[email.id].brief = polished;
    render();
    showToast('success', 'Reply polished!', 'Check the updated Brief reply option below.');
  } catch (e) {
    showToast('error', 'Could not polish reply', e.message);
  }
}

/**
 * Handle AI Email Draft Generator (Composer Modal).
 */
async function handleComposerGenerate(intent, tone, recipient) {
  const apiKey = getApiKey();
  if (!apiKey) {
    // Return mock draft if no API key
    return {
      subject: `Regarding: ${intent.slice(0, 40)}...`,
      body: `Hi ${recipient || 'there'},\n\nI am writing to follow up regarding our recent communication.\n\n${intent}\n\nPlease let me know your thoughts or if you need any additional details.\n\nBest regards,\n[Your Name]`
    };
  }

  return await generateDraftFromPrompt(intent, tone, recipient);
}

/**
 * Handle saving generated draft to Mock Inbox.
 */
function handleSaveComposerDraft(subject, body, recipient) {
  const newEmail = {
    id: `email-${uid()}`,
    from: { name: 'Draft (You)', email: 'you@company.com' },
    to: recipient,
    subject: subject,
    body: body,
    date: new Date().toISOString(),
    unread: false,
    category: 'inbox',
    avatarIndex: 8,
    demoAnalysis: {
      summary: `Draft email to ${recipient}: ${subject}`,
      priority: 'MEDIUM',
      priorityReason: 'User created draft',
      tasks: [],
      spamScore: 0,
      spamFlags: [],
      isSpam: false,
      sentiment: 'FORMAL',
      sentimentScore: 50,
      events: [],
      language: 'English',
      category: 'WORK'
    },
    demoReplies: {
      professional: 'Draft saved in inbox.',
      friendly: 'Draft ready to send.',
      brief: 'Draft saved.'
    }
  };

  state.emails.unshift(newEmail);
  state.activeEmailId = newEmail.id;
  render();
}

window.emailApp = { state, render };
