/* ============================================================
   Sample Demo Emails with Pre-computed Demo AI Analysis
   Enables 100% working demo even without an API key!
   ============================================================ */

const now = new Date();
const h = (hoursAgo) => new Date(now.getTime() - hoursAgo * 3600000).toISOString();

const sampleEmails = [
  {
    id: 'email-1',
    from: { name: 'Sarah Chen', email: 'sarah.chen@techcorp.com' },
    to: 'you@company.com',
    subject: '🚨 URGENT: Project Deadline Tomorrow — Final Review Needed',
    body: `Hi,

I hope this message finds you well. I wanted to flag that the final deliverables for the Quantum Analytics Dashboard project are due tomorrow by 5:00 PM EST. We absolutely cannot miss this deadline as the client has their board presentation on Wednesday.

Here's what still needs to be done:

1. Complete the data visualization module — the bar charts are rendering incorrectly on mobile viewports. Jake mentioned he fixed the responsive breakpoints but I haven't seen the updated branch yet.

2. Run the full regression test suite and document any failures. QA flagged 3 critical bugs last week (tickets #4521, #4523, #4527) that must be resolved before submission.

3. Update the executive summary in the final report — sections 3.2 and 4.1 still reference the old KPI metrics from Q2. The new numbers are in the shared Google Sheet titled "Q3 KPIs Final."

4. Deploy the staging build to the client's preview environment and send them the access credentials by 2:00 PM tomorrow.

Please confirm you've received this and share your estimated timeline for each item. If any of these are blocked, let me know ASAP so I can escalate or reassign.

The entire team is counting on us to deliver this on time. Let's crush it! 💪

Best regards,
Sarah Chen
Senior Project Manager
TechCorp Solutions`,
    date: h(2),
    unread: true,
    category: 'important',
    avatarIndex: 1,
    demoAnalysis: {
      summary: "Final deliverables for Quantum Analytics Dashboard are due tomorrow at 5:00 PM EST ahead of Wednesday's client board presentation. Immediate action required on mobile charts, QA bug fixes, Q3 KPI updates, and staging deployment.",
      priority: "HIGH",
      priorityReason: "Strict 5:00 PM EST deadline tomorrow for client board presentation. Contains 4 critical blockers including QA bugs (#4521, #4523, #4527) and staging deployment by 2:00 PM.",
      tasks: [
        { task: "Fix mobile viewport rendering for data visualization bar charts (check Jake's branch)", deadline: "Tomorrow by 2:00 PM", urgent: true },
        { task: "Run full regression test suite & resolve QA tickets #4521, #4523, #4527", deadline: "Tomorrow by 3:00 PM", urgent: true },
        { task: "Update executive summary sections 3.2 & 4.1 using 'Q3 KPIs Final' sheet", deadline: "Tomorrow by 4:00 PM", urgent: false },
        { task: "Deploy staging build & send access credentials to client", deadline: "Tomorrow by 2:00 PM EST", urgent: true }
      ],
      spamScore: 2,
      spamFlags: [],
      isSpam: false,
      sentiment: "URGENT",
      sentimentScore: -20,
      sentimentDescription: "Urgent and high-pressure tone with strong call-to-action, focused on critical upcoming deadline.",
      events: [
        { title: "Client Board Presentation", date: "Wednesday, Aug 12", time: "9:00 AM EST", location: "Client HQ / Video Conf", description: "Final presentation of Quantum Analytics Dashboard" }
      ],
      language: "English",
      category: "WORK"
    },
    demoReplies: {
      professional: "Hi Sarah,\n\nReceived loud and clear. I am prioritizing the mobile bar chart fix and QA regression tickets immediately. I will coordinate with Jake regarding his branch and aim to have staging deployed by 1:30 PM EST tomorrow. I'll share a status update by 10:00 AM.\n\nBest regards,\n[Your Name]",
      friendly: "Hi Sarah,\n\nThanks for the detailed breakdown! On it right away — checking with Jake on the branch now. We'll definitely have QA tickets cleared and staging ready before 2 PM tomorrow. Let's get this across the finish line! 🚀\n\nBest,\n[Your Name]",
      brief: "Received Sarah. Working on the chart fixes and QA bugs now. Staging deployment on track for 2 PM tomorrow."
    }
  },
  {
    id: 'email-2',
    from: { name: 'David Miller', email: 'david.m@innovate.io' },
    to: 'you@company.com',
    subject: 'Team Sync: Sprint Planning — Wednesday 10 AM',
    body: `Hey team,

Just a reminder that we have our bi-weekly sprint planning session this Wednesday, August 10th at 10:00 AM PST.

Meeting Details:
- Platform: Zoom
- Meeting Link: https://zoom.us/j/892456123?pwd=abc123
- Duration: 1 hour (10:00 AM - 11:00 AM PST)
- Location: Conference Room B (for those in office)

Agenda:
1. Review of Sprint 14 outcomes and velocity
2. Backlog grooming and prioritization for Sprint 15
3. Resource allocation — we have 2 new developers joining from the Platform team
4. Discussion on the new CI/CD pipeline migration timeline
5. Open floor for blockers and concerns

Please come prepared with:
- Your completed Sprint 14 task updates
- Any carry-over items that need re-estimation
- Ideas for the upcoming hackathon project

If you can't make it, please send your updates to me beforehand so we can account for your input.

Looking forward to a productive session!

Cheers,
David Miller
Engineering Lead`,
    date: h(5),
    unread: true,
    category: 'inbox',
    avatarIndex: 2,
    demoAnalysis: {
      summary: "Bi-weekly Sprint Planning meeting scheduled for Wednesday, August 10th from 10:00 AM to 11:00 AM PST via Zoom / Conf Room B. Team members should prepare Sprint 14 updates, carry-over re-estimations, and hackathon ideas.",
      priority: "MEDIUM",
      priorityReason: "Scheduled team meeting requiring preparation. Action items required before Wednesday.",
      tasks: [
        { task: "Prepare completed Sprint 14 task updates", deadline: "Wednesday, Aug 10 before 10 AM PST", urgent: false },
        { task: "Gather carry-over items needing re-estimation", deadline: "Wednesday, Aug 10", urgent: false },
        { task: "Brainstorm hackathon project ideas", deadline: "Wednesday, Aug 10", urgent: false }
      ],
      spamScore: 0,
      spamFlags: [],
      isSpam: false,
      sentiment: "FRIENDLY",
      sentimentScore: 65,
      sentimentDescription: "Collaborative and structured organizational message preparing for team planning.",
      events: [
        { title: "Sprint Planning Session", date: "Wednesday, Aug 10", time: "10:00 AM - 11:00 AM PST", location: "Zoom / Conference Room B", description: "Review Sprint 14, groom backlog for Sprint 15, discuss CI/CD pipeline migration." }
      ],
      language: "English",
      category: "MEETING"
    },
    demoReplies: {
      professional: "Hi David,\n\nThanks for the reminder. I have added the session to my calendar and will prepare my Sprint 14 status report and re-estimation notes prior to Wednesday's meeting.\n\nBest regards,\n[Your Name]",
      friendly: "Hey David,\n\nGot it! Calendar invite accepted. I've got a couple of great hackathon ideas to share as well. See you on Zoom on Wednesday!\n\nBest,\n[Your Name]",
      brief: "Thanks David. Added to calendar and preparing Sprint 14 updates for Wednesday."
    }
  },
  {
    id: 'email-3',
    from: { name: 'Security Team', email: 'no-reply@secur1ty-bankofamerica.suspicious.net' },
    to: 'you@company.com',
    subject: '⚠️ Your Account Has Been Compromised — Immediate Action Required!!!',
    body: `URGENT SECURITY ALERT!!!

Dear Valued Customer,

We have detected unusual activity on your Bank of America account. Your account has been temporarily LIMITED due to suspicious login attempts from an unrecognized device in a foreign country.

To restore full access to your account, you must verify your identity IMMEDIATELY by clicking the link below:

🔗 VERIFY YOUR ACCOUNT NOW: http://bankofamerica-security-verify.suspicious-domain.net/login?id=8273651

You will need to provide:
- Your full Social Security Number
- Account number and routing number
- Online banking username and password
- Credit card number with CVV and expiration date

⚠️ WARNING: If you do not verify within 24 HOURS, your account will be PERMANENTLY SUSPENDED and all funds will be FROZEN.

This is an automated message from Bank of America Security Department.

Thank you for your immediate attention,
Bank of America Security Team
Ref: #SEC-2024-99182736

DO NOT REPLY TO THIS EMAIL. Click the link above to secure your account.`,
    date: h(8),
    unread: true,
    category: 'spam',
    avatarIndex: 3,
    demoAnalysis: {
      summary: "CRITICAL PHISHING WARNING: Fake Bank of America security alert attempting to steal Social Security Number, bank credentials, and credit card details via a fraudulent domain link.",
      priority: "HIGH",
      priorityReason: "High-threat phishing attack. Immediate threat to security if links are clicked or personal info provided.",
      tasks: [
        { task: "DO NOT CLICK ANY LINKS or provide personal information", deadline: "Immediate", urgent: true },
        { task: "Report email as Phishing to IT/Security administrator", deadline: "Immediate", urgent: true }
      ],
      spamScore: 98,
      spamFlags: [
        "Suspicious sender domain (suspicious.net disguised as Bank of America)",
        "Demands sensitive credentials (SSN, CVV, password)",
        "Aggressive urgency and scare tactics ('PERMANENTLY SUSPENDED')",
        "Unsecure HTTP link to fraudulent URL"
      ],
      isSpam: true,
      sentiment: "NEGATIVE",
      sentimentScore: -90,
      sentimentDescription: "Hostile manipulative scare tactics designed to induce panic and force unsafe compliance.",
      events: [],
      language: "English",
      category: "SPAM"
    },
    demoReplies: {
      professional: "⚠️ DO NOT RESPOND: This email is a dangerous phishing attempt. Report to security@company.com immediately.",
      friendly: "⚠️ Warning: This is a scam email trying to steal bank info. Delete it immediately!",
      brief: "⚠️ PHISHING SCAM DETECTED. Do not click links or reply."
    }
  },
  {
    id: 'email-4',
    from: { name: 'TechDigest Weekly', email: 'newsletter@techdigest.io' },
    to: 'you@company.com',
    subject: 'This Week in Tech: AI Breakthroughs, Quantum Computing & More',
    body: `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TECHDIGEST WEEKLY — Issue #247
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hi there! Here's your weekly roundup of the most important tech news.

🤖 TOP STORY: AI REVOLUTION
Google DeepMind announced Gemini Ultra 2.0, featuring breakthrough reasoning capabilities that outperform human experts on graduate-level science exams. The model also introduces native multimodal understanding across text, images, video, and audio.

💻 DEVELOPMENT
- React 20 officially released with Server Components as the default architecture
- Rust overtakes Java in the TIOBE Index for the first time
- GitHub Copilot now supports autonomous code review and PR management

🔬 QUANTUM COMPUTING
IBM achieved a record 1,200-qubit processor, bringing practical quantum computing closer to reality. Researchers demonstrated quantum advantage in drug discovery simulations, reducing computation time from months to hours.

📱 MOBILE
Apple's iOS 19 introduces on-device AI assistants with full app integration. Android 16 follows with similar capabilities through Google's Gemini Nano integration.

🔒 CYBERSECURITY
A major zero-day vulnerability was discovered in OpenSSL 3.x affecting millions of servers worldwide. Patches have been released — update immediately if you haven't already.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 POLL: What's your most anticipated tech trend for 2025?
Reply to this email with your answer!

Unsubscribe | Manage Preferences | View in Browser
© 2024 TechDigest Media Inc.`,
    date: h(12),
    unread: false,
    category: 'inbox',
    avatarIndex: 4,
    demoAnalysis: {
      summary: "Weekly tech industry newsletter featuring Google's Gemini Ultra 2.0 release, React 20, Rust's TIOBE ranking, IBM's 1,200-qubit quantum processor, and a critical OpenSSL zero-day vulnerability alert.",
      priority: "LOW",
      priorityReason: "Informational newsletter digest. No direct action required unless patching OpenSSL servers.",
      tasks: [
        { task: "Verify OpenSSL 3.x installations on production servers and apply security patches", deadline: "ASAP if managing servers", urgent: true }
      ],
      spamScore: 5,
      spamFlags: [],
      isSpam: false,
      sentiment: "POSITIVE",
      sentimentScore: 75,
      sentimentDescription: "Enthusiastic informational tech news roundup.",
      events: [],
      language: "English",
      category: "NEWSLETTER"
    },
    demoReplies: {
      professional: "Thanks for the issue. Forwarding the OpenSSL security note to DevOps for verification.",
      friendly: "Great issue this week! The Gemini Ultra 2.0 news is super exciting.",
      brief: "Informational digest received."
    }
  },
  {
    id: 'email-5',
    from: { name: 'Amanda Rodriguez', email: 'amanda.r@globalclient.com' },
    to: 'you@company.com',
    subject: 'Product Feedback: Dashboard v2.3 — Issues & Suggestions',
    body: `Hi,

Thank you for the latest release of the Analytics Dashboard (v2.3). Our team has been using it extensively over the past week, and I wanted to share some detailed feedback.

THINGS WE LOVE:
✅ The new real-time data streaming feature is fantastic — our ops team can now monitor KPIs without manual refreshes
✅ Dark mode looks great and reduces eye strain during late-night monitoring
✅ Export to PDF now includes charts — huge improvement from v2.2

ISSUES FOUND:
❌ The date range picker crashes when selecting custom ranges spanning more than 90 days. Steps to reproduce: Settings → Analytics → Custom Range → Select Jan 1 to Apr 15 → App freezes
❌ CSV export is missing the "Revenue by Region" column that was present in v2.2
❌ Loading time for the main dashboard increased from ~2 seconds to ~8 seconds after the update. This is a significant regression.

SUGGESTIONS:
💡 Add ability to save custom dashboard layouts and share them with team members
💡 Implement email scheduling for automated weekly report delivery
💡 Add a comparison mode to overlay current vs. previous period metrics side by side

Could we schedule a call next Tuesday or Wednesday to discuss these items in detail? We'd like to get the critical bugs resolved before our Q4 planning meeting on August 20th.

Best regards,
Amanda Rodriguez
VP of Operations, Global Client Inc.`,
    date: h(18),
    unread: true,
    category: 'important',
    avatarIndex: 5,
    demoAnalysis: {
      summary: "Client feedback on Dashboard v2.3 praising real-time streaming and dark mode, but highlighting 3 regression bugs (date picker crash >90 days, missing CSV column, 8s load latency) and requesting a sync next Tuesday/Wednesday ahead of Aug 20 Q4 planning.",
      priority: "HIGH",
      priorityReason: "Key enterprise client reporting critical bugs (crash, missing data, 400% latency regression) with request for urgent sync before August 20th.",
      tasks: [
        { task: "File bug ticket for Date Range Picker freeze on custom ranges >90 days", deadline: "Today", urgent: true },
        { task: "Restore missing 'Revenue by Region' column in CSV exporter", deadline: "This week", urgent: true },
        { task: "Investigate performance regression (8s initial load time)", deadline: "This week", urgent: true },
        { task: "Schedule feedback sync call with Amanda for next Tuesday or Wednesday", deadline: "By Friday", urgent: false }
      ],
      spamScore: 0,
      spamFlags: [],
      isSpam: false,
      sentiment: "NEUTRAL",
      sentimentScore: 40,
      sentimentDescription: "Constructive enterprise client feedback combining positive appreciation with serious bug reports.",
      events: [
        { title: "Dashboard v2.3 Review Sync with Amanda", date: "Next Tuesday or Wednesday", time: "TBD", location: "Video Call", description: "Discuss critical dashboard bugs and feature suggestions before Q4 meeting" }
      ],
      language: "English",
      category: "WORK"
    },
    demoReplies: {
      professional: "Dear Amanda,\n\nThank you for the detailed feedback on v2.3. I have immediately raised high-priority tickets for the date picker crash, missing CSV column, and load time performance regression. I would be happy to schedule a call next Tuesday at 2 PM EST to discuss our resolution timeline.\n\nBest regards,\n[Your Name]",
      friendly: "Hi Amanda,\n\nSo glad to hear your ops team loves the real-time streaming! Appreciate you catching those bugs — our dev team is already looking into the load latency and date picker issue. How does next Tuesday at 11 AM work for a quick sync call?\n\nBest,\n[Your Name]",
      brief: "Thanks Amanda! Bug tickets logged for the date picker, CSV column, and latency. Let's sync Tuesday at 2 PM EST."
    }
  },
  {
    id: 'email-6',
    from: { name: 'HR Department', email: 'hr@company.com' },
    to: 'all-staff@company.com',
    subject: 'Important: Updated Remote Work Policy — Effective September 1st',
    body: `Dear Team,

We are writing to inform you about important updates to our Remote Work Policy that will take effect on September 1st, 2024. Please read this carefully as it affects all employees.

KEY CHANGES:

1. HYBRID SCHEDULE (Effective Sept 1)
All full-time employees are now required to be in-office a minimum of 3 days per week (Tuesday, Wednesday, and one day of your choice). This is an increase from the current 2-day requirement.

2. REMOTE WORK STIPEND
The monthly remote work stipend will increase from $100 to $150 to help cover home office expenses including internet, electricity, and ergonomic equipment.

3. CORE COLLABORATION HOURS
All team members must be available online between 10:00 AM - 3:00 PM in their local time zone, regardless of whether they're working remotely or in-office.

4. EQUIPMENT RETURN
Employees who were issued secondary monitors or standing desks for home offices must complete an equipment audit by August 25th. Please fill out the form at: https://internal.company.com/equipment-audit

ACTION REQUIRED:
- Review the full policy document: https://internal.company.com/hr/remote-policy-v3
- Complete the equipment audit form by August 25th
- Update your preferred in-office day in Workday by August 28th
- Acknowledge receipt of this policy by replying "ACKNOWLEDGED" to this email

Questions? Reach out to your HR Business Partner or email hr-questions@company.com.

Thank you for your cooperation.

Best regards,
Human Resources Department`,
    date: h(28),
    unread: false,
    category: 'inbox',
    avatarIndex: 6,
    demoAnalysis: {
      summary: "Updated HR Remote Work Policy effective Sept 1 mandates 3 days/week in-office (Tue/Wed + 1 day), increases remote stipend to $150/mo, sets core hours (10 AM - 3 PM), and requires an equipment audit by Aug 25.",
      priority: "MEDIUM",
      priorityReason: "Company-wide policy change with mandatory compliance dead-lines (Aug 25 equipment audit, Aug 28 Workday schedule update, policy acknowledgment).",
      tasks: [
        { task: "Complete home equipment audit form at internal portal", deadline: "August 25th", urgent: true },
        { task: "Update preferred in-office day in Workday", deadline: "August 28th", urgent: false },
        { task: "Reply 'ACKNOWLEDGED' to HR email", deadline: "As soon as possible", urgent: false }
      ],
      spamScore: 0,
      spamFlags: [],
      isSpam: false,
      sentiment: "FORMAL",
      sentimentScore: 50,
      sentimentDescription: "Official administrative announcement specifying policy compliance rules.",
      events: [],
      language: "English",
      category: "NOTIFICATION"
    },
    demoReplies: {
      professional: "ACKNOWLEDGED. Thank you for the policy update.",
      friendly: "ACKNOWLEDGED. Thanks for increasing the stipend to $150!",
      brief: "ACKNOWLEDGED"
    }
  },
  {
    id: 'email-7',
    from: { name: 'Prize Notification Center', email: 'winner@freee-lottto-prizes.xyz' },
    to: 'you@company.com',
    subject: '🎉 CONGRATULATIONS!!! You Won $5,000,000 — Claim NOW!!!',
    body: `***** OFFICIAL WINNER NOTIFICATION *****

CONGRATULATIONS!!!!! 🎊🎉🎊🎉

Your email address was randomly selected as the GRAND PRIZE WINNER in the International Internet Lottery Program (Drawing #IIL-2024-7829163)!!!

YOU HAVE WON: $5,000,000.00 USD (FIVE MILLION UNITED STATES DOLLARS)!!!

To claim your prize money, please respond IMMEDIATELY with the following information:

1. Full Legal Name
2. Home Address
3. Phone Number
4. Date of Birth
5. Bank Account Number (for direct deposit of winnings)
6. Copy of Government-Issued ID

Send all information to our Claims Agent:
Dr. James Williams
Email: claims@freee-lottto-prizes.xyz
Phone: +44-702-555-0199

⚠️ IMPORTANT: You must claim within 48 HOURS or your prize will be FORFEITED and awarded to an alternate winner!!!

Processing fee: Only $299.99 (will be deducted from your winnings)

This is NOT a joke! This is 100% LEGITIMATE!!!

Congratulations once again!

International Internet Lottery Commission
Licensed by: Absolutely Nobody™`,
    date: h(36),
    unread: false,
    category: 'spam',
    avatarIndex: 7,
    demoAnalysis: {
      summary: "CLASSIC LOTTERY SCAM: Fake notification claiming a $5,000,000 lottery prize requiring bank account details, government ID, and a $299.99 advance processing fee.",
      priority: "LOW",
      priorityReason: "Obvious fraudulent lottery scam. No action needed except block/delete.",
      tasks: [
        { task: "Do not respond or pay any advance fee", deadline: "N/A", urgent: false }
      ],
      spamScore: 100,
      spamFlags: [
        "Unsolicited lottery win claim ($5M)",
        "Requires advance fee payment ($299.99)",
        "Demands bank details and government ID",
        "Suspicious domain (.xyz)",
        "Artificial 48-hour pressure timer"
      ],
      isSpam: true,
      sentiment: "NEGATIVE",
      sentimentScore: -95,
      sentimentDescription: "Deceptive advance-fee scam attempt.",
      events: [],
      language: "English",
      category: "SPAM"
    },
    demoReplies: {
      professional: "⚠️ DO NOT RESPOND: Confirmed fraud/lottery scam.",
      friendly: "⚠️ Warning: This is 100% fake. Block sender.",
      brief: "⚠️ SCAM ALERT."
    }
  },
  {
    id: 'email-8',
    from: { name: 'Alex Thompson', email: 'alex.t@gmail.com' },
    to: 'you@company.com',
    subject: 'Weekend Trip Planning — Lake Tahoe 🏔️',
    body: `Hey!

So excited about our Lake Tahoe trip next weekend! I've been doing some research and here's what I've put together:

DATES: August 16-18 (Saturday to Monday — taking Monday off)

ACCOMMODATION:
I found an amazing cabin on Airbnb near Emerald Bay. It sleeps 6, has a hot tub, lake views, and a full kitchen. Cost is $450/night so that's $150/person for 2 nights if we split it 3 ways. I need to book by this Friday (August 9th) or we'll lose it.

ACTIVITIES:
🥾 Saturday: Hike the Rubicon Trail (moderate, ~6.5 miles round trip, stunning views)
🏊 Saturday afternoon: Swimming at Sand Harbor Beach
🚣 Sunday: Kayak rental at Tahoe City ($40/person for half day)
🍕 Sunday evening: Dinner at the Bridgetender Tavern (apparently the best burgers in Tahoe)

WHAT TO BRING:
- Sunscreen (SPF 50+, the UV is intense at altitude)
- Hiking boots
- Swimsuit and towel
- Warm jacket for evenings (it gets chilly!)
- Snacks for the road

Can you guys confirm by Thursday? I need to:
1. Book the cabin by Friday
2. Reserve the kayaks (they sell out fast in August)
3. Figure out the carpool situation — I can drive if someone helps with gas

Let me know if you have any other ideas or preferences!

Can't wait 🎉

— Alex`,
    date: h(40),
    unread: true,
    category: 'inbox',
    avatarIndex: 8,
    demoAnalysis: {
      summary: "Alex proposed a weekend trip to Lake Tahoe for Aug 16-18 ($150/person cabin with hot tub near Emerald Bay). Requests confirmation by Thursday, Aug 8th so he can book the Airbnb by Friday and reserve kayaks.",
      priority: "MEDIUM",
      priorityReason: "Personal weekend trip with confirmation deadline this Thursday (Aug 8th) for booking.",
      tasks: [
        { task: "Confirm participation & carpool preference to Alex", deadline: "Thursday, Aug 8th", urgent: true },
        { task: "Send $150 share for Airbnb cabin to Alex", deadline: "Friday, Aug 9th", urgent: false },
        { task: "Pack hiking boots, swimsuit, sunscreen, and warm jacket", deadline: "August 15th", urgent: false }
      ],
      spamScore: 0,
      spamFlags: [],
      isSpam: false,
      sentiment: "FRIENDLY",
      sentimentScore: 90,
      sentimentDescription: "Excited, friendly, and well-organized travel planning with close friends.",
      events: [
        { title: "Lake Tahoe Weekend Trip", date: "August 16 - 18", time: "All Day", location: "Emerald Bay Cabin, Lake Tahoe", description: "Hiking Rubicon Trail, swimming Sand Harbor, kayaking Tahoe City, dinner Bridgetender Tavern." }
      ],
      language: "English",
      category: "PERSONAL"
    },
    demoReplies: {
      professional: "Hi Alex,\n\nCount me in for Lake Tahoe! The itinerary looks amazing. I will Venmo you my $150 share for the Airbnb today so you can lock in the booking on Friday. I'm happy to cover gas for the carpool.\n\nBest,\n[Your Name]",
      friendly: "Hey Alex!\n\nThis looks SO awesome! Count me 100% in 🎉 I'll send you $150 right now for the cabin. Happy to chip in for gas too. So hyped for the Rubicon hike and burgers!\n\nCheers,\n[Your Name]",
      brief: "Count me in Alex! Sending my $150 for the cabin now. Can't wait!"
    }
  }
];

export default sampleEmails;
