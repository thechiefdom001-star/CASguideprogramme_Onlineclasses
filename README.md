# Edu-Track Online System

Edu-Track is a responsive school portal for teachers, students, parents and administrators.

## What it includes

- Teachers can schedule Zoom lessons, create assignments, mark submissions and enter performance results.
- Teachers can publish modern assessments as PDF, online-fill forms, or hybrid activities.
- Students can access virtual lessons, open assignments, complete online responses or attach PDF links, and review marked exercises.
- Parents can view performance records and marked work for linked students.
- Administrators can register teachers, students and parents.
- Data can stay in demo browser storage or be routed to Google Sheets through a Google Apps Script URL.
- Registration includes OTP flow scaffolding for email or phone verification.

## Run

Open [index.html](./index.html) in a browser.

Demo accounts:

- Administrator: `admin@edutrack.app` / `admin123`
- Teacher: `teacher@edutrack.app` / `teach123`
- Student: `student@edutrack.app` / `learn123`
- Parent: `parent@edutrack.app` / `parent123`

## Google Sheets / Apps Script

1. Create a Google Sheet with tabs like `Users`, `Teachers`, `Students`, `Parents`, `Lessons`, `Assessments`, `Submissions`, `Performance`, `Otps`, and `AuditLog`.
2. Build and deploy a Google Apps Script web app.
3. Paste the deployment URL into `Administrator -> Integrations`.
4. Use the app's `Sync now` button or let each feature post to Apps Script actions.

Apps Script starter backend:

- [apps-script/Code.gs](./apps-script/Code.gs)
- Set script property `EDUTRACK_SHEET_ID` if the script is standalone. If it is bound to the spreadsheet, it can use the active sheet directly.
- Deploy the Apps Script as a web app with `Execute as: Me` and access appropriate for your school users.
- The script now auto-creates the spreadsheet, sheets, headers, and an uploads folder in Drive when needed.

Expected action names:

- `sendOtp`
- `verifyOtp`
- `authenticateUser`
- `registerUser`
- `syncSnapshot`
- `createLesson`
- `createAssignment`
- `createSubmission`
- `markSubmission`
- `savePerformance`

Suggested request body:

```json
{
  "action": "registerUser",
  "payload": {
    "name": "Jane Doe"
  }
}
```

Suggested response:

```json
{
  "ok": true,
  "message": "Saved"
}
```

## OTP notes

- Demo mode uses OTP `123456`.
- In production, generate and store expiring OTP values in Apps Script or another backend.
- Email OTP can use Gmail services or a transactional email API.
- Phone OTP can use an SMS provider such as Twilio or Africa's Talking via `UrlFetchApp`.

## Production hardening

- Hash passwords before storing them.
- Validate all input server-side before writing to Google Sheets.
- Add proper session handling and role checks on the backend.
- Lock down Apps Script permissions and CORS for your deployment.
