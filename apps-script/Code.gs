var APP_NAME = "Edu-Track";

// ─── SMS CONFIG ────────────────────────────────────────────────────────────────
// Set these in Apps Script → Project Settings → Script Properties:
//   AT_USERNAME  → Your Africa's Talking username ("sandbox" for testing)
//   AT_API_KEY   → Your Africa's Talking API key
//   AT_SENDER    → Short code or sender ID (optional, leave blank for default)
// ──────────────────────────────────────────────────────────────────────────────
function getSmsConfig_() {
  var props = PropertiesService.getScriptProperties().getProperties();
  return {
    username: props.AT_USERNAME || "",
    apiKey:   props.AT_API_KEY  || "",
    sender:   props.AT_SENDER   || "",
  };
}

function saveSmsConfig_(payload) {
  var props = PropertiesService.getScriptProperties();
  if (payload.atUsername !== undefined) props.setProperty("AT_USERNAME", safeString_(payload.atUsername));
  if (payload.atApiKey   !== undefined) props.setProperty("AT_API_KEY",  safeString_(payload.atApiKey));
  if (payload.atSender   !== undefined) props.setProperty("AT_SENDER",   safeString_(payload.atSender));
  logAudit_("saveSmsConfig", "SMS config updated.", {});
  return { ok: true, message: "SMS configuration saved." };
}

function getPublicSmsConfig_() {
  var sms = getSmsConfig_();
  return {
    ok: true,
    configured: !!(sms.username && sms.apiKey),
    sender: sms.sender || "",
    username: sms.username || "",
    // never return the API key to the frontend
  };
}

