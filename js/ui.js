/* ============================================================
   UI Renderer — DOM Manipulation & Rendering
   ============================================================ */

import { formatDate, formatFullDate, getInitials, truncate, escapeHtml, copyToClipboard } from './utils.js';
import { getGoogleCalendarUrl } from './gemini.js';

// ============================================================
// Toast Notification System
// ============================================================

let toastCounter = 0;

/**
 * Show a toast notification.
 * @param {'success'|'error'|'warning'|'info'} type
 * @param {string} title
 * @param {string} [message]
 * @param {number} [duration=4000]
 */
export function showToast(type, title, message = '', duration = 4000) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
  const id = `toast-${++toastCounter}`;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.id = id;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ'}</span>
    <div class="toast-body">
      <div class="toast-title">${escapeHtml(title)}</div>
      ${message ? `<div class="toast-message">${escapeHtml(message)}</div>` : ''}
    </div>
    <button class="toast-close" onclick="this.closest('.toast').remove()">×</button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-exit');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ============================================================
// Sidebar Rendering
// ============================================================

/**
 * Render the sidebar with category counts.
 * @param {Array} emails - All emails
 * @param {object} analysisCache - Map of emailId -> analysis
 * @param {string} activeCategory - Currently active category filter
 * @param {Function} onCategoryClick - Callback when a category is clicked
 */
export function renderSidebar(emails, analysisCache, activeCategory, onCategoryClick) {
  // Count tasks across all emails (demoAnalysis or cached analysis)
  let totalTasks = 0;
  emails.forEach(e => {
    const a = analysisCache[e.id] || e.demoAnalysis;
    if (a && a.tasks) totalTasks += a.tasks.length;
  });

  const counts = {
    all: emails.length,
    inbox: emails.filter(e => e.category === 'inbox' || e.category === 'important').length,
    important: emails.filter(e => e.category === 'important').length,
    tasks: totalTasks,
    spam: emails.filter(e => e.category === 'spam').length,
  };

  const unreadCount = emails.filter(e => e.unread).length;

  const categories = [
    { id: 'all', icon: '📥', label: 'All Mail', count: counts.all },
    { id: 'inbox', icon: '📬', label: 'Inbox', count: unreadCount || counts.inbox },
    { id: 'important', icon: '⭐', label: 'Important', count: counts.important },
    { id: 'tasks', icon: '✅', label: 'Tasks', count: counts.tasks },
    { id: 'spam', icon: '🛡️', label: 'Spam', count: counts.spam },
  ];

  const nav = document.getElementById('sidebar-nav');
  if (!nav) return;

  nav.innerHTML = `
    <div class="sidebar-section-label">Categories</div>
    ${categories.map(cat => `
      <div class="sidebar-item ${activeCategory === cat.id ? 'active' : ''}"
           data-category="${cat.id}"
           role="button"
           tabindex="0">
        <span class="sidebar-item-icon">${cat.icon}</span>
        <span class="sidebar-item-label">${cat.label}</span>
        ${cat.count > 0 ? `<span class="sidebar-item-badge">${cat.count}</span>` : ''}
      </div>
    `).join('')}
  `;

  // Bind click events
  nav.querySelectorAll('.sidebar-item').forEach(item => {
    item.addEventListener('click', () => {
      onCategoryClick(item.dataset.category);
    });
  });

  // Update header stats counters
  const spamCountEl = document.getElementById('stat-spam-count');
  if (spamCountEl) spamCountEl.textContent = counts.spam;

  const taskCountEl = document.getElementById('stat-task-count');
  if (taskCountEl) taskCountEl.textContent = totalTasks;
}

// ============================================================
// Inbox List Rendering
// ============================================================

/**
 * Render the inbox email list.
 * @param {Array} emails - Filtered emails to display
 * @param {string|null} activeEmailId - Currently selected email ID
 * @param {Function} onEmailClick - Callback when an email card is clicked
 */
