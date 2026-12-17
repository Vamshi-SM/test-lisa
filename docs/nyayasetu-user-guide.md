# Nyaya Setu User Guide

**A step-by-step guide for legal teams**

This guide explains every screen and workflow in Nyaya Setu, from signing in to closing a case. It is written for lawyers, paralegals and firm administrators who will use the product day to day, and for the person running client onboarding.

The screenshots in this edition are marked with the exact screen and framing to capture from your own signed-in demo firm. All steps, labels and expected results were checked against the running product and its source code.

> **Words used in this guide**
> On the India site, the product uses **case**, **cases**, **Case** and **file number**. On the US site the same fields read **matter**, **matters**, **Matter** and **matter number**. This guide uses "case" throughout. Labels in bold are the exact words on screen.

| Document control | |
|---|---|
| Document | Nyaya Setu User Guide |
| Version | 1.0, December 2026 |
| Audience | Lawyers, paralegals, knowledge lawyers and firm administrators |
| Also for | Client onboarding and firm induction |
| Applies to | The India and US deployments of Nyaya Setu |
| Source of truth | The running product and its source code |

---

## Contents

1. Before you begin
2. Signing in
3. Finding your way around
4. Today
5. Cases
6. Opening a new case
7. Inside a case
8. Calendar
9. Approvals
10. Inbox and email triage
11. Cause lists and hearing updates
12. Library
13. Work product
14. Recordings
15. Settings
16. Administration and governance
17. Operator areas
18. Mobile, add-ins and connectors
19. Troubleshooting
20. Glossary
21. Appendix: file types, shortcuts and feature switches

---

## 1. Before you begin

Nyaya Setu is a private AI workspace for a legal team. You give it an objective. It reads the case documents, proposes a plan, drafts work and keeps the record. It does not make legal judgments, send anything outside the firm, or approve its own work. A lawyer approves every external action.

### 1.1 What you need

| Item | Requirement |
|---|---|
| Device | A modern browser on a desktop or laptop. Chrome, Edge, Safari or Firefox. |
| Connection | Internet access to your firm's Nyaya Setu address. |
| Account | An invitation from your firm administrator or your Nyaya Setu contact. |
| Second factor | An authenticator app on your phone, if your firm requires two-step sign-in. |
| Mail and calendar | Optional. A Google or Microsoft account, if you want your own mail and calendar connected. |

Nyaya Setu also has a mobile web app and native shells for Android and iOS. See section 18.

### 1.2 Roles

| Role | What it means |
|---|---|
| **Partner** | Approves high-risk work, including external sends. Can open cases and manage teams. |
| **Associate** | Runs day-to-day work, uploads documents, prepares drafts, requests approvals. |
| **Paralegal** | Supports the team with documents, dates and records. |
| **Knowledge** | Maintains the Library: playbooks, clauses, templates and firm memory. |
| **Admin** | Manages people, firm controls, billing and data. Sees the Admin area. |

Some actions are limited by role. Where that matters, the guide says so.

### 1.3 Privacy and approval

- Case data stays inside your firm's deployment. The India site stores and processes data in India.
- Every conclusion Nyaya Setu gives carries evidence: a document passage, a transcript turn or a cited authority.
- Anything that leaves the firm, such as an email to a client, waits in **Approvals**.
- Documents are treated as untrusted. Text that looks like an instruction to the AI is flagged, never followed.

---

## 2. Signing in

Nyaya Setu signs you in with a six-digit code sent to your email. A password is also available.

**Screenshot 2.1: Sign in.** Capture `/login` at 1440 px wide, light theme, with the email field and the **Email me a code** button in frame.
`[Screenshot placeholder]`

### 2.1 Sign in with an email code (default)

1. Open your firm's Nyaya Setu address in a browser.
2. On **Sign in**, enter your work email.
3. Click **Email me a code**.
4. Open the email from Nyaya Setu and copy the six-digit code. It expires in 10 minutes.
5. Enter the code in the **Code** field. The form signs you in automatically when the sixth digit is entered, or click **Sign in**.
6. If your firm requires two-step sign-in, complete the next step described in 2.3.

**Expected result:** you land on **Today**, with your name and role in the bottom left of the sidebar.

If the email does not arrive, wait 30 seconds and use **Send a new code**. Check your spam folder. Ask your administrator to confirm your email address if it still does not arrive.

### 2.2 Sign in with a password

1. On **Sign in**, click **Sign in with password instead**.
2. Enter your email and password.
3. Click **Continue**.

**Expected result:** you land on **Today**, or on the two-step screen if your firm requires it.

To return to codes, click **Email me a code instead**.

### 2.3 Two-step sign-in

If your firm requires a code from your phone:

1. After your email code or password, the **Two-step sign-in** screen appears.
2. Open your authenticator app and read the current six-digit code for Nyaya Setu.
3. Enter the code and submit.

**First time only:** Nyaya Setu walks you through **Set up two-step sign-in**. Scan the QR code with your authenticator app, enter the code it shows, then save the recovery codes on the next screen. Store them somewhere safe, such as the firm password manager. Each code works once.

If you lose your phone, use a recovery code. If you have none, ask your administrator to **Reset two-step sign-in** from **Admin > People**.

### 2.4 Sign out and switch appearance

1. Click your name at the bottom left of the sidebar.
2. Choose **Sign out**, **Settings**, **Recordings**, or **Appearance**.
3. Under **Appearance**, choose **Light**, **Dark** or **Match system**.

**Expected result:** signing out returns you to the sign-in page. Appearance changes immediately and is remembered in this browser.

