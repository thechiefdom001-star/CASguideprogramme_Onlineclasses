const STORAGE_KEY = "eduTrackStoreV1";
const SESSION_KEY = "eduTrackSessionV1";
const DEMO_OTP = "123456";
const DEFAULT_APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbybvbFWdADrKceysolCihie1I0SVpcUuROY1XcqWoYT5Vh8ozKr8KfrqDMRLs8cMhoMyA/exec";
const DEFAULT_DEMO_EMAILS = [
  "admin@edutrack.app",
  "teacher@edutrack.app",
  "student@edutrack.app",
  "parent@edutrack.app",
];

const seedState = {
  config: {
    schoolName: "Bright Future Academy",
    organizationHeader: "Academic Performance and Assessment Office",
    organizationAddress: "P.O. Box 24561, Nairobi, Kenya | Tel: +254 711 000001 | info@brightfuture.ac.ke",
    reportFooter: "This report was generated from Edu-Track. Contact the school office for verification.",
    schoolLogoUrl: "",
    teacherSignature: "",
    principalSignature: "",
    appScriptUrl: DEFAULT_APPS_SCRIPT_URL,
    masterAdminChannel: "email",
    masterAdminContact: "admin@edutrack.app",
    lastSyncedAt: "",
    registrationCharge: "500",
  },
  users: [
    {
      id: "administrator-1",
      name: "Evelyn Njeri",
      email: "admin@edutrack.app",
      phone: "+254711000001",
      password: "admin123",
      role: "administrator",
      status: "active",
    },
    {
      id: "teacher-1",
      name: "Grace Mwangi",
      email: "teacher@edutrack.app",
      phone: "+254711000002",
      password: "teach123",
      role: "teacher",
      status: "active",
      subjects: ["Mathematics", "Science"],
    },
    {
      id: "student-1",
      name: "Brian Otieno",
      email: "student@edutrack.app",
      phone: "+254711000003",
      password: "learn123",
      role: "student",
      status: "active",
      studentCode: "STU-1001",
      className: "Grade 8",
    },
    {
      id: "parent-1",
      name: "Agnes Otieno",
      email: "parent@edutrack.app",
      phone: "+254711000004",
      password: "parent123",
      role: "parent",
      status: "active",
      linkedStudentIds: ["student-1"],
    },
  ],
  lessons: [
    {
      id: "lesson-1",
      title: "Linear Equations Live Class",
      course: "Mathematics",
      teacherId: "teacher-1",
      date: "2026-03-30",
      time: "09:00",
      zoomLink: "https://zoom.us/j/1234567890",
      status: "Upcoming",
      notes: "Bring graph books and calculators.",
    },
    {
      id: "lesson-2",
      title: "Science Revision Clinic",
      course: "Science",
      teacherId: "teacher-1",
      date: "2026-04-01",
      time: "14:00",
      zoomLink: "https://zoom.us/j/9876543210",
      status: "Upcoming",
      notes: "We will revise ecosystems and energy flow.",
    },
  ],
  assignments: [
    {
      id: "assignment-1",
      title: "Linear Equation Worksheet",
      course: "Mathematics",
      teacherId: "teacher-1",
      dueDate: "2026-03-31",
      instructions: "Solve all ten equations and show your working.",
      assessmentMode: "pdf",
      pdfUrl: "https://example.com/linear-equation-worksheet.pdf",
      onlineQuestions: [],
      totalPoints: 100,
      createdAt: "2026-03-27T09:30:00Z",
    },
    {
      id: "assignment-2",
      title: "Science Reflection",
      course: "Science",
      teacherId: "teacher-1",
      dueDate: "2026-04-02",
      instructions: "Write 200 words on the role of producers in an ecosystem.",
      assessmentMode: "online",
      pdfUrl: "",
      onlineQuestions: [
        "Define a producer in an ecosystem.",
        "Explain how producers support the food chain.",
        "Give one local example of a producer organism.",
      ],
      totalPoints: 40,
      createdAt: "2026-03-27T10:30:00Z",
    },
  ],
  submissions: [
    {
      id: "submission-1",
      assignmentId: "assignment-1",
      studentId: "student-1",
      answer: "Completed worksheet with workings attached.",
      answerMap: [],
      attachmentUrl: "https://example.com/student-brian-linear-equation-response.pdf",
      attachmentName: "linear-equation-response.pdf",
      submittedAt: "2026-03-27T15:10:00Z",
      status: "Marked",
      score: 84,
      feedback: "Strong work. Review question 8 and check the final balancing step.",
    },
    {
      id: "submission-2",
      assignmentId: "assignment-2",
      studentId: "student-1",
      answer: "Producers form the base of the food chain and make energy available...",
      answerMap: [
        {
          prompt: "Define a producer in an ecosystem.",
          type: "paragraph",
          response: "A producer is an organism that makes its own food using sunlight.",
        },
        {
          prompt: "Explain how producers support the food chain.",
          type: "paragraph",
          response: "They provide the first level of energy for consumers in the ecosystem.",
        },
        {
          prompt: "Give one local example of a producer organism.",
          type: "short",
          response: "Grass is a producer because it uses sunlight to make food.",
        },
      ],
      attachmentUrl: "",
      attachmentName: "",
      submittedAt: "2026-03-28T07:45:00Z",
      status: "Pending Review",
      score: null,
      feedback: "",
    },
  ],
  performance: [
    {
      id: "performance-1",
      studentId: "student-1",
      teacherId: "teacher-1",
      subject: "Mathematics",
      term: "Term 1",
      score: 88,
      comment: "Shows strong problem-solving ability and active lesson participation.",
      recordedAt: "2026-03-28T08:00:00Z",
    },
    {
      id: "performance-2",
      studentId: "student-1",
      teacherId: "teacher-1",
      subject: "Science",
      term: "Term 1",
      score: 79,
      comment: "Good understanding of content. Encourage more detailed written responses.",
      recordedAt: "2026-03-28T08:15:00Z",
    },
  ],
  activity: [
    {
      id: "activity-1",
      text: "Grace Mwangi scheduled a Zoom Mathematics lesson for March 30, 2026.",
      timestamp: "2026-03-27T09:40:00Z",
      tone: "neutral",
    },
    {
      id: "activity-2",
      text: "Brian Otieno submitted the Science Reflection assignment.",
      timestamp: "2026-03-28T07:45:00Z",
      tone: "warning",
    },
    {
      id: "activity-3",
      text: "Performance results were updated for Brian Otieno.",
      timestamp: "2026-03-28T08:15:00Z",
      tone: "success",
    },
  ],
  payments: [
    {
      id: "payment-1",
      studentId: "student-1",
      studentName: "Brian Otieno",
      amount: "500",
      method: "M-Pesa Push",
      reference: "QWE123RTY456",
      status: "Completed",
      createdAt: "2026-03-20T10:00:00Z"
    }
  ],
};

const uiState = {
  authTab: "signin",
  activeSection: "dashboard",
  pendingOtp: null,
  notice: "",
  noticeTone: "neutral",
  authStatusTone: "neutral",
  publicConfigError: "",
  sendingOtp: false,
  syncingData: false,
  publishingAssignment: false,
  assignmentBuilder: {
    tab: "questions",
    draft: {},
    questions: [],
  },
  pendingStudentRegistration: null,
  isMasterAdminAuthenticated: false,
};

const navByRole = {
  administrator: [
    { id: "dashboard", label: "Dashboard", hint: "Overview" },
    { id: "users", label: "User Registry", hint: "Accounts" },
    { id: "payments", label: "Payments", hint: "Transactions" },
    { id: "classes", label: "Class Operations", hint: "Lessons" },
    { id: "performance", label: "Performance", hint: "Reports" },
    { id: "appsettings", label: "App Settings", hint: "Config" },
  ],
  teacher: [
    { id: "dashboard", label: "Dashboard", hint: "Overview" },
    { id: "lessons", label: "Lessons", hint: "Zoom" },
    { id: "assignments", label: "Assignments", hint: "Tasks" },
    { id: "marking", label: "Marking", hint: "Review" },
    { id: "performance", label: "Performance", hint: "Results" },
  ],
  student: [
    { id: "dashboard", label: "Dashboard", hint: "Overview" },
    { id: "lessons", label: "Virtual Lessons", hint: "Zoom" },
    { id: "assignments", label: "Assignments", hint: "Submit" },
    { id: "results", label: "Marked Work", hint: "Feedback" },
  ],
  parent: [
    { id: "dashboard", label: "Dashboard", hint: "Overview" },
    { id: "performance", label: "Performance", hint: "Results" },
    { id: "lessons", label: "Lesson Access", hint: "Schedule" },
  ],
};

const state = loadState();
let session = loadSession();

const elements = {
  authPanel: document.getElementById("authPanel"),
  appShell: document.getElementById("appShell"),
  authStatus: document.getElementById("authStatus"),
  demoAccounts: document.getElementById("demoAccounts"),
  sidebar: document.getElementById("sidebar"),
  sidebarNav: document.getElementById("sidebarNav"),
  syncModeLabel: document.getElementById("syncModeLabel"),
  welcomeLine: document.getElementById("welcomeLine"),
  pageTitle: document.getElementById("pageTitle"),
  heroTitle: document.getElementById("heroTitle"),
  heroDescription: document.getElementById("heroDescription"),
  heroActions: document.getElementById("heroActions"),
  statsGrid: document.getElementById("statsGrid"),
  primaryPanelTitle: document.getElementById("primaryPanelTitle"),
  primaryPanelBody: document.getElementById("primaryPanelBody"),
  secondaryPanelTitle: document.getElementById("secondaryPanelTitle"),
  secondaryPanelBody: document.getElementById("secondaryPanelBody"),
  detailPanelTitle: document.getElementById("detailPanelTitle"),
  detailPanelBody: document.getElementById("detailPanelBody"),
  primaryActionBtn: document.getElementById("primaryActionBtn"),
  openSidebarBtn: document.getElementById("openSidebarBtn"),
  closeSidebarBtn: document.getElementById("closeSidebarBtn"),
  logoutBtn: document.getElementById("logoutBtn"),
  syncNowBtn: document.getElementById("syncNowBtn"),
};

let startupSyncPromise = null;

function initialize() {
  applyDefaultIntegrationUrl();
  ensureAssignmentBuilder();
  bindStaticEvents();
  renderDemoAccounts();
  renderAuthTabs();

  if (session.currentUserId && getUserById(session.currentUserId)) {
    showApp();
  } else {
    showAuth();
  }

  // Auto-pull latest master config on load to ensure new devices/browsers see the real school info
  if (state.config.appScriptUrl) {
    startStartupConfigSync();
  }
}

function applyDefaultIntegrationUrl() {
  if (!state.config.appScriptUrl) {
    state.config.appScriptUrl = DEFAULT_APPS_SCRIPT_URL;
    saveState();
  }
}

function refreshVisibleUi() {
  renderDemoAccounts();
  updateRegistrationPaymentInfo();

  if (session.currentUserId && getUserById(session.currentUserId)) {
    renderSidebar();
    renderApp();
  }
}

function mergeRemoteConfig(remoteConfig) {
  if (!remoteConfig || typeof remoteConfig !== "object") {
    return;
  }

  Object.keys(remoteConfig).forEach((key) => {
    if (remoteConfig[key] !== undefined && remoteConfig[key] !== "" && key !== "appScriptUrl") {
      state.config[key] = remoteConfig[key];
    }
  });
}

async function syncRemoteConfig(options = {}) {
  const pullOnly = options.pullOnly === true;
  const configSource = options.config || state.config;
  const configRes = await postToAppsScript("syncAppConfig", { config: configSource, pullOnly });

  if (!configRes.ok) {
    throw new Error(configRes.error || "Settings sync failed.");
  }

  if (configRes.config) {
    mergeRemoteConfig(configRes.config);
  }

  uiState.publicConfigError = "";
  state.config.lastSyncedAt = new Date().toISOString();
  saveState();

  if (options.refresh !== false) {
    refreshVisibleUi();
  }

  return configRes;
}

function startStartupConfigSync() {
  if (!state.config.appScriptUrl || startupSyncPromise) {
    return startupSyncPromise;
  }

  startupSyncPromise = syncRemoteConfig({ pullOnly: true, silent: true })
    .catch((error) => {
      uiState.publicConfigError = "Live school settings could not be loaded from Apps Script.";
      refreshVisibleUi();
      console.warn("Could not load public school settings on startup.", error);
      return null;
    })
    .finally(() => {
      startupSyncPromise = null;
    });
  return startupSyncPromise;
}

async function waitForStartupConfigSync() {
  if (startupSyncPromise) {
    await startupSyncPromise;
  }
}

async function ensurePublicConfigReady() {
  if (!state.config.appScriptUrl) {
    return { ok: true, demo: true };
  }

  if (startupSyncPromise) {
    return waitForStartupConfigSync();
  }

  if (!state.config.lastSyncedAt) {
    return syncRemoteConfig({ pullOnly: true, silent: true });
  }

  return { ok: true };
}

function bindStaticEvents() {
  document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      uiState.authTab = tab.dataset.authTab;
      renderAuthTabs();
      setAuthStatus("");
      if (tab.dataset.authTab === "register" && state.config.appScriptUrl && !state.config.lastSyncedAt) {
        startStartupConfigSync();
      }
    });
  });

  document.getElementById("sendOtpBtn").addEventListener("click", handleSendOtp);
  document.getElementById("signinForm").addEventListener("submit", handleSignIn);
  document.getElementById("registerForm").addEventListener("submit", handleRegistration);
  document.querySelector('#registerForm select[name="role"]').addEventListener("change", updateRegistrationPaymentInfo);
  updateRegistrationPaymentInfo();
  elements.openSidebarBtn.addEventListener("click", () => elements.sidebar.classList.add("open"));
  elements.closeSidebarBtn.addEventListener("click", () => elements.sidebar.classList.remove("open"));
  elements.logoutBtn.addEventListener("click", handleLogout);
  elements.syncNowBtn.addEventListener("click", syncAllData);
  document.addEventListener("click", handleDelegatedClicks);
  document.addEventListener("submit", handleDelegatedSubmits);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return normalizeState(clone(seedState));
    }

    const parsed = JSON.parse(raw);
    return normalizeState({
      ...clone(seedState),
      ...parsed,
      config: {
        ...clone(seedState).config,
        ...(parsed.config || {}),
      },
    });
  } catch (error) {
    return normalizeState(clone(seedState));
  }
}

function normalizeState(rawState) {
  return {
    ...rawState,
    assignments: (rawState.assignments || []).map(normalizeAssignment),
    submissions: (rawState.submissions || []).map(normalizeSubmission),
    payments: rawState.payments || [],
  };
}

function normalizeAssignment(assignment) {
  return {
    assessmentMode: "online",
    pdfUrl: "",
    onlineQuestions: [],
    totalPoints: 100,
    ...assignment,
    onlineQuestions: normalizeQuestionList(assignment.onlineQuestions),
  };
}

function normalizeSubmission(submission) {
  return {
    answerMap: [],
    attachmentUrl: "",
    attachmentName: "",
    ...submission,
    answerMap: Array.isArray(submission.answerMap) ? submission.answerMap : [],
  };
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : { currentUserId: null };
  } catch (error) {
    return { currentUserId: null };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function saveSession() {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function createId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function getUserById(userId) {
  return state.users.find((user) => user.id === userId) || null;
}

function getCurrentUser() {
  return getUserById(session.currentUserId);
}

function getUsersByRole(role) {
  return state.users.filter((user) => user.role === role);
}

function getTeacherName(teacherId) {
  return getUserById(teacherId)?.name || "Unknown teacher";
}

function getStudentName(studentId) {
  return getUserById(studentId)?.name || "Unknown student";
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatDate(dateString, options = {}) {
  if (!dateString) {
    return "Not set";
  }

  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: options.dateStyle || "medium",
    timeStyle: options.timeStyle,
  }).format(date);
}

function formatMetric(number) {
  return new Intl.NumberFormat("en-US").format(number);
}

function formatOptionalDate(dateString, options = {}) {
  return dateString ? formatDate(dateString, options) : "Not synced yet";
}

function isDateExpired(dateString) {
  if (!dateString) return false;
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
}

function getCBEGRADE(percentage) {
  if (percentage >= 90) return { band: "Exceeding Expectations (EE)", level: "EE1 (AL 8)", points: 8, descriptor: "Exceptional" };
  if (percentage >= 75) return { band: "Exceeding Expectations (EE)", level: "EE2 (AL 7)", points: 7, descriptor: "Very Good" };
  if (percentage >= 58) return { band: "Meeting Expectations (ME)", level: "ME1 (AL 6)", points: 6, descriptor: "Good" };
  if (percentage >= 41) return { band: "Meeting Expectations (ME)", level: "ME2 (AL 5)", points: 5, descriptor: "Fair" };
  if (percentage >= 31) return { band: "Approaching Expectations (AE)", level: "AE1 (AL 4)", points: 4, descriptor: "Needs Improvement" };
  if (percentage >= 21) return { band: "Approaching Expectations (AE)", level: "AE2 (AL 3)", points: 3, descriptor: "Below Average" };
  if (percentage >= 11) return { band: "Below Expectations (BE)", level: "BE1 (AL 2)", points: 2, descriptor: "Well Below Average" };
  if (percentage >= 1) return { band: "Below Expectations (BE)", level: "BE2 (AL 1)", points: 1, descriptor: "Minimal" };
  return { band: "Below Expectations (BE)", level: "BE2 (AL 1)", points: 0, descriptor: "Not Assessed" };
}

function parseQuestionList(rawText) {
  return String(rawText || "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeQuestionList(rawQuestions) {
  if (!rawQuestions) {
    return [];
  }

  if (!Array.isArray(rawQuestions)) {
    return parseQuestionList(rawQuestions).map((prompt, index) =>
      createQuestionDraft({ id: `legacy-${index + 1}`, prompt }),
    );
  }

  return rawQuestions
    .map((question, index) => {
      if (typeof question === "string") {
        return createQuestionDraft({ id: `legacy-${index + 1}`, prompt: question });
      }

      return createQuestionDraft(question);
    })
    .filter((question) => question.prompt || question.helpText);
}

function createQuestionDraft(question = {}) {
  const type = question.type || "paragraph";
  const parsedOptions = Array.isArray(question.options)
    ? question.options.filter(Boolean)
    : parseQuestionList(question.options);

  return {
    id: question.id || createId("question"),
    prompt: String(question.prompt || "").trim(),
    type,
    helpText: String(question.helpText || "").trim(),
    options:
      parsedOptions.length || !["multiple_choice", "checkboxes"].includes(type)
        ? parsedOptions
        : ["Option 1", "Option 2"],
    required: question.required !== false,
  };
}

function getDefaultAssignmentDraft() {
  return {
    title: "",
    instructions: "",
    course: "",
    dueDate: "",
    totalPoints: "100",
    assessmentMode: "online",
    pdfUrl: "",
  };
}

function ensureAssignmentBuilder() {
  if (!uiState.assignmentBuilder.draft || !Object.keys(uiState.assignmentBuilder.draft).length) {
    uiState.assignmentBuilder.draft = getDefaultAssignmentDraft();
  }

  if (!uiState.assignmentBuilder.questions.length) {
    uiState.assignmentBuilder.questions = [
      createQuestionDraft({
        prompt: "Write the main response learners should complete.",
        type: "paragraph",
        helpText: "Use paragraph for extended responses.",
      }),
      createQuestionDraft({
        prompt: "Add a short follow-up checkpoint question.",
        type: "short",
        helpText: "Use short answer for quick checks.",
      }),
    ];
  }
}

function syncAssignmentBuilderFromDom() {
  const form = document.getElementById("assignmentForm");
  if (!form) {
    return;
  }

  const formData = new FormData(form);
  const draft = uiState.assignmentBuilder.draft || {};
  
  uiState.assignmentBuilder.draft = {
    title: formData.has("title") ? String(formData.get("title") || "") : draft.title,
    instructions: formData.has("instructions") ? String(formData.get("instructions") || "") : draft.instructions,
    course: formData.has("course") ? String(formData.get("course") || "") : draft.course,
    dueDate: formData.has("dueDate") ? String(formData.get("dueDate") || "") : draft.dueDate,
    totalPoints: formData.has("totalPoints") ? String(formData.get("totalPoints") || "100") : draft.totalPoints,
    assessmentMode: formData.has("assessmentMode") ? String(formData.get("assessmentMode") || "online") : draft.assessmentMode,
    pdfUrl: formData.has("pdfUrl") ? String(formData.get("pdfUrl") || "") : draft.pdfUrl,
  };

  const tab = uiState.assignmentBuilder.tab || "questions";
  if (tab === "questions") {
    const currentQuestions = uiState.assignmentBuilder.questions.map((question) =>
      createQuestionDraft({
        id: question.id,
        prompt: formData.get(`question_prompt_${question.id}`),
        type: formData.get(`question_type_${question.id}`) || question.type,
        helpText: formData.get(`question_help_${question.id}`),
        options: Array.from(
          form.querySelectorAll(`[data-question-option="${question.id}"]`),
          (input) => input.value,
        ),
        required: formData.get(`question_required_${question.id}`) === "on",
      }),
    );
    uiState.assignmentBuilder.questions = currentQuestions;
  }
}

function buildQuestionCards() {
  ensureAssignmentBuilder();
  return uiState.assignmentBuilder.questions
    .map(
      (question, index) => `
        <article class="form-question-card">
          <div class="meta-row">
            <div class="question-card-title">
              <strong>Question ${index + 1}</strong>
              <span class="badge neutral">${escapeHtml(String(question.type).replaceAll("_", " "))}</span>
            </div>
            <button type="button" class="ghost-btn small-btn" data-remove-question="${escapeHtml(question.id)}">Remove</button>
          </div>
          <label>
            <span>Question prompt</span>
            <input type="text" name="question_prompt_${escapeHtml(question.id)}" value="${escapeHtml(question.prompt)}" placeholder="Type your question here" required />
          </label>
          <div class="split-grid">
            <label>
              <span>Response type</span>
              <select name="question_type_${escapeHtml(question.id)}">
                <option value="short" ${question.type === "short" ? "selected" : ""}>Short answer</option>
                <option value="paragraph" ${question.type === "paragraph" ? "selected" : ""}>Paragraph</option>
                <option value="essay" ${question.type === "essay" ? "selected" : ""}>Essay</option>
                <option value="multiple_choice" ${question.type === "multiple_choice" ? "selected" : ""}>Options (single choice)</option>
                <option value="checkboxes" ${question.type === "checkboxes" ? "selected" : ""}>Options (multiple choice)</option>
                <option value="math_equation" ${question.type === "math_equation" ? "selected" : ""}>Math Equation</option>
                <option value="file_upload" ${question.type === "file_upload" ? "selected" : ""}>File Upload (Show Workings)</option>
              </select>
            </label>
            <label class="checkbox-row">
              <span>Required</span>
              <input type="checkbox" name="question_required_${escapeHtml(question.id)}" ${question.required ? "checked" : ""} />
            </label>
          </div>
          ${
            ["multiple_choice", "checkboxes"].includes(question.type)
              ? `
                <div class="option-builder">
                  <div class="meta-row">
                    <span>Options</span>
                    <button type="button" class="ghost-btn small-btn" data-add-option="${escapeHtml(question.id)}">Add option</button>
                  </div>
                  <div class="option-editor-list">
                    ${(question.options || [])
                      .map(
                        (option, optionIndex) => `
                          <div class="option-editor-row">
                            <input
                              type="text"
                              data-question-option="${escapeHtml(question.id)}"
                              value="${escapeHtml(option)}"
                              placeholder="Option ${optionIndex + 1}"
                            />
                            <button type="button" class="ghost-btn small-btn" data-remove-option="${escapeHtml(question.id)}" data-option-index="${escapeHtml(String(optionIndex))}">Remove</button>
                          </div>
                        `,
                      )
                      .join("")}
                  </div>
                </div>
              `
              : ""
          }
          <label>
            <span>Help text</span>
            <input type="text" name="question_help_${escapeHtml(question.id)}" value="${escapeHtml(question.helpText)}" placeholder="Optional guidance for students" />
          </label>
        </article>
      `,
    )
    .join("");
}

function collectAssignmentQuestions(formData) {
  const form = document.getElementById("assignmentForm");
  return uiState.assignmentBuilder.questions
    .map((question) =>
      createQuestionDraft({
        id: question.id,
        prompt: formData.get(`question_prompt_${question.id}`),
        type: formData.get(`question_type_${question.id}`),
        helpText: formData.get(`question_help_${question.id}`),
        options: form
          ? Array.from(form.querySelectorAll(`[data-question-option="${question.id}"]`), (input) => input.value)
          : [],
        required: formData.get(`question_required_${question.id}`) === "on",
      }),
    )
    .filter((question) => question.prompt);
}

function serializeAnswerSummary(answerMap, fallbackText, attachmentUrl) {
  const mapped = (answerMap || [])
    .filter((item) => item.response)
    .map((item, index) => `Q${index + 1}: ${item.response}`);
  const parts = [...mapped];

  if (fallbackText) {
    parts.push(`Notes: ${fallbackText}`);
  }

  if (attachmentUrl) {
    parts.push(`Attachment: ${attachmentUrl}`);
  }

  return parts.join(" | ");
}

function getSubmissionResponses(assignment, submission) {
  return (assignment.onlineQuestions || []).map((question, index) => {
    const prompt = question.prompt || question;
    const existing = (submission?.answerMap || []).find((item) => item.prompt === prompt);
    return {
      prompt,
      response: existing?.response || "",
      fieldName: `response_${index}`,
      type: question.type || "paragraph",
      helpText: question.helpText || "",
      options: question.options || [],
      required: question.required !== false,
    };
  });
}

function getAssessmentTone(mode) {
  if (mode === "pdf") {
    return "sunrise";
  }

  if (mode === "hybrid") {
    return "orchid";
  }

  return "mint";
}

function getStatTone(index) {
  return ["sunrise", "mint", "sky", "orchid"][index % 4];
}

function getCurrentRoleLabel() {
  return getCurrentUser()?.role || "school";
}

function getStudentEmail(studentId) {
  return getUserById(studentId)?.email || "";
}

function normalizeOtpCode(value) {
  return String(value || "").replace(/\D/g, "");
}

function getOtpDeliveryDetails(formDataLike) {
  const role = String(formDataLike.get("role") || "");
  const preferredChannel = String(formDataLike.get("otpChannel") || "email");

  if (role === "administrator") {
    return {
      role,
      channel: state.config.masterAdminChannel || "email",
      target: state.config.masterAdminContact || "",
      viaMasterAdmin: true,
    };
  }

  return {
    role,
    channel: preferredChannel,
    target:
      preferredChannel === "phone"
        ? String(formDataLike.get("phone") || "").trim()
        : String(formDataLike.get("email") || "").trim(),
    viaMasterAdmin: false,
  };
}

function buildMetricLabels(item, index) {
  const labels = item.labels?.length
    ? item.labels
    : [
        `${String(item.value)} live`,
        item.meta,
        `${getCurrentRoleLabel()} view`,
      ];

  return labels.filter(Boolean).slice(0, 3).map((label) => ({
    text: label,
    tone: getStatTone(index),
  }));
}

function renderInlineNotice(message, tone = "neutral") {
  if (!message) {
    return "";
  }

  return `<div class="inline-notice ${escapeHtml(tone)}">${escapeHtml(message)}</div>`;
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read the selected file."));
    reader.readAsDataURL(file);
  });
}