export function renderInboxList(emails, activeEmailId, onEmailClick) {
  const list = document.getElementById('inbox-list');
  if (!list) return;

  if (emails.length === 0) {
    list.innerHTML = `
      <div class="inbox-empty">
        <div class="inbox-empty-icon">📭</div>
        <div class="inbox-empty-text">No emails match your filter</div>
      </div>
    `;
    return;
  }

  list.innerHTML = emails.map(email => `
    <div class="email-card ${email.unread ? 'unread' : ''} ${activeEmailId === email.id ? 'active' : ''}"
         data-email-id="${email.id}"
         role="button"
         tabindex="0">
      <div class="email-avatar avatar-${email.avatarIndex}">
        ${getInitials(email.from.name)}
      </div>
      <div class="email-content">
        <div class="email-top-row">
          <span class="email-sender">${escapeHtml(email.from.name)}</span>
          <span class="email-time">${formatDate(email.date)}</span>
        </div>
        <div class="email-subject">${escapeHtml(email.subject)}</div>
        <div class="email-bottom-row">
          <span class="email-preview">${escapeHtml(truncate(email.body.split('\n').find(l => l.trim()) || '', 55))}</span>
          <span class="email-card-badge">${getCategoryBadge(email)}</span>
        </div>
      </div>
    </div>
  `).join('');

  // Bind click events
  list.querySelectorAll('.email-card').forEach(card => {
    card.addEventListener('click', () => {
      onEmailClick(card.dataset.emailId);
    });
  });
}

function getCategoryBadge(email) {
  if (email.category === 'spam') return '<span class="badge badge-spam">Spam</span>';
  if (email.category === 'important') return '<span class="badge badge-high">Important</span>';
  return '';
}

export function updateInboxHeader(count, category) {
  const subtitle = document.getElementById('inbox-subtitle');
  if (subtitle) {
    const labels = {
      all: 'All emails',
      inbox: 'Inbox',
      important: 'Important',
      tasks: 'With tasks',
      spam: 'Spam & phishing',
    };
    subtitle.textContent = `${count} email${count !== 1 ? 's' : ''} in ${labels[category] || category}`;
  }
}

// ============================================================
// Detail Panel Rendering
// ============================================================

export function renderDetailWelcome() {
  const panel = document.getElementById('detail-content');
  if (!panel) return;

  panel.innerHTML = `
    <div class="detail-welcome">
      <div class="detail-welcome-icon">✉️</div>
      <div class="detail-welcome-title gradient-text">MailMind AI</div>
      <div class="detail-welcome-subtitle">
        Select an email from your inbox to view its contents, run instant AI analysis, generate smart replies, and extract calendar events.
      </div>
    </div>
  `;
}

/**
 * Render full email detail view + AI analysis.
 */