### 2.5 Demo accounts

If your site runs in demo mode, the sign-in page shows a **Demo accounts** panel. Click any demo person to enter as that role. This panel never appears on a real firm's site.

---

## 3. Finding your way around

**Screenshot 3.1: The workspace.** Capture **Today** at 1440 px wide with the sidebar expanded, showing the navigation, the case list and the user menu.
`[Screenshot placeholder]`

The left sidebar contains, from top to bottom:

- The **Nyaya Setu** wordmark, which alternates with your firm's name.
- **Ask Nyaya Setu** (`Ctrl K` on Windows, `Cmd K` on a Mac), the one command box for questions, objectives and jumps.
- The voice button, if your firm has voice switched on.
- **Today**, **Inbox**, **Calendar**, **Cases**, **Approvals**, **Browser**, **Library** and **Admin**. Some items appear only when your firm has switched that feature on.
- **Your cases**, a live list of open cases with a status dot and any approvals waiting.
- Your name and role, with the user menu.

Badges show work that needs attention. A number beside **Approvals** is the count waiting for a decision. A dot beside a case means Nyaya Setu is working, needs you, or is waiting for review.

### 3.1 The command box

1. Press `Ctrl K` or `Cmd K`, or click **Ask Nyaya Setu**.
2. Type a question, an objective, or the name of a screen.
3. Choose a result, or press Enter to send the text to Nyaya Setu.

**Expected result:** questions open in the Nyaya Setu chat. Objectives start a plan. Screen names jump straight there.

### 3.2 Collapsing the sidebar

Click the panel icon at the top right of the sidebar to collapse it to an icon rail. Click the mark to expand it again. On a phone, the sidebar opens as a sheet from the menu button.

---

## 4. Today

**Today** is the first screen after sign-in and the best place to start each morning.

**Screenshot 4.1: Today.** Capture the top of **Today** at 1440 px wide, showing the greeting, the filters, the brief and the first section.
`[Screenshot placeholder]`

### 4.1 What the screen shows

- A greeting and one plain line about what is true today, such as the next hearing.
- **At a glance**: the small set of numbers that matter now.
- **Your brief**, if the daily brief is switched on.
- **Decisions for you**: issues that need a lawyer's judgment.
- **Ready for approval**: drafts, emails and plans waiting for a decision.
- **Nyaya Setu is working**: cases where it is planning or running.
- **Coming up**: hearings, filing deadlines and tasks in the next 21 days.
- **What changed**: new documents, results and updates since your last review.
- **Tasks**: your open tasks and tasks you delegated.
- **Completed by Nyaya Setu, last 24 hours**.

Use the filters above the sections to narrow the page: **Everything**, **Decisions**, **Approvals**, **In progress** and **Due in 21 days**. The counts update live.

### 4.2 Add a task

1. In **Tasks**, click **Add task**.
2. Type the task.
3. Set a due date if needed.
4. Click **Add**.

**Expected result:** the task appears in your list and on **Calendar** on its due date. Tick the checkbox to mark it done.

### 4.3 Open an item

Click any card, row or **Review** link. You go to the exact case, plan step, approval or document. Opening an approval never approves it.

---

## 5. Cases

**Cases** lists every case you are allowed to see. Cases are private to their team, and ethical walls are enforced by the database.

**Screenshot 5.1: Cases.** Capture `/matters` at 1440 px wide with a few cases in the list, showing search, filters and the **New case** button.
`[Screenshot placeholder]`

### 5.1 Find a case

1. Click **Cases** in the sidebar, or **View all cases** under the case list.
2. Type in the search field. It searches case names, clients and file numbers.
3. Use the filters: **All**, **Needs you**, **Nyaya Setu working** and **Archived**.

**Expected result:** the list narrows as you type. Click a row to open the case cockpit.

### 5.2 Read the list

Each row shows the case name, client, court or practice, file number, the responsible partner, the current status, and any approvals or issues waiting. Archived cases are hidden from the other filters but never deleted.

### 5.3 Open a case

Click anywhere on the row. The case cockpit opens on **Overview**. If you are not on the case team, or an ethical wall applies, Nyaya Setu shows a clear access message and records the attempt in the audit trail.

### 5.4 Archive a case

1. Open the case.
2. Use the case menu in the header, or the archive control on the case.
3. Confirm.

**Expected result:** the case moves to **Cases > Archived** and disappears from Today and the sidebar. Nothing is deleted. An administrator can restore it.

---

## 6. Opening a new case

Only partners, associates and administrators can open a case.

**Screenshot 6.1: New case.** Capture `/matters/new` at 1440 px wide, showing the **Tell Nyaya Setu about it** box and the step rail.
`[Screenshot placeholder]`

There are two ways to fill the form. You can type the case in a paragraph and let Nyaya Setu fill it, or complete the six steps yourself. Both end at the same review screen.

### 6.1 Fast path: tell Nyaya Setu about it

1. On **Cases**, click **New case**.
2. In the **Tell Nyaya Setu about it** box, type or dictate a few sentences: who the client is, who the other side is, the court, what happened, what you want, and any dates.
3. Click **Fill the form**. You can also press `Ctrl Enter` or `Cmd Enter`.
4. Review the fields Nyaya Setu filled. Fields it filled are marked **From intake**. Check each one.
5. Fill anything listed under **Still needed**. Click **Go to it** beside a missing item to jump to that step.
6. Continue through the steps, then review and open the case.

**Expected result:** the form is filled in one pass. Nyaya Setu does not create anything until you click the final button. If it cannot fill a field, it says what is still needed rather than guessing.