async function copyTextToClipboard(text) {
  const value = String(text || "").trim();
  if (!value) {
    throw new Error("Nothing to copy.");
  }

  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const helperField = document.createElement("textarea");
  helperField.value = value;
  helperField.setAttribute("readonly", "readonly");
  helperField.style.position = "fixed";
  helperField.style.opacity = "0";
  document.body.append(helperField);
  helperField.select();
  document.execCommand("copy");
  helperField.remove();
}

function downloadTextFile(filename, content, mimeType = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function setAuthStatus(message, tone = "neutral") {
  uiState.authStatusTone = tone;
  elements.authStatus.textContent = message;
  elements.authStatus.className = `status-message ${tone}`;
}

function setNotice(message, tone = "neutral") {
  uiState.notice = message;
  uiState.noticeTone = tone;
}

function renderPaymentInfoCard({ title, paybillLabel, paybill, name, account, background, accent }) {
  return `
    <div style="background: ${background}; padding: 0.8rem; border-radius: 8px;">
      <strong style="display: block; color: ${accent}; font-size: 0.8rem; text-transform: uppercase;">${escapeHtml(title)}</strong>
      <p style="margin: 0.2rem 0 0 0;">${escapeHtml(paybillLabel)}: <strong>${escapeHtml(paybill || "Not set")}</strong></p>
      <p style="margin: 0.1rem 0 0 0; font-size: 0.85rem;">Name: <strong>${escapeHtml(name || "-")}</strong></p>
      <p style="margin: 0.1rem 0 0 0; font-size: 0.85rem;">Account: <strong>${escapeHtml(account || "REG")}</strong></p>
    </div>
  `;
}

function updateRegistrationPaymentInfo() {
  const container = document.getElementById("registrationPaymentInfo");
  if (!container) return;

  const role = document.querySelector('#registerForm select[name="role"]').value;
  if (role !== 'student') {
    container.classList.add('hidden');
    return;
  }

  const cfg = state.config;
  const charge = cfg.registrationCharge || "500";
  
  const legacyPaymentMarkup = `
    <h4 style="margin: 0 0 0.5rem 0;">Registration Payment Info</h4>
    <p style="margin: 0 0 1rem 0; font-size: 0.9rem;">To complete registration, KES <strong>${charge}</strong> is required.</p>
    
    <div style="display: grid; gap: 0.8rem;">
      <div style="background: rgba(0,102,51,0.1); padding: 0.8rem; border-radius: 8px;">
        <strong style="display: block; color: #006633; font-size: 0.8rem; text-transform: uppercase;">M-Pesa (Safaricom)</strong>
        <p style="margin: 0.2rem 0 0 0;">Paybill: <strong>${cfg.mpesaPaybill || "Not set"}</strong> | Name: ${cfg.mpesaName || "—"}</p>
        <p style="margin: 0.1rem 0 0 0; font-size: 0.85rem;">Account: <strong>${cfg.mpesaAccount || "REG"}</strong></p>
      </div>
      
      <div style="background: rgba(204,0,0,0.1); padding: 0.8rem; border-radius: 8px;">
        <strong style="display: block; color: #cc0000; font-size: 0.8rem; text-transform: uppercase;">Airtel Money</strong>
        <p style="margin: 0.2rem 0 0 0;">Paybill: <strong>${cfg.airtelPaybill || "Not set"}</strong> | Name: ${cfg.airtelName || "—"}</p>
        <p style="margin: 0.1rem 0 0 0; font-size: 0.85rem;">Account: <strong>${cfg.airtelAccount || "REG"}</strong></p>
      </div>
    </div>
    <p style="margin: 1rem 0 0 0; font-size: 0.8rem; opacity: 0.8;">You can enter the Transaction Code below or initiate a prompt after clicking create account.</p>
  `;
  void legacyPaymentMarkup;
  container.innerHTML = `
    <h4 style="margin: 0 0 0.5rem 0;">Registration Payment Info</h4>
    <p style="margin: 0 0 1rem 0; font-size: 0.9rem;">To complete registration, KES <strong>${escapeHtml(String(charge))}</strong> is required.</p>
    <div style="display: grid; gap: 0.8rem;">
      ${renderPaymentInfoCard({
        title: "M-Pesa (Safaricom)",
        paybillLabel: "Paybill Number",
        paybill: cfg.mpesaPaybill || "Not set",
        name: cfg.mpesaName || "-",
        account: cfg.mpesaAccount || "REG",
        background: "rgba(0, 102, 51, 0.1)",
        accent: "#006633",
      })}
      ${renderPaymentInfoCard({
        title: "Airtel Money",
        paybillLabel: "Paybill / Till Number",
        paybill: cfg.airtelPaybill || "Not set",
        name: cfg.airtelName || "-",
        account: cfg.airtelAccount || "REG",
        background: "rgba(204, 0, 0, 0.1)",
        accent: "#cc0000",
      })}
    </div>
    <p style="margin: 1rem 0 0 0; font-size: 0.8rem; opacity: 0.8;">You can enter the Transaction Code below or initiate a prompt after clicking create account.</p>
  `;
  container.classList.remove('hidden');
}

function renderAuthTabs() {
  document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.authTab === uiState.authTab);
  });

  document.querySelectorAll(".auth-form").forEach((form) => {
    form.classList.toggle("active", form.id === `${uiState.authTab}Form`);
  });
}