export function renderEmailDetail(email, analysis, replies, onAnalyze, onQuickReply, isAnalyzing) {
  const panel = document.getElementById('detail-content');
  if (!panel) return;

  panel.innerHTML = `
    <div class="detail-content animate-fade-in">
      <!-- Email Header -->
      <div class="detail-email-header">
        <h1 class="detail-email-subject">${escapeHtml(email.subject)}</h1>
        <div class="detail-email-meta">
          <div class="detail-email-avatar avatar-${email.avatarIndex}">
            ${getInitials(email.from.name)}
          </div>
          <div class="detail-email-info">
            <div class="detail-email-from">
              ${escapeHtml(email.from.name)}
              <span class="detail-email-from-addr">&lt;${escapeHtml(email.from.email)}&gt;</span>
            </div>
            <div class="detail-email-to">To: ${escapeHtml(email.to)}</div>
          </div>
          <div class="detail-email-date">${formatFullDate(email.date)}</div>
        </div>
      </div>

      <!-- Email Body -->
      <div class="detail-email-body">${escapeHtml(email.body)}</div>

      <!-- AI Analysis Section -->
      <div class="ai-section">
        <div class="ai-section-header">
          <div class="ai-section-title">
            <span class="ai-section-title-icon">🤖</span>
            AI Analysis & Insights
          </div>
          <button class="ai-analyze-btn" id="analyze-btn" ${isAnalyzing ? 'disabled' : ''}>
            ${isAnalyzing
              ? '<span class="spinner"></span> Analyzing...'
              : analysis
                ? '🔄 Re-Analyze Live'
                : '✨ Analyze with AI'
            }
          </button>
        </div>

        ${isAnalyzing ? renderLoadingState() : ''}
        ${!isAnalyzing && analysis ? renderAnalysisResults(analysis) : ''}
        ${!isAnalyzing && !analysis ? renderAnalysisPlaceholder() : ''}
      </div>

      <!-- Smart Replies -->
      ${!isAnalyzing && replies ? renderSmartReplies(replies) : ''}

      <!-- Quick AI Reply Polisher Box -->
      ${!isAnalyzing ? `
        <div class="quick-reply-section animate-fade-in-up">
          <div class="quick-reply-title">
            <span>✨ AI Quick Reply Assistant</span>
            <span style="font-weight: 400; color: var(--text-tertiary); font-size: var(--font-xs);">(Type quick points -> AI turns it into a full response)</span>
          </div>
          <div class="quick-reply-input-wrap">
            <input type="text" class="quick-reply-input" id="quick-reply-input" placeholder="e.g. Thanks! I can meet Thursday at 2pm via Zoom.">
            <button class="btn btn-primary" id="quick-reply-btn" style="flex-shrink: 0;">✨ AI Polish</button>
          </div>
        </div>
      ` : ''}

      <!-- Voice Summary -->
      ${!isAnalyzing && analysis ? renderVoiceControls(analysis.summary) : ''}
    </div>
  `;

  // Bind analyze button
  const analyzeBtn = document.getElementById('analyze-btn');
  if (analyzeBtn && !isAnalyzing) {
    analyzeBtn.addEventListener('click', onAnalyze);
  }

  // Bind quick reply button
  const quickBtn = document.getElementById('quick-reply-btn');
  const quickInput = document.getElementById('quick-reply-input');
  if (quickBtn && quickInput) {
    quickBtn.addEventListener('click', () => {
      const val = quickInput.value.trim();
      if (val) onQuickReply(val);
      else showToast('warning', 'Please enter quick notes first');
    });
  }

  // Bind reply copy buttons
  panel.querySelectorAll('.ai-reply-copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.replyText;
      await copyToClipboard(text);
      btn.innerHTML = '✓ Copied!';
      btn.classList.add('copied');
      showToast('success', 'Reply copied to clipboard');
      setTimeout(() => {
        btn.innerHTML = '📋 Copy';
        btn.classList.remove('copied');
      }, 2000);
    });
  });

  // Bind voice controls
  bindVoiceControls();

  // Bind task checkboxes
  panel.querySelectorAll('.ai-task-check').forEach(check => {
    check.addEventListener('click', () => {
      check.classList.toggle('checked');
    });
  });
}

// ============================================================
// Dedicated Task Manager View
// ============================================================

/**
 * Render the dedicated Task Manager view when "Tasks" category is active.
 */
