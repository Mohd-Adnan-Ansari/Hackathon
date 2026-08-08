/* ============================================================
   Gemini API Client & Prompt Engineering
   ============================================================ */

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const MODEL = 'gemini-2.0-flash';

/**
 * Get the stored API key from localStorage.
 * @returns {string|null}
 */
export function getApiKey() {
  return localStorage.getItem('gemini_api_key');
}

/**
 * Save the API key to localStorage.
 * @param {string} key
 */
export function setApiKey(key) {
  localStorage.setItem('gemini_api_key', key.trim());
}

/**
 * Clear the stored API key.
 */
export function clearApiKey() {
  localStorage.removeItem('gemini_api_key');
}

/**
 * Call the Gemini API with the given prompt.
 * @param {string} prompt - The full prompt text
 * @param {string} systemInstruction - System-level instruction
 * @returns {Promise<string>} - The model's text response
 */
async function callGemini(prompt, systemInstruction = '') {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error('No API key configured. Please add your Gemini API key in settings.');

  const url = `${GEMINI_API_BASE}/${MODEL}:generateContent?key=${apiKey}`;

  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.3,
      topP: 0.8,
      topK: 40,
      maxOutputTokens: 4096,
      responseMimeType: 'application/json',
    },
  };

  if (systemInstruction) {
    body.systemInstruction = { parts: [{ text: systemInstruction }] };
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    const errMsg = errData?.error?.message || `API Error: ${response.status}`;
    if (response.status === 429) throw new Error('Rate limit exceeded. Please wait a moment and try again.');
    if (response.status === 400) throw new Error('Invalid API key or request. Please check your Gemini API key.');
    throw new Error(errMsg);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('No response received from AI. Please try again.');
  return text;
}

/**
 * Parse a JSON response from the model, handling potential markdown wrapping.
 * @param {string} text - Raw model response
 * @returns {object}
 */