The intake side panel, opened with **Intake**, adds a live transcription view. It shows what Nyaya Setu heard, what it filled, what you changed, and the questions still open.

### 6.2 The six steps

The rail shows **Case identity**, **People & ethical walls**, **Data sources**, **Execution policy**, **Objective** and **Review & open**. Click **Continue** after each step, or press `Ctrl` and the right arrow. **Back** returns without losing anything.

**Step 1: Case identity**
1. Choose the client, or create a new client record.
2. Enter the case name and your firm's file number.
3. Choose the court, jurisdiction, practice and case type.
4. Confirm the data region. The India site opens Indian cases and stores them in India.
5. Add the other side and their counsel if known.
6. Set the classification: **Privileged & confidential**, **Confidential** or **Internal**.

**Step 2: People & ethical walls**
1. Choose the responsible partner.
2. Add the team: associates, paralegals and knowledge lawyers.
3. Screen anyone who must not see the case. A screened person cannot open the case, search its documents, or have Nyaya Setu use it in their work.
4. Confirm the team.

**Step 3: Data sources**
1. Drag files onto the page, or click **Choose files** or **Choose a folder**.
2. Folders keep their structure.
3. Review the list. Remove anything that does not belong.
4. Optionally connect a data room or another source where your firm has it set up.

Supported files include PDF (including scans), Word, RTF, text, email (EML and MSG), Excel, CSV, PowerPoint and images. Each file can be up to 50 MB. Every file is hashed on arrival and scanned for embedded instructions.

**Step 4: Execution policy**
1. Choose whether generative AI is permitted, permitted with conditions, or not permitted for this client.
2. If the client restricts processing, choose the single-region option. Model steps then fail closed rather than route data across a border.
3. Decide whether third-party model checks are allowed for this client.
4. Read the consequence notes on screen. They say exactly what will be blocked.

**Step 5: Objective**
1. Write the outcome in one or two sentences, for example: "File a writ petition under Article 226 to quash the demolition notice and obtain an interim stay."
2. Add the deal or case facts if they help.
3. Set the court and client contact details if they were not already filled.

**Step 6: Review & open**
1. Read the summary of every step.
2. Click **Edit** beside anything that is wrong.
3. Click **Open case** or **Open case & brief Nyaya Setu**.

**Expected result:** Nyaya Setu creates the case, the team, the walls and both policies, records them in the audit trail under your name, uploads the documents, and takes you to the case. If an objective was given, it also starts the first plan.

If a document fails to upload, the case still opens. Use **Retry** or add the file later from **Documents**.

### 6.3 What happens next

A new case opens with a proposed plan. Nothing runs until a lawyer approves it. Documents uploaded before the plan starts show **Waiting to be read** until the indexing step runs. This is deliberate: the plan is the consent point.

---

## 7. Inside a case

**Screenshot 7.1: Case cockpit.** Capture a case at `/matters/<id>` at 1440 px wide, showing the header, the tab bar and the Overview cards.
`[Screenshot placeholder]`

The header shows the case name, client, file number, court, status, responsible partner, data region and classification. The status bar shows what Nyaya Setu is doing, with **Pause** and **Resume** where a run is active.

The tabs are: **Overview**, **Journey**, **Court and tasks**, **Notes**, **Plan**, **Issues**, **Documents**, **Graph**, **Review grid**, **Work product**, **Nyaya Setu**, **Browser** and **Activity**. Some tabs are hidden when the firm has switched that feature off. Every tab is deep-linkable, so you can bookmark it.

### 7.1 Overview

The front page of the case. It shows the objective, the plan status, approvals waiting, upcoming dates, open issues and recent activity. Use it to answer "where does this stand?" without opening anything else.

- **Nyaya Setu's plan**: the current plan and its progress. Click through to **Plan**.
- **Approvals waiting**: what needs a lawyer, and who can approve it.
- **Coming up**: the next hearings and filing deadlines.
- **Open issues**: matters that need judgment, with **Resolve** and **Evidence**.
- **What changed**: new documents and results since your last look.
- **Recent activity**: the audit trail for this case.

### 7.2 Journey

The case timeline. Hearings, outcomes, filings and notes you pin appear in order. Use **Add event** to add a milestone. Suggested events can be confirmed with **Add it** or dismissed. **Hearing update** opens the hearing record.

### 7.3 Court and tasks

This tab holds the court record for the case: hearings and dates, cause-list appearances, bundles, and the tasks that follow a hearing. It is always present on the India site.

1. Review **Hearings and dates**. Each entry says whether it is confirmed or **Not in the latest cause list**.
2. Click **Confirm** when the court listing matches.
3. Use **Add date** to add a hearing, filing deadline or other date.
4. Use **Bundle** to prepare and track the document bundle.
5. Dictate or type **Hearing notes**. Nyaya Setu proposes updates, dates and tasks, which you accept with **Add**.

### 7.4 Notes

A case notebook for the team.

1. Click **New note**.
2. Choose a type, such as **Research idea** or **Hearing note**, or write a rich note with images and files.
3. Save. Pin a note to the **Journey** if it belongs on the timeline.

Earlier hearing notes are read only. Notes are visible to the case team only.

### 7.5 Plan

**Screenshot 7.2: Plan.** Capture a proposed plan at `?tab=plan`, showing the review bar, the steps and the **Approve & start** button.
`[Screenshot placeholder]`

The plan is the heart of the case. Nyaya Setu proposes steps, the lawyer decides what runs.