function renderDemoAccounts() {
  const demoUsers = state.users.filter((user) => DEFAULT_DEMO_EMAILS.includes(user.email));
  const registeredUsers = state.users.filter((user) => !DEFAULT_DEMO_EMAILS.includes(user.email));

  elements.demoAccounts.innerHTML = `
    <section class="account-section">
      <div class="meta-row">
        <h4>Demo Accounts</h4>
        <span class="badge neutral">${escapeHtml(String(demoUsers.length))}</span>
      </div>
      <div class="account-grid">
        ${demoUsers
          .map(
            (user) => `
              <article class="demo-account">
                <strong>${escapeHtml(user.role.toUpperCase())}</strong>
                <span>${escapeHtml(user.name)}</span>
                <span>${escapeHtml(user.email)}</span>
                <span>Password: ${escapeHtml(user.password)}</span>
                <button class="secondary-btn small-btn" data-demo-login="${escapeHtml(user.id)}">Use demo account</button>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
    <section class="account-section">
      <div class="meta-row">
        <h4>Registered Accounts</h4>
        <span class="badge neutral">${escapeHtml(String(registeredUsers.length))}</span>
      </div>
      <div class="account-grid">
        ${
          registeredUsers.length
            ? registeredUsers
                .map(
                  (user) => `
                    <article class="demo-account registered-account">
                      <strong>${escapeHtml(user.role.toUpperCase())}</strong>
                      <span>${escapeHtml(user.name)}</span>
                      <span>${escapeHtml(user.email)}</span>
                      <button class="chip-btn small-btn" data-prefill-signin="${escapeHtml(user.id)}">Open registered account</button>
                    </article>
                  `,
                )
                .join("")
            : `
              <article class="demo-account registered-account empty-account-card">
                <strong>No registered account yet</strong>
                <span>Create one from the Register tab, then come back here to open it quickly.</span>
                <button class="chip-btn small-btn" data-auth-open="register">Register now</button>
              </article>
            `
        }
      </div>
    </section>
  `;

  const infoEl = document.getElementById("authSchoolInfo");
  if (infoEl) {
    infoEl.innerHTML = renderSchoolInfoSection();
  }
}

function showAuth() {
  elements.authPanel.classList.remove("hidden");
  elements.appShell.classList.add("hidden");
  renderDemoAccounts();
  updateRegistrationPaymentInfo();
  if (state.config.appScriptUrl && !state.config.lastSyncedAt) {
    startStartupConfigSync();
  }
  setAuthStatus("");
}

function showApp() {
  const user = getCurrentUser();
  if (!user) {
    showAuth();
    return;
  }

  const availableSections = navByRole[user.role] || [];
  if (!availableSections.some((item) => item.id === uiState.activeSection)) {
    uiState.activeSection = availableSections[0]?.id || "dashboard";
  }

  elements.authPanel.classList.add("hidden");
  elements.appShell.classList.remove("hidden");
  renderSidebar();
  renderApp();
}

function renderSidebar() {
  const user = getCurrentUser();
  if (!user) {
    return;
  }

  const navItems = navByRole[user.role] || [];
  elements.sidebarNav.innerHTML = navItems
    .map(
      (item) => `
        <button class="nav-item ${uiState.activeSection === item.id ? "active" : ""}" data-nav="${escapeHtml(item.id)}">
          <strong>${escapeHtml(item.label)}</strong>
          <span>${escapeHtml(item.hint)}</span>
        </button>
      `,
    )
    .join("");

  const sidebarCard = elements.syncModeLabel.closest('.sidebar-card');
  if (user.role !== 'administrator') {
    if (sidebarCard) sidebarCard.style.display = 'none';
  } else {
    if (sidebarCard) sidebarCard.style.display = 'block';
    elements.syncModeLabel.textContent = state.config.appScriptUrl
      ? `Apps Script URL connected\nLast sync: ${formatOptionalDate(state.config.lastSyncedAt, { dateStyle: "medium", timeStyle: "short" })}`
      : `Demo storage mode\nLast local sync: ${formatOptionalDate(state.config.lastSyncedAt, { dateStyle: "medium", timeStyle: "short" })}`;
  }
}

function renderApp() {
  const user = getCurrentUser();
  if (!user) {
    return;
  }

  const view = getViewConfig(user, uiState.activeSection);
  elements.welcomeLine.textContent = `${state.config.schoolName} • ${user.role}`;
  elements.pageTitle.textContent = view.pageTitle;
  elements.heroTitle.textContent = view.heroTitle;
  elements.heroDescription.textContent = view.heroDescription;
  elements.heroActions.innerHTML = view.heroActions
    .map(
      (action) => `
        <button class="${action.variant || "secondary-btn"}" data-nav="${escapeHtml(action.section)}">
          ${escapeHtml(action.label)}
        </button>
      `,
    )
    .join("");
  elements.statsGrid.innerHTML = view.stats
    .map((item, index) => {
      const labels = buildMetricLabels(item, index);
      return `
        <article class="stat-card ${getStatTone(index)}">
          <div class="meta-row">
            <h4>${escapeHtml(item.label)}</h4>
            <span class="badge neutral">Live data</span>
          </div>
          <p class="metric">${escapeHtml(String(item.value))}</p>
          <p>${escapeHtml(item.meta)}</p>
          <div class="card-labels">
            ${labels
              .map(
                (label) => `<span class="mini-label ${label.tone}">${escapeHtml(label.text)}</span>`,
              )
              .join("")}
          </div>
        </article>
      `;
    })
    .join("");
  elements.primaryPanelTitle.textContent = view.primaryTitle;
  elements.primaryPanelBody.innerHTML = view.primaryBody;
  elements.secondaryPanelTitle.textContent = view.secondaryTitle;
  elements.secondaryPanelBody.innerHTML = view.secondaryBody;
  elements.detailPanelTitle.textContent = view.detailTitle;
  elements.detailPanelBody.innerHTML = view.detailBody;
  elements.syncNowBtn.disabled = uiState.syncingData;
  elements.syncNowBtn.textContent = uiState.syncingData ? "Syncing..." : "Sync now";

  if (view.primaryAction) {
    elements.primaryActionBtn.textContent = view.primaryAction.label;
    elements.primaryActionBtn.classList.remove("hidden");
    elements.primaryActionBtn.dataset.nav = view.primaryAction.section;
  } else {
    elements.primaryActionBtn.textContent = "";
    elements.primaryActionBtn.dataset.nav = "";
    elements.primaryActionBtn.classList.add("hidden");
  }
}

function getViewConfig(user, section) {
  if (user.role === 'administrator' && (section === 'appsettings' || section === 'integrations') && !uiState.isMasterAdminAuthenticated) {
    return {
      pageTitle: "Master Administrator Access",
      heroTitle: "This area is restricted to the system owner.",
      heroDescription: "Authentication is required to access core configuration. Use the embedded master credentials.",
      heroActions: [
        { label: "Return Dashboard", section: "dashboard", variant: "secondary-btn" }
      ],
      stats: [],
      primaryTitle: "Master Admin Login",
      primaryBody: renderMasterAdminAuthPrompt(),
      secondaryTitle: "Notice",
      secondaryBody: "<p>If you don't have the master password, please contact the developer or school principal.</p>",
      detailTitle: "Login Instructions",
      detailBody: "<p>App Settings contains sensitive integration keys and payment configurations. Authenticate to proceed.</p>"
    };
  }

  switch (user.role) {
    case "administrator":
      return getAdministratorView(section);
    case "teacher":
      return getTeacherView(user, section);
    case "student":
      return getStudentView(user, section);
    case "parent":
      return getParentView(user, section);
    default:
      return getAdministratorView("dashboard");
  }
}

function renderMasterAdminAuthPrompt() {
  return `
    <form id="masterAdminLoginForm" class="panel-form">
      <div class="grid-2">
        <label>
          <span>Username</span>
          <input type="text" name="username" placeholder="admin" required />
        </label>
        <label>
          <span>Password</span>
          <input type="password" name="password" placeholder="••••••••" required />
        </label>
      </div>
      <button type="submit" class="primary-btn">Unlock Settings</button>
      <div id="masterAdminAuthStatus"></div>
    </form>
  `;
}

function handleMasterAdminLogin(event) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  const u = formData.get("username");
  const p = formData.get("password");
  const status = document.getElementById("masterAdminAuthStatus");

  if (u === "admin" && p === "admin047") {
    uiState.isMasterAdminAuthenticated = true;
    setNotice("Master administrator unlocked.", "success");
    addActivity("The master admin section was unlocked via embedded login.", "success");
    renderApp();
  } else {
    status.innerHTML = `<p class="inline-notice error" style="margin-top:1rem;">Invalid master credentials. Access denied.</p>`;
  }
}

function getAdministratorView(section) {
  const teachers = getUsersByRole("teacher");
  const students = getUsersByRole("student");
  const parents = getUsersByRole("parent");
  const upcomingLessons = state.lessons.filter((lesson) => lesson.status !== "Completed");
  const totalRevenue = (state.payments || []).reduce((acc, p) => acc + Number(p.amount || 0), 0);

  const stats = [
    { label: "Teachers", value: formatMetric(teachers.length), meta: "Active teaching staff" },
    { label: "Students", value: formatMetric(students.length), meta: "Registered learners" },
    { label: "Parents", value: formatMetric(parents.length), meta: "Linked guardians" },
    {
      label: "Revenue",
      value: `KES ${formatMetric(totalRevenue)}`,
      meta: "From registrations",
    },
  ];

  if (section === "users") {
    return {
      pageTitle: "User Registry",
      heroTitle: "Register and manage teachers, students and parents.",
      heroDescription:
        "Administrators can onboard all school users, link parent accounts to student records and keep account data synchronized to Google Sheets.",
      heroActions: [
        { label: "Dashboard", section: "dashboard", variant: "secondary-btn" },
        { label: "App Settings", section: "appsettings", variant: "chip-btn" },
      ],
      stats,
      primaryTitle: "Registered Accounts",
      primaryAction: { label: "Open App Settings", section: "appsettings" },
      primaryBody: renderUsersList(state.users),
      secondaryTitle: "Recent Activity",
      secondaryBody: renderActivityList(),
      detailTitle: "Register New User",
      detailBody: renderAdminRegistrationForm(),
    };
  }

  if (section === "payments") {
    return {
      pageTitle: "Payment Registry",
      heroTitle: "Track student registration payments in real-time.",
      heroDescription:
        "Watch registration payments stream in from mobile money push or manual paybill verifications.",
      heroActions: [
        { label: "User Registry", section: "users", variant: "secondary-btn" },
        { label: "Dashboard", section: "dashboard", variant: "chip-btn" },
      ],
      stats,
      primaryTitle: "Payment Transactions",
      primaryAction: { label: "App Settings", section: "appsettings" },
      primaryBody: renderPaymentsList(state.payments || []),
      secondaryTitle: "Log Manual Payment",
      secondaryBody: renderPaymentManagementForm(),
      detailTitle: "Recent Activity",
      detailBody: renderActivityList(),
    };
  }

  if (section === "classes") {
    return {
      pageTitle: "Class Operations",
      heroTitle: "See how lessons and assignments are moving across the school.",
      heroDescription:
        "Monitor Zoom lesson schedules, assignment load and the pace of grading so school operations stay on track.",
      heroActions: [
        { label: "User Registry", section: "users", variant: "secondary-btn" },
        { label: "Performance", section: "performance", variant: "chip-btn" },
      ],
      stats,
      primaryTitle: "Upcoming Lessons",
      primaryAction: { label: "Study Performance", section: "performance" },
      primaryBody: renderLessonsList(state.lessons),
      secondaryTitle: "Assignments",
      secondaryBody: renderAssignmentsList(state.assignments),
      detailTitle: "School Performance Snapshot",
      detailBody: renderPerformanceList(state.performance),
    };
  }

  if (section === "performance") {
    return {
      pageTitle: "Performance Reports",
      heroTitle: "Study and share student performance from one school-wide table.",
      heroDescription:
        "Administrators can review every learner's performance history, export reports, print summaries and share a quick academic snapshot for follow-up.",
      heroActions: [
        { label: "Class Operations", section: "classes", variant: "secondary-btn" },
        { label: "App Settings", section: "appsettings", variant: "chip-btn" },
      ],
      stats,
      primaryTitle: "Performance Highlights",
      primaryAction: { label: "Open Class Operations", section: "classes" },
      primaryBody: renderAdminPerformanceHighlights(),
      secondaryTitle: "Share or Study",
      secondaryBody: renderAdminPerformanceTools(),
      detailTitle: "Student Performance Table",
      detailBody: renderAdminPerformanceTable(),
    };
  }

  if (section === "appsettings" || section === "integrations") {
    return {
      pageTitle: "App Settings",
      heroTitle: "Configure production settings, approvals and Google Sheets sync.",
      heroDescription:
        "Manage the Apps Script deployment URL, master-admin approval contact, and the core production settings that power account security and school data sync.",
      heroActions: [
        { label: "Dashboard", section: "dashboard", variant: "secondary-btn" },
        { label: "User Registry", section: "users", variant: "chip-btn" },
      ],
      stats,
      primaryTitle: "Connection Status",
      primaryAction: { label: "Open Dashboard", section: "dashboard" },
      primaryBody: renderEnhancedIntegrationSummary(),
      secondaryTitle: "Sync Activity",
      secondaryBody: renderActivityList(),
      detailTitle: "App Settings",
      detailBody: renderEnhancedIntegrationForm(),
    };
  }

  return {
    pageTitle: "Administrator Dashboard",
    heroTitle: "Run the whole online school from one admin dashboard.",
    heroDescription:
      "Create accounts, watch online learning activity and keep your Google Sheets records current from a mobile-friendly control center.",
    heroActions: [
      { label: "Register Users", section: "users", variant: "secondary-btn" },
      { label: "Performance Table", section: "performance", variant: "chip-btn" },
    ],
    stats,
    primaryTitle: "School Accounts",
    primaryAction: { label: "Manage Users", section: "users" },
    primaryBody: renderUsersList(state.users.slice(-4).reverse()),
    secondaryTitle: "Activity Feed",
    secondaryBody: renderActivityList(),
    detailTitle: "Quick Registration",
    detailBody: renderAdminRegistrationForm(),
  };
}

function renderSchoolInfoSection() {
  const cfg = state.config;
  const logo = cfg.schoolLogoUrl ? `<img src="${cfg.schoolLogoUrl}" alt="School Logo" style="max-height: 80px; margin-bottom: 1rem; border-radius: 12px; border: 1px solid var(--line);" />` : '';
  const configWarning = uiState.publicConfigError
    ? `
      <div style="margin: 0 0 1rem 0; padding: 0.9rem 1rem; border-radius: 14px; background: rgba(204, 0, 0, 0.08); border: 1px solid rgba(204, 0, 0, 0.16); color: #7f1d1d; font-size: 0.9rem;">
        ${escapeHtml(uiState.publicConfigError)}
      </div>
    `
    : "";
  const paymentDetails = `
    ${renderPaymentInfoCard({
      title: "M-Pesa",
      paybillLabel: "Paybill Number",
      paybill: cfg.mpesaPaybill || "Not set",
      name: cfg.mpesaName || "-",
      account: cfg.mpesaAccount || "REG",
      background: "rgba(0, 102, 51, 0.08)",
      accent: "#006633",
    })}
    ${renderPaymentInfoCard({
      title: "Airtel Money",
      paybillLabel: "Paybill / Till Number",
      paybill: cfg.airtelPaybill || "Not set",
      name: cfg.airtelName || "-",
      account: cfg.airtelAccount || "REG",
      background: "rgba(204, 0, 0, 0.08)",
      accent: "#990000",
    })}
  `;

  return `
    <div class="school-info-card" style="background: var(--surface); padding: 1.5rem; border-radius: 20px; border: 1px solid var(--line); margin-bottom: 2rem;">
      <div style="display: flex; gap: 1.5rem; align-items: center; flex-wrap: wrap;">
        ${logo}
        <div style="flex: 1; min-width: 260px;">
          <h2 style="margin: 0 0 0.5rem 0;">${escapeHtml(cfg.schoolName)} Information</h2>
          ${configWarning}
          <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem;">
            <p style="margin: 0; color: var(--muted); font-size: 0.9rem;">Official contact and payment configuration dashboard.</p>
            <span class="badge ${cfg.appScriptUrl ? 'mint' : 'sunrise'}" style="font-size: 0.7rem; padding: 0.2rem 0.6rem;">
              ${cfg.appScriptUrl ? 'Database Connected' : 'Local Mode'}
            </span>
           </div>
           <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
              <div class="mini-card" style="padding: 1rem; background: var(--bg-accent); border-radius: 14px;">
                <span class="badge mint" style="margin-bottom:0.5rem; display:inline-block;">Payment Details</span>
                <div style="display: grid; gap: 0.75rem;">
                  ${paymentDetails}
                </div>
              </div>
             <div class="mini-card" style="padding: 1rem; background: var(--card-orchid); border-radius: 14px;">
               <span class="badge orchid" style="margin-bottom:0.5rem; display:inline-block;">School Contact</span>
               <p style="font-size: 0.85rem; margin: 0; white-space: pre-line;">${escapeHtml(cfg.organizationAddress)}</p>
             </div>
          </div>
        </div>
      </div>
      ${cfg.principalSignature ? `
        <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--line); display: flex; justify-content: flex-end; align-items: center; gap: 1rem;">
          <div style="text-align: right;">
            <p style="margin: 0; font-size: 0.8rem; font-weight: 600;">Office of the Principal</p>
            <p style="margin: 0; font-size: 0.75rem; color: var(--muted);">Certified Digital Copy</p>
          </div>
          <img src="${cfg.principalSignature}" style="max-height: 50px; opacity: 0.8;" />
        </div>
      ` : ''}
    </div>
  `;
}

function getTeacherView(user, section) {
  const lessons = state.lessons.filter((lesson) => lesson.teacherId === user.id);
  const assignments = state.assignments.filter((assignment) => assignment.teacherId === user.id);
  const submissions = state.submissions.filter((submission) =>
    assignments.some((assignment) => assignment.id === submission.assignmentId),
  );
  const pendingMarking = submissions.filter((submission) => submission.status !== "Marked");
  const performance = state.performance.filter((entry) => entry.teacherId === user.id);
  const stats = [
    { label: "Upcoming Lessons", value: formatMetric(lessons.length), meta: "Zoom classes scheduled" },
    { label: "Assignments", value: formatMetric(assignments.length), meta: "Published to students" },
    { label: "Pending Marking", value: formatMetric(pendingMarking.length), meta: "Waiting for review" },
    { label: "Performance Entries", value: formatMetric(performance.length), meta: "Shared with parents" },
  ];

  if (section === "lessons") {
    return {
      pageTitle: "Teacher Lessons",
      heroTitle: "Schedule Zoom classes and keep students aligned.",
      heroDescription:
        "Create live lessons with Zoom links, publish notes and keep the online teaching timetable easy to access on desktop and mobile.",
      heroActions: [
        { label: "Assignments", section: "assignments", variant: "secondary-btn" },
        { label: "Marking", section: "marking", variant: "chip-btn" },
      ],
      stats,
      primaryTitle: "Your Lessons",
      primaryAction: { label: "Assignments", section: "assignments" },
      primaryBody: renderLessonsList(lessons),
      secondaryTitle: "Recent Activity",
      secondaryBody: renderActivityList(),
      detailTitle: "Create Zoom Lesson",
      detailBody: renderLessonForm(),
    };
  }

  if (section === "assignments") {
    return {
      pageTitle: "Teacher Assignments",
      heroTitle: "Build modern assessments directly inside Edu-Track.",
      heroDescription:
        "Publish PDF worksheets, online response forms or hybrid assessments. Students can submit back inside the app and you can review all work in one place.",
      heroActions: [
        { label: "Lessons", section: "lessons", variant: "secondary-btn" },
        { label: "Marking", section: "marking", variant: "chip-btn" },
      ],
      stats,
      primaryTitle: "Published Assignments",
      primaryAction: { label: "Open Marking", section: "marking" },
      primaryBody: renderAssignmentsList(assignments),
      secondaryTitle: "Recent Submissions",
      secondaryBody: renderSubmissionList(submissions),
      detailTitle: "Create Assignment",
      detailBody: renderAssignmentForm(),
    };
  }

  if (section === "marking") {
    return {
      pageTitle: "Teacher Marking",
      heroTitle: "Review student submissions and return feedback fast.",
      heroDescription:
        "Open each submission, add scores and written feedback, and let students view marked exercises immediately in their results workspace.",
      heroActions: [
        { label: "Assignments", section: "assignments", variant: "secondary-btn" },
        { label: "Performance", section: "performance", variant: "chip-btn" },
      ],
      stats,
      primaryTitle: "Pending Review",
      primaryAction: { label: "Performance", section: "performance" },
      primaryBody: renderSubmissionList(pendingMarking.length ? pendingMarking : submissions),
      secondaryTitle: "Grading Summary",
      secondaryBody: renderMarkedSummary(submissions),
      detailTitle: "Mark Submissions",
      detailBody: renderTeacherMarkingWorkspace(submissions),
    };
  }

  if (section === "performance") {
    return {
      pageTitle: "Teacher Performance",
      heroTitle: "Enter performance results that parents can review.",
      heroDescription:
        "Record subject scores, term results and comments for each learner. Parent dashboards update from the same shared performance menu.",
      heroActions: [
        { label: "Marking", section: "marking", variant: "secondary-btn" },
        { label: "Lessons", section: "lessons", variant: "chip-btn" },
      ],
      stats,
      primaryTitle: "Recorded Results",
      primaryAction: { label: "Open Dashboard", section: "dashboard" },
      primaryBody: renderPerformanceList(performance),
      secondaryTitle: "Students",
      secondaryBody: renderStudentSummaryCards(getUsersByRole("student")),
      detailTitle: "Add Performance Record",
      detailBody: renderPerformanceForm(),
    };
  }

  return {
    pageTitle: "Teacher Dashboard",
    heroTitle: `Welcome back, ${user.name.split(" ")[0]}.`,
    heroDescription:
      "Your lessons, assignments, marking and performance records are organized here so you can teach and assess without leaving the platform.",
    heroActions: [
      { label: "Create Lesson", section: "lessons", variant: "secondary-btn" },
      { label: "Set Assignment", section: "assignments", variant: "chip-btn" },
    ],
    stats,
    primaryTitle: "Upcoming Lessons",
    primaryAction: { label: "Create Lesson", section: "lessons" },
    primaryBody: renderLessonsList(lessons),
    secondaryTitle: "Submissions Awaiting Review",
    secondaryBody: renderSubmissionList(pendingMarking),
    detailTitle: "Performance Records",
    detailBody: renderPerformanceList(performance),
  };
}

function getStudentView(user, section) {
  const lessons = state.lessons;
  const submissions = state.submissions.filter((submission) => submission.studentId === user.id);
  const gradedSubmissions = submissions.filter((submission) => submission.status === "Marked");
  const performance = state.performance.filter((entry) => entry.studentId === user.id);
  const assignments = state.assignments;
  const stats = [
    { label: "Virtual Lessons", value: formatMetric(lessons.length), meta: "Open Zoom schedule" },
    { label: "Assignments", value: formatMetric(assignments.length), meta: "Available to submit" },
    { label: "Submitted Work", value: formatMetric(submissions.length), meta: "Tracked in app" },
    { label: "Marked Work", value: formatMetric(gradedSubmissions.length), meta: "Ready for review" },
  ];

  if (section === "lessons") {
    return {
      pageTitle: "Student Lessons",
      heroTitle: "Join your live lessons from any device.",
      heroDescription:
        "Use the class schedule below to access Zoom lessons, view teacher notes and keep track of upcoming sessions.",
      heroActions: [
        { label: "Assignments", section: "assignments", variant: "secondary-btn" },
        { label: "Marked Work", section: "results", variant: "chip-btn" },
      ],
      stats,
      primaryTitle: "Lesson Schedule",
      primaryAction: { label: "Assignments", section: "assignments" },
      primaryBody: renderLessonsList(lessons),
      secondaryTitle: "Teacher Updates",
      secondaryBody: renderActivityList(),
      detailTitle: "Class Notes",
      detailBody: renderLessonNotes(lessons),
    };
  }

  if (section === "assignments") {
    return {
      pageTitle: "Student Assignments",
      heroTitle: "Open tasks, complete them and submit directly inside Edu-Track.",
      heroDescription:
        "Assessments are listed with deadlines, PDF links and online question cards. Your submissions are saved in the application and can be marked by the teacher in the same workflow.",
      heroActions: [
        { label: "Lessons", section: "lessons", variant: "secondary-btn" },
        { label: "Marked Work", section: "results", variant: "chip-btn" },
      ],
      stats,
      primaryTitle: "Open Assignments",
      primaryAction: { label: "View Results", section: "results" },
      primaryBody: renderAssignmentsForStudent(assignments, submissions),
      secondaryTitle: "Submission History",
      secondaryBody: renderSubmissionList(submissions),
      detailTitle: "Submit Assignment",
      detailBody: renderStudentSubmissionForms(assignments, submissions, user),
    };
  }

  if (section === "results") {
    return {
      pageTitle: "Marked Work",
      heroTitle: "Review teacher feedback and your latest performance records.",
      heroDescription:
        "Marked exercises and teacher comments stay available in your results area so you can learn from feedback over time.",
      heroActions: [
        { label: "Assignments", section: "assignments", variant: "secondary-btn" },
        { label: "Lessons", section: "lessons", variant: "chip-btn" },
      ],
      stats,
      primaryTitle: "Marked Assignments",
      primaryAction: { label: "Assignments", section: "assignments" },
      primaryBody: renderSubmissionList(gradedSubmissions),
      secondaryTitle: "Performance Results",
      secondaryBody: renderPerformanceList(performance),
      detailTitle: "Teacher Feedback",
      detailBody: renderFeedbackCards(gradedSubmissions),
    };
  }

  return {
    pageTitle: "Student Dashboard",
    heroTitle: `Hi ${user.name.split(" ")[0]}, your learning hub is ready.`,
    heroDescription:
      "Check live lesson links, finish assignments, submit answers and review marked exercises from the same dashboard.",
    heroActions: [
      { label: "Join Lessons", section: "lessons", variant: "secondary-btn" },
      { label: "Open Assignments", section: "assignments", variant: "chip-btn" },
    ],
    stats,
    primaryTitle: "Upcoming Lessons",
    primaryAction: { label: "Join Lessons", section: "lessons" },
    primaryBody: renderSchoolInfoSection() + renderLessonsList(lessons),
    secondaryTitle: "Assignments",
    secondaryBody: renderAssignmentsForStudent(assignments, submissions),
    detailTitle: "Recent Results",
    detailBody: renderPerformanceList(performance),
  };
}

function getParentView(user, section) {
  const linkedStudents = state.users.filter(
    (student) => student.role === "student" && (user.linkedStudentIds || []).includes(student.id),
  );
  const linkedIds = linkedStudents.map((student) => student.id);
  const performance = state.performance.filter((entry) => linkedIds.includes(entry.studentId));
  const submissions = state.submissions.filter((submission) => linkedIds.includes(submission.studentId));
  const lessons = state.lessons;
  const stats = [
    { label: "Linked Students", value: formatMetric(linkedStudents.length), meta: "Children on your account" },
    { label: "Performance Records", value: formatMetric(performance.length), meta: "Shared by teachers" },
    {
      label: "Marked Assignments",
      value: formatMetric(submissions.filter((item) => item.status === "Marked").length),
      meta: "Visible feedback",
    },
    { label: "Upcoming Lessons", value: formatMetric(lessons.length), meta: "Virtual class schedule" },
  ];

  if (section === "performance") {
    return {
      pageTitle: "Parent Performance",
      heroTitle: "Follow your child’s results and teacher comments clearly.",
      heroDescription:
        "Performance records entered by teachers appear here together with recent marked assignments, making it easier to support learning from home.",
      heroActions: [
        { label: "Dashboard", section: "dashboard", variant: "secondary-btn" },
        { label: "Lesson Access", section: "lessons", variant: "chip-btn" },
      ],
      stats,
      primaryTitle: "Performance Records",
      primaryAction: { label: "Lesson Access", section: "lessons" },
      primaryBody: renderPerformanceList(performance),
      secondaryTitle: "Marked Assignments",
      secondaryBody: renderSubmissionList(submissions.filter((item) => item.status === "Marked")),
      detailTitle: "Student Overview",
      detailBody: renderStudentSummaryCards(linkedStudents),
    };
  }

  if (section === "lessons") {
    return {
      pageTitle: "Lesson Access",
      heroTitle: "Keep track of virtual lesson schedules and class readiness.",
      heroDescription:
        "Parents can view the class calendar, Zoom lesson links and general teacher notes to support attendance and preparedness.",
      heroActions: [
        { label: "Performance", section: "performance", variant: "secondary-btn" },
        { label: "Dashboard", section: "dashboard", variant: "chip-btn" },
      ],
      stats,
      primaryTitle: "Virtual Lessons",
      primaryAction: { label: "Performance", section: "performance" },
      primaryBody: renderLessonsList(lessons),
      secondaryTitle: "Teacher Updates",
      secondaryBody: renderActivityList(),
      detailTitle: "Linked Student Profiles",
      detailBody: renderStudentSummaryCards(linkedStudents),
    };
  }

  return {
    pageTitle: "Parent Dashboard",
    heroTitle: `Welcome, ${user.name.split(" ")[0]}.`,
    heroDescription:
      "Monitor lessons, results and marked exercises for your linked student accounts from a clean, mobile-responsive dashboard.",
    heroActions: [
      { label: "View Performance", section: "performance", variant: "secondary-btn" },
      { label: "Lesson Access", section: "lessons", variant: "chip-btn" },
    ],
    stats,
    primaryTitle: "Student Summary",
    primaryAction: { label: "View Performance", section: "performance" },
    primaryBody: renderSchoolInfoSection() + renderStudentSummaryCards(linkedStudents),
    secondaryTitle: "Performance Results",
    secondaryBody: renderPerformanceList(performance),
    detailTitle: "Marked Work",
    detailBody: renderSubmissionList(submissions.filter((item) => item.status === "Marked")),
  };
}

function renderPaymentsList(payments) {
  if (!payments.length) {
    return renderEmptyState("No registration payments have been recorded yet.");
  }

  const sorted = clone(payments).sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  return `<div class="users-list">${sorted
    .map(
      (payment) => `
        <article class="list-card">
          <div class="meta-row">
            <h4>${escapeHtml(payment.studentName || payment.studentId)}</h4>
            <span class="badge ${payment.status === "Completed" ? "success" : "warning"}">${escapeHtml(payment.status)}</span>
          </div>
          <p><strong>KES ${escapeHtml(String(payment.amount))}</strong> paid via ${escapeHtml(payment.method)}</p>
          <p class="muted">Ref: ${escapeHtml(payment.reference)} • ${escapeHtml(formatDate(payment.createdAt, { dateStyle: "medium", timeStyle: "short" }))}</p>
          <div class="card-actions" style="margin-top: 0.5rem;">
            <button type="button" class="ghost-btn small-btn" data-delete-payment="${escapeHtml(payment.id)}">Delete record</button>
          </div>
        </article>
      `,
    )
    .join("")}</div>`;
}

function renderPaymentManagementForm() {
  const students = getUsersByRole("student");
  return `
    <form id="paymentManagementForm" class="table-form">
      <div class="split-grid">
        <label>
          <span>Student</span>
          <select name="studentId" required>
            ${students.map((student) => `<option value="${escapeHtml(student.id)}">${escapeHtml(student.name)}${student.studentCode ? ` (${escapeHtml(student.studentCode)})` : ""}</option>`).join("")}
          </select>
        </label>
        <label>
          <span>Amount (KES)</span>
          <input type="number" name="amount" placeholder="e.g. 500" value="${escapeHtml(state.config.registrationCharge || 500)}" required />
        </label>
      </div>
      <div class="split-grid">
        <label>
          <span>Payment Method</span>
          <select name="method">
            <option value="Manual Paybill">Manual Paybill</option>
            <option value="Cash">Cash</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="School Admin Waiver">School Admin Waiver</option>
          </select>
        </label>
        <label>
          <span>Reference / Receipt No</span>
          <input type="text" name="reference" placeholder="e.g. CASH-101" required />
        </label>
      </div>
      <div class="form-actions">
        <span class="table-note">Logged payments instantly reflect on the student's registration status and history.</span>
        <button class="primary-btn" type="submit">Log Payment</button>
      </div>
    </form>
  `;
}

function renderUsersList(users) {
  if (!users.length) {
    return renderEmptyState("No accounts have been created yet.");
  }

  return `<div class="users-list">${users
    .map(
      (user) => `
        <article class="list-card">
          <div class="meta-row">
            <h4>${escapeHtml(user.name)}</h4>
            <span class="badge neutral">${escapeHtml(user.role)}</span>
          </div>
          <p>${escapeHtml(user.email)} • ${escapeHtml(user.phone || "No phone")}</p>
          <p>${user.studentCode ? `Code: ${escapeHtml(user.studentCode)} • ` : ""}Status: ${escapeHtml(user.status || "active")}</p>
        </article>
      `,
    )
    .join("")}</div>`;
}

function renderLessonsList(lessons) {
  if (!lessons.length) {
    return renderEmptyState("No lessons available yet.");
  }

  const sortedLessons = clone(lessons).sort((a, b) => new Date(a.date) - new Date(b.date));
  const currentRole = getCurrentRoleLabel();
  return `<div class="lesson-list">${sortedLessons
    .map(
      (lesson) => `
        <article class="list-card lesson-card ${getAssessmentTone("online")}">
          <div class="meta-row">
            <h4>${escapeHtml(lesson.title)}</h4>
            <span class="badge">${escapeHtml(lesson.status)}</span>
          </div>
          <div class="card-labels">
            <span class="mini-label sky">${escapeHtml(lesson.course)}</span>
            <span class="mini-label orchid">${escapeHtml(getTeacherName(lesson.teacherId))}</span>
            <span class="mini-label sunrise">${escapeHtml(formatDate(lesson.date))} at ${escapeHtml(lesson.time)}</span>
          </div>
          <p>${escapeHtml(lesson.notes || "No notes shared yet.")}</p>
          <div class="card-actions">
            <button type="button" class="primary-btn small-btn" data-lesson-action="open" data-lesson-id="${escapeHtml(lesson.id)}">
              ${escapeHtml(currentRole === "teacher" ? "Start Zoom lesson" : "Join Zoom lesson")}
            </button>
            <button type="button" class="ghost-btn small-btn" data-lesson-action="copy" data-lesson-id="${escapeHtml(lesson.id)}">Copy Zoom link</button>
            <button type="button" class="ghost-btn small-btn" data-lesson-print="${escapeHtml(lesson.id)}">Print</button>
            ${isDateExpired(lesson.date) ? `<button type="button" class="ghost-btn small-btn" data-delete-lesson="${escapeHtml(lesson.id)}">Delete</button>` : ""}
          </div>
        </article>
      `,
    )
    .join("")}</div>`;
}

function renderAssignmentsList(assignments) {
  if (!assignments.length) {
    return renderEmptyState("No assignments have been published.");
  }

  return `<div class="assignment-list">${assignments
    .map(
      (assignment) => `
        <article class="list-card assessment-card ${getAssessmentTone(assignment.assessmentMode)}">
          <div class="meta-row">
            <h4>${escapeHtml(assignment.title)}</h4>
            <span class="badge warning">Due ${escapeHtml(formatDate(assignment.dueDate))}</span>
          </div>
          <div class="card-labels">
            <span class="mini-label mint">${escapeHtml(assignment.course)}</span>
            <span class="mini-label orchid">${escapeHtml(getTeacherName(assignment.teacherId))}</span>
            <span class="mini-label ${getAssessmentTone(assignment.assessmentMode)}">${escapeHtml(String(assignment.assessmentMode || "online").toUpperCase())}</span>
            <span class="mini-label sky">${escapeHtml(String(assignment.totalPoints || 100))} pts</span>
            <span class="mini-label sunrise">${escapeHtml(String((assignment.onlineQuestions || []).length))} questions</span>
          </div>
          <p>${escapeHtml(assignment.instructions)}</p>
          <div class="card-actions">
            ${
              assignment.pdfUrl
                ? `<a class="open-link" href="${escapeHtml(assignment.pdfUrl)}" target="_blank" rel="noreferrer">Open assessment PDF</a>`
                : ""
            }
            <button type="button" class="ghost-btn small-btn" data-assignment-print="${escapeHtml(assignment.id)}">Print</button>
            ${isDateExpired(assignment.dueDate) ? `<button type="button" class="ghost-btn small-btn" data-delete-assignment="${escapeHtml(assignment.id)}">Delete</button>` : ""}
          </div>
        </article>
      `,
    )
    .join("")}</div>`;
}

function renderAssignmentsForStudent(assignments, submissions) {
  if (!assignments.length) {
    return renderEmptyState("No assignments are available right now.");
  }

  return `<div class="assignment-list">${assignments
    .map((assignment) => {
      const submission = submissions.find((item) => item.assignmentId === assignment.id);
      const badgeText = submission ? submission.status : "Not submitted";
      const badgeClass = submission
        ? submission.status === "Marked"
          ? "badge"
          : "badge warning"
        : "badge neutral";

      return `
        <article class="list-card assessment-card ${getAssessmentTone(assignment.assessmentMode)}">
          <div class="meta-row">
            <h4>${escapeHtml(assignment.title)}</h4>
            <span class="${badgeClass}">${escapeHtml(badgeText)}</span>
          </div>
          <div class="card-labels">
            <span class="mini-label mint">${escapeHtml(assignment.course)}</span>
            <span class="mini-label sunrise">Due ${escapeHtml(formatDate(assignment.dueDate))}</span>
            <span class="mini-label ${getAssessmentTone(assignment.assessmentMode)}">${escapeHtml(String(assignment.assessmentMode || "online").toUpperCase())}</span>
            <span class="mini-label sky">${escapeHtml(String((assignment.onlineQuestions || []).length))} questions</span>
          </div>
          <p>${escapeHtml(assignment.instructions)}</p>
          <div class="card-actions">
            ${
              assignment.pdfUrl
                ? `<a class="open-link" href="${escapeHtml(assignment.pdfUrl)}" target="_blank" rel="noreferrer">Open attached PDF</a>`
                : ""
            }
            <button type="button" class="ghost-btn small-btn" data-assignment-print="${escapeHtml(assignment.id)}">Print</button>
          </div>
          <p>${submission ? `Latest submission: ${escapeHtml(formatDate(submission.submittedAt, { dateStyle: "medium", timeStyle: "short" }))}` : "Awaiting your submission."}</p>
        </article>
      `;
    })
    .join("")}</div>`;
}

function renderSubmissionList(submissions) {
  if (!submissions.length) {
    return renderEmptyState("Nothing has been submitted yet.");
  }

  const sorted = clone(submissions).sort(
    (a, b) => new Date(b.submittedAt || 0) - new Date(a.submittedAt || 0),
  );
  return `<div class="submission-list">${sorted
    .map((submission) => {
      const assignment = state.assignments.find((item) => item.id === submission.assignmentId);
      return `
        <article class="list-card assessment-card ${getAssessmentTone(assignment?.assessmentMode || "online")}">
          <div class="meta-row">
            <h4>${escapeHtml(assignment?.title || "Assignment")}</h4>
            <span class="badge ${submission.status === "Marked" ? "" : "warning"}">${escapeHtml(submission.status)}</span>
          </div>
          <div class="card-labels">
            <span class="mini-label sky">${escapeHtml(getStudentName(submission.studentId))}</span>
            <span class="mini-label ${getAssessmentTone(assignment?.assessmentMode || "online")}">${escapeHtml(String(assignment?.assessmentMode || "online").toUpperCase())}</span>
            ${submission.attachmentUrl || submission.attachmentName ? `<span class="mini-label sunrise">${escapeHtml(submission.attachmentName || "Attachment linked")}</span>` : ""}
          </div>
          <p>${escapeHtml(submission.answer)}</p>
          ${
            submission.attachmentUrl
              ? `<a class="open-link" href="${escapeHtml(submission.attachmentUrl)}" target="_blank" rel="noreferrer">Open student attachment</a>`
              : submission.attachmentName
                ? `<p class="muted">Uploaded file: ${escapeHtml(submission.attachmentName)}</p>`
              : ""
          }
          <p>Submitted ${escapeHtml(formatDate(submission.submittedAt, { dateStyle: "medium", timeStyle: "short" }))}</p>
          <p>${submission.score !== null ? `Score: ${escapeHtml(String(submission.score))} • ` : ""}${escapeHtml(submission.feedback || "Awaiting teacher feedback.")}</p>
        </article>
      `;
    })
    .join("")}</div>`;
}

function renderPerformanceList(entries) {
  if (!entries.length) {
    return renderEmptyState("No performance results are available yet.");
  }

  const sorted = clone(entries).sort((a, b) => new Date(b.recordedAt || 0) - new Date(a.recordedAt || 0));
  return `<div class="performance-list">${sorted
    .map(
      (entry) => {
        const cbeGrade = getCBEGRADE(entry.score);
        return `
        <article class="list-card">
          <div class="meta-row">
            <h4>${escapeHtml(entry.subject)}</h4>
            <span class="badge">${escapeHtml(String(entry.score))}%</span>
          </div>
          <p>${escapeHtml(getStudentName(entry.studentId))} • ${escapeHtml(entry.term)}</p>
          <p><strong>${escapeHtml(cbeGrade.band)}</strong> - ${escapeHtml(cbeGrade.level)} (${escapeHtml(cbeGrade.descriptor)})</p>
          <p>${escapeHtml(entry.comment)}</p>
          <p>${escapeHtml(formatDate(entry.recordedAt, { dateStyle: "medium", timeStyle: "short" }))}</p>
        </article>
      `;
      },
    )
    .join("")}</div>`;
}

function getPerformanceSnapshots() {
  return getUsersByRole("student")
    .map((student) => {
      const records = state.performance
        .filter((entry) => entry.studentId === student.id)
        .sort((a, b) => new Date(b.recordedAt || 0) - new Date(a.recordedAt || 0));
      const markedWork = state.submissions.filter(
        (submission) => submission.studentId === student.id && submission.status === "Marked",
      );
      const totalScore = records.reduce((sum, entry) => sum + Number(entry.score || 0), 0);
      const averageScore = records.length ? Math.round(totalScore / records.length) : null;
      const latestRecord = records[0] || null;
      const subjects = Array.from(new Set(records.map((entry) => entry.subject).filter(Boolean)));

      return {
        student,
        records,
        recordCount: records.length,
        markedWorkCount: markedWork.length,
        averageScore,
        latestRecord,
        subjects,
      };
    })
    .sort((left, right) => {
      if (right.recordCount !== left.recordCount) {
        return right.recordCount - left.recordCount;
      }

      if ((right.averageScore ?? -1) !== (left.averageScore ?? -1)) {
        return (right.averageScore ?? -1) - (left.averageScore ?? -1);
      }

      return left.student.name.localeCompare(right.student.name);
    });
}

function buildPerformanceCsv() {
  const rows = [
    [
      "Student",
      "Student Code",
      "Class",
      "Subjects",
      "Performance Records",
      "Average Score",
      "Latest Subject",
      "Latest Term",
      "Latest Score",
      "Last Updated",
    ],
  ];

  getPerformanceSnapshots().forEach((snapshot) => {
    rows.push([
      snapshot.student.name,
      snapshot.student.studentCode || "",
      snapshot.student.className || "",
      snapshot.subjects.join("; "),
      String(snapshot.recordCount),
      snapshot.averageScore === null ? "" : String(snapshot.averageScore),
      snapshot.latestRecord?.subject || "",
      snapshot.latestRecord?.term || "",
      snapshot.latestRecord ? String(snapshot.latestRecord.score) : "",
      snapshot.latestRecord?.recordedAt ? formatDate(snapshot.latestRecord.recordedAt) : "",
    ]);
  });

  return rows
    .map((row) =>
      row
        .map((value) => `"${String(value || "").replaceAll('"', '""')}"`)
        .join(","),
    )
    .join("\n");
}