function sendSmsViaat_(phone, message) {
  var sms = getSmsConfig_();
  if (!sms.username || !sms.apiKey) {
    return { sent: false, reason: "AT credentials not configured" };
  }
  var url = "https://api.africastalking.com/version1/messaging";
  var payload = "username=" + encodeURIComponent(sms.username) +
                "&to="       + encodeURIComponent(phone) +
                "&message=" + encodeURIComponent(message) +
                (sms.sender ? "&from=" + encodeURIComponent(sms.sender) : "");
  var response = UrlFetchApp.fetch(url, {
    method: "POST",
    headers: {
      "apiKey": sms.apiKey,
      "Accept": "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
    payload: payload,
    muteHttpExceptions: true,
  });
  var status = response.getResponseCode();
  return { sent: status === 201 || status === 200, statusCode: status, body: response.getContentText() };
}

var SHEETS = {
  Users: [
    "id",
    "name",
    "email",
    "phone",
    "password",
    "role",
    "status",
    "studentCode",
    "className",
    "linkedStudentIds",
    "subjects",
    "paymentCode",
    "createdAt",
    "updatedAt",
  ],
  Administrators: ["id", "name", "email", "phone", "status", "createdAt", "updatedAt"],
  Teachers: ["id", "name", "email", "phone", "status", "subjects", "createdAt", "updatedAt"],
  Students: ["id", "name", "email", "phone", "status", "studentCode", "className", "paymentCode", "createdAt", "updatedAt"],
  Parents: ["id", "name", "email", "phone", "status", "linkedStudentIds", "createdAt", "updatedAt"],
  Lessons: ["id", "title", "course", "teacherId", "date", "time", "zoomLink", "status", "notes", "createdAt", "updatedAt"],
  Assessments: [
    "id",
    "title",
    "course",
    "teacherId",
    "dueDate",
    "instructions",
    "assessmentMode",
    "pdfUrl",
    "onlineQuestions",
    "totalPoints",
    "createdAt",
    "updatedAt",
  ],
  Submissions: [
    "id",
    "assignmentId",
    "studentId",
    "answer",
    "answerMap",
    "attachmentUrl",
    "attachmentName",
    "submittedAt",
    "status",
    "score",
    "feedback",
    "updatedAt",
  ],
  Performance: [
    "id",
    "studentId",
    "teacherId",
    "subject",
    "term",
    "score",
    "comment",
    "recordedAt",
    "updatedAt",
  ],
  Payments: ["id", "studentId", "studentName", "amount", "method", "reference", "status", "createdAt"],
  Otps: ["id", "target", "channel", "code", "name", "status", "expiresAt", "createdAt", "verifiedAt"],
  AppConfig: ["key", "value", "description", "updatedAt"],
  AuditLog: ["id", "action", "message", "payload", "createdAt"],
};

function onOpen() {
  ensureSchema_();
  try {
    SpreadsheetApp.getUi()
      .createMenu("Edu-Track")
      .addItem("Initialize Sheets", "initializeEduTrack")
      .addToUi();
  } catch (e) {
    // Ignore error if not running with a UI context
  }
}

function onInstall() {
  initializeEduTrack();
}

function initializeEduTrack() {
  var spreadsheet = getSpreadsheet_();
  ensureSchema_();
  removeDefaultSheetIfNeeded_(spreadsheet);
  return spreadsheet.getUrl();
}

function doGet() {
  var spreadsheet = getSpreadsheet_();
  ensureSchema_();
  return jsonResponse({
    ok: true,
    app: APP_NAME,
    spreadsheetUrl: spreadsheet.getUrl(),
    message: "Edu-Track Apps Script is running.",
  });
}

function doPost(e) {
  try {
    var body = parseBody_(e);
    var action = body.action;
    var payload = body.payload || {};

    if (!action) {
      return jsonResponse({ ok: false, error: "Missing action." });
    }

    ensureSchema_();

    switch (action) {
      case "saveSmsConfig":
        return jsonResponse(saveSmsConfig_(payload));
      case "getSmsConfig":
        return jsonResponse(getPublicSmsConfig_());
      case "sendOtp":
        return jsonResponse(sendOtp_(payload));
      case "verifyOtp":
        return jsonResponse(verifyOtp_(payload));
      case "authenticateUser":
        return jsonResponse(authenticateUser_(payload));
      case "registerUser":
        return jsonResponse(registerUser_(payload));
      case "createLesson":
        return jsonResponse(saveLesson_(payload));
      case "createAssignment":
        return jsonResponse(saveAssessment_(payload));
      case "createSubmission":
        return jsonResponse(saveSubmission_(payload));
      case "markSubmission":
        return jsonResponse(markSubmission_(payload));
      case "emailMarkedSubmission":
        return jsonResponse(emailMarkedSubmission_(payload));
      case "savePerformance":
        return jsonResponse(savePerformance_(payload));
      case "savePayment":
        return jsonResponse(savePayment_(payload));
      case "syncSnapshot":
        return jsonResponse(syncSnapshot_(payload));
      case "syncAppConfig":
        return jsonResponse(syncAppConfig_(payload));
      default:
        return jsonResponse({ ok: false, error: "Unsupported action: " + action });
    }
  } catch (error) {
    logAudit_("error", error.message, { stack: error.stack });
    return jsonResponse({ ok: false, error: error.message });
  }
}

function sendOtp_(payload) {
  var target = safeString_(payload.target);
  var channel = safeString_(payload.channel || "email");

  if (!target) {
    throw new Error("Target email or phone is required.");
  }

  var code = createOtp_();
  var createdAt = new Date();
  var expiresAt = new Date(createdAt.getTime() + 10 * 60 * 1000);
  var otpRecord = {
    id: createId_("otp"),
    target: target,
    channel: channel,
    code: code,
    name: safeString_(payload.name),
    status: "sent",
    expiresAt: expiresAt.toISOString(),
    createdAt: createdAt.toISOString(),
    verifiedAt: "",
  };

  upsertRecord_("Otps", otpRecord);

  if (channel === "email") {
    MailApp.sendEmail({
      to: target,
      subject: APP_NAME + " — OTP Verification Code",
      htmlBody:
        "<div style='font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;'>" +
        "<h2 style='color:#1b8f5a;margin:0 0 12px'>Edu-Track Verification</h2>" +
        "<p>Hello " + safeString_(payload.name || "there") + ",</p>" +
        "<p>Your one-time password is:</p>" +
        "<div style='font-size:2rem;font-weight:700;letter-spacing:0.2em;color:#11231c;background:#f4efe6;padding:16px;border-radius:8px;text-align:center;margin:16px 0'>" + code + "</div>" +
        "<p style='color:#5d6b60;font-size:0.85rem;'>This code expires in <strong>10 minutes</strong>. Do not share it with anyone.</p>" +
        "<hr style='border:none;border-top:1px solid #e5e7eb;margin:16px 0'>" +
        "<p style='color:#5d6b60;font-size:0.8rem;'>If you did not request this code, you can safely ignore this email.</p>" +
        "</div>",
    });
    logAudit_("sendOtp", "Email OTP sent.", { target: target });
    return { ok: true, message: "OTP sent to email.", otpId: otpRecord.id };
  }

  // ── Phone / USSD OTP via Africa's Talking SMS ──────────────────────────────
  var smsMessage = "[Edu-Track] Your OTP is: " + code + ". Valid for 10 mins. Do NOT share.";
  var smsResult  = sendSmsViaat_(target, smsMessage);

  if (smsResult.sent) {
    logAudit_("sendOtp", "SMS OTP sent via Africa's Talking.", { target: target });
    return { ok: true, message: "OTP sent via SMS.", otpId: otpRecord.id };
  }

  // AT not configured → return demo OTP to the app (shown in USSD-style overlay)
  logAudit_("sendOtp", "SMS not sent — AT not configured. Returning demo OTP.", { target: target, reason: smsResult.reason || "" });
  return {
    ok:    true,
    demo:  true,
    message: "SMS provider not configured. Demo OTP returned for testing.",
    otpId: otpRecord.id,
    otp:   code,
  };
}

function verifyOtp_(payload) {
  var otpId = safeString_(payload.otpId);
  var target = safeString_(payload.target);
  var channel = safeString_(payload.channel || "email");
  var code = normalizeOtpCode_(payload.code);
  var sheet = getSheet_("Otps");
  var records = getSheetObjects_(sheet);
  var now = new Date();
  var match = null;

  if (otpId) {
    match = records.find(function(row) {
      return row.id === otpId;
    }) || null;
  }

  if (!match) {
    for (var i = records.length - 1; i >= 0; i -= 1) {
      var row = records[i];
      if (row.target === target && row.channel === channel && row.status === "sent") {
        match = row;
        break;
      }
    }
  }

  if ((!match || match.status !== "sent") && code) {
    for (var j = records.length - 1; j >= 0; j -= 1) {
      var fallbackRow = records[j];
      if (
        fallbackRow.target === target &&
        fallbackRow.channel === channel &&
        fallbackRow.status === "sent" &&
        normalizeOtpCode_(fallbackRow.code) === code
      ) {
        match = fallbackRow;
        break;
      }
    }
  }

  if (!match) {
    return { ok: false, error: "OTP not found." };
  }

  if (match.status !== "sent") {
    return { ok: false, error: "OTP already used or inactive." };
  }

  if (new Date(match.expiresAt) < now) {
    updateRecord_("Otps", match.id, {
      status: "expired",
      verifiedAt: "",
    });
    return { ok: false, error: "OTP expired." };
  }

  if (normalizeOtpCode_(match.code) !== code) {
    return { ok: false, error: "Invalid OTP." };
  }

  updateRecord_("Otps", match.id, {
    status: "verified",
    verifiedAt: now.toISOString(),
  });
  logAudit_("verifyOtp", "OTP verified successfully.", { target: target, channel: channel });
  return { ok: true, message: "OTP verified." };
}

var CONFIG_DEFAULTS = {
  schoolName: "Bright Future Academy",
  organizationHeader: "Academic Performance and Assessment Office",
  organizationAddress: "P.O. Box 24561, Nairobi, Kenya | Tel: +254 711 000001 | info@brightfuture.ac.ke",
  reportFooter: "This report was generated from Edu-Track. Contact the school office for verification.",
  registrationCharge: "500",
  masterAdminContact: "admin@edutrack.app"
};

function syncAppConfig_(payload) {
  var configItems = payload.config || {};
  var pullOnly = payload.pullOnly === true;
  var timestamp = new Date().toISOString();
  var sheetName = "AppConfig";
  var sheet = ensureSheet_(sheetName, SHEETS[sheetName]);

  // Push new config items from client (if not pullOnly)
  if (!pullOnly) {
    Object.keys(configItems).forEach(function(key) {
      if (key === "lastSyncedAt" || key === "appScriptUrl") return;
      
      var value = configItems[key];
      var existingRow = -1;
      var existingValue = "";
      var lastRow = sheet.getLastRow();
      
      if (lastRow >= 2) {
        var data = sheet.getRange(2, 1, lastRow - 1, 2).getValues();
        for(var i = 0; i < data.length; i++) {
          if (data[i][0] === key) {
            existingRow = i + 2;
            existingValue = data[i][1];
            break;
          }
        }
      }

      // PREVENT OVERWRITE: If server has data and client sends a known default, skip the push
      var isDefault = String(CONFIG_DEFAULTS[key] || "") === String(value);
      if (existingRow !== -1 && existingValue !== "" && isDefault) {
        return; // Server has real data, client just has demo defaults. Ignore pull request.
      }

      var rowValues = [key, (typeof value === 'object' && value !== null) ? JSON.stringify(value) : String(value), "", timestamp];
      if (existingRow !== -1) {
        sheet.getRange(existingRow, 1, 1, 4).setValues([rowValues]);
      } else {
        sheet.appendRow(rowValues);
      }
    });
  }

  // Fetch latest config from sheet to return
  var latestConfig = {};
  var records = getSheetObjects_(sheet);
  records.forEach(function(row) {
    var key = row.key;
    latestConfig[key] = parseConfigValue_(row.value);
  });

  return { ok: true, config: latestConfig };
}

function authenticateUser_(payload) {
  var identifier = safeString_(payload.identifier || payload.email || payload.phone).toLowerCase();
  var password = safeString_(payload.password);
  var role = safeString_(payload.role);
  var users = getSheetObjects_(getSheet_("Users"));

  var match = users.find(function(user) {
    var matchesIdentifier =
      safeString_(user.email).toLowerCase() === identifier ||
      safeString_(user.phone).toLowerCase() === identifier;
    var matchesPassword = safeString_(user.password) === password;
    var matchesRole = !role || safeString_(user.role) === role;
    return matchesIdentifier && matchesPassword && matchesRole;
  });

  if (!match) {
    return { ok: false, error: "Invalid credentials." };
  }

  return {
    ok: true,
    user: {
      id: match.id,
      name: match.name,
      email: match.email,
      phone: match.phone,
      role: match.role,
      status: match.status,
      studentCode: match.studentCode,
      className: match.className,
      linkedStudentIds: parseJsonArray_(match.linkedStudentIds),
      subjects: parseJsonArray_(match.subjects),
    },
  };
}

function registerUser_(payload) {
  validateRequired_(payload, ["id", "name", "role"]);
  var role = safeString_(payload.role);
  
  if (role === "administrator") {
    var existingAdmins = getSheetObjects_(getSheet_("Administrators")).filter(function(a) { return a.status !== "deleted"; });
    if (existingAdmins.length >= 3) {
      throw new Error("Maximum of 3 master administrators allowed. Cannot register more.");
    }
  }
  
  var now = new Date().toISOString();
  var userRecord = {
    id: safeString_(payload.id),
    name: safeString_(payload.name),
    email: safeString_(payload.email).toLowerCase(),
    phone: safeString_(payload.phone),
    password: safeString_(payload.password),
    role: safeString_(payload.role),
    status: safeString_(payload.status || "active"),
    studentCode: safeString_(payload.studentCode),
    className: safeString_(payload.className),
    linkedStudentIds: stringifyArray_(payload.linkedStudentIds),
    subjects: stringifyArray_(payload.subjects),
    createdAt: safeString_(payload.createdAt || now),
    updatedAt: now,
  };

  upsertRecord_("Users", userRecord);
  syncRoleTable_(userRecord);
  logAudit_("registerUser", "User registered or updated.", userRecord);
  return { ok: true, userId: userRecord.id, role: userRecord.role };
}

function saveLesson_(payload) {
  validateRequired_(payload, ["id", "title", "teacherId", "zoomLink"]);
  var lesson = {
    id: safeString_(payload.id),
    title: safeString_(payload.title),
    course: safeString_(payload.course),
    teacherId: safeString_(payload.teacherId),
    date: safeString_(payload.date),
    time: safeString_(payload.time),
    zoomLink: safeString_(payload.zoomLink),
    status: safeString_(payload.status || "Upcoming"),
    notes: safeString_(payload.notes),
    createdAt: safeString_(payload.createdAt || new Date().toISOString()),
    updatedAt: new Date().toISOString(),
  };

  upsertRecord_("Lessons", lesson);
  logAudit_("createLesson", "Lesson saved.", lesson);
  return { ok: true, lessonId: lesson.id };
}

function saveAssessment_(payload) {
  validateRequired_(payload, ["id", "title", "teacherId"]);
  var assessment = {
    id: safeString_(payload.id),
    title: safeString_(payload.title),
    course: safeString_(payload.course),
    teacherId: safeString_(payload.teacherId),
    dueDate: safeString_(payload.dueDate),
    instructions: safeString_(payload.instructions),
    assessmentMode: safeString_(payload.assessmentMode || "online"),
    pdfUrl: safeString_(payload.pdfUrl),
    onlineQuestions: stringifyArray_(payload.onlineQuestions),
    totalPoints: safeString_(payload.totalPoints || 100),
    createdAt: safeString_(payload.createdAt || new Date().toISOString()),
    updatedAt: new Date().toISOString(),
  };

  upsertRecord_("Assessments", assessment);
  logAudit_("createAssignment", "Assessment saved.", assessment);
  return { ok: true, assessmentId: assessment.id };
}

function saveSubmission_(payload) {
  var upload = saveAttachmentToDrive_(payload);
  var submission = {
    id: safeString_(payload.id || createId_("submission")),
    assignmentId: safeString_(payload.assignmentId),
    studentId: safeString_(payload.studentId),
    answer: safeString_(payload.answer),
    answerMap: stringifyArray_(payload.answerMap),
    attachmentUrl: safeString_(upload.url || payload.attachmentUrl),
    attachmentName: safeString_(upload.name || payload.attachmentName),
    submittedAt: safeString_(payload.submittedAt || new Date().toISOString()),
    status: safeString_(payload.status || "Pending Review"),
    score: safeString_(payload.score),
    feedback: safeString_(payload.feedback),
    updatedAt: new Date().toISOString(),
  };

  validateRequired_(submission, ["assignmentId", "studentId"]);
  upsertRecord_("Submissions", submission);
  logAudit_("createSubmission", "Submission saved.", submission);
  return {
    ok: true,
    submissionId: submission.id,
    attachmentUrl: submission.attachmentUrl,
    attachmentName: submission.attachmentName,
  };
}

function markSubmission_(payload) {
  validateRequired_(payload, ["id", "assignmentId", "studentId"]);
  var submission = {
    id: safeString_(payload.id),
    assignmentId: safeString_(payload.assignmentId),
    studentId: safeString_(payload.studentId),
    answer: safeString_(payload.answer),
    answerMap: stringifyArray_(payload.answerMap),
    attachmentUrl: safeString_(payload.attachmentUrl),
    attachmentName: safeString_(payload.attachmentName),
    submittedAt: safeString_(payload.submittedAt),
    status: safeString_(payload.status || "Marked"),
    score: safeString_(payload.score),
    feedback: safeString_(payload.feedback),
    updatedAt: new Date().toISOString(),
  };

  upsertRecord_("Submissions", submission);
  logAudit_("markSubmission", "Submission marked.", submission);
  return { ok: true, submissionId: submission.id };
}

function emailMarkedSubmission_(payload) {
  validateRequired_(payload, ["studentEmail", "studentName", "assignmentTitle"]);

  var submission = payload.submission || {};
  var answerMap = Array.isArray(submission.answerMap) ? submission.answerMap : [];
  var responseMarkup = answerMap.length
    ? "<ol>" +
      answerMap
        .map(function(item) {
          return (
            "<li><strong>" +
            sanitizeHtml_(safeString_(item.prompt || "Question")) +
            "</strong><br />" +
            sanitizeHtml_(safeString_(item.response || "No response submitted.")) +
            "</li>"
          );
        })
        .join("") +
      "</ol>"
    : "<p><strong>Submission:</strong> " + sanitizeHtml_(safeString_(submission.answer || "No written response submitted.")) + "</p>";

  var attachmentMarkup = safeString_(submission.attachmentUrl)
    ? '<p><a href="' + sanitizeHtml_(submission.attachmentUrl) + '">Open submitted document</a></p>'
    : "";

  var htmlBody =
    "<div style=\"font-family:Arial,sans-serif;color:#17211b;line-height:1.5;\">" +
    "<p style=\"margin-bottom:6px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#4f6257;\">" +
    sanitizeHtml_(safeString_(payload.organizationHeader || payload.schoolName || APP_NAME)) +
    "</p>" +
    "<h2 style=\"margin:0 0 8px;\">" +
    sanitizeHtml_(safeString_(payload.schoolName || APP_NAME)) +
    "</h2>" +
    "<p style=\"margin:0 0 16px;color:#53645a;\">" +
    sanitizeHtml_(safeString_(payload.organizationAddress || "")) +
    "</p>" +
    "<p>Hello " +
    sanitizeHtml_(safeString_(payload.studentName)) +
    ",</p>" +
    "<p>Your marked work is ready for <strong>" +
    sanitizeHtml_(safeString_(payload.assignmentTitle)) +
    "</strong>.</p>" +
    "<p><strong>Teacher:</strong> " +
    sanitizeHtml_(safeString_(payload.teacherName || "Teacher")) +
    "<br /><strong>Score:</strong> " +
    sanitizeHtml_(safeString_(submission.score)) +
    "<br /><strong>Feedback:</strong> " +
    sanitizeHtml_(safeString_(submission.feedback || "Feedback added in Edu-Track.")) +
    "</p>" +
    responseMarkup +
    attachmentMarkup +
    "<p style=\"margin-top:18px;color:#53645a;\">" +
    sanitizeHtml_(safeString_(payload.reportFooter || "Generated by Edu-Track.")) +
    "</p>" +
    "</div>";

  MailApp.sendEmail({
    to: safeString_(payload.studentEmail),
    subject: safeString_(payload.schoolName || APP_NAME) + " Marked Submission - " + safeString_(payload.assignmentTitle),
    htmlBody: htmlBody,
  });

  logAudit_("emailMarkedSubmission", "Marked submission emailed to student.", {
    studentEmail: safeString_(payload.studentEmail),
    assignmentTitle: safeString_(payload.assignmentTitle),
    submissionId: safeString_(payload.submissionId),
  });

  return { ok: true, emailed: true };
}

function savePerformance_(payload) {
  validateRequired_(payload, ["id", "studentId", "teacherId", "subject"]);
  var performance = {
    id: safeString_(payload.id),
    studentId: safeString_(payload.studentId),
    teacherId: safeString_(payload.teacherId),
    subject: safeString_(payload.subject),
    term: safeString_(payload.term),
    score: safeString_(payload.score),
    comment: safeString_(payload.comment),
    recordedAt: safeString_(payload.recordedAt || new Date().toISOString()),
    updatedAt: new Date().toISOString(),
  };

  upsertRecord_("Performance", performance);
  logAudit_("savePerformance", "Performance saved.", performance);
  return { ok: true, performanceId: performance.id };
}

function savePayment_(payload) {
  validateRequired_(payload, ["id", "studentId", "amount"]);
  var payment = {
    id: safeString_(payload.id),
    studentId: safeString_(payload.studentId),
    studentName: safeString_(payload.studentName),
    amount: safeString_(payload.amount),
    method: safeString_(payload.method),
    reference: safeString_(payload.reference),
    status: safeString_(payload.status || "Completed"),
    createdAt: safeString_(payload.createdAt || new Date().toISOString())
  };
  
  upsertRecord_("Payments", payment);
  logAudit_("savePayment", "Payment saved.", payment);
  return { ok: true, paymentId: payment.id };
}

function syncSnapshot_(payload) {
  var pullOnly = payload.pullOnly === true;

  // 1. Merge incoming payload into the sheets (Upsert by ID) - skip if pullOnly
  if (!pullOnly) {
    if (payload.users) {
      payload.users.forEach(function(u) {
         upsertRecord_("Users", {
           id: safeString_(u.id),
           name: safeString_(u.name),
           email: safeString_(u.email).toLowerCase(),
           phone: safeString_(u.phone),
           password: safeString_(u.password),
           role: safeString_(u.role),
           status: safeString_(u.status),
           studentCode: safeString_(u.studentCode),
           className: safeString_(u.className),
           linkedStudentIds: stringifyArray_(u.linkedStudentIds),
           subjects: stringifyArray_(u.subjects),
           paymentCode: safeString_(u.paymentCode),
           createdAt: safeString_(u.createdAt),
           updatedAt: new Date().toISOString(),
         });
      });
    }

    if (payload.lessons) {
      payload.lessons.forEach(function(item) { upsertRecord_("Lessons", item); });
    }

    if (payload.assignments) {
      payload.assignments.forEach(function(item) {
         upsertRecord_("Assessments", {
            id: safeString_(item.id),
            title: safeString_(item.title),
            course: safeString_(item.course),
            teacherId: safeString_(item.teacherId),
            dueDate: safeString_(item.dueDate),
            instructions: safeString_(item.instructions),
            assessmentMode: safeString_(item.assessmentMode),
            pdfUrl: safeString_(item.pdfUrl),
            onlineQuestions: stringifyArray_(item.onlineQuestions),
            totalPoints: safeString_(item.totalPoints),
            createdAt: safeString_(item.createdAt),
            updatedAt: new Date().toISOString(),
         });
      });
    }

    if (payload.submissions) {
      payload.submissions.forEach(function(item) {
        upsertRecord_("Submissions", {
          id: safeString_(item.id),
          assignmentId: safeString_(item.assignmentId),
          studentId: safeString_(item.studentId),
          answer: safeString_(item.answer),
          answerMap: stringifyArray_(item.answerMap),
          attachmentUrl: safeString_(item.attachmentUrl),
          attachmentName: safeString_(item.attachmentName),
          submittedAt: safeString_(item.submittedAt),
          status: safeString_(item.status),
          score: safeString_(item.score),
          feedback: safeString_(item.feedback),
          updatedAt: new Date().toISOString(),
        });
      });
    }

    if (payload.performance) {
      payload.performance.forEach(function(item) { upsertRecord_("Performance", item); });
    }

    if (payload.payments) {
      payload.payments.forEach(function(item) { upsertRecord_("Payments", item); });
    }

    syncRoleSheetsFromUsers_();
  }

  // 2. Return the COMPLETE set of data from the sheets (Master pull)
  logAudit_("syncSnapshot", "Snapshot sync and merge completed.", { syncedAt: payload.syncedAt, pullOnly: pullOnly });
  
  return {
    ok: true,
    message: pullOnly ? "Master pull completed." : "Snapshot merged with master data.",
    users: getSheetObjects_(getSheet_("Users")),
    lessons: getSheetObjects_(getSheet_("Lessons")),
    assignments: getSheetObjects_(getSheet_("Assessments")),
    submissions: getSheetObjects_(getSheet_("Submissions")),
    performance: getSheetObjects_(getSheet_("Performance")),
    payments: getSheetObjects_(getSheet_("Payments")),
  };
}

function syncRoleSheetsFromUsers_() {
  var users = getSheetObjects_(getSheet_("Users"));
  var teachers = [];
  var students = [];
  var parents = [];
  var administrators = [];

  users.forEach(function(user) {
    var record = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      status: user.status,
      subjects: user.subjects,
      studentCode: user.studentCode,
      className: user.className,
      linkedStudentIds: user.linkedStudentIds,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    if (user.role === "teacher") {
      teachers.push(record);
    } else if (user.role === "student") {
      students.push(record);
    } else if (user.role === "parent") {
      parents.push(record);
    } else if (user.role === "administrator") {
      administrators.push(record);
    }
  });

  replaceSheetData_("Teachers", teachers);
  replaceSheetData_("Students", students);
  replaceSheetData_("Parents", parents);
  replaceSheetData_("Administrators", administrators);
}

function syncRoleTable_(userRecord) {
  syncRoleSheetsFromUsers_();
  return userRecord;
}

function ensureSchema_() {
  var spreadsheet = getSpreadsheet_();
  Object.keys(SHEETS).forEach(function(sheetName) {
    ensureSheet_(sheetName, SHEETS[sheetName]);
  });
  removeDefaultSheetIfNeeded_(spreadsheet);
}

function ensureSheet_(sheetName, headers) {
  var sheet = getSheet_(sheetName);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    return sheet;
  }

  var currentHeaders = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), headers.length)).getValues()[0];
  var needsReset = headers.some(function(header, index) {
    return currentHeaders[index] !== header;
  });

  if (needsReset) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }

  return sheet;
}