**When there is no active plan**
1. In **Give Nyaya Setu the objective**, write the outcome.
2. Click **Plan it**.
3. Wait while the plan compiles. It takes a few seconds.

**When a plan is proposed**
1. Read the banner: "Nyaya Setu proposed an N-step plan. Nothing runs until you approve it."
2. Open **Review plan** to read every step, its risk class and its policy decision.
3. Remove steps you do not want now with the step toggle.
4. Click **Approve & start**. Or click **Revise** and tell Nyaya Setu what to change, or **Cancel** to stop.

**Expected result:** the plan starts. Step statuses move through **Waiting for your approval**, **Needs your judgment**, **Running**, **Blocked by policy**, **Completed** and **Failed**. Steps that need a lawyer pause the run and appear in **Approvals** or **Today**.

The first step of most plans is **Index the case files**. This is what reads documents and makes them **Ready**. A document stays **Waiting to be read** until the plan reaches that step or a lawyer approves an update run.

**When a plan is running**
- Watch progress on the plan and in the case header.
- **Pause** stops new steps after the current one. **Resume** continues.
- A blocked step explains the policy that stopped it. Fix the policy or remove the step, then resume.

**Earlier plans**: expand **Earlier plans & update runs** to see prior objectives and results.

### 7.6 Issues

The register of everything that needs a lawyer's judgment: gaps, inconsistencies, consent questions and findings.

1. Filter by **Needs judgment**, **Changed** or **Clear**, or group by counterparty, document or clause.
2. Click an issue to open its panel.
3. Read the evidence and the council check, then choose **Resolve**, **Needs judgment** or **Clear**.
4. Use **Show in register** to see the surrounding clause or row.

Issues are how Nyaya Setu asks for a decision. It never treats a weakly supported point as settled.

### 7.7 Documents

**Screenshot 7.3: Documents.** Capture `?tab=documents` with a few documents in different states, including **Ready** and **Waiting to be read**.
`[Screenshot placeholder]`

This is the case record. It holds uploads, data-room files, emails, generated documents and edited text.

**Upload a document**
1. Open **Documents**.
2. Drag files onto the page, or click **Upload** / **Choose files**.
3. Choose the folder, or upload to the current folder.

**Expected result:** each file appears with a status. **Waiting to be read** means it is queued. **Extracting** means text is being read. **Reviewing** means Nyaya Setu is checking it. **Ready** means it is indexed and usable. **Failed** shows the reason, for example a corrupt file or an unsupported format.

If a document stays on **Waiting to be read** for more than a few minutes, the case has no running plan. Open **Plan** and approve the proposed plan, or ask the responsible lawyer to. The indexing step reads all queued documents.

**Open a document**
1. Click the document.
2. Read the original on the left and the text Nyaya Setu reads on the right.
3. Use **Text** to see exactly what was indexed, with section references.
4. Use **Edit** to correct the text. Saving creates a new version; the earlier version is kept.
5. Use the download control for the original file.
6. Use **Delete document** to remove it. Only the uploader, a partner or an admin can delete. A confirmation says how many earlier versions will go with it.

The fingerprint (SHA-256) is recorded when the document is added. It proves the file has not changed.

### 7.8 Graph

**Screenshot 7.4: Graph.** Capture `?tab=graph` after a build, with nodes, links and the insight panel visible.
`[Screenshot placeholder]`

The knowledge graph maps the case into people, organisations, events, laws and claims, with verified quotes.

**Build the graph**
1. Make sure at least one document shows **Ready**. The graph cannot build from an empty case.
2. Open **Graph**.
3. Click **Build the knowledge graph**.
4. Wait about a minute. You can leave the tab.

**Expected result:** nodes and links appear. Click a node to inspect it. Shift-click a second node to trace the link between them. Scroll to zoom. **Ask Nyaya Setu** opens a question about the selected node or chain. **Open document** shows the evidence.

A graph is a snapshot. After adding documents, use **Rebuild** (or **Refresh**) to include them. Only changed documents are read again. The first build has a one-off model cost, shown in Admin under model governance. If the firm has switched the knowledge graph off, the tab is hidden.

### 7.9 Review grid

A table for reviewing many documents against the same questions, useful in diligence and contract portfolios.

1. Click **New review grid**.
2. Choose the documents and the questions, or start from a playbook.
3. Choose **Fast screen** for a quick pass, or a full review for verified answers with quotes.
4. Run the grid. Each answer says whether it was found verbatim in the stored document.
5. Use **Open as document** to turn the grid into a work product, or **Export CSV**.

**Expected result:** the grid fills row by row. Answers that are not verified are marked **Not verified** and are never presented as evidence.

### 7.10 Work product

Everything Nyaya Setu has drafted for this case: memos, letters, petitions, review grids and other documents.

1. Open a work product to read it.
2. Use the right rail to see citations, versions, the approval state and exports.
3. Export to PDF, Word, PowerPoint, Excel, CSV or Markdown where the format allows.
4. Send a draft for approval if it is ready to leave the firm.

Work product stays labeled as Nyaya Setu-prepared until a lawyer approves it.

### 7.11 Nyaya Setu (case chat)

Ask questions about this case only. Answers use the case documents and carry citations.

1. Type a question, for example "What is the deadline to file the stay application?"
2. Press Enter.
3. Click a citation to open the exact passage. Use **View in graph** to see the surrounding entities.
4. Use **Follow up** to continue the thread.

The chat cannot see other cases. It cannot send, file or approve anything.

### 7.12 Activity

The case audit trail: who opened what, which plan ran, what changed, which approvals were decided. Metadata and decisions are recorded, never privileged document text.