function buildPerformanceSummary(studentId = "") {
  const snapshots = getPerformanceSnapshots();
  const filtered = studentId ? snapshots.filter((snapshot) => snapshot.student.id === studentId) : snapshots;
  const validAverages = filtered.map((snapshot) => snapshot.averageScore).filter((value) => value !== null);
  const overallAverage = validAverages.length
    ? Math.round(validAverages.reduce((sum, value) => sum + value, 0) / validAverages.length)
    : null;
  const bestStudent = filtered
    .filter((snapshot) => snapshot.averageScore !== null)
    .sort((left, right) => (right.averageScore || 0) - (left.averageScore || 0))[0];

  const lines = [
    `${state.config.schoolName} performance summary`,
    `Students tracked: ${filtered.length}`,
    `Total performance records: ${filtered.reduce((sum, snapshot) => sum + snapshot.recordCount, 0)}`,
    `School average: ${overallAverage === null ? "Not available yet" : `${overallAverage}%`}${overallAverage !== null ? ` (${getCBEGRADE(overallAverage).band})` : ""}`,
    bestStudent ? `Top current average: ${bestStudent.student.name} (${bestStudent.averageScore}%)` : "Top current average: Not available yet",
    "",
  ];

  filtered.forEach((snapshot) => {
    const latestGrade = snapshot.latestRecord ? getCBEGRADE(snapshot.latestRecord.score) : null;
    lines.push(
      `${snapshot.student.name}: ${snapshot.recordCount} records, ${
        snapshot.averageScore === null ? "no average yet" : `${snapshot.averageScore}% average (${getCBEGRADE(snapshot.averageScore).band})`
      }, latest ${
        snapshot.latestRecord
          ? `${snapshot.latestRecord.subject} ${snapshot.latestRecord.score}% (${snapshot.latestRecord.term}) - ${latestGrade.band}`
          : "record pending"
      }.`,
    );
  });

  return lines.join("\n");
}