function replaceSheetData_(sheetName, rows) {
  var sheet = ensureSheet_(sheetName, SHEETS[sheetName]);
  var headers = SHEETS[sheetName];
  var lastRow = sheet.getLastRow();

  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, headers.length).clearContent();
  }

  if (!rows.length) {
    return;
  }

  var matrix = rows.map(function(row) {
    return headers.map(function(header) {
      return normalizeCellValue_(row[header]);
    });
  });

  sheet.getRange(2, 1, matrix.length, headers.length).setValues(matrix);
}

function upsertRecord_(sheetName, record) {
  var sheet = ensureSheet_(sheetName, SHEETS[sheetName]);
  var headers = SHEETS[sheetName];
  var existingRow = findRowById_(sheet, safeString_(record.id));
  var rowValues = headers.map(function(header) {
    return normalizeCellValue_(record[header]);
  });

  if (existingRow > 0) {
    sheet.getRange(existingRow, 1, 1, headers.length).setValues([rowValues]);
  } else {
    sheet.appendRow(rowValues);
  }
}

function updateRecord_(sheetName, id, patch) {
  var sheet = ensureSheet_(sheetName, SHEETS[sheetName]);
  var headers = SHEETS[sheetName];
  var row = findRowById_(sheet, id);

  if (row < 2) {
    return;
  }

  var current = getSheetObjects_(sheet).find(function(item) {
    return item.id === id;
  }) || {};
  var next = {};

  headers.forEach(function(header) {
    next[header] = patch.hasOwnProperty(header) ? patch[header] : current[header];
  });

  var rowValues = headers.map(function(header) {
    return normalizeCellValue_(next[header]);
  });
  sheet.getRange(row, 1, 1, headers.length).setValues([rowValues]);
}