### 7.13 Browser

If the firm has switched Nyaya Setu's browser on, this tab gives the case its own browser for court portals, agency sites and forms. You watch it work live, can take over, and it stops for CAPTCHAs, logins and before anything is submitted, paid, filed or sent. Every case has its own saved session.

---

## 8. Calendar

**Screenshot 8.1: Calendar.** Capture `/calendar` at 1440 px wide in week view, with a hearing, a deadline and a task visible.
`[Screenshot placeholder]`

The calendar brings hearings, filing deadlines, tasks and your own connected calendar into one place.

### 8.1 Views

- **Week** is the default on a desktop.
- **Agenda** is the default on a phone and is useful for a long list.
- Use the arrows to move forward and back, and the today control to return.
- If you are a partner or admin, switch between **Mine** and **Firm**. The firm view shows colleagues' own events only as busy.
- Turn on **Hearings only** to hide everything else.

### 8.2 Add a hearing or date

1. Click **Add hearing** at the top right.
2. Choose the case.
3. Choose the **Kind**: **Hearing**, **Filing deadline** or **Other date**.
4. Set the **Date** and **Time**.
5. Enter the **Court** and what the date is for, for example "Mention for interim stay".
6. Click **Add**.

**Expected result:** the item appears on the calendar, on the case's **Court and tasks** tab, and in **Today** on that date. A hearing also appears in the next-hearing line on Today.

You can also add a date from the case, under **Court and tasks > Add date**.

### 8.3 Open, move or inspect an item

1. Click an item to open its sheet.
2. Read the case, court, time and purpose.
3. Where the calendar is writable, drag an item to a new day or time. A toast confirms the move.
4. If two items clash, the calendar lists the clash above the grid with the reason.

### 8.4 Connect Google or Outlook

1. Click **Connect Google or Outlook**, or go to **Settings > Mail and calendar**.
2. Choose Google or Microsoft and sign in.
3. Grant read access. Choose whether Nyaya Setu may add events when you click **Add to my calendar**.
4. Return to **Calendar**.

**Expected result:** your own events appear beside hearings and deadlines. A broken connection shows **Connect again**.

You can also create a calendar feed for any calendar app. The feed shows hearings, deadlines and tasks, can hide client names, and can be turned off. Making a new link stops the old one.

### 8.5 If the calendar is empty

The calendar draws only from real data: hearings, deadlines, tasks, and connected events. A new case with only a target date has none of these. Add a hearing as in 8.2, then move to the correct week or switch to **Agenda**.

---

## 9. Approvals

**Screenshot 9.1: Approvals.** Capture `/approvals` at 1440 px wide with one pending email approval and one pending work product.
`[Screenshot placeholder]`

Approvals are the firm's control point. Nothing external happens without one.

### 9.1 What appears

- **Emails** drafted for a client or another external person.
- **Work products** that need a lawyer's sign-off.
- Any action whose policy requires a named role or a partner's approval.
- **Proposed updates** to dates, tasks or records, reached through the **Proposals** link at the top of the page.

The **All**, **Pending** and **Decided** filters separate open work from history.

A proposed **plan** is not in this queue. It waits on the case's **Plan** tab and on **Today**, under **Ready for approval**, with its own **Approve & start** control.

### 9.2 Review and decide

1. Open **Approvals**, or click a card on **Today**.
2. Read the summary: what will happen, to whom, on which case, and the risk class.
3. Open the full item. For an email, read the recipients and the exact text that will be sent. For a work product, read the document and its citations.
4. Check the conditions on screen. An approval can be blocked by unresolved issues, missing verified sources, or the wrong role.
5. Choose a decision:
   - **Approve**: records your name and allows the action.
   - **Edit before approving**: change the text, then approve.
   - **Return to Nyaya Setu**: send it back with instructions for revision.
   - **Reject**: stop it.
   - **Not delivered: send the approved text from your own mail**: approve the text without sending it through Nyaya Setu.

**Expected result:** the item leaves **Pending**, the action proceeds or stops as decided, and the decision is written to the audit trail. Sending is idempotent: a retry cannot send the same email twice.

### 9.3 Who can approve

Each approval names the role it needs: partner, associate or admin. If you are not that role, the screen says so and the approval stays with the right person. Only an admin or partner can approve high-risk external sends, depending on firm policy.

---

## 10. Inbox and email triage

This section applies only if your firm has **Email triage** switched on. Otherwise **Inbox** is hidden.

### 10.1 Connect your mailbox

1. Open **Inbox**.
2. Click **Connect your mailbox**.
3. Choose Google or Microsoft and sign in.
4. Grant the requested access. Nyaya Setu sorts mail and drafts replies. It does not send without approval.

### 10.2 Triage mail

1. Open **Inbox**. New mail is grouped into leads, case mail and quarantine.
2. Use `j` and `k` to move between items, `e` to archive, and `#` to reject.
3. Open an item to read the thread.
4. Link it to an existing case, or create a new case from it.
5. Use the draft reply. Nothing is sent until it goes through **Approvals**.

**Expected result:** the item leaves the queue, the case record gains the email, and any draft waits for approval. Urgent mail and new leads are counted on the sidebar.

---

## 11. Cause lists and hearing updates

These features are available on the India site.

### 11.1 Confirm a cause-list entry

Nyaya Setu reads the Telangana and Andhra Pradesh High Court cause lists every evening and morning.