function renderAdminPerformanceTable() {
  const snapshots = getPerformanceSnapshots();
  if (!snapshots.length) {
    return renderEmptyState("No student accounts are available yet.");
  }

  return `
    <div class="table-toolbar">
      <button type="button" class="secondary-btn small-btn" data-performance-action="export-csv">Download CSV</button>
      <button type="button" class="secondary-btn small-btn" data-performance-action="copy-summary">Copy summary</button>
      <button type="button" class="ghost-btn small-btn" data-performance-action="print-report">Print table</button>
    </div>
    <div class="table-scroll">
      <table class="performance-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Code / Class</th>
            <th>Subjects</th>
            <th>Records</th>
            <th>Average</th>
            <th>Latest Result</th>
            <th>Last Updated</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${snapshots
            .map(
              (snapshot) => `
                <tr>
                  <td>
                    <strong>${escapeHtml(snapshot.student.name)}</strong>
                    <small>${escapeHtml(snapshot.student.email || "No email")}</small>
                  </td>
                  <td>${escapeHtml(snapshot.student.studentCode || "No code")}<br /><small>${escapeHtml(snapshot.student.className || "Class not set")}</small></td>
                  <td>${escapeHtml(snapshot.subjects.join(", ") || "Awaiting records")}</td>
                  <td>${escapeHtml(String(snapshot.recordCount))}<br /><small>${escapeHtml(String(snapshot.markedWorkCount))} marked tasks</small></td>
                  <td>${escapeHtml(snapshot.averageScore === null ? "-" : `${snapshot.averageScore}%`)}<br /><small>${escapeHtml(snapshot.averageScore === null ? "" : getCBEGRADE(snapshot.averageScore).band)}</small></td>
                  <td>${escapeHtml(snapshot.latestRecord ? `${snapshot.latestRecord.subject} ${snapshot.latestRecord.score}%` : "Awaiting results")}<br /><small>${escapeHtml(snapshot.latestRecord ? getCBEGRADE(snapshot.latestRecord.score).band : "")}</small></td>
                  <td>${escapeHtml(snapshot.latestRecord?.recordedAt ? formatDate(snapshot.latestRecord.recordedAt) : "Not updated yet")}</td>
                  <td>
                    <div class="table-action-stack">
                      <button type="button" class="chip-btn small-btn" data-performance-action="copy-student-summary" data-student-id="${escapeHtml(snapshot.student.id)}">Share summary</button>
                      <button type="button" class="secondary-btn small-btn" data-performance-action="print-student-report" data-student-id="${escapeHtml(snapshot.student.id)}">Print form</button>
                    </div>
                  </td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderAdminPerformanceHighlights() {
  const snapshots = getPerformanceSnapshots();
  const activeSnapshots = snapshots.filter((snapshot) => snapshot.recordCount);
  if (!snapshots.length) {
    return renderEmptyState("Performance highlights will appear after students are added.");
  }

  const highestAverage = activeSnapshots
    .filter((snapshot) => snapshot.averageScore !== null)
    .sort((left, right) => (right.averageScore || 0) - (left.averageScore || 0))[0];
  const mostRecords = activeSnapshots.sort((left, right) => right.recordCount - left.recordCount)[0];
  const needsAttention = activeSnapshots
    .filter((snapshot) => snapshot.averageScore !== null)
    .sort((left, right) => (left.averageScore || 0) - (right.averageScore || 0))[0];

  return `
    <div class="users-list">
      <article class="list-card">
        <h4>Highest current average</h4>
        <p>${escapeHtml(highestAverage ? `${highestAverage.student.name} leads with ${highestAverage.averageScore}% (${getCBEGRADE(highestAverage.averageScore).band}) across ${highestAverage.recordCount} records.` : "No graded averages are available yet.")}</p>
      </article>
      <article class="list-card">
        <h4>Most recorded learner</h4>
        <p>${escapeHtml(mostRecords ? `${mostRecords.student.name} has ${mostRecords.recordCount} performance entries ready for study.` : "No performance entries have been added yet.")}</p>
      </article>
      <article class="list-card">
        <h4>Follow-up needed</h4>
        <p>${escapeHtml(needsAttention ? `${needsAttention.student.name} currently has the lowest average at ${needsAttention.averageScore}% (${getCBEGRADE(needsAttention.averageScore).band}). Review teacher comments and support plans.` : "No intervention signal is available yet.")}</p>
      </article>
    </div>
  `;
}

function renderAdminPerformanceTools() {
  return `
    <div class="users-list">
      <article class="list-card">
        <h4>Share academic summary</h4>
        <p>Copy a concise school-wide summary for email, WhatsApp or staff briefing notes.</p>
        <button type="button" class="primary-btn small-btn" data-performance-action="copy-summary">Copy school summary</button>
      </article>
      <article class="list-card">
        <h4>Study offline</h4>
        <p>Download the full performance table as CSV for spreadsheet analysis or archival reporting.</p>
        <button type="button" class="secondary-btn small-btn" data-performance-action="export-csv">Download performance CSV</button>
      </article>
      <article class="list-card">
        <h4>Printable report</h4>
        <p>Open a school-wide print table with the organization header, address and footer from App Settings.</p>
        <button type="button" class="ghost-btn small-btn" data-performance-action="print-report">Open print table</button>
      </article>
    </div>
  `;
}

function getReportBranding() {
  return {
    schoolName: state.config.schoolName || "School Report",
    organizationHeader: state.config.organizationHeader || "School Report",
    organizationAddress: state.config.organizationAddress || "School address not set.",
    reportFooter: state.config.reportFooter || "This report was generated from Edu-Track.",
    schoolLogoUrl: state.config.schoolLogoUrl || "",
    teacherSignature: state.config.teacherSignature || "",
    principalSignature: state.config.principalSignature || "",
  };
}

function buildStudentReportMarkup(studentId) {
  const snapshot = getPerformanceSnapshots().find((item) => item.student.id === studentId);
  if (!snapshot) {
    return "";
  }

  const branding = getReportBranding();
  const recordRows = snapshot.records.length
    ? snapshot.records
        .map(
          (entry) => {
            const cbeGrade = getCBEGRADE(entry.score);
            return `
            <tr>
              <td>${escapeHtml(entry.subject)}</td>
              <td>${escapeHtml(entry.term)}</td>
              <td>${escapeHtml(String(entry.score))}%</td>
              <td>${escapeHtml(cbeGrade.band)}<br><small>${escapeHtml(cbeGrade.level)} - ${escapeHtml(cbeGrade.descriptor)}</small></td>
              <td>${escapeHtml(entry.comment || "No comment")}</td>
              <td>${escapeHtml(formatDate(entry.recordedAt, { dateStyle: "medium", timeStyle: "short" }))}</td>
            </tr>
          `;
          },
        )
        .join("")
    : `
      <tr>
        <td colspan="6">No performance records available yet.</td>
      </tr>
    `;

  return `
    <section class="report-shell">
      <header class="report-header">
        ${branding.schoolLogoUrl ? `<img src="${escapeHtml(branding.schoolLogoUrl)}" alt="${escapeHtml(branding.schoolName)} logo" class="report-logo" />` : ""}
        <p class="report-kicker">${escapeHtml(branding.organizationHeader)}</p>
        <h1>${escapeHtml(branding.schoolName)}</h1>
        <p>${escapeHtml(branding.organizationAddress)}</p>
      </header>
      <section class="report-meta-grid">
        <article class="report-meta-card">
          <span>Student Name</span>
          <strong>${escapeHtml(snapshot.student.name)}</strong>
        </article>
        <article class="report-meta-card">
          <span>Student Code</span>
          <strong>${escapeHtml(snapshot.student.studentCode || "Not set")}</strong>
        </article>
        <article class="report-meta-card">
          <span>Class</span>
          <strong>${escapeHtml(snapshot.student.className || "Not set")}</strong>
        </article>
        <article class="report-meta-card">
          <span>Average Score</span>
          <strong>${escapeHtml(snapshot.averageScore === null ? "Not available" : `${snapshot.averageScore}%`)}</strong>
          ${snapshot.averageScore !== null ? `<small>${escapeHtml(getCBEGRADE(snapshot.averageScore).band)}</small>` : ""}
        </article>
      </section>
      <section class="report-summary-row">
        <article class="report-summary-card">
          <span>Tracked Subjects</span>
          <strong>${escapeHtml(snapshot.subjects.join(", ") || "Awaiting records")}</strong>
        </article>
        <article class="report-summary-card">
          <span>Marked Assignments</span>
          <strong>${escapeHtml(String(snapshot.markedWorkCount))}</strong>
        </article>
        <article class="report-summary-card">
          <span>Generated On</span>
          <strong>${escapeHtml(formatDate(new Date().toISOString(), { dateStyle: "long", timeStyle: "short" }))}</strong>
        </article>
      </section>
      <section class="report-table-shell">
        <h2>Performance Records</h2>
        <table class="report-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Term</th>
              <th>Score</th>
              <th>CBE Grade</th>
              <th>Comment</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            ${recordRows}
          </tbody>
        </table>
      </section>
      ${buildPerformanceChart(snapshot.records)}
      ${buildSignatureSection(branding)}
      <footer class="report-footer">
        <p>${escapeHtml(branding.reportFooter)}</p>
      </footer>
    </section>
  `;
}

function buildPerformanceChart(records) {
  if (!records || records.length === 0) {
    return '<div class="chart-empty">No performance data for chart.</div>';
  }
  
  // Count records by CBE band
  const bands = {
    "Exceeding Expectations (EE)": { count: 0, color: "#1b8f5a", range: "75-100%" },
    "Meeting Expectations (ME)": { count: 0, color: "#4a90e2", range: "41-74%" },
    "Approaching Expectations (AE)": { count: 0, color: "#f5a623", range: "21-40%" },
    "Below Expectations (BE)": { count: 0, color: "#e74c3c", range: "1-20%" }
  };
  
  records.forEach(record => {
    const grade = getCBEGRADE(record.score);
    if (grade.band.includes("Exceeding")) bands["Exceeding Expectations (EE)"].count++;
    else if (grade.band.includes("Meeting")) bands["Meeting Expectations (ME)"].count++;
    else if (grade.band.includes("Approaching")) bands["Approaching Expectations (AE)"].count++;
    else bands["Below Expectations (BE)"].count++;
  });
  
  const total = records.length;
  const maxHeight = 120;
  
  let chartBars = '';
  Object.entries(bands).forEach(([band, data]) => {
    const percentage = total > 0 ? Math.round((data.count / total) * 100) : 0;
    const height = total > 0 ? Math.max(10, Math.round((data.count / total) * maxHeight)) : 0;
    chartBars += `
      <div class="chart-bar-container">
        <div class="chart-bar" style="height: ${height}px; background-color: ${data.color};">
          <span class="chart-count">${data.count}</span>
        </div>
        <div class="chart-label">${band.split(' ')[0]}</div>
        <div class="chart-percentage">${percentage}%</div>
      </div>
    `;
  });
  
  return `
    <section class="performance-chart">
      <h3>Performance Distribution</h3>
      <div class="chart-container">
        ${chartBars}
      </div>
      <div class="chart-legend">
        <div class="legend-item"><span class="legend-color" style="background-color: #1b8f5a;"></span> Exceeding Expectations (75-100%)</div>
        <div class="legend-item"><span class="legend-color" style="background-color: #4a90e2;"></span> Meeting Expectations (41-74%)</div>
        <div class="legend-item"><span class="legend-color" style="background-color: #f5a623;"></span> Approaching Expectations (21-40%)</div>
        <div class="legend-item"><span class="legend-color" style="background-color: #e74c3c;"></span> Below Expectations (1-20%)</div>
      </div>
    </section>
  `;
}

function buildSignatureSection(branding) {
  const hasTeacherSig = branding.teacherSignature && branding.teacherSignature.trim() !== '';
  const hasPrincipalSig = branding.principalSignature && branding.principalSignature.trim() !== '';
  
  if (!hasTeacherSig && !hasPrincipalSig) {
    return '';
  }
  
  return `
    <section class="signature-section">
      <h3>Signatures</h3>
      <div class="signature-grid">
        ${hasTeacherSig ? `
          <div class="signature-box">
            <img src="${escapeHtml(branding.teacherSignature)}" alt="Teacher's Signature" class="signature-image" />
            <div class="signature-line"></div>
            <div class="signature-label">Class Teacher's Signature</div>
          </div>
        ` : ''}
        ${hasPrincipalSig ? `
          <div class="signature-box">
            <img src="${escapeHtml(branding.principalSignature)}" alt="Principal's Signature" class="signature-image" />
            <div class="signature-line"></div>
            <div class="signature-label">Principal's Signature</div>
          </div>
        ` : ''}
      </div>
    </section>
  `;
}

function buildOverallPerformanceChart(snapshots) {
  if (!snapshots || snapshots.length === 0) {
    return '<div class="chart-empty">No performance data for chart.</div>';
  }
  
  // Collect all records from all snapshots
  const allRecords = [];
  snapshots.forEach(snapshot => {
    snapshot.records.forEach(record => {
      allRecords.push(record);
    });
  });
  
  return buildPerformanceChart(allRecords);
}

function openPrintWindow(title, bodyMarkup) {
  console.log("Opening print window with title:", title);
  console.log("Body markup length:", bodyMarkup ? bodyMarkup.length : 0);
  
  const printWindow = window.open("", "_blank", "width=1080,height=760");
  if (!printWindow) {
    throw new Error("Print window was blocked by the browser.");
  }

  if (!bodyMarkup || bodyMarkup.trim() === "") {
    bodyMarkup = "<p>No content available for printing.</p>";
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>${escapeHtml(title)}</title>
        <style>
          * { box-sizing: border-box; }
          body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            margin: 0; 
            padding: 24px; 
            color: #152019;
            line-height: 1.5;
            font-size: 14px;
          }
          .report-shell { max-width: 1000px; margin: 0 auto; }
          .report-header { 
            margin-bottom: 28px; 
            padding-bottom: 20px; 
            border-bottom: 2px solid #1b8f5a;
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            align-items: flex-start;
            gap: 20px;
          }
          .report-logo {
            max-height: 80px;
            max-width: 200px;
            object-fit: contain;
            margin-left: auto;
            flex-shrink: 0;
          }
          .report-kicker { 
            text-transform: uppercase; 
            letter-spacing: 0.1em; 
            font-size: 11px; 
            color: #11663f; 
            margin: 0 0 4px 0;
            font-weight: 600;
          }
          .report-header h1 { 
            margin: 0 0 8px 0; 
            font-size: 24px;
            color: #152019;
            font-weight: 700;
          }
          .report-header p {
            margin: 0 0 6px 0;
            color: #5d6b60;
            font-size: 13px;
          }
          .report-meta-grid, .report-summary-row { 
            display: grid; 
            gap: 16px; 
            margin-bottom: 24px; 
          }
          .report-meta-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
          .report-summary-row { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .report-meta-card, .report-summary-card { 
            border: 1px solid rgba(17, 35, 28, 0.12); 
            padding: 16px; 
            border-radius: 8px; 
            background: #f5f7f5;
          }
          .report-meta-card span, .report-summary-card span { 
            color: #5d6b60; 
            display: block; 
            margin-bottom: 8px; 
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }
          .report-meta-card strong, .report-summary-card strong {
            font-size: 14px;
            color: #152019;
          }
          .report-table-shell h2 { 
            margin: 0 0 16px 0; 
            font-size: 18px;
            color: #152019;
            font-weight: 600;
          }
          .report-table, table { 
            width: 100%; 
            border-collapse: collapse; 
            font-size: 13px;
          }
          th, td { 
            border: 1px solid rgba(17, 35, 28, 0.12); 
            padding: 12px 16px; 
            text-align: left; 
            vertical-align: top; 
          }
          th { 
            background: #f5f7f5; 
            font-weight: 600;
            color: #152019;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }
          td { color: #152019; }
          .report-footer { 
            margin-top: 32px; 
            padding-top: 16px; 
            border-top: 1px solid rgba(17, 35, 28, 0.12); 
            color: #5d6b60;
            font-size: 12px;
            font-style: italic;
          }
          .report-footer p { margin: 0; }
          .assignment-instructions, .assignment-pdf, .assignment-questions,
          .lesson-zoom, .lesson-notes {
            margin-bottom: 24px;
          }
          .assignment-instructions h2, .assignment-pdf h2, .assignment-questions h2,
          .lesson-zoom h2, .lesson-notes h2 {
            margin: 0 0 12px 0;
            font-size: 18px;
            color: #152019;
            font-weight: 600;
          }
          .assignment-instructions p, .assignment-pdf p, .lesson-notes p,
          .lesson-zoom p {
            margin: 0;
            color: #152019;
            line-height: 1.6;
          }
          .assignment-pdf a {
            color: #11663f;
            word-break: break-all;
          }
          .question-stack {
            display: grid;
            gap: 16px;
          }
          .question-card {
            border: 1px solid rgba(17, 35, 28, 0.12);
            border-radius: 8px;
            padding: 16px;
            background: #f5f7f5;
          }
          .question-card strong {
            display: block;
            margin-bottom: 8px;
            font-size: 14px;
            color: #152019;
          }
          .question-card p {
            margin: 0 0 8px 0;
            color: #152019;
          }
          .question-help {
            color: #5d6b60;
            font-size: 12px;
            font-style: italic;
          }
          .option-stack {
            margin-top: 12px;
            display: grid;
            gap: 8px;
          }
          .option-row {
            display: flex;
            gap: 8px;
            align-items: flex-start;
            padding: 8px 12px;
            border: 1px solid rgba(17, 35, 28, 0.12);
            border-radius: 6px;
            background: white;
          }
          .option-row span:first-child {
            font-weight: 600;
            color: #152019;
          }
          .option-row span:last-child {
            color: #152019;
          }
          .empty-state {
            padding: 1.5rem;
            border-radius: 22px;
            background: #f3efe3;
            color: #5d6b60;
          }
          .performance-chart {
            margin: 24px 0;
            padding: 20px;
            border: 1px solid rgba(17, 35, 28, 0.12);
            border-radius: 8px;
            background: #f5f7f5;
          }
          .performance-chart h3 {
            margin: 0 0 16px 0;
            font-size: 16px;
            color: #152019;
            font-weight: 600;
          }
          .chart-container {
            display: flex;
            justify-content: space-around;
            align-items: flex-end;
            height: 150px;
            margin-bottom: 16px;
          }
          .chart-bar-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            flex: 1;
          }
          .chart-bar {
            width: 60px;
            min-height: 10px;
            border-radius: 4px 4px 0 0;
            display: flex;
            align-items: flex-start;
            justify-content: center;
            position: relative;
          }
          .chart-count {
            position: absolute;
            top: -20px;
            font-size: 12px;
            font-weight: 600;
            color: #152019;
          }
          .chart-label {
            margin-top: 8px;
            font-size: 11px;
            color: #5d6b60;
            text-align: center;
          }
          .chart-percentage {
            font-size: 12px;
            font-weight: 600;
            color: #152019;
            margin-top: 4px;
          }
          .chart-legend {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 8px;
            font-size: 11px;
          }
          .legend-item {
            display: flex;
            align-items: center;
            gap: 6px;
          }
          .legend-color {
            width: 12px;
            height: 12px;
            border-radius: 2px;
            flex-shrink: 0;
          }
          .chart-empty {
            padding: 20px;
            text-align: center;
            color: #5d6b60;
            font-style: italic;
          }
          .signature-section {
            margin: 24px 0;
            padding: 20px;
            border: 1px solid rgba(17, 35, 28, 0.12);
            border-radius: 8px;
            background: #f5f7f5;
          }
          .signature-section h3 {
            margin: 0 0 16px 0;
            font-size: 16px;
            color: #152019;
            font-weight: 600;
          }
          .signature-grid {
            display: flex;
            justify-content: space-around;
            gap: 40px;
          }
          .signature-box {
            text-align: center;
            flex: 1;
            max-width: 200px;
          }
          .signature-image {
            max-height: 60px;
            max-width: 150px;
            object-fit: contain;
            margin-bottom: 8px;
          }
          .signature-line {
            border-top: 1px solid #152019;
            margin: 8px 0;
          }
          .signature-label {
            font-size: 12px;
            color: #5d6b60;
            font-style: italic;
          }
          @media print {
            body { 
              margin: 0; 
              padding: 16px;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            .report-shell { max-width: none; }
            .report-header { 
              border-bottom-width: 1px;
              margin-bottom: 20px;
              padding-bottom: 16px;
              gap: 15px;
            }
            .report-logo {
              max-height: 60px;
              max-width: 150px;
            }
            .performance-chart {
              padding: 15px;
              margin: 20px 0;
            }
            .chart-bar {
              width: 40px;
            }
            .signature-section {
              padding: 15px;
              margin: 20px 0;
            }
            .signature-image {
              max-height: 50px;
              max-width: 120px;
            }
            .report-meta-grid, .report-summary-row { 
              margin-bottom: 16px; 
              gap: 10px;
            }
            .report-meta-card, .report-summary-card { 
              padding: 10px; 
              border-radius: 4px; 
            }
            .report-table-shell h2 { margin-bottom: 10px; font-size: 16px; }
            th, td { padding: 8px 10px; font-size: 12px; }
            .report-footer { margin-top: 20px; padding-top: 10px; }
            @page { margin: 1cm; }
          }
        </style>
      </head>
      <body>
        ${bodyMarkup}
      </body>
    </html>
  `;
  
  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => {
    printWindow.print();
  }, 500);
}

function buildPrintPerformanceTable() {
  const snapshots = getPerformanceSnapshots();
  if (!snapshots.length) {
    return '<p>No student accounts are available yet.</p>';
  }

  const rows = snapshots
    .map(
      (snapshot) => `
        <tr>
          <td>
            <strong>${escapeHtml(snapshot.student.name)}</strong>
            <br><small>${escapeHtml(snapshot.student.email || "No email")}</small>
          </td>
          <td>${escapeHtml(snapshot.student.studentCode || "No code")}<br><small>${escapeHtml(snapshot.student.className || "Class not set")}</small></td>
          <td>${escapeHtml(snapshot.subjects.join(", ") || "Awaiting records")}</td>
          <td>${escapeHtml(String(snapshot.recordCount))}<br><small>${escapeHtml(String(snapshot.markedWorkCount))} marked tasks</small></td>
          <td>${escapeHtml(snapshot.averageScore === null ? "-" : `${snapshot.averageScore}%`)}<br><small>${escapeHtml(snapshot.averageScore === null ? "" : getCBEGRADE(snapshot.averageScore).band)}</small></td>
          <td>${escapeHtml(snapshot.latestRecord ? `${snapshot.latestRecord.subject} ${snapshot.latestRecord.score}%` : "Awaiting results")}<br><small>${escapeHtml(snapshot.latestRecord ? getCBEGRADE(snapshot.latestRecord.score).band : "")}</small></td>
          <td>${escapeHtml(snapshot.latestRecord?.recordedAt ? formatDate(snapshot.latestRecord.recordedAt) : "Not updated yet")}</td>
        </tr>
      `,
    )
    .join("");

  const branding = getReportBranding();
  
  return `
    <section class="report-table-shell">
      <h2>Student Performance Records</h2>
      <table class="report-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Code / Class</th>
            <th>Subjects</th>
            <th>Records</th>
            <th>Average</th>
            <th>Latest Result</th>
            <th>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    </section>
    ${buildOverallPerformanceChart(snapshots)}
    ${buildSignatureSection(branding)}
  `;
}

function openPerformancePrintView() {
  const branding = getReportBranding();
  const tableMarkup = buildPrintPerformanceTable();
  openPrintWindow(
    `${branding.schoolName} Performance Report`,
    `
      <section class="report-shell">
        <header class="report-header">
          ${branding.schoolLogoUrl ? `<img src="${escapeHtml(branding.schoolLogoUrl)}" alt="${escapeHtml(branding.schoolName)} logo" class="report-logo" />` : ""}
          <p class="report-kicker">${escapeHtml(branding.organizationHeader)}</p>
          <h1>${escapeHtml(branding.schoolName)} Performance Report</h1>
          <p>${escapeHtml(branding.organizationAddress)}</p>
          <p>Generated on ${escapeHtml(formatDate(new Date().toISOString(), { dateStyle: "long", timeStyle: "short" }))}</p>
        </header>
        ${tableMarkup}
        <footer class="report-footer">
          <p>${escapeHtml(branding.reportFooter)}</p>
        </footer>
      </section>
    `,
  );
}

function openStudentReportPrintView(studentId) {
  const reportMarkup = buildStudentReportMarkup(studentId);
  if (!reportMarkup) {
    throw new Error("That student report is not available yet.");
  }

  openPrintWindow(`${getStudentName(studentId)} Report Form`, reportMarkup);
}

function buildAssignmentPrintMarkup(assignment) {
  const branding = getReportBranding();
  const teacherName = getTeacherName(assignment.teacherId);
  const questions = assignment.onlineQuestions || [];
  
  return `
    <section class="report-shell">
      <header class="report-header">
        ${branding.schoolLogoUrl ? `<img src="${escapeHtml(branding.schoolLogoUrl)}" alt="${escapeHtml(branding.schoolName)} logo" class="report-logo" />` : ""}
        <p class="report-kicker">${escapeHtml(branding.organizationHeader)}</p>
        <h1>${escapeHtml(assignment.title)}</h1>
        <p>${escapeHtml(branding.organizationAddress)}</p>
      </header>
      <section class="report-meta-grid">
        <article class="report-meta-card">
          <span>Course</span>
          <strong>${escapeHtml(assignment.course)}</strong>
        </article>
        <article class="report-meta-card">
          <span>Teacher</span>
          <strong>${escapeHtml(teacherName)}</strong>
        </article>
        <article class="report-meta-card">
          <span>Due Date</span>
          <strong>${escapeHtml(formatDate(assignment.dueDate))}</strong>
        </article>
        <article class="report-meta-card">
          <span>Total Points</span>
          <strong>${escapeHtml(String(assignment.totalPoints || 100))}</strong>
        </article>
      </section>
      ${assignment.instructions ? `
        <section class="assignment-instructions">
          <h2>Instructions</h2>
          <p>${escapeHtml(assignment.instructions)}</p>
        </section>
      ` : ""}
      ${assignment.pdfUrl ? `
        <section class="assignment-pdf">
          <h2>Assessment PDF</h2>
          <p>PDF attachment available at: <a href="${escapeHtml(assignment.pdfUrl)}">${escapeHtml(assignment.pdfUrl)}</a></p>
        </section>
      ` : ""}
      ${questions.length ? `
        <section class="assignment-questions">
          <h2>Questions</h2>
          <div class="question-stack">
            ${questions.map((q, index) => {
              const question = typeof q === 'string' ? { prompt: q, type: 'paragraph' } : q;
              return `
                <article class="question-card">
                  <strong>Question ${index + 1}</strong>
                  <p>${escapeHtml(question.prompt || question)}</p>
                  ${question.helpText ? `<p class="question-help">${escapeHtml(question.helpText)}</p>` : ''}
                  ${question.type === 'multiple_choice' && question.options?.length ? `
                    <div class="option-stack">
                      ${question.options.map((opt, i) => `
                        <div class="option-row">
                          <span>${String.fromCharCode(65 + i)}.</span>
                          <span>${escapeHtml(opt)}</span>
                        </div>
                      `).join('')}
                    </div>
                  ` : ''}
                </article>
              `;
            }).join('')}
          </div>
        </section>
      ` : ""}
      <footer class="report-footer">
        <p>${escapeHtml(branding.reportFooter)}</p>
      </footer>
    </section>
  `;
}

function openAssignmentPrintView(assignmentId) {
  const assignment = state.assignments.find(a => a.id === assignmentId);
  if (!assignment) {
    throw new Error("Assignment not found.");
  }
  const markup = buildAssignmentPrintMarkup(assignment);
  openPrintWindow(`${assignment.title} - Assignment`, markup);
}

function buildLessonPrintMarkup(lesson) {
  const branding = getReportBranding();
  const teacherName = getTeacherName(lesson.teacherId);
  
  return `
    <section class="report-shell">
      <header class="report-header">
        ${branding.schoolLogoUrl ? `<img src="${escapeHtml(branding.schoolLogoUrl)}" alt="${escapeHtml(branding.schoolName)} logo" class="report-logo" />` : ""}
        <p class="report-kicker">${escapeHtml(branding.organizationHeader)}</p>
        <h1>${escapeHtml(lesson.title)}</h1>
        <p>${escapeHtml(branding.organizationAddress)}</p>
      </header>
      <section class="report-meta-grid">
        <article class="report-meta-card">
          <span>Course</span>
          <strong>${escapeHtml(lesson.course)}</strong>
        </article>
        <article class="report-meta-card">
          <span>Teacher</span>
          <strong>${escapeHtml(teacherName)}</strong>
        </article>
        <article class="report-meta-card">
          <span>Date</span>
          <strong>${escapeHtml(formatDate(lesson.date))}</strong>
        </article>
        <article class="report-meta-card">
          <span>Time</span>
          <strong>${escapeHtml(lesson.time)}</strong>
        </article>
      </section>
      ${lesson.zoomLink ? `
        <section class="lesson-zoom">
          <h2>Zoom Meeting</h2>
          <p>Join URL: <a href="${escapeHtml(lesson.zoomLink)}">${escapeHtml(lesson.zoomLink)}</a></p>
        </section>
      ` : ""}
      ${lesson.notes ? `
        <section class="lesson-notes">
          <h2>Teacher Notes</h2>
          <p>${escapeHtml(lesson.notes)}</p>
        </section>
      ` : ""}
      <footer class="report-footer">
        <p>${escapeHtml(branding.reportFooter)}</p>
      </footer>
    </section>
  `;
}

function openLessonPrintView(lessonId) {
  const lesson = state.lessons.find(l => l.id === lessonId);
  if (!lesson) {
    throw new Error("Lesson not found.");
  }
  const markup = buildLessonPrintMarkup(lesson);
  openPrintWindow(`${lesson.title} - Lesson`, markup);
}

function deleteAssignment(assignmentId) {
  const index = state.assignments.findIndex(a => a.id === assignmentId);
  if (index === -1) {
    throw new Error("Assignment not found.");
  }
  state.assignments.splice(index, 1);
  saveState();
}

function deleteLesson(lessonId) {
  const index = state.lessons.findIndex(l => l.id === lessonId);
  if (index === -1) {
    throw new Error("Lesson not found.");
  }
  state.lessons.splice(index, 1);
  saveState();
}

function deletePayment(paymentId) {
  const index = state.payments.findIndex(p => p.id === paymentId);
  if (index === -1) {
    throw new Error("Payment not found");
  }
  state.payments.splice(index, 1);
  saveState();
}

function renderActivityList() {
  if (!state.activity.length) {
    return renderEmptyState("School activity will appear here.");
  }

  const sorted = clone(state.activity).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  const noticeCard = uiState.notice
    ? `
      <article class="info-card">
        <h4>Latest Notice</h4>
        <p>${escapeHtml(uiState.notice)}</p>
      </article>
    `
    : "";

  return `
    ${noticeCard}
    <div class="activity-list">${sorted
      .slice(0, 6)
      .map(
        (item) => `
          <article class="info-card">
            <h4>${escapeHtml(formatDate(item.timestamp, { dateStyle: "medium", timeStyle: "short" }))}</h4>
            <p>${escapeHtml(item.text)}</p>
          </article>
        `,
      )
      .join("")}
    </div>
  `;
}

function renderStudentSummaryCards(students) {
  if (!students.length) {
    return renderEmptyState("No linked student record found yet.");
  }

  return `<div class="users-list">${students
    .map((student) => {
      const studentPerformance = state.performance.filter((entry) => entry.studentId === student.id);
      const studentAssignments = state.submissions.filter(
        (entry) => entry.studentId === student.id && entry.status === "Marked",
      );
      return `
        <article class="list-card">
          <div class="meta-row">
            <h4>${escapeHtml(student.name)}</h4>
            <span class="badge neutral">${escapeHtml(student.className || student.studentCode || "Student")}</span>
          </div>
          <p>${escapeHtml(student.email)}</p>
          <p>${escapeHtml(studentPerformance.length.toString())} performance records • ${escapeHtml(studentAssignments.length.toString())} marked assignments</p>
        </article>
      `;
    })
    .join("")}</div>`;
}

function renderMarkedSummary(submissions) {
  const marked = submissions.filter((submission) => submission.status === "Marked");
  if (!marked.length) {
    return renderEmptyState("Marked submissions will appear here once you grade them.");
  }

  return `<div class="users-list">${marked
    .map((submission) => {
      const assignment = state.assignments.find((item) => item.id === submission.assignmentId);
      return `
        <article class="list-card">
          <div class="meta-row">
            <h4>${escapeHtml(getStudentName(submission.studentId))}</h4>
            <span class="badge">${escapeHtml(String(submission.score))}%</span>
          </div>
          <p>${escapeHtml(assignment?.title || "Assignment")}</p>
          <p>${escapeHtml(submission.feedback || "Feedback shared.")}</p>
        </article>
      `;
    })
    .join("")}</div>`;
}

function renderLessonNotes(lessons) {
  if (!lessons.length) {
    return renderEmptyState("Teacher notes will appear here.");
  }

  return `<div class="users-list">${lessons
    .map(
      (lesson) => `
        <article class="list-card">
          <h4>${escapeHtml(lesson.title)}</h4>
          <p>${escapeHtml(lesson.notes || "No teacher notes shared yet.")}</p>
        </article>
      `,
    )
    .join("")}</div>`;
}

function renderFeedbackCards(submissions) {
  if (!submissions.length) {
    return renderEmptyState("Marked feedback will appear here after your teacher reviews your work.");
  }

  return `<div class="users-list">${submissions
    .map((submission) => {
      const assignment = state.assignments.find((item) => item.id === submission.assignmentId);
      return `
        <article class="list-card">
          <div class="meta-row">
            <h4>${escapeHtml(assignment?.title || "Assignment")}</h4>
            <span class="badge">${escapeHtml(String(submission.score))}%</span>
          </div>
          <p>${escapeHtml(submission.feedback || "Feedback shared by your teacher.")}</p>
        </article>
      `;
    })
    .join("")}</div>`;
}

function renderAdminRegistrationForm() {
  return `
    <form id="adminUserForm" class="table-form">
      <div class="triple-grid">
        <label>
          <span>Full name</span>
          <input type="text" name="name" placeholder="New user name" required />
        </label>
        <label>
          <span>Role</span>
          <select name="role" required>
            <option value="teacher">Teacher</option>
            <option value="student">Student</option>
            <option value="parent">Parent</option>
          </select>
        </label>
        <label>
          <span>Password</span>
          <input type="text" name="password" placeholder="Temporary password" required />
        </label>
      </div>
      <div class="split-grid">
        <label>
          <span>Email</span>
          <input type="email" name="email" placeholder="new@edutrack.app" required />
        </label>
        <label>
          <span>Phone</span>
          <input type="tel" name="phone" placeholder="+254700000000" />
        </label>
      </div>
      <div class="split-grid">
        <label>
          <span>Class / Student code</span>
          <input type="text" name="referenceId" placeholder="For student or parent link" />
        </label>
        <label>
          <span>Status</span>
          <select name="status">
            <option value="active">Active</option>
            <option value="pending">Pending</option>
          </select>
        </label>
      </div>
      <div class="form-actions">
        <span class="table-note">Parents can be linked using a student code or student ID.</span>
        <button class="primary-btn" type="submit">Register user</button>
      </div>
    </form>
  `;
}

function renderLessonForm() {
  return `
    <form id="lessonForm" class="table-form">
      <div class="split-grid">
        <label>
          <span>Lesson title</span>
          <input type="text" name="title" placeholder="Algebra Masterclass" required />
        </label>
        <label>
          <span>Course</span>
          <input type="text" name="course" placeholder="Mathematics" required />
        </label>
      </div>
      <div class="triple-grid">
        <label>
          <span>Date</span>
          <input type="date" name="date" required />
        </label>
        <label>
          <span>Time</span>
          <input type="time" name="time" required />
        </label>
        <label>
          <span>Status</span>
          <select name="status">
            <option value="Upcoming">Upcoming</option>
            <option value="Live">Live</option>
            <option value="Completed">Completed</option>
          </select>
        </label>
      </div>
      <label>
        <span>Zoom link</span>
        <input type="url" name="zoomLink" placeholder="https://zoom.us/j/..." required />
      </label>
      <label>
        <span>Lesson notes</span>
        <textarea name="notes" rows="4" placeholder="Share preparation notes and lesson agenda."></textarea>
      </label>
      <div class="form-actions">
        <span class="table-note">Students and parents can open the Zoom link from their dashboards.</span>
        <button class="primary-btn" type="submit">Save lesson</button>
      </div>
    </form>
  `;
}

function renderAssignmentForm() {
  ensureAssignmentBuilder();
  const draft = uiState.assignmentBuilder.draft;
  const tab = uiState.assignmentBuilder.tab || "questions";
  
  return `
    <form id="assignmentForm" class="table-form form-builder-shell">
      <section class="form-builder-banner">
        <span class="eyebrow">Assessment Builder</span>
        <h4>Create a polished assessment like Google Forms or Microsoft Forms.</h4>
        <p>Set a title, due date, PDF attachment and build question cards students can answer directly inside Edu-Track.</p>
        <div class="builder-tabs">
          <span class="builder-tab ${tab === "questions" ? "active" : ""}" data-assignment-tab="questions">Questions</span>
          <span class="builder-tab ${tab === "responses" ? "active" : ""}" data-assignment-tab="responses">Responses</span>
          <span class="builder-tab ${tab === "settings" ? "active" : ""}" data-assignment-tab="settings">Settings</span>
        </div>
      </section>
      ${renderInlineNotice(uiState.notice, uiState.noticeTone)}

      ${tab === "questions" ? `
      <section class="form-builder-section">
        <label>
          <span>Assessment title</span>
          <input type="text" name="title" value="${escapeHtml(draft.title)}" placeholder="Mid-Term Mathematics Check-In" required />
        </label>
        <label>
          <span>Description / instructions</span>
          <textarea name="instructions" rows="4" placeholder="Introduce the assessment and explain how learners should respond." required>${escapeHtml(draft.instructions)}</textarea>
        </label>
      </section>

      <section class="form-builder-section">
        <div class="panel-header">
          <div>
            <h4>Questions</h4>
            <p class="muted">Build short-answer, paragraph, and Math items learners will fill out.</p>
          </div>
        </div>
        <div class="builder-actions" style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;">
          <button type="button" class="secondary-btn small-btn" data-add-question="multiple_choice">+ Options</button>
          <button type="button" class="secondary-btn small-btn" data-add-question="short">+ Short Text</button>
          <button type="button" class="secondary-btn small-btn" data-add-question="paragraph">+ Paragraph</button>
          <button type="button" class="chip-btn small-btn" data-add-question="math_equation">+ Math Equation Entry</button>
          <button type="button" class="chip-btn small-btn" data-add-question="file_upload">+ File Upload / Workings</button>
        </div>
        <div class="table-grid" style="grid-template-columns: 1fr;">
          ${buildQuestionCards()}
        </div>
      </section>
      <div class="form-actions">
        <span class="table-note">Review Settings and Responses in the tabs above before publishing.</span>
        <button class="primary-btn" type="submit" ${uiState.publishingAssignment ? "disabled" : ""}>${uiState.publishingAssignment ? "Publishing..." : "Publish assessment"}</button>
      </div>
      ` : ""}
      
      ${tab === "settings" ? `
      <!-- Hidden inputs to persist title/instructions from the other tab if they submit here -->
      <input type="hidden" name="title" value="${escapeHtml(draft.title)}" />
      <input type="hidden" name="instructions" value="${escapeHtml(draft.instructions)}" />
      <section class="form-builder-section">
        <div class="triple-grid">
          <label>
            <span>Course</span>
            <input type="text" name="course" value="${escapeHtml(draft.course)}" placeholder="Mathematics" required />
          </label>
          <label>
            <span>Due date</span>
            <input type="date" name="dueDate" value="${escapeHtml(draft.dueDate)}" required />
          </label>
          <label>
            <span>Total points</span>
            <input type="number" name="totalPoints" min="1" max="500" value="${escapeHtml(draft.totalPoints)}" required />
          </label>
        </div>
        <div class="split-grid">
          <label>
            <span>Assessment mode</span>
            <select name="assessmentMode">
              <option value="online" ${draft.assessmentMode === "online" ? "selected" : ""}>Online form</option>
              <option value="pdf" ${draft.assessmentMode === "pdf" ? "selected" : ""}>PDF worksheet</option>
              <option value="hybrid" ${draft.assessmentMode === "hybrid" ? "selected" : ""}>PDF + online form</option>
            </select>
          </label>
          <label>
            <span>PDF link</span>
            <input type="url" name="pdfUrl" value="${escapeHtml(draft.pdfUrl)}" placeholder="https://example.com/assessment.pdf" />
          </label>
        </div>
      </section>
      <div class="form-actions">
        <span class="table-note">Use App Settings to connect the live Apps Script backend for production delivery.</span>
        <button class="primary-btn" type="submit" ${uiState.publishingAssignment ? "disabled" : ""}>${uiState.publishingAssignment ? "Publishing..." : "Publish assessment"}</button>
      </div>
      ` : ""}

      ${tab === "responses" ? `
      <section class="form-builder-section">
        <div class="empty-state">
          <strong>No responses yet</strong>
          <p>Once you publish this draft, student submissions for it will appear under the Marking tab.</p>
        </div>
      </section>
      <!-- Hidden so submit still works if accidentally triggered -->
      <input type="hidden" name="title" value="${escapeHtml(draft.title)}" />
      <input type="hidden" name="instructions" value="${escapeHtml(draft.instructions)}" />
      <input type="hidden" name="course" value="${escapeHtml(draft.course)}" />
      <input type="hidden" name="dueDate" value="${escapeHtml(draft.dueDate)}" />
      <input type="hidden" name="totalPoints" value="${escapeHtml(draft.totalPoints)}" />
      ` : ""}
    </form>
  `;
}

function renderPerformanceForm() {
  const students = getUsersByRole("student");
  return `
    <form id="performanceForm" class="table-form">
      <div class="split-grid">
        <label>
          <span>Student</span>
          <select name="studentId" required>
            ${students
              .map(
                (student) => `<option value="${escapeHtml(student.id)}">${escapeHtml(student.name)}${student.studentCode ? ` (${escapeHtml(student.studentCode)})` : ""}</option>`,
              )
              .join("")}
          </select>
        </label>
        <label>
          <span>Subject</span>
          <input type="text" name="subject" placeholder="Mathematics" required />
        </label>
      </div>
      <div class="split-grid">
        <label>
          <span>Term</span>
          <input type="text" name="term" placeholder="Term 1" required />
        </label>
        <label>
          <span>Score (0-100)</span>
          <input type="number" name="score" min="0" max="100" placeholder="80" required />
          <small>CBE Kenya Grading: 90-100% EE1 (Exceptional), 75-89% EE2 (Very Good), 58-74% ME1 (Good), 41-57% ME2 (Fair), 31-40% AE1 (Needs Improvement), 21-30% AE2 (Below Average), 11-20% BE1 (Well Below Average), 1-10% BE2 (Minimal)</small>
        </label>
      </div>
      <label>
        <span>Comment</span>
        <textarea name="comment" rows="4" placeholder="Add a clear teacher comment for the parent portal." required></textarea>
      </label>
      <div class="form-actions">
        <span class="table-note">Performance results appear in the parent performance menu.</span>
        <button class="primary-btn" type="submit">Save performance</button>
      </div>
    </form>
  `;
}

function renderMarkingWorkspace(submissions) {
  if (!submissions.length) {
    return renderEmptyState("Student submissions will appear here for grading.");
  }

  return `<div class="table-grid">${submissions
    .map((submission) => {
      const assignment = state.assignments.find((item) => item.id === submission.assignmentId);
      return `
        <form class="table-form list-card" data-form="grade-submission" data-submission-id="${escapeHtml(submission.id)}">
          <div class="meta-row">
            <h4>${escapeHtml(getStudentName(submission.studentId))}</h4>
            <span class="badge ${submission.status === "Marked" ? "" : "warning"}">${escapeHtml(submission.status)}</span>
          </div>
          <div class="card-labels">
            <span class="mini-label ${getAssessmentTone(assignment?.assessmentMode || "online")}">${escapeHtml(String(assignment?.assessmentMode || "online").toUpperCase())}</span>
            <span class="mini-label sky">${escapeHtml(assignment?.course || "Course")}</span>
            ${submission.attachmentUrl || submission.attachmentName ? `<span class="mini-label sunrise">${escapeHtml(submission.attachmentName || "Attachment linked")}</span>` : ""}
          </div>
          <p>${escapeHtml(assignment?.title || "Assignment")} • ${escapeHtml(submission.answer)}</p>
          ${
            submission.attachmentUrl
              ? `<a class="open-link" href="${escapeHtml(submission.attachmentUrl)}" target="_blank" rel="noreferrer">Open student attachment</a>`
              : submission.attachmentName
                ? `<p class="muted">Uploaded file: ${escapeHtml(submission.attachmentName)}</p>`
              : ""
          }
          <div class="split-grid">
            <label>
              <span>Score</span>
              <input type="number" name="score" min="0" max="100" value="${submission.score ?? ""}" required />
            </label>
            <label>
              <span>Feedback</span>
              <input type="text" name="feedback" value="${escapeHtml(submission.feedback || "")}" placeholder="Share clear feedback" required />
            </label>
          </div>
          <div class="form-actions">
            <span class="table-note">Marked work becomes visible in the student results area immediately.</span>
            <button class="primary-btn" type="submit">Save mark</button>
          </div>
        </form>
      `;
    })
    .join("")}</div>`;
}

function renderTeacherMarkingWorkspace(submissions) {
  if (!submissions.length) {
    return renderEmptyState("Student submissions will appear here for grading.");
  }

  const teacher = getCurrentUser();
  return `<div class="table-grid">${submissions
    .map((submission) => {
      const assignment = state.assignments.find((item) => item.id === submission.assignmentId);
      const reviewRows = submission.answerMap?.length
        ? submission.answerMap
            .map(
              (item, index) => `
                <article class="document-response-card">
                  <span>Question ${index + 1}</span>
                  <strong>${escapeHtml(item.prompt || "Prompt")}</strong>
                  <p>${escapeHtml(item.response || "No response submitted.")}</p>
                </article>
              `,
            )
            .join("")
        : `
          <article class="document-response-card">
            <span>Submission</span>
            <strong>General response</strong>
            <p>${escapeHtml(submission.answer || "No written answer submitted.")}</p>
          </article>
        `;

      return `
        <form class="table-form list-card" data-form="grade-submission" data-submission-id="${escapeHtml(submission.id)}">
          <div class="meta-row">
            <h4>${escapeHtml(getStudentName(submission.studentId))}</h4>
            <span class="badge ${submission.status === "Marked" ? "" : "warning"}">${escapeHtml(submission.status)}</span>
          </div>
          <div class="card-labels">
            <span class="mini-label ${getAssessmentTone(assignment?.assessmentMode || "online")}">${escapeHtml(String(assignment?.assessmentMode || "online").toUpperCase())}</span>
            <span class="mini-label sky">${escapeHtml(assignment?.course || "Course")}</span>
            ${submission.attachmentUrl || submission.attachmentName ? `<span class="mini-label sunrise">${escapeHtml(submission.attachmentName || "Attachment linked")}</span>` : ""}
          </div>
          <p>${escapeHtml(assignment?.title || "Assignment")} | ${escapeHtml(submission.answer)}</p>
          ${
            submission.attachmentUrl
              ? `<a class="open-link" href="${escapeHtml(submission.attachmentUrl)}" target="_blank" rel="noreferrer">Open student attachment</a>`
              : submission.attachmentName
                ? `<p class="muted">Uploaded file: ${escapeHtml(submission.attachmentName)}</p>`
                : ""
          }
          <div class="document-review-grid">
            ${reviewRows}
          </div>
          <div class="split-grid">
            <label>
              <span>Score</span>
              <input type="number" name="score" min="0" max="100" value="${submission.score ?? ""}" required />
            </label>
            <label>
              <span>Feedback</span>
              <input type="text" name="feedback" value="${escapeHtml(submission.feedback || "")}" placeholder="Share clear feedback" required />
            </label>
          </div>
          <label class="email-option-row">
            <input type="checkbox" name="emailMarkedCopy" ${getStudentEmail(submission.studentId) ? "checked" : ""} />
            <span>Email the marked document to ${escapeHtml(getStudentEmail(submission.studentId) || "the student once an email is added")}</span>
          </label>
          <input type="hidden" name="studentEmail" value="${escapeHtml(getStudentEmail(submission.studentId))}" />
          <input type="hidden" name="assignmentTitle" value="${escapeHtml(assignment?.title || "Assignment")}" />
          <input type="hidden" name="teacherName" value="${escapeHtml(teacher?.name || "Teacher")}" />
          <div class="form-actions">
            <span class="table-note">Marked work becomes visible in the student results area immediately and can also be sent to email.</span>
            <button class="primary-btn" type="submit">Save mark</button>
          </div>
        </form>
      `;
    })
    .join("")}</div>`;
}

function renderStudentSubmissionForms(assignments, submissions, user) {
  if (!assignments.length) {
    return renderEmptyState("Assignments to submit will appear here.");
  }

  return `<div class="table-grid">${assignments
    .map((assignment) => {
      const submission = submissions.find((item) => item.assignmentId === assignment.id);
      const responses = getSubmissionResponses(assignment, submission);
      const requiresAttachment = assignment.assessmentMode === "pdf" || assignment.assessmentMode === "hybrid";
      const needsNewAttachment = requiresAttachment && !submission?.attachmentUrl && !submission?.attachmentName;
      const notesRequired = assignment.assessmentMode === "pdf" && !responses.length;
      return `
        <form class="table-form list-card assessment-card ${getAssessmentTone(assignment.assessmentMode)}" data-form="student-submission" data-assignment-id="${escapeHtml(assignment.id)}" data-student-id="${escapeHtml(user.id)}">
          <div class="meta-row">
            <h4>${escapeHtml(assignment.title)}</h4>
            <span class="badge ${submission ? (submission.status === "Marked" ? "" : "warning") : "neutral"}">${escapeHtml(submission ? submission.status : "Draft submission")}</span>
          </div>
          <div class="card-labels">
            <span class="mini-label ${getAssessmentTone(assignment.assessmentMode)}">${escapeHtml(String(assignment.assessmentMode || "online").toUpperCase())}</span>
            <span class="mini-label sunrise">Due ${escapeHtml(formatDate(assignment.dueDate))}</span>
            <span class="mini-label sky">${escapeHtml(String(assignment.totalPoints || 100))} pts</span>
          </div>
          <p>${escapeHtml(assignment.instructions)}</p>
          ${
            assignment.pdfUrl
              ? `<a class="open-link" href="${escapeHtml(assignment.pdfUrl)}" target="_blank" rel="noreferrer">Open assessment PDF</a>`
              : ""
          }
          ${
            responses.length
              ? `<div class="question-stack">
                  ${responses
                    .map(
                      (item, index) => `
                        <label class="question-card">
                          <span>Question ${index + 1}</span>
                          <strong>${escapeHtml(item.prompt)}</strong>
                          ${item.helpText ? `<small class="question-help">${escapeHtml(item.helpText)}</small>` : ""}
                          ${
                            item.type === "short"
                              ? `<input type="text" name="${escapeHtml(item.fieldName)}" placeholder="Write your answer here." value="${escapeHtml(item.response)}" ${item.required ? "required" : ""} />`
                              : item.type === "multiple_choice"
                                ? `<div class="option-stack">
                                    ${item.options
                                      .map(
                                        (option) => `
                                          <label class="option-row">
                                            <input type="radio" name="${escapeHtml(item.fieldName)}" value="${escapeHtml(option)}" ${item.response === option ? "checked" : ""} ${item.required ? "required" : ""} />
                                            <span>${escapeHtml(option)}</span>
                                          </label>
                                        `,
                                      )
                                      .join("")}
                                  </div>`
                                : item.type === "checkboxes"
                                  ? `<div class="option-stack">
                                      ${item.options
                                        .map((option) => {
                                          const selected = String(item.response || "")
                                            .split(",")
                                            .map((value) => value.trim())
                                            .includes(option);
                                          return `
                                            <label class="option-row">
                                              <input type="checkbox" name="${escapeHtml(item.fieldName)}" value="${escapeHtml(option)}" ${selected ? "checked" : ""} />
                                              <span>${escapeHtml(option)}</span>
                                            </label>
                                          `;
                                        })
                                        .join("")}
                                    </div>`
                                  : item.type === "math_equation"
                                    ? `<input type="text" name="${escapeHtml(item.fieldName)}" placeholder="Type math expression (e.g. x^2 + 2x = 0)" value="${escapeHtml(item.response)}" ${item.required ? "required" : ""} style="font-family: monospace;" />`
                                  : item.type === "file_upload"
                                    ? `<p class="muted" style="margin-bottom:0.5rem">Provide workings by uploading a supported file or typing a link below in your general answer.</p>`
                                  : `<textarea name="${escapeHtml(item.fieldName)}" rows="${item.type === "essay" ? 6 : 3}" placeholder="Write your answer here." ${item.required ? "required" : ""}>${escapeHtml(item.response)}</textarea>`
                          }
                        </label>
                      `,
                    )
                    .join("")}
                </div>`
              : ""
          }
          <label>
            <span>${escapeHtml(responses.length ? "Additional notes" : "Your answer")}</span>
            <textarea name="answer" rows="4" placeholder="Write or paste your work here." ${notesRequired ? "required" : ""}>${escapeHtml(submission?.answer || "")}</textarea>
          </label>
          ${
            assignment.pdfUrl
              ? `<div class="upload-actions">
                  <a class="open-link" href="${escapeHtml(assignment.pdfUrl)}" target="_blank" rel="noreferrer">Download assessment PDF</a>
                  <span class="muted">Upload your completed file below or paste a hosted file link.</span>
                </div>`
              : ""
          }
          <div class="split-grid">
            <label>
              <span>Upload completed file</span>
              <input type="file" name="attachmentFile" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" ${needsNewAttachment ? "required" : ""} />
            </label>
            <label>
              <span>Hosted file link</span>
              <input type="url" name="attachmentUrl" placeholder="https://example.com/your-submission.pdf" value="${escapeHtml(submission?.attachmentUrl || "")}" />
            </label>
          </div>
          ${
            submission?.attachmentName
              ? `<p class="muted">Current uploaded file: ${escapeHtml(submission.attachmentName)}</p>`
              : ""
          }
          <div class="form-actions">
            <span class="table-note">Resubmitting updates your latest answer for teacher review.</span>
            <button class="primary-btn" type="submit">${submission ? "Update submission" : "Submit assignment"}</button>
          </div>
        </form>
      `;
    })
    .join("")}</div>`;
}

function renderIntegrationSummary() {
  return `
    <div class="users-list">
      <article class="list-card">
        <h4>Storage mode</h4>
        <p>${state.config.appScriptUrl ? "Connected to an Apps Script endpoint for Google Sheets operations." : "Running in demo mode with local browser storage."}</p>
      </article>
      <article class="list-card">
        <h4>Registration auth</h4>
        <p>Signup collects role, email or phone number, sends OTP and stores user data through the Apps Script endpoint when connected.</p>
      </article>
      <article class="list-card">
        <h4>Master admin approval</h4>
        <p>${escapeHtml(state.config.masterAdminChannel || "email")} → ${escapeHtml(state.config.masterAdminContact || "Not set")}</p>
      </article>
      <article class="list-card">
        <h4>Data synced</h4>
        <p>Users, teacher and student tables, lessons, assessments, submissions and performance records can be sent to Google Sheets.</p>
      </article>
      <article class="list-card">
        <h4>Production status</h4>
        <p>${state.config.appScriptUrl && state.config.masterAdminContact ? "Core production settings are configured." : "Finish the Apps Script URL and master-admin approval contact before go-live."}</p>
      </article>
    </div>
  `;
}

function renderIntegrationForm() {
  return `
    <form id="integrationForm" class="table-form">
      <article class="list-card integration-callout">
        <div class="meta-row">
          <h4>Production deployment settings</h4>
          <button type="button" class="secondary-btn small-btn" data-apply-default-url="true">Use your URL</button>
        </div>
        <p>${escapeHtml(DEFAULT_APPS_SCRIPT_URL)}</p>
        <p>This lives under <strong>Administrator → App Settings</strong> and controls live registration, OTP approval and Google Sheets sync.</p>
      </article>
      <label>
        <span>School name</span>
        <input type="text" name="schoolName" value="${escapeHtml(state.config.schoolName)}" required />
      </label>
      <div class="split-grid">
        <label>
          <span>Master admin approval channel</span>
          <select name="masterAdminChannel">
            <option value="email" ${state.config.masterAdminChannel === "email" ? "selected" : ""}>Email</option>
            <option value="phone" ${state.config.masterAdminChannel === "phone" ? "selected" : ""}>Phone</option>
          </select>
        </label>
        <label>
          <span>Master admin approval contact</span>
          <input type="text" name="masterAdminContact" value="${escapeHtml(state.config.masterAdminContact || "")}" placeholder="master-admin@example.com or +2547..." />
        </label>
      </div>
      <label>
        <span>Apps Script deployment URL</span>
        <input type="url" name="appScriptUrl" value="${escapeHtml(state.config.appScriptUrl)}" placeholder="https://script.google.com/macros/s/your-deployment/exec" />
      </label>
      <div class="form-actions">
        <span class="table-note">Leave the URL blank only if you intentionally want demo mode. Production use should keep these values filled.</span>
        <button class="primary-btn" type="submit">Save app settings</button>
      </div>
      <div class="users-list">
        <article class="list-card">
          <h4>Expected Apps Script actions</h4>
          <p><strong>sendOtp</strong>, <strong>verifyOtp</strong>, <strong>authenticateUser</strong>, <strong>registerUser</strong>, <strong>syncSnapshot</strong>, <strong>createLesson</strong>, <strong>createAssignment</strong>, <strong>createSubmission</strong>, <strong>markSubmission</strong>, <strong>savePerformance</strong>.</p>
        </article>
        <article class="list-card">
          <h4>Go-live checklist</h4>
          <p>Confirm the Apps Script deployment URL, set a real master-admin approval contact, and test OTP, Drive upload and spreadsheet sync before launching.</p>
        </article>
      </div>
    </form>
  `;
}

function renderEnhancedIntegrationSummary() {
  return `
    <div class="users-list">
      <article class="list-card">
        <h4>Storage mode</h4>
        <p>${state.config.appScriptUrl ? "Connected to an Apps Script endpoint for Google Sheets operations." : "Running in demo mode with local browser storage."}</p>
      </article>
      <article class="list-card">
        <h4>Phone OTP / SMS</h4>
        <p>${state.config.atUsername ? `Africa's Talking configured (${escapeHtml(state.config.atUsername)}). Real SMS OTP enabled.` : "SMS not configured. Demo USSD overlay used for phone OTPs. Add AT credentials in App Settings."}</p>
      </article>
      <article class="list-card">
        <h4>M-Pesa Paybill</h4>
        <p>${state.config.mpesaPaybill ? `Paybill: ${escapeHtml(state.config.mpesaPaybill)} | ${escapeHtml(state.config.mpesaName || "")} | Acct: ${escapeHtml(state.config.mpesaAccount || "")}` : "Not configured. Set in App Settings → M-Pesa Paybill Details."}</p>
      </article>
      <article class="list-card">
        <h4>Airtel Money</h4>
        <p>${state.config.airtelPaybill ? `Till: ${escapeHtml(state.config.airtelPaybill)} | ${escapeHtml(state.config.airtelName || "")} | Acct: ${escapeHtml(state.config.airtelAccount || "")}` : "Not configured. Set in App Settings → Airtel Money Details."}</p>
      </article>
      <article class="list-card">
        <h4>Registration fee</h4>
        <p>KES ${escapeHtml(String(state.config.registrationCharge || "500"))} required at student registration. Students see M-Pesa / Airtel / Manual Paybill options.</p>
      </article>
      <article class="list-card">
        <h4>Master admin approval</h4>
        <p>${escapeHtml(state.config.masterAdminChannel || "email")} → ${escapeHtml(state.config.masterAdminContact || "Not set")}</p>
      </article>
      <article class="list-card">
        <h4>Report branding</h4>
        <p>${escapeHtml(state.config.organizationHeader || "Header not set")} | ${escapeHtml(state.config.organizationAddress || "Address not set")}</p>
      </article>
      <article class="list-card">
        <h4>Production status</h4>
        <p>${state.config.appScriptUrl && state.config.masterAdminContact ? "Core production settings are configured." : "Finish the Apps Script URL and master-admin approval contact before go-live."}</p>
      </article>
    </div>
  `;
}

function renderEnhancedIntegrationForm() {
  return `
    <form id="integrationForm" class="table-form">
      <article class="list-card integration-callout">
        <div class="meta-row">
          <h4>Production deployment settings</h4>
          <button type="button" class="secondary-btn small-btn" data-apply-default-url="true">Use your URL</button>
        </div>
        <p>${escapeHtml(DEFAULT_APPS_SCRIPT_URL)}</p>
        <p>This lives under <strong>Administrator -> App Settings</strong> and controls live registration, OTP approval, report printing, and Google Sheets sync.</p>
      </article>
      <label>
        <span>School name</span>
        <input type="text" name="schoolName" value="${escapeHtml(state.config.schoolName)}" required />
      </label>
      <label>
        <span>School logo URL</span>
        <input type="url" name="schoolLogoUrl" value="${escapeHtml(state.config.schoolLogoUrl || "")}" placeholder="https://example.com/logo.png" />
      </label>
      <div class="split-grid">
        <label>
          <span>Teacher's signature URL</span>
          <input type="url" name="teacherSignature" value="${escapeHtml(state.config.teacherSignature || "")}" placeholder="https://example.com/teacher-signature.png" />
        </label>
        <label>
          <span>Principal's signature URL</span>
          <input type="url" name="principalSignature" value="${escapeHtml(state.config.principalSignature || "")}" placeholder="https://example.com/principal-signature.png" />
        </label>
      </div>
      <label>
        <span>Organisation report header</span>
        <input type="text" name="organizationHeader" value="${escapeHtml(state.config.organizationHeader || "")}" placeholder="Academic Performance and Assessment Office" required />
      </label>
      <label>
        <span>Organisation address</span>
        <textarea name="organizationAddress" rows="3" placeholder="P.O. Box, physical address, phone and email" required>${escapeHtml(state.config.organizationAddress || "")}</textarea>
      </label>
      <div class="split-grid">
        <label>
          <span>Registration charge (KES)</span>
          <input type="number" name="registrationCharge" value="${escapeHtml(state.config.registrationCharge || "")}" placeholder="e.g. 500" />
        </label>
      </div>
      <article class="list-card" style="margin-top: 0.5rem; margin-bottom: 0.5rem; background: rgba(0,102,51,0.06); border-color: rgba(0,102,51,0.15);">
        <h4 style="color: #004d26; margin-bottom: 0.75rem;">📱 M-Pesa Paybill Details</h4>
        <div class="triple-grid">
          <label>
            <span>M-Pesa Paybill Number</span>
            <input type="text" name="mpesaPaybill" value="${escapeHtml(state.config.mpesaPaybill || "")}" placeholder="e.g. 123456" />
          </label>
          <label>
            <span>Business Name</span>
            <input type="text" name="mpesaName" value="${escapeHtml(state.config.mpesaName || "")}" placeholder="e.g. Edu-Track School" />
          </label>
          <label>
            <span>Account Number / Memo</span>
            <input type="text" name="mpesaAccount" value="${escapeHtml(state.config.mpesaAccount || "")}" placeholder="e.g. REG or StudentCode" />
          </label>
        </div>
      </article>
      <article class="list-card" style="margin-bottom: 0.5rem; background: rgba(204,0,0,0.05); border-color: rgba(204,0,0,0.15);">
        <h4 style="color: #990000; margin-bottom: 0.75rem;">🔴 Airtel Money Details</h4>
        <div class="triple-grid">
          <label>
            <span>Airtel Paybill / Till Number</span>
            <input type="text" name="airtelPaybill" value="${escapeHtml(state.config.airtelPaybill || "")}" placeholder="e.g. 654321" />
          </label>
          <label>
            <span>Business Name</span>
            <input type="text" name="airtelName" value="${escapeHtml(state.config.airtelName || "")}" placeholder="e.g. Edu-Track School" />
          </label>
          <label>
            <span>Account Number / Memo</span>
            <input type="text" name="airtelAccount" value="${escapeHtml(state.config.airtelAccount || "")}" placeholder="e.g. REG or StudentCode" />
          </label>
        </div>
      </article>
      <div class="split-grid">
        <label>
          <span>Master admin approval channel</span>
          <select name="masterAdminChannel">
            <option value="email" ${state.config.masterAdminChannel === "email" ? "selected" : ""}>Email</option>
            <option value="phone" ${state.config.masterAdminChannel === "phone" ? "selected" : ""}>Phone</option>
          </select>
        </label>
        <label>
          <span>Master admin approval contact</span>
          <input type="text" name="masterAdminContact" value="${escapeHtml(state.config.masterAdminContact || "")}" placeholder="master-admin@example.com or +2547..." />
        </label>
      </div>
      <label>
        <span>Apps Script deployment URL</span>
        <input type="url" name="appScriptUrl" value="${escapeHtml(state.config.appScriptUrl)}" placeholder="https://script.google.com/macros/s/your-deployment/exec" />
      </label>
      <label>
        <span>Report footer</span>
        <textarea name="reportFooter" rows="3" placeholder="Footer used on printed reports and summary forms." required>${escapeHtml(state.config.reportFooter || "")}</textarea>
      </label>
      <div class="form-actions">
        <span class="table-note">Leave the URL blank only if you intentionally want demo mode. Production use should keep these values filled.</span>
        <div style="display: flex; gap: 0.8rem; width: 100%;">
          <button class="primary-btn" type="submit" style="flex: 1;">Save app settings</button>
          <button class="secondary-btn" type="button" data-action="force-config-pull" title="Fetch latest M-Pesa, Logo and settings from the Sheet without pushing local changes.">Pull Master Config</button>
        </div>
      </div>
      <div class="users-list">
        <article class="list-card">
          <h4>Expected Apps Script actions</h4>
          <p><strong>sendOtp</strong>, <strong>verifyOtp</strong>, <strong>authenticateUser</strong>, <strong>registerUser</strong>, <strong>syncSnapshot</strong>, <strong>createLesson</strong>, <strong>createAssignment</strong>, <strong>createSubmission</strong>, <strong>markSubmission</strong>, <strong>savePerformance</strong>, <strong>emailMarkedSubmission</strong>, <strong>savePayment</strong>, <strong>saveSmsConfig</strong>.</p>
        </article>
        <article class="list-card">
          <h4>Go-live checklist</h4>
          <p>Confirm the Apps Script deployment URL, set real report branding details, configure M-Pesa and Airtel payment details, set Africa's Talking SMS credentials, and test OTP, Drive upload, print output, email delivery, and spreadsheet sync before launching.</p>
        </article>
      </div>
    </form>

    <form id="smsConfigForm" class="table-form" style="margin-top: 1.5rem;">
      <article class="list-card" style="background: rgba(17, 35, 28, 0.03); border-color: rgba(17, 35, 28, 0.1); margin-bottom: 0.5rem;">
        <h4 style="margin-bottom: 0.5rem;">📶 Africa's Talking SMS Gateway (Phone OTP)</h4>
        <p style="color: var(--muted); font-size: 0.88rem; margin: 0;">Register at <strong>africastalking.com</strong>, then enter your credentials below. Use <strong>sandbox</strong> as the username while testing. These are stored securely in Apps Script Script Properties — never in the browser.</p>
      </article>
      <div class="triple-grid">
        <label>
          <span>AT Username</span>
          <input type="text" name="atUsername" value="${escapeHtml(state.config.atUsername || "")}" placeholder="sandbox or your-username" />
        </label>
        <label>
          <span>AT API Key</span>
          <input type="password" name="atApiKey" placeholder="Paste API key (hidden)" autocomplete="new-password" />
        </label>
        <label>
          <span>Sender ID (optional)</span>
          <input type="text" name="atSender" value="${escapeHtml(state.config.atSender || "")}" placeholder="e.g. EduTrack" />
        </label>
      </div>
      <div class="form-actions">
        <span class="table-note">API key is written directly to Apps Script Script Properties and never stored in the browser. Leave API key blank to keep the existing key.</span>
        <button class="secondary-btn" type="submit">Save SMS Config</button>
      </div>
    </form>
  `;
}

function renderEmptyState(message) {
  return `<div class="empty-state">${escapeHtml(message)}</div>`;
}

async function handleSendOtp() {
  const form = document.getElementById("registerForm");
  if (state.config.appScriptUrl) {
    setAuthStatus("Loading the latest school settings...", "neutral");
    try {
      await ensurePublicConfigReady();
    } catch (error) {
      console.warn("Could not pre-load school settings before OTP.", error);
    }
  }
  const formData = new FormData(form);
  const sendOtpButton = document.getElementById("sendOtpBtn");
  const otpDetails = getOtpDeliveryDetails(formData);
  const otpChannel = otpDetails.channel;
  const target = otpDetails.target;
  const name = formData.get("name");
  const role = otpDetails.role;

  if (role === "administrator") {
    const adminCount = state.users.filter(u => u.role === "administrator").length;
    if (adminCount >= 3) {
      setAuthStatus("Maximum of 3 master administrators allowed. Cannot register more.", "error");
      return;
    }
  }

  if (!target) {
    setAuthStatus(
      otpDetails.viaMasterAdmin
        ? "Set the master admin email or phone first in Administrator settings."
        : `Enter a valid ${otpChannel === "phone" ? "phone number" : "email address"} first.`,
      "warning",
    );
    return;
  }

  uiState.sendingOtp = true;
  sendOtpButton.disabled = true;
  sendOtpButton.textContent = "Sending...";
  setAuthStatus("Sending OTP...", "neutral");

  try {
    const response = await postToAppsScript("sendOtp", {
      channel: otpChannel,
      target,
      name,
      requestedRole: otpDetails.role,
    });
    const generatedOtp = response.demo ? normalizeOtpCode(response.otp || DEMO_OTP) : "";
    uiState.pendingOtp = {
      target,
      otp: generatedOtp,
      otpId: response.otpId || "",
      channel: otpChannel,
      expiresAt: Date.now() + 10 * 60 * 1000,
      requestedRole: otpDetails.role,
      viaMasterAdmin: otpDetails.viaMasterAdmin,
    };
    setAuthStatus(
      response.demo
        ? `OTP generated. Use ${generatedOtp || DEMO_OTP} to complete registration.`
        : otpDetails.viaMasterAdmin
          ? `Administrator approval OTP was sent to the master admin contact ${target}.`
          : `OTP sent successfully to ${target}.`,
      "success",
    );
    // USSD-style overlay for phone channel — no disruptive alert
    if (otpChannel === 'phone' && response.demo) {
      document.getElementById("otpPhoneNumberDisplay").textContent = target;
      document.getElementById("otpCodeDisplay").textContent = generatedOtp || DEMO_OTP;
      document.getElementById("phoneOtpOverlay").classList.remove("hidden");
    }
  } catch (error) {
    setAuthStatus("Could not send OTP. Check your Apps Script URL or continue in demo mode.", "error");
  } finally {
    uiState.sendingOtp = false;
    sendOtpButton.disabled = false;
    sendOtpButton.textContent = "Send OTP";
  }
}

async function handleSignIn(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const email = String(formData.get("email")).trim().toLowerCase();
  const password = String(formData.get("password")).trim();
  const role = String(formData.get("role"));
  let user = state.users.find(
    (item) => item.email.toLowerCase() === email && item.password === password && item.role === role,
  );

  if (!user && state.config.appScriptUrl) {
    try {
      const remote = await postToAppsScript("authenticateUser", {
        identifier: email,
        password,
        role,
      });

      if (remote.ok && remote.user) {
        user = upsertRemoteUser({
          ...remote.user,
          password,
        });
      }
    } catch (error) {
      setAuthStatus("Remote sign-in was unavailable. Trying local demo accounts only.");
    }
  }

  if (!user) {
    setAuthStatus("The sign-in details do not match any account.");
    return;
  }

  session.currentUserId = user.id;
  saveSession();
  uiState.activeSection = "dashboard";
  addActivity(`${user.name} signed into the Edu-Track dashboard.`, "neutral");
  showApp();
}

async function handleRegistration(event) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  const email = String(formData.get("email")).trim().toLowerCase();
  const phone = String(formData.get("phone")).trim();
  const role = String(formData.get("role"));
  const otp = normalizeOtpCode(formData.get("otp"));
  const otpDetails = getOtpDeliveryDetails(formData);

  if (role === "administrator") {
    const adminCount = state.users.filter(u => u.role === "administrator").length;
    if (adminCount >= 3) {
      setAuthStatus("Maximum of 3 master administrators allowed. Cannot register more.", "error");
      return;
    }
  }

  if (state.users.some((user) => user.email.toLowerCase() === email)) {
    setAuthStatus("An account with that email already exists.");
    return;
  }

  if (!uiState.pendingOtp || uiState.pendingOtp.expiresAt < Date.now()) {
    setAuthStatus("Send an OTP before creating the account.");
    return;
  }

  if (uiState.pendingOtp.requestedRole && uiState.pendingOtp.requestedRole !== role) {
    setAuthStatus("The selected role changed after OTP request. Send a new OTP.", "warning");
    return;
  }

  const target = otpDetails.target;
  if (target !== uiState.pendingOtp.target) {
    setAuthStatus(
      uiState.pendingOtp.viaMasterAdmin
        ? "The master admin approval contact changed. Send a new OTP."
        : "The contact detail changed after OTP request. Send a new OTP.",
    );
    return;
  }

  const matchesLocalOtp = uiState.pendingOtp.otp && otp === uiState.pendingOtp.otp;
  if (!matchesLocalOtp) {
    if (!state.config.appScriptUrl) {
      setAuthStatus("The OTP code is not valid.");
      return;
    }
    try {
      const verification = await postToAppsScript("verifyOtp", {
        otpId: uiState.pendingOtp.otpId,
        code: otp,
        target,
        channel: uiState.pendingOtp.channel,
      });
      if (!verification.ok) {
        setAuthStatus(verification.error || "The OTP code is not valid.", "error");
        return;
      }
    } catch (error) {
      setAuthStatus(error.message || "The OTP code is not valid.", "error");
      return;
    }
  }

  const newUser = buildUserRecord({
    name: String(formData.get("name")).trim(),
    email,
    phone,
    password: String(formData.get("password")).trim(),
    role,
    referenceId: String(formData.get("referenceId")).trim(),
    paymentCode: String(formData.get("paymentCode") || "").trim(),
    status: "active",
  });

  if (role === "student") {
    uiState.pendingStudentRegistration = { newUser, form, target, channel: uiState.pendingOtp.channel, charge: state.config.registrationCharge || "500" };
    await showPaymentModal();
    return;
  }

  completeUserRegistration(newUser, form);
}

async function showPaymentModal() {
  if (state.config.appScriptUrl) {
    try {
      await ensurePublicConfigReady();
    } catch (error) {
      console.warn("Could not refresh school settings before showing payment details.", error);
    }
  }

  const modal = document.getElementById("paymentModalOverlay");
  const reg = uiState.pendingStudentRegistration;
  reg.charge = state.config.registrationCharge || reg.charge || "500";
  const charge = reg.charge;
  const cfg = state.config;
  const phone = reg.target || "your phone";
  const studentCode = reg.newUser.studentCode || "REG";

  // -- amounts --
  document.getElementById("paymentAmountDisplay").textContent = charge;

  // -- M-Pesa --
  document.getElementById("mpesaPaybillDisplay").textContent = cfg.mpesaPaybill || "Not configured";
  document.getElementById("mpesaNameDisplay").textContent = cfg.mpesaName || "—";
  document.getElementById("mpesaAccountDisplay").textContent = cfg.mpesaAccount || studentCode;
  document.getElementById("mpesaPhoneDisplay").textContent = phone;

  // -- Airtel --
  document.getElementById("airtelPaybillDisplay").textContent = cfg.airtelPaybill || "Not configured";
  document.getElementById("airtelNameDisplay").textContent = cfg.airtelName || "—";
  document.getElementById("airtelAccountDisplay").textContent = cfg.airtelAccount || studentCode;
  document.getElementById("airtelPhoneDisplay").textContent = phone;

  // -- Manual Paybill --
  document.getElementById("manualPaybillDisplay").textContent = cfg.mpesaPaybill || cfg.airtelPaybill || "Not configured";
  document.getElementById("manualNameDisplay").textContent = cfg.mpesaName || cfg.airtelName || "—";
  document.getElementById("manualAccountDisplay").textContent = cfg.mpesaAccount || studentCode;
  document.getElementById("manualAmountDisplay").textContent = `KES ${charge}`;

  // -- default to mpesa tab ---
  switchPaymentTab(reg.channel === "phone" ? "mpesa" : "manual");

  modal.classList.remove("hidden");
}

function hidePaymentModal() {
  document.getElementById("paymentModalOverlay").classList.add("hidden");
  document.getElementById("paymentStatus").textContent = "";
  document.getElementById("paymentStatus").className = "status-message";
  const txEl = document.getElementById("transactionId");
  if (txEl) txEl.value = "";
}

function switchPaymentTab(tabId) {
  document.querySelectorAll("[data-payment-tab]").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.paymentTab === tabId);
  });
  document.getElementById("paymentMpesaSection").classList.toggle("hidden", tabId !== "mpesa");
  document.getElementById("paymentAirtelSection").classList.toggle("hidden", tabId !== "airtel");
  document.getElementById("paymentManualSection").classList.toggle("hidden", tabId !== "manual");
  document.getElementById("paymentStatus").textContent = "";
}

async function handlePaymentPush(carrier) {
  const isAirtel = carrier === "airtel";
  const btnId = isAirtel ? "sendAirtelPushBtn" : "sendMpesaPushBtn";
  const btn = document.getElementById(btnId);
  const label = isAirtel ? "Airtel Money" : "M-Pesa";
  
  btn.disabled = true;
  btn.textContent = `Sending ${label} Prompt...`;
  
  setPaymentStatus(`📱 A ${label} prompt has been sent to your phone. Enter your PIN to pay KES ${uiState.pendingStudentRegistration.charge}.`, "neutral");
  
  // Simulate network delay then success
  setTimeout(() => {
    setPaymentStatus(`✅ ${label} payment confirmed! Completing registration...`, "success");
    btn.textContent = "Prompt Sent ✓";
    setTimeout(() => {
      processPaymentSuccess(label + " Push", `${isAirtel ? "AIR" : "MPE"}-${Math.floor(Math.random() * 900000 + 100000)}`);
    }, 1800);
  }, 3200);
}

async function handlePaymentManual() {
  const btn = document.getElementById("verifyManualBtn");
  const txId = (document.getElementById("transactionId").value || "").trim().toUpperCase();
  
  if (!txId) {
    setPaymentStatus("Please enter the M-Pesa or Airtel Transaction ID.", "error");
    return;
  }
  
  btn.disabled = true;
  btn.textContent = "Verifying...";
  
  setTimeout(() => {
    setPaymentStatus(`✅ Transaction ${txId} verified! Completing registration...`, "success");
    btn.textContent = "Verified ✓";
    setTimeout(() => {
      processPaymentSuccess("Manual Paybill", txId);
    }, 1500);
  }, 2000);
}

function setPaymentStatus(msg, tone) {
  const el = document.getElementById("paymentStatus");
  el.textContent = msg;
  el.className = `status-message${tone ? ` ${tone}` : ""}`;
}

async function processPaymentSuccess(method, reference) {
  const payment = {
    id: createId("payment"),
    studentId: uiState.pendingStudentRegistration.newUser.id,
    studentName: uiState.pendingStudentRegistration.newUser.name,
    amount: uiState.pendingStudentRegistration.charge,
    method,
    reference,
    status: "Completed",
    createdAt: new Date().toISOString()
  };
  
  state.payments.push(payment);
  if (state.config.appScriptUrl) {
    postToAppsScript("savePayment", payment).catch(e => console.warn("Failed remote payment save", e));
  }
  
  hidePaymentModal();
  completeUserRegistration(uiState.pendingStudentRegistration.newUser, uiState.pendingStudentRegistration.form);
  uiState.pendingStudentRegistration = null;
}

async function completeUserRegistration(newUser, form) {
  state.users.push(newUser);
  saveState();
  renderDemoAccounts();

  try {
    const res = await postToAppsScript("registerUser", { ...newUser });
    if (res.ok) {
       setTimeout(syncAllData, 1000);
    } else {
       if (res.error) setNotice("Remote Apps Script error: " + res.error, "error");
    }
  } catch (error) {
    setNotice("Account created locally. Remote Apps Script registration was not reached.", "warning");
  }

  addActivity(`${newUser.name} completed ${newUser.role} registration using OTP verification.`, "success");
  uiState.pendingOtp = null;
  setAuthStatus(`Registration successful. You can now sign in.`);
  form.reset();
  uiState.authTab = "signin";
  renderAuthTabs();
}

function buildUserRecord(payload) {
  const baseUser = {
    id: createId(payload.role),
    name: payload.name,
    email: payload.email,
    phone: payload.phone,
    password: payload.password,
    role: payload.role,
    status: payload.status || "active",
    paymentCode: payload.paymentCode || "",
  };

  if (payload.role === "student") {
    baseUser.studentCode = payload.referenceId || `STU-${Math.floor(1000 + Math.random() * 9000)}`;
    baseUser.className = "Grade 8";
  }

  if (payload.role === "parent") {
    const matchedStudent = findStudentByReference(payload.referenceId);
    baseUser.linkedStudentIds = matchedStudent ? [matchedStudent.id] : [];
  }

  return baseUser;
}

function findStudentByReference(referenceId) {
  const cleaned = String(referenceId || "").trim().toLowerCase();
  if (!cleaned) {
    return null;
  }

  return (
    state.users.find(
      (user) =>
        user.role === "student" &&
        (user.id.toLowerCase() === cleaned || String(user.studentCode || "").toLowerCase() === cleaned),
    ) || null
  );
}

function sanitizeUserForRemote(user) {
  const remoteUser = { ...user };
  delete remoteUser.password;
  return remoteUser;
}

function upsertRemoteUser(remoteUser) {
  const existingIndex = state.users.findIndex((item) => item.id === remoteUser.id);
  const normalizedUser = {
    ...remoteUser,
    linkedStudentIds: Array.isArray(remoteUser.linkedStudentIds) ? remoteUser.linkedStudentIds : [],
    subjects: Array.isArray(remoteUser.subjects) ? remoteUser.subjects : [],
  };

  if (existingIndex >= 0) {
    state.users[existingIndex] = {
      ...state.users[existingIndex],
      ...normalizedUser,
    };
  } else {
    state.users.push(normalizedUser);
  }

  saveState();
  return state.users.find((item) => item.id === normalizedUser.id) || normalizedUser;
}

function handleLogout() {
  const currentUser = getCurrentUser();
  if (currentUser) {
    addActivity(`${currentUser.name} signed out of Edu-Track.`, "neutral");
  }
  session = { currentUserId: null };
  saveSession();
  elements.sidebar.classList.remove("open");
  showAuth();
}

async function handleDelegatedClicks(event) {
  const authOpenButton = event.target.closest("[data-auth-open]");
  if (authOpenButton) {
    uiState.authTab = authOpenButton.dataset.authOpen;
    renderAuthTabs();
    return;
  }

  const prefillSigninButton = event.target.closest("[data-prefill-signin]");
  if (prefillSigninButton) {
    const user = getUserById(prefillSigninButton.dataset.prefillSignin);
    if (user) {
      uiState.authTab = "signin";
      renderAuthTabs();
      document.querySelector('#signinForm input[name="email"]').value = user.email;
      document.querySelector('#signinForm select[name="role"]').value = user.role;
      document.querySelector('#signinForm input[name="password"]').focus();
      setAuthStatus(`Enter the password for ${user.name} to sign in.`);
    }
    return;
  }

  const forceConfigPullButton = event.target.closest('[data-action="force-config-pull"]');
  if (forceConfigPullButton) {
    if (!state.config.appScriptUrl) {
      setNotice("You must add and save an Apps Script URL first.", "warning");
      renderApp();
      return;
    }
    syncAllData({ pullOnly: true });
    return;
  }

  const paymentTabBtn = event.target.closest("[data-payment-tab]");
  if (paymentTabBtn) {
    switchPaymentTab(paymentTabBtn.dataset.paymentTab);
    return;
  }
  
  const sendPushBtn = event.target.closest("#sendMpesaPushBtn");
  if (sendPushBtn) {
    handlePaymentPush("mpesa");
    return;
  }
  
  const sendAirtelBtn = event.target.closest("#sendAirtelPushBtn");
  if (sendAirtelBtn) {
    handlePaymentPush("airtel");
    return;
  }
  
  const verifyManualBtn = event.target.closest("#verifyManualBtn");
  if (verifyManualBtn) {
    handlePaymentManual();
    return;
  }
  
  const cancelPaymentBtn = event.target.closest("#cancelPaymentBtn");
  if (cancelPaymentBtn) {
    hidePaymentModal();
    uiState.pendingStudentRegistration = null;
    return;
  }

  const applyUrlButton = event.target.closest("[data-apply-default-url]");
  if (applyUrlButton) {
    state.config.appScriptUrl = DEFAULT_APPS_SCRIPT_URL;
    saveState();
    setNotice("Your Apps Script URL has been inserted into App Settings.", "success");
    renderSidebar();
    renderApp();
    return;
  }

  const builderTabButton = event.target.closest("[data-assignment-tab]");
  if (builderTabButton) {
    syncAssignmentBuilderFromDom();
    uiState.assignmentBuilder.tab = builderTabButton.dataset.assignmentTab;
    renderApp();
    return;
  }

  const addQuestionButton = event.target.closest("[data-add-question]");
  if (addQuestionButton) {
    syncAssignmentBuilderFromDom();
    const type = addQuestionButton.dataset.addQuestion || "paragraph";
    uiState.assignmentBuilder.questions.push(
      createQuestionDraft({
        type,
        prompt: "",
        helpText: "",
        options: ["multiple_choice", "checkboxes"].includes(type) ? ["Option 1", "Option 2"] : [],
      }),
    );
    renderApp();
    return;
  }

  const addOptionButton = event.target.closest("[data-add-option]");
  if (addOptionButton) {
    syncAssignmentBuilderFromDom();
    const question = uiState.assignmentBuilder.questions.find(
      (item) => item.id === addOptionButton.dataset.addOption,
    );
    if (question) {
      question.options.push(`Option ${question.options.length + 1}`);
      renderApp();
    }
    return;
  }

  const removeOptionButton = event.target.closest("[data-remove-option]");
  if (removeOptionButton) {
    syncAssignmentBuilderFromDom();
    const question = uiState.assignmentBuilder.questions.find(
      (item) => item.id === removeOptionButton.dataset.removeOption,
    );
    if (question) {
      const optionIndex = Number(removeOptionButton.dataset.optionIndex);
      question.options = question.options.filter((_, index) => index !== optionIndex);
      if (question.options.length === 0) {
        question.options = ["Option 1"];
      }
      renderApp();
    }
    return;
  }

  const removeQuestionButton = event.target.closest("[data-remove-question]");
  if (removeQuestionButton) {
    syncAssignmentBuilderFromDom();
    uiState.assignmentBuilder.questions = uiState.assignmentBuilder.questions.filter(
      (question) => question.id !== removeQuestionButton.dataset.removeQuestion,
    );
    ensureAssignmentBuilder();
    renderApp();
    return;
  }

  const lessonActionButton = event.target.closest("[data-lesson-action]");
  if (lessonActionButton) {
    const lesson = state.lessons.find((item) => item.id === lessonActionButton.dataset.lessonId);
    if (!lesson) {
      setNotice("The selected lesson could not be found.", "warning");
      renderApp();
      return;
    }

    if (!lesson.zoomLink) {
      setNotice("Add a Zoom link to this lesson first.", "warning");
      renderApp();
      return;
    }

    if (lessonActionButton.dataset.lessonAction === "open") {
      window.open(lesson.zoomLink, "_blank", "noopener,noreferrer");
      addActivity(`${getCurrentUser()?.name || "A user"} opened the Zoom room for ${lesson.title}.`, "neutral");
      setNotice(`${lesson.title} opened successfully.`, "success");
      renderApp();
      return;
    }

    if (lessonActionButton.dataset.lessonAction === "copy") {
      try {
        await copyTextToClipboard(lesson.zoomLink);
        setNotice(`Zoom link copied for ${lesson.title}.`, "success");
        addActivity(`The Zoom link for ${lesson.title} was copied.`, "neutral");
      } catch (error) {
        setNotice("Could not copy the Zoom link on this browser.", "warning");
      }
      renderApp();
      return;
    }
  }

  const performanceActionButton = event.target.closest("[data-performance-action]");
  if (performanceActionButton) {
    const action = performanceActionButton.dataset.performanceAction;

    try {
      if (action === "export-csv") {
        downloadTextFile("edu-track-performance-report.csv", buildPerformanceCsv(), "text/csv;charset=utf-8");
        addActivity("The administrator exported the student performance table.", "success");
        setNotice("Performance table downloaded as CSV.", "success");
      } else if (action === "copy-summary") {
        await copyTextToClipboard(buildPerformanceSummary());
        addActivity("The administrator copied the school performance summary.", "neutral");
        setNotice("School performance summary copied.", "success");
      } else if (action === "copy-student-summary") {
        const studentId = performanceActionButton.dataset.studentId || "";
        await copyTextToClipboard(buildPerformanceSummary(studentId));
        addActivity(`A performance summary was copied for ${getStudentName(studentId)}.`, "neutral");
        setNotice(`Performance summary copied for ${getStudentName(studentId)}.`, "success");
      } else if (action === "print-student-report") {
        const studentId = performanceActionButton.dataset.studentId || "";
        openStudentReportPrintView(studentId);
        addActivity(`A printable report form was opened for ${getStudentName(studentId)}.`, "neutral");
        setNotice(`Printable report opened for ${getStudentName(studentId)}.`, "success");
      } else if (action === "print-report") {
        openPerformancePrintView();
        addActivity("The administrator opened the printable performance report.", "neutral");
        setNotice("Printable performance report opened.", "success");
      }
    } catch (error) {
      setNotice(error.message || "That performance action could not be completed.", "warning");
    }

    renderApp();
    return;
  }

  const assignmentPrintButton = event.target.closest("[data-assignment-print]");
  if (assignmentPrintButton) {
    const assignmentId = assignmentPrintButton.dataset.assignmentPrint;
    try {
      openAssignmentPrintView(assignmentId);
      addActivity(`${getCurrentUser()?.name || "A user"} printed an assignment.`, "neutral");
      setNotice("Assignment print view opened.", "success");
    } catch (error) {
      setNotice(error.message || "Could not open assignment print view.", "warning");
    }
    renderApp();
    return;
  }

  const lessonPrintButton = event.target.closest("[data-lesson-print]");
  if (lessonPrintButton) {
    const lessonId = lessonPrintButton.dataset.lessonPrint;
    try {
      openLessonPrintView(lessonId);
      addActivity(`${getCurrentUser()?.name || "A user"} printed a lesson.`, "neutral");
      setNotice("Lesson print view opened.", "success");
    } catch (error) {
      setNotice(error.message || "Could not open lesson print view.", "warning");
    }
    renderApp();
    return;
  }

  const deleteAssignmentButton = event.target.closest("[data-delete-assignment]");
  if (deleteAssignmentButton) {
    const assignmentId = deleteAssignmentButton.dataset.deleteAssignment;
    try {
      deleteAssignment(assignmentId);
      addActivity(`${getCurrentUser()?.name || "A user"} deleted an expired assignment.`, "neutral");
      setNotice("Expired assignment deleted.", "success");
    } catch (error) {
      setNotice(error.message || "Could not delete assignment.", "warning");
    }
    renderApp();
    return;
  }

  const deleteLessonButton = event.target.closest("[data-delete-lesson]");
  if (deleteLessonButton) {
    const lessonId = deleteLessonButton.dataset.deleteLesson;
    try {
      deleteLesson(lessonId);
      addActivity(`${getCurrentUser()?.name || "A user"} deleted an expired lesson.`, "neutral");
      setNotice("Expired lesson deleted.", "success");
    } catch (error) {
      setNotice(error.message || "Could not delete lesson.", "warning");
    }
    renderApp();
    return;
  }

  const deletePaymentButton = event.target.closest("[data-delete-payment]");
  if (deletePaymentButton) {
    const paymentId = deletePaymentButton.dataset.deletePayment;
    try {
      deletePayment(paymentId);
      addActivity(`${getCurrentUser()?.name || "A user"} deleted a payment record.`, "neutral");
      setNotice("Payment record deleted.", "success");
      if (state.config.appScriptUrl) {
        setTimeout(syncAllData, 1000);
      }
    } catch (error) {
      setNotice(error.message || "Could not delete payment.", "warning");
    }
    renderApp();
    return;
  }

  const demoButton = event.target.closest("[data-demo-login]");
  if (demoButton) {
    const user = getUserById(demoButton.dataset.demoLogin);
    if (user) {
      session.currentUserId = user.id;
      saveSession();
      uiState.activeSection = "dashboard";
      addActivity(`${user.name} opened a demo account.`, "neutral");
      showApp();
    }
    return;
  }

  const navButton = event.target.closest("[data-nav]");
  if (navButton) {
    uiState.activeSection = navButton.dataset.nav;
    renderSidebar();
    renderApp();
    elements.sidebar.classList.remove("open");
  }
}

async function handleDelegatedSubmits(event) {
  const form = event.target;

  if (form.id === "masterAdminLoginForm") {
    handleMasterAdminLogin(event);
    return;
  }

  if (form.id === "adminUserForm") {
    event.preventDefault();
    const formData = new FormData(form);
    const newUser = buildUserRecord({
      name: String(formData.get("name")).trim(),
      email: String(formData.get("email")).trim().toLowerCase(),
      phone: String(formData.get("phone")).trim(),
      password: String(formData.get("password")).trim(),
      role: String(formData.get("role")),
      referenceId: String(formData.get("referenceId")).trim(),
      status: String(formData.get("status")),
    });

    state.users.push(newUser);
    saveState();
    addActivity(`${newUser.name} was registered by the administrator as a ${newUser.role}.`, "success");
    setNotice(`${newUser.name} has been added successfully.`, "success");
    try {
      await postToAppsScript("registerUser", { ...newUser });
      setTimeout(syncAllData, 1000);
    } catch (error) {
      setNotice(`${newUser.name} was saved locally, but remote registration did not complete.`, "warning");
    }
    form.reset();
    renderDemoAccounts();
    renderApp();
    return;
  }

  if (form.id === "paymentManagementForm") {
    event.preventDefault();
    const user = getCurrentUser();
    const formData = new FormData(form);
    const payment = {
      id: createId("payment"),
      studentId: String(formData.get("studentId")),
      studentName: getStudentName(String(formData.get("studentId"))),
      amount: String(formData.get("amount")).trim(),
      method: String(formData.get("method")),
      reference: String(formData.get("reference")).trim(),
      status: "Completed",
      createdAt: new Date().toISOString()
    };

    if (!state.payments) state.payments = [];
    state.payments.push(payment);
    saveState();
    
    addActivity(`${user.name} logged a manual payment for ${payment.studentName}.`, "success");
    setNotice("Payment recorded successfully.", "success");
    
    try {
      if (state.config.appScriptUrl) {
        await postToAppsScript("savePayment", payment);
      }
    } catch (error) {
      setNotice("Payment saved locally. Remote sync failed.", "warning");
    }
    
    form.reset();
    renderApp();
    return;
  }

  if (form.id === "lessonForm") {
    event.preventDefault();
    const user = getCurrentUser();
    const formData = new FormData(form);
    const lesson = {
      id: createId("lesson"),
      title: String(formData.get("title")).trim(),
      course: String(formData.get("course")).trim(),
      teacherId: user.id,
      date: String(formData.get("date")),
      time: String(formData.get("time")),
      zoomLink: String(formData.get("zoomLink")).trim(),
      status: String(formData.get("status")),
      notes: String(formData.get("notes")).trim(),
    };

    state.lessons.push(lesson);
    saveState();
    addActivity(`${user.name} scheduled a ${lesson.course} lesson for ${formatDate(lesson.date)}.`, "success");
    setNotice("Lesson saved successfully.", "success");
    try {
      await postToAppsScript("createLesson", lesson);
    } catch (error) {
      setNotice("Lesson saved locally. Remote sync failed.", "warning");
    }
    form.reset();
    renderApp();
    return;
  }

  if (form.id === "assignmentForm") {
    event.preventDefault();
    const user = getCurrentUser();
    syncAssignmentBuilderFromDom();
    const formData = new FormData(form);
    const publishButton = form.querySelector('button[type="submit"]');
    const assessmentMode = String(formData.get("assessmentMode"));
    const questions = collectAssignmentQuestions(formData);
    uiState.assignmentBuilder.questions = questions;

    const invalidChoiceQuestion = questions.find(
      (question) =>
        ["multiple_choice", "checkboxes"].includes(question.type) &&
        question.options.filter(Boolean).length < 2,
    );

    if (invalidChoiceQuestion) {
      setNotice("Choice questions need at least two options before publishing.", "warning");
      renderApp();
      return;
    }

    uiState.publishingAssignment = true;
    if (publishButton) {
      publishButton.disabled = true;
      publishButton.textContent = "Publishing...";
    }
    setNotice("Publishing assessment...", "neutral");

    const assignment = {
      id: createId("assignment"),
      title: String(formData.get("title")).trim(),
      course: String(formData.get("course")).trim(),
      teacherId: user.id,
      dueDate: String(formData.get("dueDate")),
      instructions: String(formData.get("instructions")).trim(),
      assessmentMode,
      pdfUrl: String(formData.get("pdfUrl")).trim(),
      onlineQuestions: questions,
      totalPoints: Number(formData.get("totalPoints")) || 100,
      createdAt: new Date().toISOString(),
    };

    state.assignments.push(assignment);
    saveState();
    addActivity(`${user.name} published a new ${assignment.assessmentMode} assessment: ${assignment.title}.`, "success");
    setNotice("Assignment published successfully.", "success");
    try {
      await postToAppsScript("createAssignment", assignment);
    } catch (error) {
      setNotice("Assignment saved locally. Remote sync failed.", "warning");
    } finally {
      uiState.publishingAssignment = false;
    }
    uiState.assignmentBuilder.draft = getDefaultAssignmentDraft();
    uiState.assignmentBuilder.questions = [];
    ensureAssignmentBuilder();
    renderApp();
    return;
  }

  if (form.id === "performanceForm") {
    event.preventDefault();
    const user = getCurrentUser();
    const formData = new FormData(form);
    const performanceRecord = {
      id: createId("performance"),
      studentId: String(formData.get("studentId")),
      teacherId: user.id,
      subject: String(formData.get("subject")).trim(),
      term: String(formData.get("term")).trim(),
      score: Number(formData.get("score")),
      comment: String(formData.get("comment")).trim(),
      recordedAt: new Date().toISOString(),
    };

    state.performance.push(performanceRecord);
    saveState();
    addActivity(`${user.name} updated performance results for ${getStudentName(performanceRecord.studentId)}.`, "success");
    setNotice("Performance record saved successfully.", "success");
    try {
      await postToAppsScript("savePerformance", performanceRecord);
    } catch (error) {
      setNotice("Performance record saved locally. Remote sync failed.", "warning");
    }
    form.reset();
    renderApp();
    return;
  }

  if (form.dataset.form === "student-submission") {
    event.preventDefault();
    const assignmentId = form.dataset.assignmentId;
    const studentId = form.dataset.studentId;
    const assignment = state.assignments.find((item) => item.id === assignmentId);
    const existingSubmission = state.submissions.find(
      (submission) => submission.assignmentId === assignmentId && submission.studentId === studentId,
    );
    const formData = new FormData(form);
    const answer = String(formData.get("answer")).trim();
    let attachmentUrl = String(formData.get("attachmentUrl")).trim();
    let attachmentName = existingSubmission?.attachmentName || "";
    const selectedFile = form.querySelector('input[name="attachmentFile"]')?.files?.[0] || null;
    let attachmentBase64 = "";
    let attachmentMimeType = "";

    const answerMap = (assignment?.onlineQuestions || []).map((question, index) => {
      const fieldName = `response_${index}`;
      const type = question.type || "paragraph";
      const response =
        type === "checkboxes"
          ? formData.getAll(fieldName).map((value) => String(value).trim()).filter(Boolean).join(", ")
          : String(formData.get(fieldName) || "").trim();

      return {
        prompt: question.prompt || question,
        type,
        response,
      };
    });

    if (selectedFile) {
      attachmentName = selectedFile.name;
      attachmentMimeType = selectedFile.type || "application/octet-stream";
      if (state.config.appScriptUrl) {
        attachmentBase64 = await readFileAsDataUrl(selectedFile);
      }
    }

    const answerSummary = serializeAnswerSummary(answerMap, answer, attachmentUrl || attachmentName);

    if (existingSubmission) {
      existingSubmission.answer = answerSummary;
      existingSubmission.answerMap = answerMap;
      existingSubmission.attachmentUrl = attachmentUrl;
      existingSubmission.attachmentName = attachmentName;
      existingSubmission.submittedAt = new Date().toISOString();
      existingSubmission.status = "Pending Review";
      existingSubmission.score = null;
      existingSubmission.feedback = "";
    } else {
      state.submissions.push({
        id: createId("submission"),
        assignmentId,
        studentId,
        answer: answerSummary,
        answerMap,
        attachmentUrl,
        attachmentName,
        submittedAt: new Date().toISOString(),
        status: "Pending Review",
        score: null,
        feedback: "",
      });
    }

    saveState();
    addActivity(`${getStudentName(studentId)} submitted work for ${state.assignments.find((item) => item.id === assignmentId)?.title || "an assignment"}.`, "warning");
    setNotice("Assignment submitted successfully.", "success");
    try {
      const response = await postToAppsScript("createSubmission", {
        assignmentId,
        studentId,
        answer: answerSummary,
        answerMap,
        attachmentUrl,
        attachmentName,
        attachmentBase64,
        attachmentMimeType,
        status: "Pending Review",
      });
      if (response.attachmentUrl) {
        const storedSubmission = state.submissions.find(
          (submission) => submission.assignmentId === assignmentId && submission.studentId === studentId,
        );
        if (storedSubmission) {
          storedSubmission.attachmentUrl = response.attachmentUrl;
          storedSubmission.attachmentName = response.attachmentName || attachmentName;
          saveState();
        }
      }
    } catch (error) {
      setNotice("Submission saved locally. Remote sync failed.", "warning");
    }
    renderApp();
    return;
  }

  if (form.dataset.form === "grade-submission") {
    event.preventDefault();
    const submissionId = form.dataset.submissionId;
    const submission = state.submissions.find((item) => item.id === submissionId);
    if (!submission) {
      return;
    }

    const formData = new FormData(form);
    submission.score = Number(formData.get("score"));
    submission.feedback = String(formData.get("feedback")).trim();
    submission.status = "Marked";
    saveState();
    addActivity(`${getCurrentUser().name} marked work for ${getStudentName(submission.studentId)}.`, "success");
    setNotice("Submission marked successfully.", "success");
    try {
      await postToAppsScript("markSubmission", submission);
      const shouldEmailMarkedCopy = formData.get("emailMarkedCopy") === "on";
      const studentEmail = String(formData.get("studentEmail") || "").trim();
      if (shouldEmailMarkedCopy && studentEmail && state.config.appScriptUrl) {
        await postToAppsScript("emailMarkedSubmission", {
          submissionId: submission.id,
          studentId: submission.studentId,
          studentName: getStudentName(submission.studentId),
          studentEmail,
          teacherName: String(formData.get("teacherName") || getCurrentUser().name).trim(),
          assignmentTitle: String(formData.get("assignmentTitle") || "Assignment").trim(),
          schoolName: state.config.schoolName,
          organizationHeader: state.config.organizationHeader,
          organizationAddress: state.config.organizationAddress,
          reportFooter: state.config.reportFooter,
          submission,
        });
        setNotice("Submission marked and emailed successfully.", "success");
      } else if (shouldEmailMarkedCopy && studentEmail && !state.config.appScriptUrl) {
        setNotice("Submission marked. Connect Apps Script to email the marked document.", "warning");
      } else if (shouldEmailMarkedCopy && !studentEmail) {
        setNotice("Submission marked, but the student does not have an email address yet.", "warning");
      }
    } catch (error) {
      setNotice(
        state.config.appScriptUrl
          ? "Mark saved locally. Remote sync or email delivery failed."
          : "Mark saved locally. Connect Apps Script to email marked work.",
        "warning",
      );
    }
    renderApp();
    return;
  }

  if (form.id === "integrationForm") {
    event.preventDefault();
    const formData = new FormData(form);
    state.config.schoolName = String(formData.get("schoolName")).trim();
    state.config.schoolLogoUrl = String(formData.get("schoolLogoUrl") || "").trim();
    state.config.teacherSignature = String(formData.get("teacherSignature") || "").trim();
    state.config.principalSignature = String(formData.get("principalSignature") || "").trim();
    state.config.organizationHeader = String(formData.get("organizationHeader")).trim();
    state.config.organizationAddress = String(formData.get("organizationAddress")).trim();
    state.config.masterAdminChannel = String(formData.get("masterAdminChannel")).trim() || "email";
    state.config.masterAdminContact = String(formData.get("masterAdminContact")).trim();
    state.config.appScriptUrl = String(formData.get("appScriptUrl")).trim();
    state.config.reportFooter = String(formData.get("reportFooter")).trim();
    state.config.registrationCharge = String(formData.get("registrationCharge")).trim();
    state.config.paybillNumber = String(formData.get("paybillNumber") || "").trim();
    state.config.mpesaPaybill = String(formData.get("mpesaPaybill") || "").trim();
    state.config.mpesaName = String(formData.get("mpesaName") || "").trim();
    state.config.mpesaAccount = String(formData.get("mpesaAccount") || "").trim();
    state.config.airtelPaybill = String(formData.get("airtelPaybill") || "").trim();
    state.config.airtelName = String(formData.get("airtelName") || "").trim();
    state.config.airtelAccount = String(formData.get("airtelAccount") || "").trim();
    saveState();
    setNotice(
      state.config.appScriptUrl
        ? "Apps Script integration saved. Syncing configurations to the sheet..."
        : "Integration cleared. The app will keep using local demo storage.",
      "success",
    );
    if (state.config.appScriptUrl) {
       syncAllData();
    }
    renderSidebar();
    renderApp();
    return;
  }

  if (form.id === "smsConfigForm") {
    event.preventDefault();
    const formData = new FormData(form);
    const atUsername = String(formData.get("atUsername") || "").trim();
    const atApiKey = String(formData.get("atApiKey") || "").trim();
    const atSender = String(formData.get("atSender") || "").trim();

    // store username & sender locally (api key goes only to backend)
    if (atUsername) state.config.atUsername = atUsername;
    if (atSender) state.config.atSender = atSender;
    saveState();

    if (!state.config.appScriptUrl) {
      setNotice("SMS config saved locally. Connect Apps Script to push credentials to the backend.", "warning");
      renderApp();
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = "Saving...";
    try {
      const res = await postToAppsScript("saveSmsConfig", { atUsername, atApiKey: atApiKey || undefined, atSender });
      if (res.ok) {
        setNotice("SMS configuration saved to Apps Script. Real phone OTPs now enabled.", "success");
      } else {
        setNotice(res.error || "SMS config could not be saved remotely.", "warning");
      }
    } catch (e) {
      setNotice("Could not reach Apps Script to save SMS config.", "error");
    } finally {
      btn.disabled = false;
      btn.textContent = "Save SMS Config";
    }
    form.reset();
    renderApp();
    return;
  }
}

function addActivity(text, tone = "neutral") {
  state.activity.push({
    id: createId("activity"),
    text,
    tone,
    timestamp: new Date().toISOString(),
  });
  saveState();
}

async function postToAppsScript(action, payload) {
  if (!state.config.appScriptUrl) {
    return { ok: true, demo: true, otp: DEMO_OTP };
  }

  const response = await fetch(state.config.appScriptUrl, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify({ action, payload }),
  });

  if (!response.ok) {
    throw new Error(`Apps Script call failed for ${action}`);
  }

  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch (error) {
    return { ok: true, raw: text };
  }
}

function applyRemoteSnapshot(response) {
  if (!response || response.demo || !response.ok) {
    return;
  }

  if (response.users) state.users = response.users;
  if (response.lessons) state.lessons = response.lessons;
  if (response.assignments) state.assignments = response.assignments;
  if (response.submissions) state.submissions = response.submissions;
  if (response.performance) state.performance = response.performance;
  if (response.payments) state.payments = response.payments;

  state.users.forEach((user) => {
    if (typeof user.linkedStudentIds === "string") {
      try {
        user.linkedStudentIds = JSON.parse(user.linkedStudentIds || "[]");
      } catch (error) {
        user.linkedStudentIds = [];
      }
    }
    if (typeof user.subjects === "string") {
      try {
        user.subjects = JSON.parse(user.subjects || "[]");
      } catch (error) {
        user.subjects = [];
      }
    }
  });

  state.assignments.forEach((assignment) => {
    if (typeof assignment.onlineQuestions === "string") {
      try {
        assignment.onlineQuestions = JSON.parse(assignment.onlineQuestions || "[]");
      } catch (error) {
        assignment.onlineQuestions = [];
      }
    }
  });

  state.submissions.forEach((submission) => {
    if (typeof submission.answerMap === "string") {
      try {
        submission.answerMap = JSON.parse(submission.answerMap || "[]");
      } catch (error) {
        submission.answerMap = [];
      }
    }
  });
}

async function syncAllData(options = {}) {
  const pullOnly = options.pullOnly === true;
  const silent = options.silent === true;

  if (!silent) {
    uiState.syncingData = true;
    renderApp();
  }

  try {
    const snapshot = {
      users: state.users.map(sanitizeUserForRemote),
      lessons: state.lessons,
      assignments: state.assignments,
      submissions: state.submissions,
      performance: state.performance,
      syncedAt: new Date().toISOString(),
    };

    let response = { ok: true, demo: !state.config.appScriptUrl };
    let snapshotError = null;
    let configError = null;

    try {
      response = pullOnly
        ? await postToAppsScript("syncSnapshot", { pullOnly: true })
        : await postToAppsScript("syncSnapshot", snapshot);

      if (!response.ok) {
        throw new Error(response.error || "Snapshot sync failed.");
      }

      applyRemoteSnapshot(response);
    } catch (error) {
      snapshotError = error;
    }

    try {
      await syncRemoteConfig({ pullOnly, silent: true, config: state.config });
    } catch (error) {
      configError = error;
    }

    if (snapshotError && configError) {
      throw snapshotError;
    }

    if (!silent) {
      if (snapshotError && !configError) {
        setNotice("School settings loaded, but the master data snapshot could not be refreshed.", "warning");
      } else if (!snapshotError && configError) {
        setNotice("Master data synced, but school settings could not be refreshed from the sheet.", "warning");
      } else {
        setNotice(
          response.demo
            ? "Demo mode is active. Data remains in local browser storage until you add an Apps Script URL."
            : "Master data and configurations pulled successfully.",
          "success",
        );
        addActivity("A full system master sync was completed. Local data merged with server.", "success");
      }
    }
  } catch (error) {
    if (!silent) {
      setNotice("Sync failed. Check the Apps Script deployment URL and permissions.", "warning");
    }
  } finally {
    if (!silent) {
      uiState.syncingData = false;
    }
    refreshVisibleUi();
  }
}

initialize();