export function renderTaskManager(emails, analysisCache, onEmailSelect) {
  const panel = document.getElementById('detail-content');
  if (!panel) return;

  const allTasks = [];
  emails.forEach(e => {
    const a = analysisCache[e.id] || e.demoAnalysis;
    if (a && a.tasks && a.tasks.length > 0) {
      a.tasks.forEach(t => {
        allTasks.push({
          task: t.task,
          deadline: t.deadline,
          urgent: t.urgent,
          emailId: e.id,
          emailSubject: e.subject,
          emailFrom: e.from.name
        });
      });
    }
  });

  panel.innerHTML = `
    <div class="task-manager-container animate-fade-in">
      <div class="task-manager-header">
        <h1 class="task-manager-title gradient-text">✅ Task & Deadline Center</h1>
        <div style="font-size: var(--font-sm); color: var(--text-tertiary);">
          All action items automatically extracted from your emails by AI.
        </div>
      </div>

      ${allTasks.length > 0 ? `
        <div class="task-list">
          ${allTasks.map(t => `
            <div class="task-card">
              <div class="ai-task-check" title="Mark done"></div>
              <div style="flex: 1;">
                <div style="font-size: var(--font-base); font-weight: 600; color: var(--text-primary); margin-bottom: 2px;">
                  ${escapeHtml(t.task)}
                </div>
                <div style="font-size: var(--font-xs); color: ${t.urgent ? 'var(--priority-high)' : 'var(--priority-medium)'}; font-weight: 600;">
                  📅 ${escapeHtml(t.deadline)} ${t.urgent ? '— ⚠️ URGENT' : ''}
                </div>
                <div class="task-source-link" data-email-id="${t.emailId}">
                  ✉️ Source: ${escapeHtml(t.emailFrom)} — "${escapeHtml(truncate(t.emailSubject, 40))}"
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="ai-placeholder">
          <div class="ai-placeholder-icon">✅</div>
          <div class="ai-placeholder-text">No tasks extracted yet. Select an email and run AI Analysis!</div>
        </div>
      `}
    </div>
  `;

  // Bind source links
  panel.querySelectorAll('.task-source-link').forEach(link => {
    link.addEventListener('click', () => {
      onEmailSelect(link.dataset.emailId);
    });
  });

  // Bind checks
  panel.querySelectorAll('.ai-task-check').forEach(check => {
    check.addEventListener('click', () => {
      check.classList.toggle('checked');
    });
  });
}

// ============================================================
// Sub-renderers
// ============================================================

function renderLoadingState() {
  return `
    <div class="ai-loading">
      <div class="ai-loading-orb"></div>
      <div class="ai-loading-text">Analyzing email with AI...</div>
      <div class="ai-loading-skeleton">
        <div class="skeleton skeleton-title"></div>
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-text" style="width: 45%"></div>
      </div>
    </div>
  `;
}

function renderAnalysisPlaceholder() {
  return `
    <div class="ai-placeholder">
      <div class="ai-placeholder-icon">🧠</div>
      <div class="ai-placeholder-text">
        Click <strong>"Analyze with AI"</strong> to get an intelligent summary,<br>
        priority detection, task extraction, and smart replies.
      </div>
    </div>
  `;
}

function renderAnalysisResults(a) {
  return `
    <div class="ai-tabs" id="ai-tabs">
      <button class="ai-tab active" data-tab="summary">📝 Summary</button>
      <button class="ai-tab" data-tab="priority">🚨 Priority</button>
      <button class="ai-tab" data-tab="tasks">✅ Tasks</button>
      <button class="ai-tab" data-tab="spam">🛡️ Spam</button>
      <button class="ai-tab" data-tab="sentiment">💬 Sentiment</button>
      <button class="ai-tab" data-tab="events">📅 Events</button>
    </div>

    <div class="ai-tab-content active" data-tab-content="summary">
      <div class="ai-card">
        <div class="ai-card-label">📝 Summary ${a.language ? `<span class="ai-language-badge">🌐 ${escapeHtml(a.language)}</span>` : ''}</div>
        <div class="ai-card-value">${escapeHtml(a.summary)}</div>
      </div>
    </div>

    <div class="ai-tab-content" data-tab-content="priority">
      <div class="ai-card">
        <div class="ai-card-label">🚨 Priority Level</div>
        <div class="ai-priority-display">
          <span class="ai-priority-level ${(a.priority || '').toLowerCase()}">${escapeHtml(a.priority)}</span>
          <div class="ai-priority-bar">
            <div class="ai-priority-fill ${(a.priority || '').toLowerCase()}"></div>
          </div>
        </div>
        <div class="ai-priority-reason">${escapeHtml(a.priorityReason)}</div>
      </div>
    </div>

    <div class="ai-tab-content" data-tab-content="tasks">
      <div class="ai-card">
        <div class="ai-card-label">✅ Extracted Tasks (${(a.tasks || []).length})</div>
        ${(a.tasks && a.tasks.length > 0) ? `
          <div class="ai-task-list">
            ${a.tasks.map(t => `
              <div class="ai-task-item">
                <div class="ai-task-check" title="Mark as done"></div>
                <div class="ai-task-info">
                  <div class="ai-task-text">${escapeHtml(t.task)}</div>
                  <div class="ai-task-deadline ${t.urgent ? 'urgent' : ''}">
                    📅 ${escapeHtml(t.deadline)}${t.urgent ? ' — ⚠️ URGENT' : ''}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : '<div class="ai-card-value" style="color: var(--text-muted)">No specific tasks or action items found in this email.</div>'}
      </div>
    </div>

    <div class="ai-tab-content" data-tab-content="spam">
      <div class="ai-card">
        <div class="ai-card-label">🛡️ Spam / Phishing Analysis</div>
        <div class="ai-spam-meter">
          <span class="ai-spam-score ${getSpamClass(a.spamScore)}">${a.spamScore}%</span>
          <div>
            <div class="ai-spam-label" style="color: var(--${getSpamColor(a.spamScore)})">${getSpamLabel(a.spamScore)}</div>
          </div>
        </div>
        ${(a.spamFlags && a.spamFlags.length > 0) ? `
          <div class="ai-spam-flags">
            ${a.spamFlags.map(flag => `
              <div class="ai-spam-flag">
                <span class="ai-spam-flag-icon">🚩</span>
                ${escapeHtml(flag)}
              </div>
            `).join('')}
          </div>
        ` : '<div class="ai-card-value" style="color: var(--color-success)">✓ No spam indicators detected. Email is legitimate.</div>'}
      </div>
    </div>

    <div class="ai-tab-content" data-tab-content="sentiment">
      <div class="ai-card">
        <div class="ai-card-label">💬 Sentiment Analysis</div>
        <div class="ai-sentiment-display">
          <span class="ai-sentiment-emoji">${getSentimentEmoji(a.sentiment)}</span>
          <div class="ai-sentiment-info">
            <div class="ai-sentiment-label">${escapeHtml(a.sentiment)}</div>
            <div class="ai-sentiment-score">Score: ${a.sentimentScore}/100</div>
          </div>
        </div>
        <div class="ai-card-value">${escapeHtml(a.sentimentDescription || '')}</div>
      </div>
    </div>

    <div class="ai-tab-content" data-tab-content="events">
      <div class="ai-card">
        <div class="ai-card-label">📅 Meetings & Events (${(a.events || []).length})</div>
        ${(a.events && a.events.length > 0) ? `
          <div class="ai-event-list">
            ${a.events.map(ev => `
              <div class="ai-event-item">
                <div class="ai-event-info">
                  <div class="ai-event-title">${escapeHtml(ev.title)}</div>
                  ${ev.date ? `<div class="ai-event-detail">📅 ${escapeHtml(ev.date)}</div>` : ''}
                  ${ev.time ? `<div class="ai-event-detail">🕐 ${escapeHtml(ev.time)}</div>` : ''}
                  ${ev.location ? `<div class="ai-event-detail">📍 ${escapeHtml(ev.location)}</div>` : ''}
                </div>
                <a href="${getGoogleCalendarUrl(ev)}" target="_blank" rel="noopener" class="calendar-btn">
                  📅 Add to Google Calendar
                </a>
              </div>
            `).join('')}
          </div>
        ` : '<div class="ai-card-value" style="color: var(--text-muted)">No meetings or calendar events found in this email.</div>'}
      </div>
    </div>
  `;
}

function renderSmartReplies(replies) {
  const tones = [
    { key: 'professional', icon: '💼', label: 'Professional' },
    { key: 'friendly', icon: '😊', label: 'Friendly' },
    { key: 'brief', icon: '⚡', label: 'Brief' },
  ];

  return `
    <div class="ai-replies animate-fade-in-up">
      <div class="ai-replies-title">💬 Smart Reply Suggestions</div>
      <div class="ai-reply-cards">
        ${tones.map(tone => `
          <div class="ai-reply-card">
            <div class="ai-reply-card-header">
              <span class="ai-reply-card-tone ${tone.key}">${tone.icon} ${tone.label}</span>
              <button class="ai-reply-copy-btn" data-reply-text="${escapeAttr(replies[tone.key] || '')}">
                📋 Copy
              </button>
            </div>
            <div class="ai-reply-card-body">${escapeHtml(replies[tone.key] || 'No reply generated.')}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderVoiceControls(summary) {
  return `
    <div class="voice-controls animate-fade-in" id="voice-controls">
      <button class="voice-btn" id="voice-play-btn" data-summary="${escapeAttr(summary || '')}" title="Read summary aloud">
        🔊
      </button>
      <span class="voice-label" id="voice-label">Listen to AI summary</span>
      <button class="voice-stop-btn" id="voice-stop-btn" style="display:none">■ Stop</button>
    </div>
  `;
}

export function initTabs() {
  const panel = document.getElementById('detail-content');
  if (!panel) return;

  panel.addEventListener('click', (e) => {
    const tab = e.target.closest('.ai-tab');
    if (!tab) return;

    const tabId = tab.dataset.tab;
    panel.querySelectorAll('.ai-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    panel.querySelectorAll('.ai-tab-content').forEach(c => c.classList.remove('active'));
    const content = panel.querySelector(`[data-tab-content="${tabId}"]`);
    if (content) content.classList.add('active');
  });
}

// ============================================================
// Voice Controls
// ============================================================

let currentUtterance = null;

function bindVoiceControls() {
  const playBtn = document.getElementById('voice-play-btn');
  const stopBtn = document.getElementById('voice-stop-btn');
  const label = document.getElementById('voice-label');

  if (!playBtn) return;

  playBtn.addEventListener('click', () => {
    const summary = playBtn.dataset.summary;
    if (!summary) return;

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();

      currentUtterance = new SpeechSynthesisUtterance(summary);
      currentUtterance.rate = 0.95;
      currentUtterance.pitch = 1;
      currentUtterance.volume = 1;

      currentUtterance.onstart = () => {
        playBtn.classList.add('speaking');
        playBtn.textContent = '🔴';
        if (label) label.textContent = 'Reading summary...';
        if (stopBtn) stopBtn.style.display = '';
      };

      currentUtterance.onend = () => {
        playBtn.classList.remove('speaking');
        playBtn.textContent = '🔊';
        if (label) label.textContent = 'Listen to AI summary';
        if (stopBtn) stopBtn.style.display = 'none';
      };

      currentUtterance.onerror = () => {
        playBtn.classList.remove('speaking');
        playBtn.textContent = '🔊';
        if (label) label.textContent = 'Listen to AI summary';
        if (stopBtn) stopBtn.style.display = 'none';
      };

      window.speechSynthesis.speak(currentUtterance);
    } else {
      showToast('warning', 'Voice not supported', 'Speech synthesis is not supported in this browser.');
    }
  });

  if (stopBtn) {
    stopBtn.addEventListener('click', () => {
      window.speechSynthesis.cancel();
      playBtn.classList.remove('speaking');
      playBtn.textContent = '🔊';
      if (label) label.textContent = 'Listen to AI summary';
      stopBtn.style.display = 'none';
    });
  }
}

// ============================================================
// API Key Modal
// ============================================================

export function showApiKeyModal(onSubmit) {
  const overlay = document.getElementById('api-key-modal');
  if (overlay) {
    overlay.classList.remove('hidden');

    const form = document.getElementById('api-key-form');
    const input = document.getElementById('api-key-input');
    const error = document.getElementById('api-key-error');
    const skipBtn = document.getElementById('api-key-skip');

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const key = input?.value?.trim();
      if (!key) {
        error.textContent = 'Please enter a valid API key.';
        error.classList.add('visible');
        input.classList.add('error');
        return;
      }
      error.classList.remove('visible');
      input.classList.remove('error');
      onSubmit(key);
      overlay.classList.add('hidden');
    });

    skipBtn?.addEventListener('click', () => {
      overlay.classList.add('hidden');
    });
  }
}

export function hideApiKeyModal() {
  const overlay = document.getElementById('api-key-modal');
  if (overlay) overlay.classList.add('hidden');
}

// ============================================================
// AI Composer Modal UI
// ============================================================

export function showComposerModal(onGenerate, onSaveMock) {
  const overlay = document.getElementById('composer-modal');
  if (!overlay) return;

  overlay.classList.remove('hidden');

  const closeBtn = document.getElementById('composer-close-btn');
  const genBtn = document.getElementById('composer-generate-btn');
  const promptInput = document.getElementById('composer-prompt-input');
  const toneSelect = document.getElementById('composer-tone-select');
  const recipientInput = document.getElementById('composer-recipient-input');
  const outputContainer = document.getElementById('composer-output-container');
  const subjectOutput = document.getElementById('composer-subject-output');
  const bodyOutput = document.getElementById('composer-body-output');
  const copyBtn = document.getElementById('composer-copy-btn');
  const sendMockBtn = document.getElementById('composer-send-mock-btn');

  closeBtn.onclick = () => overlay.classList.add('hidden');

  genBtn.onclick = async () => {
    const prompt = promptInput.value.trim();
    if (!prompt) {
      showToast('warning', 'Please enter prompt instructions first');
      return;
    }

    genBtn.innerHTML = '<span class="spinner"></span> Generating Draft...';
    genBtn.disabled = true;

    try {
      const draft = await onGenerate(prompt, toneSelect.value, recipientInput.value.trim());
      subjectOutput.value = draft.subject || 'Generated Subject';
      bodyOutput.value = draft.body || 'Generated Body';
      outputContainer.style.display = 'block';
      showToast('success', 'Email draft generated!');
    } catch (e) {
      showToast('error', 'Failed to generate draft', e.message);
    } finally {
      genBtn.innerHTML = '✨ Generate Email Draft';
      genBtn.disabled = false;
    }
  };

  copyBtn.onclick = async () => {
    const text = `Subject: ${subjectOutput.value}\n\n${bodyOutput.value}`;
    await copyToClipboard(text);
    showToast('success', 'Draft copied to clipboard!');
  };

  sendMockBtn.onclick = () => {
    if (!subjectOutput.value || !bodyOutput.value) return;
    onSaveMock(subjectOutput.value, bodyOutput.value, recipientInput.value || 'Self');
    overlay.classList.add('hidden');
    showToast('success', 'Draft saved to Inbox!');
  };
}

// ============================================================
// Helpers
// ============================================================

function escapeAttr(str) {
  return (str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function getSpamClass(score) {
  if (score >= 70) return 'danger';
  if (score >= 40) return 'suspicious';
  return 'safe';
}

function getSpamColor(score) {
  if (score >= 70) return 'color-spam';
  if (score >= 40) return 'color-warning';
  return 'color-success';
}

function getSpamLabel(score) {
  if (score >= 70) return '⚠️ High Risk — Likely Spam/Phishing';
  if (score >= 40) return '⚡ Moderate — Review Carefully';
  return '✓ Safe — Legitimate Email';
}

function getSentimentEmoji(sentiment) {
  const map = {
    POSITIVE: '😊',
    NEGATIVE: '😟',
    NEUTRAL: '😐',
    URGENT: '🚨',
    FRIENDLY: '🤗',
    FORMAL: '📋',
  };
  return map[(sentiment || '').toUpperCase()] || '😐';
}