1. When a name looks like yours, **Today** shows **Is this you?** or the **Cause list** card.
2. Open it and compare the court, hall, item number and parties.
3. Choose:
   - **Yes**: saves that printed name as certainly yours.
   - **Not me**: stops Nyaya Setu asking about that name again.
   - **This is my case**: opens a new case with the court, case number and parties prefilled.
   - **Add to matter**: links the entry to an existing case.

**Expected result:** the entry is linked or dismissed. Confirmed entries appear in the case's court record and on **Calendar**.

### 11.2 Record what happened at a hearing

1. Open the case and go to **Court and tasks**, or open the hearing update link from a notification.
2. On **What happened today**, choose the outcome chips that apply.
3. Enter the **Next date**, or choose **Not given yet**.
4. Add **Notes from court**, or click **Dictate** and speak.
5. Add the next steps if there are any.
6. Save.

**Expected result:** the hearing is recorded, the next date is written to the calendar and the case, and Nyaya Setu proposes any tasks or updates that follow. Proposed tasks wait for approval.

If the case is disposed, Nyaya Setu offers to continue into closing.

---

## 12. Library

**Screenshot 12.1: Library.** Capture `/library` at 1440 px wide on **Playbooks**, with a playbook open.
`[Screenshot placeholder]`

The Library is what the firm knows, reusable across cases.

### 12.1 Playbooks

A playbook is your firm's positions for a type of agreement or dispute.

1. Open **Library > Playbooks**.
2. Click **Import from a document**, or open an existing playbook.
3. Drop a Word, PDF or text file, or choose one.
4. Review every extracted position. Edit the text, the guidance and the fallbacks.
5. Click **Save**.

**Expected result:** the playbook is available to review grids and plans. Nothing is saved until you review it.

### 12.2 Clauses

The clause bank with approved language and fallbacks.

1. Open **Library > Clauses**.
2. Search or browse.
3. Open a clause to read the **Text**, **Guidance** and **Fallbacks**.
4. Use **Copy**, or insert it from the Word add-in.
5. Knowledge lawyers can **Approve** a clause. **Withdraw approval** hides it from use.
6. **Delete** removes a clause after confirmation.

Clauses awaiting approval are marked **Pending approval**.

### 12.3 Templates & precedents

Reusable documents. Open one to read or download it, or use it as the starting point for a work product.

### 12.4 Firm memory

The firm's durable knowledge: who knows what, standard positions, recurring facts and lessons. Firm memory is available to Nyaya Setu across cases, subject to walls and permissions.

### 12.5 Search

One search across playbooks, clauses, templates, firm memory and case documents you can see. Results respect access: a walled case never appears.

---

## 13. Work product

**Screenshot 13.1: Work product.** Capture `/work` at 1440 px wide with several items and the filters visible.
`[Screenshot placeholder]`

Work product is everything Nyaya Setu has produced across your cases.

### 13.1 Find and open

1. Open **Work product** from a case, or the work list from the sidebar where shown.
2. Search by title or case.
3. Filter by case, kind and status.
4. Tick **Show earlier versions** to include superseded drafts.
5. Click a row to open the document.

### 13.2 Read the document

The viewer shows the document on paper. The right rail shows:

- The verification bar: how many citations resolve to the source.
- The approval state and who approved it.
- The content hash.
- The version history.
- Export options.

### 13.3 Export

1. Click the export control.
2. Choose **PDF**, **Word file**, **briefing deck**, **workbook**, **CSV** or **Markdown**, where available.
3. The file downloads through the audited export route.

**Expected result:** the downloaded file matches the version you are reading. The export is recorded in the audit trail.

### 13.4 Approve

If a work product needs sign-off, open it and use the approval action. The approval appears in **Approvals**. Once approved, it is marked final under your name.

---

## 14. Recordings

Recordings hold conversations you captured in listening mode: client calls, internal discussions and note-taking.

### 14.1 Start and stop

1. Use the listen control in the workspace, or the conversation entry point on a case.
2. Speak. The transcript builds as you go.
3. To stop, choose one of:
   - **Send to Nyaya Setu**: saves the recording and transcript and asks Nyaya Setu to read it.
   - **Discard**: keeps the recording and transcript but removes it from the active list. It can be restored.
   - **Keep recording** or **Cancel**: continues.

### 14.2 Read a recording

1. Open **Recordings** from the user menu.
2. Choose a conversation.
3. Read the transcript with speaker labels.
4. Read the **Summary** and the suggested follow-ups.
5. Use the gaps panel to see what was missed.
6. Restore a discarded recording from **Recently discarded** if needed.

**Expected result:** the conversation, transcript and summary stay together. If Nyaya Setu could not read the recording, the screen says so and offers **Try again**; the recording and transcript are kept.

Recordings are private to the people allowed to see the case. They are not used to train models.

---

## 15. Settings

Open **Settings** from the user menu. The sections are:

### 15.1 Profile
Change your **Name** and **Title**. Your email and role are shown but not editable here. Click **Save**.

### 15.2 Identity and courts (India)
How cause lists print your name, your enrolment or bar numbers, and the courts you practise in. Keep this current, or cause-list matching will miss you.

### 15.3 Two-step sign-in
Turn on or manage the authenticator code. You can regenerate recovery codes here. Store them safely.

### 15.4 Phone line
Connect a phone number so you can call Nyaya Setu. If no number is configured, the section says so.

### 15.5 Mail and calendar
Connect Google or Microsoft for mail and calendar. Read access is enough. Choose whether Nyaya Setu may add events to your calendar when you click **Add to my calendar**. You can also create a calendar feed and hide client names. **Disconnect** removes the connection at any time.