function parseJsonResponse(text) {
  let cleaned = text.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*\n?/, '').replace(/\n?```\s*$/, '');
  }
  try {
    return JSON.parse(cleaned);
  } catch (e) {
    console.error('Failed to parse AI response as JSON:', cleaned);
    throw new Error('AI returned an invalid response format. Please try again.');
  }
}

// ============================================================
// System Instructions
// ============================================================

const SYSTEM_INSTRUCTION = `You are an expert AI Email Assistant designed to help professionals manage their inbox efficiently. You analyze emails with precision, compose professional communications, and provide structured insights.

Your capabilities include:
- Summarizing emails concisely while retaining key information
- Detecting priority levels based on urgency, deadlines, sender importance, and action required
- Extracting specific tasks and deadlines mentioned in emails
- Identifying spam, phishing, and scam emails with detailed reasoning
- Analyzing emotional sentiment and tone
- Detecting meeting invitations and calendar events
- Composing professional emails from user prompts and brief instructions

Always respond in valid JSON format exactly matching the requested schema. Be precise, professional, and thorough in your analysis.`;

// ============================================================
// Public API
// ============================================================

/**
 * Analyze an email and return structured insights.
 * @param {object} email - Email object with from, subject, body, date
 * @returns {Promise<object>} Analysis results
 */
export async function analyzeEmail(email) {
  const prompt = `Analyze the following email and return a JSON object with ALL of the following fields. Be thorough and accurate.

EMAIL:
From: ${email.from.name} <${email.from.email}>
To: ${email.to}
Subject: ${email.subject}
Date: ${email.date}

Body:
${email.body}

---

Return a JSON object with EXACTLY this structure:
{
  "summary": "A concise 2-3 sentence summary capturing the key points and purpose of the email",
  "priority": "HIGH" or "MEDIUM" or "LOW",
  "priorityReason": "Brief explanation of why this priority level was assigned (mention specific factors like deadlines, urgency language, sender role, action required)",
  "tasks": [
    {
      "task": "Specific action item extracted from the email",
      "deadline": "Extracted deadline or 'No specific deadline' if none mentioned",
      "urgent": true/false
    }
  ],
  "spamScore": <number 0-100 where 0=definitely legitimate, 100=definitely spam/phishing>,
  "spamFlags": ["List of specific red flags if any, e.g., 'Suspicious sender domain', 'Requests personal info', 'Urgency pressure tactics'"],
  "isSpam": true/false,
  "sentiment": "POSITIVE" or "NEGATIVE" or "NEUTRAL" or "URGENT" or "FRIENDLY" or "FORMAL",
  "sentimentScore": <number -100 to 100 where -100=very negative, 0=neutral, 100=very positive>,
  "sentimentDescription": "Brief description of the emotional tone and intent",
  "events": [
    {
      "title": "Event/meeting name",
      "date": "Date in readable format",
      "time": "Time with timezone if available",
      "location": "Location or meeting link if available",
      "description": "Brief description of the event"
    }
  ],
  "language": "Detected language of the email (e.g., English, Spanish, French)",
  "category": "WORK" or "PERSONAL" or "NEWSLETTER" or "SPAM" or "NOTIFICATION" or "MEETING"
}`;

  const rawResponse = await callGemini(prompt, SYSTEM_INSTRUCTION);
  return parseJsonResponse(rawResponse);
}

/**
 * Generate smart reply suggestions for an email.
 * @param {object} email - Email object
 * @param {object} analysis - Previously generated analysis
 * @returns {Promise<object>} Reply suggestions
 */
export async function generateReplies(email, analysis) {
  const prompt = `Based on the following email and its analysis, generate 3 reply suggestions in different tones. Each reply should be contextually appropriate, address the key points, and be ready to send.

EMAIL:
From: ${email.from.name} <${email.from.email}>
Subject: ${email.subject}
Body:
${email.body}

ANALYSIS CONTEXT:
- Priority: ${analysis.priority}
- Summary: ${analysis.summary}
- Sentiment: ${analysis.sentiment}
- Is Spam: ${analysis.isSpam}
- Tasks Found: ${analysis.tasks?.length || 0}

---

Return a JSON object with EXACTLY this structure:
{
  "professional": "A formal, professional reply that addresses all key points and action items. Use appropriate business language. 3-5 sentences.",
  "friendly": "A warm, approachable reply that maintains professionalism while being personable. Use a conversational but respectful tone. 3-5 sentences.",
  "brief": "A concise, to-the-point reply that acknowledges receipt and addresses the most critical point. 1-2 sentences max."
}`;

  const rawResponse = await callGemini(prompt, SYSTEM_INSTRUCTION);
  return parseJsonResponse(rawResponse);
}

/**
 * Compose a new email draft based on a user intent prompt and tone.
 * @param {string} intent - User's brief instruction (e.g., "Decline proposal politely")
 * @param {string} tone - Desired tone (e.g., "Professional", "Friendly", "Direct")
 * @param {string} [recipient=''] - Recipient name/email if specified
 * @returns {Promise<object>} { subject, body }
 */
export async function generateDraftFromPrompt(intent, tone = 'Professional', recipient = '') {
  const prompt = `Compose a complete, well-written email draft based on the user's intent instructions.

USER INTENT / BULLET POINTS:
"${intent}"

DESIRED TONE: ${tone}
RECIPIENT: ${recipient || 'Not specified'}

---

Return a JSON object with EXACTLY this structure:
{
  "subject": "Compelling, clear subject line suitable for this email",
  "body": "Full body text of the email formatted with appropriate greeting, paragraphs, bullet points if helpful, and professional sign-off. Do not use placeholders like [Insert Date] — fill in realistic details or leave placeholders clean like [Your Name]."
}`;

  const rawResponse = await callGemini(prompt, SYSTEM_INSTRUCTION);
  return parseJsonResponse(rawResponse);
}

/**
 * Polish a raw text response or quick note into a polished reply.
 * @param {string} rawNotes - Brief raw text written by user
 * @param {object} email - Original email being replied to
 * @returns {Promise<string>} Polished reply text
 */
export async function polishQuickReply(rawNotes, email) {
  const prompt = `Turn the following quick user notes into a polished, professional email response to the original email below.

ORIGINAL EMAIL:
Subject: ${email.subject}
From: ${email.from.name}

USER'S QUICK NOTES:
"${rawNotes}"

---

Return a JSON object with EXACTLY this structure:
{
  "polishedReply": "Polished, well-formatted email reply ready to send, including proper greeting and closing."
}`;

  const rawResponse = await callGemini(prompt, SYSTEM_INSTRUCTION);
  const parsed = parseJsonResponse(rawResponse);
  return parsed.polishedReply;
}

/**
 * Validate that the API key works.
 * @returns {Promise<boolean>}
 */
export async function validateApiKey() {
  try {
    const prompt = 'Respond with exactly: {"status": "ok"}';
    const response = await callGemini(prompt);
    const parsed = parseJsonResponse(response);
    return parsed.status === 'ok';
  } catch {
    return false;
  }
}

/**
 * Generate a Google Calendar event URL for an extracted meeting event.
 * @param {object} event - { title, date, time, location, description }
 * @returns {string}
 */
export function getGoogleCalendarUrl(event) {
  const title = encodeURIComponent(event.title || 'Meeting');
  const details = encodeURIComponent(event.description || 'Generated by MailMind AI');
  const location = encodeURIComponent(event.location || '');
  
  // Format simple dates
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
}