function findRowById_(sheet, id) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return -1;
  }

  var values = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (var i = 0; i < values.length; i += 1) {
    if (safeString_(values[i][0]) === id) {
      return i + 2;
    }
  }

  return -1;
}

function getSheetObjects_(sheet) {
  var lastRow = sheet.getLastRow();
  var lastColumn = sheet.getLastColumn();
  if (lastRow < 2 || lastColumn === 0) {
    return [];
  }

  var values = sheet.getRange(1, 1, lastRow, lastColumn).getValues();
  var headers = values[0];
  return values.slice(1).map(function(row) {
    var obj = {};
    headers.forEach(function(header, index) {
      obj[header] = row[index];
    });
    return obj;
  });
}

function getSheet_(sheetName) {
  var spreadsheet = getSpreadsheet_();
  var sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  }
  return sheet;
}

function getSpreadsheet_() {
  var scriptProps = PropertiesService.getScriptProperties();
  var spreadsheetId = scriptProps.getProperty("EDUTRACK_SHEET_ID");
  if (spreadsheetId) {
    return SpreadsheetApp.openById(spreadsheetId);
  }

  var activeSpreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (activeSpreadsheet) {
    scriptProps.setProperty("EDUTRACK_SHEET_ID", activeSpreadsheet.getId());
    return activeSpreadsheet;
  }

  var createdSpreadsheet = SpreadsheetApp.create(APP_NAME + " Data Hub");
  scriptProps.setProperty("EDUTRACK_SHEET_ID", createdSpreadsheet.getId());
  return createdSpreadsheet;
}