### 15.6 Brief and reminders
Choose your morning and end-of-day brief, and reminders before hearings and filing deadlines.

### 15.7 Connected apps
Create and revoke tokens for tools that should work with the same access, walls and audit trail. Approvals stay in Nyaya Setu.

### 15.8 Claude Code
Connect your cases as tools in a terminal. Create a token, use it in your local setup, and revoke it when done.

### 15.9 ChatGPT and Claude.ai
Set up a custom connector with OAuth sign-in, so those tools can reach Nyaya Setu with the same permissions.

### 15.10 Word and Outlook
Install the add-ins, then pair them with a code shown in Settings. The Word add-in inserts clauses and saves drafts to a case. The Outlook add-in files emails and attachments to a case.

**Expected result for all sections:** changes save immediately, or show a clear error. Connecting or disconnecting never changes the underlying case data.

---

## 16. Administration and governance

**Screenshot 16.1: Admin.** Capture `/admin` at 1440 px wide on **Model governance**, showing the posture tiles and the firm controls.
`[Screenshot placeholder]`

**Admin** is the Governance and Trust center. Some tabs are visible to all lawyers; billing and data are admin-only.

### 16.1 Model governance

Shows which models are in use, where they run, and whether each is active. Firm controls are switches:

| Control | What it turns on |
|---|---|
| Calibrated decision checks | A support and consent check on each issue. Weak issues go to the Council, never to a lawyer as settled. |
| Independent Council reviewer | A second model family re-reads high-severity and ambiguous issues. Disagreement is shown, never averaged away. |
| Nyaya Setu voice | Speech through Gemini Live in a US Google region. Voice cannot approve or send. |
| Knowledge graph | The Graph tab and graph building for each case. |
| Nyaya Setu's browser | The Browser page and each case's browser. Off unless turned on. |
| Email triage | Mailbox connection and the Inbox. |
| Calendar | Calendar connection and the Calendar page. |
| Daily brief and reminders | Morning and end-of-day briefs, and reminders. |
| Hearing notes | Hearing capture and proposed updates. |
| Case closure | The closure checklist and report. |
| Knowledge cards | Anonymised lessons from closed cases, after approval. |

Only admins and partners can change firm controls. Everyone else sees **View only**. Each switch explains its effect on screen before you change it.

### 16.2 Policies

The firm's AI policy: permitted uses, prohibited uses, retention, residency, approval rules and role requirements. Changes apply to new work and are recorded.

### 16.3 Compliance readiness

A control-by-control readiness view: implemented, verified, in progress or not applicable. Use it before a client security review.

### 16.4 Firm intake

The firm's intake settings and templates, including the fields new cases start with.

### 16.5 Audit and integrity

The audit trail: recent events, the hash chain, and a **Verify now** action. The chain proves that records have not been altered. Events record metadata and decisions, never privileged document text.

### 16.6 Evaluations

The firm's quality checks on model output. Use it to see pass rates and regressions after a model change.

### 16.7 People

The team directory: people, roles, who is walled from whom, invitations, and account state. Admins can:

- Change a role.
- Require or make optional two-step sign-in.
- Revoke an invitation link.
- Reset two-step sign-in.
- Deactivate a person.
- Email a password reset link.

To add someone new, use the invitation control where your site provides it, or ask your Nyaya Setu contact. The page says which applies.

### 16.8 Billing (admin only)

Plan, seats, AI spend and renewal. Use it to see how many seats are used and what the month costs.

### 16.9 Data (admin only)

Export, retention and deletion controls, including the firm's data exit options. Deletion is deliberate and confirmed, and recorded.

---

## 17. Operator areas

These areas are for the person who runs Nyaya Setu for the firm, not for lawyers.

### 17.1 Setup

`/setup` is the first-run screen. It creates the firm and its first administrator: firm name, your name, email and a strong password. It closes once a firm exists. After setup you are signed in as the firm's admin and land on **Admin > People**, ready to add the team.

The platform owner is a separate account that belongs to no firm. It is provisioned by your Nyaya Setu contact, and its home is `/platform`.

### 17.2 Platform

`/platform` is the platform owner's home. It shows firms, plans, seats, AI spend, activity and renewals over the last 30 days. From here you can **Onboard a firm** and open a firm's detail.

### 17.3 Firm onboarding

1. Open **Platform**.
2. Click **Onboard a firm**.
3. Enter the firm's name, plan, seats and administrator.
4. Create the firm. The administrator receives an invitation.
5. Open the firm to see its people, cases, documents, library counts and open invitations.
6. Use **Revoke** on an invitation, or raise seats under Subscription.

### 17.4 Console and security

`/console` lists firms for the operator. `/console/security` and `/platform/security` hold platform security settings. These screens are not part of the lawyer's workspace and should be restricted to the operator.

---

## 18. Mobile, add-ins and connectors

### 18.1 Phones and mobile apps

The same site works in a phone browser. The layout adapts, the sidebar becomes a sheet, and the calendar opens on **Agenda**. Your session and permissions are the same as on a desktop.

Notification and universal links use `/m/...` deep links. If the native app is installed, the phone opens the app. Otherwise the link redirects the browser to the right screen. Native Android and iOS shells live in `os-mobile`; menu, approvals and case screens open through the same links.

### 18.2 Word add-in

1. Install the add-in from **Settings > Word and Outlook**.
2. Pair it with the code shown.
3. In Word, open the Nyaya Setu pane.
4. Insert an approved clause, or save the current draft to a case.

### 18.3 Outlook add-in

1. Pair it in **Settings**.
2. In Outlook, open an email or thread.
3. Use the add-in to file the email and its attachments to a case, or to ask Nyaya Setu about it.