function saveAttachmentToDrive_(payload) {
  var dataUrl = safeString_(payload.attachmentBase64);
  var fileName = safeString_(payload.attachmentName);
  if (!dataUrl || !fileName) {
    return {
      url: safeString_(payload.attachmentUrl),
      name: fileName,
    };
  }

  var parts = dataUrl.split(",");
  if (parts.length < 2) {
    return {
      url: safeString_(payload.attachmentUrl),
      name: fileName,
    };
  }

  var mimeMatch = parts[0].match(/data:(.*);base64/);
  var mimeType = mimeMatch && mimeMatch[1] ? mimeMatch[1] : safeString_(payload.attachmentMimeType || "application/octet-stream");
  var bytes = Utilities.base64Decode(parts[1]);
  var blob = Utilities.newBlob(bytes, mimeType, fileName);
  var folder = getUploadFolder_();
  var file = folder.createFile(blob);

  return {
    url: file.getUrl(),
    name: file.getName(),
  };
}

function getUploadFolder_() {
  var scriptProps = PropertiesService.getScriptProperties();
  var folderId = scriptProps.getProperty("EDUTRACK_UPLOAD_FOLDER_ID");
  if (folderId) {
    return DriveApp.getFolderById(folderId);
  }

  var folder = DriveApp.createFolder(APP_NAME + " Uploads");
  scriptProps.setProperty("EDUTRACK_UPLOAD_FOLDER_ID", folder.getId());
  return folder;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

function parseBody_(e) {
  if (!e || !e.postData || !e.postData.contents) {
    return {};
  }

  return JSON.parse(e.postData.contents);
}

function createOtp_() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function normalizeOtpCode_(value) {
  return safeString_(value).replace(/\D/g, "");
}

function createId_(prefix) {
  return prefix + "-" + Utilities.getUuid().split("-")[0];
}

function validateRequired_(payload, fields) {
  fields.forEach(function(field) {
    if (!safeString_(payload[field])) {
      throw new Error("Missing required field: " + field);
    }
  });
}

function safeString_(value) {
  return value === null || value === undefined ? "" : String(value).trim();
}

function sanitizeHtml_(value) {
  return safeString_(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stringifyArray_(value) {
  if (!value) {
    return "";
  }

  if (Array.isArray(value)) {
    return JSON.stringify(value);
  }

  return safeString_(value);
}

function parseConfigValue_(value) {
  if (value === null || value === undefined) {
    return "";
  }

  if (typeof value !== "string") {
    return value;
  }

  var trimmed = value.trim();
  if (!trimmed) {
    return "";
  }

  if (trimmed.charAt(0) === "{" || trimmed.charAt(0) === "[") {
    try {
      return JSON.parse(trimmed);
    } catch (error) {
      return trimmed;
    }
  }

  return trimmed;
}

function parseJsonArray_(value) {
  if (!value) {
    return [];
  }

  try {
    return JSON.parse(value);
  } catch (error) {
    return [];
  }
}

function normalizeCellValue_(value) {
  if (value === null || value === undefined) {
    return "";
  }

  if (Array.isArray(value) || typeof value === "object") {
    return JSON.stringify(value);
  }

  return value;
}

function logAudit_(action, message, payload) {
  upsertRecord_("AuditLog", {
    id: createId_("audit"),
    action: action,
    message: message,
    payload: normalizeCellValue_(payload),
    createdAt: new Date().toISOString(),
  });
}

function removeDefaultSheetIfNeeded_(spreadsheet) {
  var sheet = spreadsheet.getSheetByName("Sheet1");
  if (!sheet) {
    return;
  }

  if (spreadsheet.getSheets().length > 1 && sheet.getLastRow() <= 1 && sheet.getLastColumn() <= 1) {
    spreadsheet.deleteSheet(sheet);
  }
}