### 18.4 Claude Code, ChatGPT and Claude.ai

Create a token or connector in **Settings**. These tools then work with the same access, walls and audit trail as the web app. They can read and prepare work. Approvals and external sends stay in Nyaya Setu.

### 18.5 Browser

When switched on, Nyaya Setu can work in a real browser on court portals, agency sites and forms. Lawyers watch live and can take over. It stops for CAPTCHAs and logins, and before anything is submitted, paid, filed or sent.

---

## 19. Troubleshooting

| Symptom | Likely cause | What to do |
|---|---|---|
| The sign-in code does not arrive | Wrong address, spam filtering, or a mail delay | Check the address, wait 30 seconds, use **Send a new code**, check spam. Ask your admin to confirm your email. |
| "Too many attempts" | Repeated wrong codes or passwords | Wait for the cooldown, then try again. Use a recovery code if two-step is blocking you. |
| The document says **Waiting to be read** for minutes | The case has no running plan, so the indexing step has not run | Open **Plan** and approve the proposed plan. The indexing step runs first. |
| **Build the knowledge graph** is disabled | No document is **Ready** yet | Wait for indexing, then build. If the firm switched the graph off, the tab is hidden. |
| The calendar is empty | No hearings, deadlines, tasks or connected events | Add a hearing from **Calendar > Add hearing**, or connect Google or Outlook. |
| The cause list does not show my cases | Your name or court details are incomplete, or the court list has not loaded | Check **Settings > Identity and courts**, then confirm the entry on **Today**. |
| I cannot approve an item | It needs a different role, or conditions are unresolved | Read the approval's conditions. Ask the named role to approve, or resolve the issues first. |
| A plan step is **Blocked by policy** | Client policy, residency or a model restriction | Read the reason. Change the policy only if it is genuinely permitted, or remove the step and revise the plan. |
| My own events are missing | Calendar not fully connected, or the wrong calendar selected | Reconnect in **Settings > Mail and calendar**. Check **Mine** and the connected account. |
| A walled case is missing | You are screened from it | Contact the responsible partner or conflicts team. The access attempt is recorded. |
| Voice is unavailable | Voice is switched off, or no phone line is configured | Ask an admin about **Nyaya Setu voice**, or set up **Phone line** in Settings. |

---

## 20. Glossary

| Term | Meaning |
|---|---|
| **Approval** | A named lawyer's decision to allow an action: start a plan, send an email, finalise a work product. |
| **Case / Matter** | A legal engagement. The India site says case; the US site says matter. |
| **Cause list** | The court's daily list of cases and item numbers. India site only. |
| **Council** | The independent reviewer that re-reads high-severity issues. It disagrees openly; it does not average. |
| **Ethical wall** | A rule that hides a case from named people, enforced in the database and recorded in the audit trail. |
| **Execution policy** | What Nyaya Setu may do without asking on a case: permitted AI uses, residency and third-party models. |
| **Fingerprint** | The SHA-256 hash of a document, recorded when it is added. |
| **Knowledge graph** | A map of people, organisations, events, laws and claims in a case, with verified quotes. |
| **Matter** | See Case. |
| **Objective** | The outcome you give Nyaya Setu. It turns the objective into a proposed plan. |
| **Plan** | The ordered steps Nyaya Setu proposes for an objective. Nothing runs until a lawyer approves. |
| **Playbook** | The firm's standard positions and fallbacks for a type of agreement or dispute. |
| **Source** | A document, email or other item in the case record. Sources are hashed and treated as untrusted. |
| **Work product** | A document Nyaya Setu prepared: a memo, letter, petition, review grid or other deliverable. |

---

## 21. Appendix

### 21.1 Supported file types

PDF (including scans), Word (DOCX, DOC), RTF, ODT, plain text, Markdown, JSON, XML, HTML, email (EML, MSG), Excel (XLSX, XLSM, XLSB, XLS, ODS), CSV, TSV, PowerPoint (PPTX, ODP), and images (PNG, JPG, JPEG, GIF, BMP, TIF, TIFF, WEBP, HEIC, HEIF). Maximum 50 MB per file.

### 21.2 Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl K` / `Cmd K` | Open the Nyaya Setu command box |
| `Alt L` | Start voice, where enabled |
| `Ctrl Enter` / `Cmd Enter` | Fill the form from the intake paragraph; send in some composers |
| `Ctrl` and right arrow | Continue to the next new-case step |
| `j` / `k` | Move down or up in the Inbox |
| `e` | Archive the selected Inbox item |
| `#` | Reject the selected Inbox item |
| `Esc` | Close a dialog or sheet |

### 21.3 Feature switches

Some features are off until an admin turns them on under **Admin > Model governance**: email triage, calendar, daily brief and reminders, hearing notes, case closure, knowledge cards, Nyaya Setu voice, Nyaya Setu's browser and the knowledge graph. The India site always shows the court record, because case numbers and cause lists live there.

### 21.4 Screenshot list for onboarding

1. Sign in page.
2. Today, with the sidebar and filters.
3. New case, with the intake box and step rail.
4. Case cockpit, Overview.
5. Plan, proposed with the review bar.
6. Documents, with mixed statuses.
7. Graph, after a build.
8. Calendar, week view.
9. Approvals, with a pending email.
10. Library, Playbooks.
11. Work product, viewer with citations.
12. Admin, Model governance.

Capture each at 1440 px wide in light theme, with realistic demo data. Avoid showing real client names in any published guide.

---

*End of guide.*
