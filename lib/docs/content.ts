// Nyaya Setu user guide content.
//
// Source: Nyaya_Setu_User_Guide.docx (December 2026), edited for the web and
// checked against the running product. Only shipped behaviour is described.
// Video slots are part of the page model so tutorials can be added later
// without changing any layout.

export type DocVideo = {
  status: 'ready' | 'planned';
  src?: string;
  poster?: string;
  caption?: string;
};

export type DocLink = { label: string; href: string };

export type DocBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'steps'; items: string[] }
  | { type: 'list'; items: string[] }
  | { type: 'note'; title?: string; text: string }
  | { type: 'expected'; text: string }
  | { type: 'availability'; text: string }
  | { type: 'links'; title?: string; items: DocLink[] }
  | { type: 'table'; head: string[]; rows: string[][] };

export type DocPage = {
  slug: string;
  title: string;
  navLabel: string;
  group: GroupId;
  summary: string;
  video?: DocVideo;
  blocks: DocBlock[];
};

export type GroupId = 'start' | 'daily' | 'cases' | 'knowledge' | 'help';

export const GROUPS: { id: GroupId; title: string; description: string }[] = [
  { id: 'start', title: 'Start here', description: 'Sign in, learn the screen, and take the ten-minute path.' },
  { id: 'daily', title: 'Daily work', description: 'Today, the calendar, approvals, the inbox and cause lists.' },
  { id: 'cases', title: 'Cases', description: 'Open a case, then plan, read, review and draft inside it.' },
  { id: 'knowledge', title: 'Knowledge', description: 'The library, recordings and the material your firm reuses.' },
  { id: 'help', title: 'Settings and help', description: 'Your account, phone and add-ins, troubleshooting and terms.' },
];

const planned = (poster: string, caption: string): DocVideo => ({ status: 'planned', poster, caption });

export const DOCS: DocPage[] = [
  {
    slug: 'quick-start',
    title: 'Quick start: your first 10 minutes',
    navLabel: 'Quick start',
    group: 'start',
    summary: 'Go from signing in to your first cited answer. This is the shortest path through Nyaya Setu.',
    video: planned('/marketing/product/today.webp', 'A first look at Today, the screen you land on after signing in.'),
    blocks: [
      { type: 'p', text: 'You do not need to learn every screen before you start. Follow this path once and the shape of the product will make sense.' },
      { type: 'h2', text: 'The ten-minute path' },
      {
        type: 'steps',
        items: [
          'Sign in with the six-digit code sent to your work email.',
          'Look at **Today**. It shows what needs your attention right now.',
          'Open a case from the sidebar, or click **New case**.',
          'Open the **Documents** tab and upload the case papers.',
          'Open the **Plan** tab, describe the outcome you want, and click **Plan it**.',
          'Read the proposed steps, then click **Approve & start**. Nothing runs until you do.',
          'Open the **Nyaya Setu** tab and ask a question about the case. Every answer comes with citations.',
          'Check **Approvals** for any draft or email waiting for a decision.',
        ],
      },
      { type: 'note', title: 'The one rule to remember', text: 'Nyaya Setu prepares work. A lawyer approves anything that leaves the firm. The plan and every external action wait for you.' },
      { type: 'expected', text: 'You have a case with documents, an approved plan, and at least one cited answer you can open and check.' },
      { type: 'h2', text: 'If you only have five minutes' },
      { type: 'p', text: 'Sign in, open a case, upload one document, and ask one question on the **Nyaya Setu** tab. That is enough to see how evidence and citations work.' },
      {
        type: 'links',
        title: 'Next',
        items: [
          { label: 'Signing in', href: '/docs/signing-in' },
          { label: 'Opening a new case', href: '/docs/new-case' },
          { label: 'The plan', href: '/docs/plan' },
        ],
      },
    ],
  },
  {
    slug: 'signing-in',
    title: 'Signing in',
    navLabel: 'Signing in',
    group: 'start',
    summary: 'Use a six-digit email code or a password. Firms that require it add a second step from an authenticator app.',
    video: planned('/marketing/product/overview.webp', 'The signed-in workspace, where the guide opens after you sign in.'),
    blocks: [
      { type: 'p', text: 'Nyaya Setu signs you in with a six-digit code sent to your work email. A password works too, if your firm allows it.' },
      { type: 'h2', text: 'Sign in with an email code' },
      {
        type: 'steps',
        items: [
          'Open your firm\u2019s Nyaya Setu web address.',
          'Enter your work email.',
          'Click **Email me a code**.',
          'Open the email from Nyaya Setu and copy the six-digit code.',
          'Type the code in the **Code** field. You are signed in as soon as the sixth digit is entered, or click **Sign in**.',
          'If your firm uses two-step sign-in, complete the extra step below.',
        ],
      },
      { type: 'note', title: 'Codes expire', text: 'The email code is valid for 10 minutes. If it has expired, request a new one.' },
      { type: 'h2', text: 'Sign in with a password' },
      {
        type: 'steps',
        items: [
          'On the sign-in page, click **Sign in with password instead**.',
          'Enter your email and password.',
          'Click **Continue**.',
        ],
      },
      { type: 'p', text: 'To go back to email codes, click **Email me a code instead**.' },
      { type: 'h2', text: 'Two-step sign-in' },
      { type: 'p', text: 'If your firm requires two-step sign-in, you also enter a code from an authenticator app after your email code or password.' },
      {
        type: 'steps',
        items: [
          'Complete the email code or password step.',
          'On the **Two-step sign-in** screen, open your authenticator app.',
          'Find the six-digit code for Nyaya Setu and enter it.',
          'Submit the code.',
        ],
      },
      { type: 'h3', text: 'Set it up the first time' },
      {
        type: 'steps',
        items: [
          'When Nyaya Setu shows **Set up two-step sign-in**, click it.',
          'Scan the QR code with your authenticator app.',
          'Enter the code the app shows.',
          'Save your recovery codes somewhere safe, such as your firm\u2019s password manager. Each code works once.',
        ],
      },
      { type: 'h2', text: 'Sign out or change appearance' },
      {
        type: 'steps',
        items: [
          'Click your name at the bottom of the sidebar.',
          'Choose **Sign out**, **Settings**, **Recordings** or **Appearance**.',
          'Under **Appearance**, pick **Light**, **Dark** or **Match system**.',
        ],
      },
      { type: 'expected', text: 'The appearance changes straight away and is remembered on this browser.' },
      { type: 'h2', text: 'If you cannot sign in' },
      {
        type: 'list',
        items: [
          'Check that you are using your work email, not a personal address.',
          'Wait a minute and request a new code; older codes stop working.',
          'Check the spam or quarantine folder for the email from Nyaya Setu.',
          'If your firm requires two-step sign-in, check the clock on your phone; a wrong clock makes authenticator codes fail.',
          'If nothing works, contact your firm administrator. They can check your account without seeing your password.',
        ],
      },
    ],
  },
  {
    slug: 'finding-your-way',
    title: 'Finding your way around',
    navLabel: 'Finding your way around',
    group: 'start',
    summary: 'The sidebar, the command box and the few status marks worth knowing before you open a case.',
    video: planned('/marketing/product/overview.webp', 'The main workspace: sidebar, command box and the case list.'),
    blocks: [
      { type: 'p', text: 'The sidebar on the left is your main menu. The rest of the screen changes around it, so you always know where you are.' },
      { type: 'h2', text: 'The sidebar' },
      {
        type: 'list',
        items: [
          '**Ask Nyaya Setu** is the command box for questions, tasks and jumping between screens. Press **Ctrl K** or **Cmd K**.',
          'The **voice** button lets you talk to Nyaya Setu, if your firm has voice turned on.',
          '**Today**, **Inbox**, **Calendar**, **Cases**, **Approvals**, **Browser** and **Library**. Some items appear only if your firm uses that feature.',
          '**Your cases** lists the cases you can open, each with a status dot and any approvals waiting.',
          'Your **name and role** at the bottom opens the user menu, including Settings and Appearance.',
        ],
      },
      { type: 'h2', text: 'Use the command box' },
      {
        type: 'steps',
        items: [
          'Press **Ctrl K** or **Cmd K**, or click **Ask Nyaya Setu**.',
          'Type a question, a task, or the name of a screen.',
          'Pick a result, or press **Enter**.',
        ],
      },
      { type: 'p', text: 'Questions open a chat with Nyaya Setu. Tasks start a plan. Screen names take you straight there.' },
      { type: 'h2', text: 'Badges and dots' },
      {
        type: 'list',
        items: [
          'A number beside **Approvals** shows how many items are waiting for a decision.',
          'A dot beside a case means Nyaya Setu is working on it, needs you, or is waiting for a review.',
        ],
      },
      { type: 'h2', text: 'Make more room' },
      { type: 'p', text: 'Click the panel icon at the top of the sidebar to shrink it to a slim icon bar. Click the logo to expand it again. On a phone, open the sidebar from the menu button.' },
      { type: 'h2', text: 'Where this guide lives' },
      { type: 'p', text: 'The guide is at **/docs** on your firm\u2019s Nyaya Setu address. You can also open it from your name menu: choose **User guide**. It opens only after you sign in, so it stays with your workspace. Use the browser back button to return to the app, or the **Back to Nyaya Setu** button at the top of every guide page.' },
      { type: 'note', title: 'A feature is missing', text: 'Some screens appear only when your firm turns them on. If a feature described here is not in your sidebar, ask your firm administrator whether it is enabled for your role.' },
    ],
  },
  {
    slug: 'today',
    title: 'Today',
    navLabel: 'Today',
    group: 'daily',
    summary: 'The first screen after sign in. Start here to see decisions, dates and work that needs you.',
    video: planned('/marketing/product/today.webp', 'Today, with filters, tasks and the cases that need attention.'),
    blocks: [
      { type: 'p', text: 'Today answers one question: what needs me now? It brings together approvals, tasks, upcoming dates and cases with activity.' },
      { type: 'h2', text: 'What you will find on Today' },
      {
        type: 'list',
        items: [
          'Decisions and approvals waiting for you or your role.',
          'Tasks that are due, overdue or newly assigned.',
          'Upcoming hearings, filing dates and other deadlines.',
          'Cases where Nyaya Setu has finished something or needs a review.',
          'Recent changes across the cases you can see.',
        ],
      },
      { type: 'h2', text: 'Use the filters' },
      { type: 'p', text: 'Use **Everything**, **Decisions**, **Approvals**, **In progress** and **Due in 21 days** at the top of the page to narrow the list. The filter only changes what Today shows; it does not change the underlying work.' },
      { type: 'h2', text: 'Add a task' },
      {
        type: 'steps',
        items: [
          'In **Tasks**, click **Add task**.',
          'Type the task.',
          'Set a due date if you need one.',
          'Click **Add**.',
        ],
      },
      { type: 'expected', text: 'The task appears on Today and, where relevant, on the case it belongs to.' },
      { type: 'h2', text: 'If Today looks out of date' },
      { type: 'p', text: 'Today reads live data. If a change made in another tab is not visible, refresh the page. If a case is missing entirely, check that you still have access to it; ethical walls and role changes take effect immediately.' },
    ],
  },
  {
    slug: 'calendar',
    title: 'Calendar',
    navLabel: 'Calendar',
    group: 'daily',
    summary: 'Hearings, filing deadlines, tasks and your own connected calendar in one place.',
    video: planned('/marketing/product/today.webp', 'The calendar with hearings, deadlines and a connected calendar.'),
    blocks: [
      { type: 'p', text: 'The Calendar brings together hearings, filing deadlines, tasks and your own connected calendar, so a date is not hidden in a case you have not opened.' },
      { type: 'h2', text: 'Views and filters' },
      {
        type: 'steps',
        items: [
          '**Week** view is the default on a computer. **Agenda** is the default on a phone.',
          'Use the arrows to move between weeks, and **Today** to come back.',
          'Partners and administrators can switch between **Mine** and **Firm**. In **Firm** view, colleagues\u2019 personal events show only as busy.',
          'Turn on **Hearings only** to hide everything else.',
        ],
      },
      { type: 'h2', text: 'Add a hearing or date' },
      {
        type: 'steps',
        items: [
          'Click **Add hearing** at the top right.',
          'Choose the case.',
          'Choose the type: **Hearing**, **Filing deadline** or **Other date**.',
          'Set the date and time.',
          'Enter the court and the purpose, for example \u201cMention for interim stay\u201d.',
          'Click **Add**.',
        ],
      },
      { type: 'expected', text: 'The date appears on the calendar and on the case it belongs to.' },
      { type: 'h2', text: 'Move or check an item' },
      {
        type: 'steps',
        items: [
          'Click an item to see its details.',
          'Drag it to a new day or time to reschedule. A message confirms the move.',
          'If two items clash, the clash is listed above the calendar with the reason.',
        ],
      },
      { type: 'h2', text: 'Connect Google or Outlook' },
      {
        type: 'steps',
        items: [
          'Click **Connect Google or Outlook**, or go to **Settings > Mail and calendar**.',
          'Choose **Google** or **Microsoft** and sign in.',
          'Allow read access. Choose whether Nyaya Setu may add events when you click **Add to my calendar**.',
          'Return to the Calendar.',
        ],
      },
      { type: 'p', text: 'Your own events now appear alongside hearings and deadlines. If the connection breaks, you will see **Connect** again.' },
      { type: 'note', title: 'The calendar is empty', text: 'An empty calendar usually means there are no hearings, deadlines, tasks or connected events yet. Add a date, or connect your calendar. A case target date is not a hearing and does not appear here.' },
    ],
  },
  {
    slug: 'approvals',
    title: 'Approvals',
    navLabel: 'Approvals',
    group: 'daily',
    summary: 'The firm\u2019s control point. Nothing leaves the firm without an approval.',
    video: planned('/marketing/product/review.webp', 'An approval waiting for a decision, with its summary and conditions.'),
    blocks: [
      { type: 'p', text: 'Approvals is where the firm keeps control. Emails, external work and anything policy marks as sensitive wait here until the right person decides.' },
      { type: 'h2', text: 'What appears here' },
      {
        type: 'list',
        items: [
          'Emails drafted for clients or other people outside the firm.',
          'Work products that need a lawyer\u2019s sign-off.',
          'Any action that firm policy says needs a particular role or a partner.',
          'Proposed changes to dates, tasks or records, under the **Proposals** link.',
        ],
      },
      { type: 'p', text: 'Use **All**, **Pending** and **Decided** to separate open items from history.' },
      { type: 'h2', text: 'Review and decide' },
      {
        type: 'steps',
        items: [
          'Open **Approvals**, or click a card on **Today**.',
          'Read the summary: what will happen, to whom, on which case, and how risky it is.',
          'Open the full item. For an email, check the recipients and the exact text. For a document, read it and its citations.',
          'Check any conditions shown. An approval can be held up by unresolved issues, missing verified sources, or a role requirement.',
          'Make your decision using the actions on the item.',
        ],
      },
      { type: 'h2', text: 'Who can approve' },
      { type: 'p', text: 'Each approval says which role it needs: partner, associate or administrator. If it is not yours to approve, the screen tells you, and the item stays with the right person.' },
      { type: 'note', title: 'An approval is held up', text: 'Read the reason on the item. Resolve the linked issue or add the missing verified source, then return to the approval. Do not work around the condition by sending outside the product.' },
      { type: 'h2', text: 'Approvals and the audit record' },
      { type: 'p', text: 'Approving or declining is recorded with your name and the time. That record is part of the case history and is visible to the people who can see the case.' },
    ],
  },
  {
    slug: 'inbox',
    title: 'Inbox and email sorting',
    navLabel: 'Inbox',
    group: 'daily',
    summary: 'Connect your mailbox, sort new mail, and link messages to the right case. Replies still go through Approvals.',
    video: planned('/marketing/product/documents.webp', 'Inbox and a message linked to a case.'),
    blocks: [
      { type: 'availability', text: 'This section applies only if your firm has email triage turned on. Otherwise you will not see Inbox.' },
      { type: 'p', text: 'Inbox reads your connected mailbox, groups new mail, and helps you put a message on the right case without retyping it.' },
      { type: 'h2', text: 'Connect your mailbox' },
      {
        type: 'steps',
        items: [
          'Open **Inbox**.',
          'Click **Connect your mailbox**.',
          'Choose **Google** or **Microsoft** and sign in.',
          'Allow the requested access.',
        ],
      },
      { type: 'p', text: 'Nyaya Setu sorts your mail and can draft replies. It never sends anything without approval.' },
      { type: 'h2', text: 'Work through your mail' },
      {
        type: 'steps',
        items: [
          'Open **Inbox**. New mail is grouped into leads, case mail and quarantine.',
          'Open an item to read the thread.',
          'Link it to an existing case, or create a new case from it.',
          'Use the draft reply if it helps. The draft goes through **Approvals** before it is sent.',
        ],
      },
      { type: 'note', title: 'A reply is not sent yet', text: 'A drafted reply stays in Approvals until a person approves it. If you cannot find it, open **Approvals** and look under **Pending**.' },
      { type: 'h2', text: 'If you do not see Inbox' },
      { type: 'p', text: 'Email triage is switched on per firm. Ask your firm administrator whether it is enabled for your role.' },
    ],
  },
  {
    slug: 'cause-lists',
    title: 'Cause lists and hearing updates',
    navLabel: 'Cause lists and hearing updates',
    group: 'daily',
    summary: 'India only. Confirm a cause-list match, then record what the court actually ordered.',
    video: planned('/marketing/product/today.webp', 'A cause-list card on Today asking whether the entry is yours.'),
    blocks: [
      { type: 'p', text: 'On the India site, Nyaya Setu reads the Telangana and Andhra Pradesh High Court cause lists every evening and morning. When it finds a name that looks like yours, **Today** shows **Is this you?** or a **Cause list** card.' },
      { type: 'h2', text: 'Confirm a cause-list entry' },
      {
        type: 'steps',
        items: [
          'Open the card and compare the court, hall, item number and parties.',
          'Use the options on the card to confirm that the entry is yours, or to reject the match.',
          'If it is yours, open the linked case and check that the hearing details match.',
        ],
      },
      { type: 'note', title: 'Why confirm at all', text: 'A cause list can contain a name that looks like yours but belongs to someone else. A person confirms the match before it changes a case.' },
      { type: 'h2', text: 'Record what happened at a hearing' },
      {
        type: 'steps',
        items: [
          'Open the case and go to **Court and tasks**, or tap the hearing update link in a notification.',
          'Under **What happened today**, choose the outcomes that apply.',
          'Enter the **Next date**, or choose **Not given yet**.',
          'Add **Notes from court**, or click **Dictate** and speak.',
          'Add any next steps.',
          'Click **Save**.',
        ],
      },
      { type: 'expected', text: 'The hearing is recorded, the next date is added where you gave one, and the case timeline is updated.' },
      { type: 'p', text: 'Write only what the court actually ordered. Your note is stored with the hearing and is visible to the case team.' },
    ],
  },
  {
    slug: 'cases',
    title: 'Cases',
    navLabel: 'Cases',
    group: 'cases',
    summary: 'Find a case, read its status at a glance, or archive one that is finished.',
    video: planned('/marketing/product/overview.webp', 'The case list, with search, filters and the status of each case.'),
    blocks: [
      { type: 'p', text: '**Cases** lists every case you are allowed to see. Each case is private to its team, and ethical walls keep screened people out.' },
      { type: 'h2', text: 'Find a case' },
      {
        type: 'steps',
        items: [
          'Click **Cases** in the sidebar.',
          'Type in the search box. It searches case names, clients and file numbers.',
          'Use the filters: **All**, **Needs you**, **Nyaya Setu working** and **Archived**.',
          'Click a case to open it.',
        ],
      },
      { type: 'h2', text: 'Read a case row' },
      { type: 'p', text: 'Each row shows the case name, client, court, file number, responsible partner, status, and anything waiting for you.' },
      { type: 'h2', text: 'Archive a case' },
      {
        type: 'steps',
        items: [
          'Open the case.',
          'Use the case menu in the header and choose the archive action.',
          'Confirm.',
        ],
      },
      { type: 'expected', text: 'The case leaves the active list. You can still find it with the **Archived** filter.' },
      { type: 'note', title: 'A case is missing', text: 'If a case you expect to see is not listed, your role or an ethical wall may keep you out. Ask your firm administrator; do not ask a colleague to share the contents outside Nyaya Setu.' },
      { type: 'links', title: 'Next', items: [{ label: 'Opening a new case', href: '/docs/new-case' }, { label: 'Inside a case', href: '/docs/inside-a-case' }] },
    ],
  },
  {
    slug: 'new-case',
    title: 'Opening a new case',
    navLabel: 'Opening a new case',
    group: 'cases',
    summary: 'Describe the case in your own words and let Nyaya Setu fill the form, or walk through the steps yourself.',
    video: {
      status: 'ready',
      src: '/marketing/product/intake.mp4',
      poster: '/marketing/product/intake-poster.jpg',
      caption: 'Product preview: the intake box filling a new case form. The steps below are the full walkthrough.',
    },
    blocks: [
      { type: 'p', text: 'Partners, associates and administrators can open new cases. There are two ways to do it, and both end on the same review screen.' },
      { type: 'h2', text: 'Before you start' },
      {
        type: 'list',
        items: [
          'The client\u2019s name, and the other side if you know it.',
          'The court, tribunal or forum.',
          'What happened, and what you want the court or the other side to do.',
          'Any dates that matter, especially a limitation date or a hearing already listed.',
        ],
      },
      { type: 'h2', text: 'The fast way: describe it in your own words' },
      {
        type: 'steps',
        items: [
          'On **Cases**, click **New case**.',
          'In **Tell Nyaya Setu about it**, type or dictate a few sentences: the client, the other side, the court, what happened, what you want, and any dates.',
          'Click **Fill the form**, or press **Ctrl Enter** / **Cmd Enter**.',
          'Check the fields Nyaya Setu filled. They are marked **From intake**.',
          'Fill in anything under **Still needed**. Click **Go to it** to jump to that item.',
          'Continue through the steps, review, and open the case.',
        ],
      },
      { type: 'expected', text: 'The form is filled from your description, with the gaps clearly marked. Nothing is created until you finish the review.' },
      { type: 'note', title: 'Review every filled field', text: 'Extraction is a starting point, not a legal decision. Check the parties, the court and every date before you open the case.' },
      { type: 'h2', text: 'The step-by-step way' },
      { type: 'p', text: 'If you prefer to type the details yourself, use the form steps directly. Click **Continue** after each step, or **Back** to return without losing anything. At the end, review the summary and open the case.' },
      { type: 'h2', text: 'If Fill the form leaves gaps' },
      { type: 'p', text: 'Fields under **Still needed** are the ones Nyaya Setu could not infer from your description. Click **Go to it** to jump to the field, fill it in, and continue. You do not need to rewrite the paragraph.' },
      { type: 'links', title: 'Next', items: [{ label: 'Inside a case', href: '/docs/inside-a-case' }, { label: 'Documents', href: '/docs/documents' }] },
    ],
  },
  {
    slug: 'inside-a-case',
    title: 'Inside a case',
    navLabel: 'Inside a case',
    group: 'cases',
    summary: 'The case header, the tabs across the top, and the four places to start: Overview, Journey, Court and tasks, and Notes.',
    video: planned('/marketing/product/overview.webp', 'The top of a case, with its header and tabs.'),
    blocks: [
      { type: 'p', text: 'A case opens on **Overview**. The header stays with you: case name, client, file number, court, status, responsible partner, data location and confidentiality level. If Nyaya Setu is working, you also see **Pause** and **Resume**.' },
      { type: 'h2', text: 'The tabs' },
      { type: 'p', text: 'The tabs across the case are **Overview**, **Journey**, **Court and tasks**, **Notes**, **Plan**, **Issues**, **Documents**, **Graph**, **Review grid**, **Work product**, **Nyaya Setu**, **Browser** and **Activity**. Some may be hidden if your firm does not use that feature.' },
      { type: 'h2', text: 'Overview' },
      { type: 'p', text: 'The front page of the case. It answers \u201cwhere does this stand?\u201d at a glance: the plan\u2019s progress, approvals waiting, upcoming dates, open issues, what has changed, and recent activity.' },
      { type: 'h2', text: 'Journey' },
      { type: 'p', text: 'A timeline of the case: hearings, outcomes, filings and pinned notes. Click **Add event** to add a milestone. Nyaya Setu may suggest events; use **Add it** to accept, or dismiss a suggestion you do not want.' },
      { type: 'h2', text: 'Court and tasks' },
      { type: 'p', text: 'The court record for the case, always available on the India site.' },
      {
        type: 'steps',
        items: [
          'Review **Hearings and dates**. Each shows whether it is confirmed or **Not in the latest cause list**.',
          'Click **Confirm** when the court listing matches.',
          'Use **Add date** for a hearing, filing deadline or other date.',
          'Use **Bundle** to prepare and track the document bundle.',
          'Type or dictate **Hearing notes**. Nyaya Setu suggests updates, dates and tasks; click **Add** to accept.',
        ],
      },
      { type: 'h2', text: 'Notes' },
      { type: 'p', text: 'A shared notebook for the case team. Click **New note**, choose a type such as **Research idea** or **Hearing note**, or write a rich note with images and files, then save. Pin a note to the Journey if it belongs on the timeline. Only the case team can see notes.' },
      { type: 'links', title: 'Go deeper', items: [{ label: 'The plan', href: '/docs/plan' }, { label: 'Issues', href: '/docs/issues' }, { label: 'Documents', href: '/docs/documents' }, { label: 'Graph', href: '/docs/graph' }, { label: 'Review grid', href: '/docs/review-grid' }, { label: 'Work product', href: '/docs/work-product' }, { label: 'Ask Nyaya Setu', href: '/docs/ask' }] },
    ],
  },
  {
    slug: 'plan',
    title: 'The plan',
    navLabel: 'The plan',
    group: 'cases',
    summary: 'The heart of the case. Nyaya Setu proposes the steps; you decide what runs.',
    video: planned('/marketing/product/overview.webp', 'A proposed plan with its steps, risks and the Approve & start action.'),
    blocks: [
      { type: 'p', text: 'The plan is the heart of the case. You give Nyaya Setu an objective. It proposes the steps. Nothing runs until you approve it.' },
      { type: 'h2', text: 'Create a plan' },
      {
        type: 'steps',
        items: [
          'Open the **Plan** tab.',
          'In **Give Nyaya Setu the objective**, describe the outcome you want.',
          'Click **Plan it**.',
          'Wait a few seconds while the plan is prepared.',
        ],
      },
      { type: 'h2', text: 'Review and approve' },
      {
        type: 'steps',
        items: [
          'Read the banner: \u201cNothing runs until you approve it.\u201d',
          'Click **Review plan** to see each step, its risk level and its policy check.',
          'Switch off any steps you do not want right now.',
          'Click **Approve & start**, or **Revise** to ask for changes, or **Cancel** to stop.',
        ],
      },
      { type: 'expected', text: 'The approved steps begin in order. The first step for a new case is usually reading its source documents, so the rest of the case can cite them.' },
      { type: 'note', title: 'A proposed plan is not running', text: 'If a document sits at **Waiting to be read**, check the Plan tab. A plan that has not been approved has not started its first step. Open the plan and click **Approve & start**.' },
      { type: 'h2', text: 'Pause, resume and blocked steps' },
      { type: 'p', text: '**Pause** stops new steps after the current one finishes. **Resume** carries on. If a step is blocked, read the reason, then adjust the policy (only if it is genuinely allowed) or remove the step and resume.' },
      { type: 'h2', text: 'Earlier plans and update runs' },
      { type: 'p', text: 'Open **Earlier plans & update runs** to see past objectives and results. This is the record of what was asked and what ran; it does not remove the work already done.' },
    ],
  },
  {
    slug: 'issues',
    title: 'Issues',
    navLabel: 'Issues',
    group: 'cases',
    summary: 'Everything that needs a lawyer\u2019s judgment: gaps, inconsistencies, consent questions and findings.',
    video: {
      status: 'ready',
      src: '/marketing/product/issue-review.mp4',
      poster: '/marketing/product/issue-review-poster.jpg',
      caption: 'Product preview: opening an issue, reading its evidence and recording a decision.',
    },
    blocks: [
      { type: 'p', text: 'Issues is how Nyaya Setu asks you to decide. It never treats a weakly supported point as settled.' },
      { type: 'h2', text: 'Open an issue' },
      {
        type: 'steps',
        items: [
          'Open the **Issues** tab.',
          'Filter by **Needs judgment**, **Changed** or **Clear**, or group by counterparty, document or clause.',
          'Click an issue to open it.',
          'Read the evidence and the independent check.',
          'Choose **Resolve**, **Needs judgment** or **Clear**.',
        ],
      },
      { type: 'h2', text: 'See the surrounding text' },
      { type: 'p', text: 'Use **Show in register** to see the clause or row the issue came from. Read the surrounding text before you decide; the issue is a pointer, not a replacement for the document.' },
      { type: 'note', title: 'What the choices mean', text: '**Resolve** records that the point has been dealt with. **Needs judgment** keeps it open for a lawyer\u2019s decision. **Clear** accepts that it is not a problem. The case history records who decided and when.' },
      { type: 'expected', text: 'The issue leaves the open list, and the decision is visible to the case team.' },
    ],
  },
  {
    slug: 'documents',
    title: 'Documents',
    navLabel: 'Documents',
    group: 'cases',
    summary: 'Upload the case papers, read the original beside the text Nyaya Setu reads, and correct it when needed.',
    video: planned('/marketing/product/documents.webp', 'A document open with the original on the left and the extracted text on the right.'),
    blocks: [
      { type: 'p', text: 'Documents is the case file. Every answer, issue and draft points back to the documents stored here.' },
      { type: 'h2', text: 'Upload documents' },
      {
        type: 'steps',
        items: [
          'Open **Documents**.',
          'Drag files onto the page, or click **Upload** or **Choose files**.',
          'Choose a folder, or upload to the current one.',
        ],
      },
      { type: 'expected', text: 'Each file appears with a status. When it is **Ready**, Nyaya Setu can read and cite it.' },
      { type: 'h2', text: 'What the statuses mean' },
      {
        type: 'table',
        head: ['Status', 'What it means'],
        rows: [
          ['Queued', 'The file is waiting for its turn to be read.'],
          ['Waiting to be read', 'The file has been uploaded but the case plan has not started its reading step.'],
          ['Ready', 'The file has been read and can be cited.'],
        ],
      },
      { type: 'h2', text: 'Open a document' },
      {
        type: 'steps',
        items: [
          'See the original on the left and the text Nyaya Setu reads on the right.',
          '**Text** shows exactly what was read, with section references.',
          '**Edit** lets you correct the text. Saving creates a new version; the old one is kept.',
          'Download the original file with the download button.',
        ],
      },
      { type: 'p', text: '**Delete document** removes it. Only the uploader, a partner or an administrator can delete.' },
      { type: 'note', title: 'Digital fingerprints', text: 'Every document gets a unique digital fingerprint when it is added. That is how Nyaya Setu proves the file has not changed since it was read.' },
      { type: 'h2', text: 'If a document is stuck at Waiting to be read' },
      {
        type: 'steps',
        items: [
          'Open the **Plan** tab.',
          'Read the proposed plan and click **Approve & start**.',
          'Return to **Documents** and check the status again.',
        ],
      },
      { type: 'p', text: 'The first step of a new case reads its sources. Until that plan is approved, the file cannot move forward. If the plan is already approved and the file still has not moved, refresh the page and check again; if it remains stuck, contact your firm administrator.' },
    ],
  },
  {
    slug: 'graph',
    title: 'Graph',
    navLabel: 'Graph',
    group: 'cases',
    summary: 'The case as a network: documents, people, events and the findings that connect them.',
    video: planned('/marketing/product/issues.webp', 'The knowledge graph, with a selected node and its evidence.'),
    blocks: [
      { type: 'p', text: 'The Graph tab turns the case into a network. Documents sit alongside the people, events and laws they mention, and every quote opens its source.' },
      { type: 'h2', text: 'What the graph shows' },
      {
        type: 'list',
        items: [
          'Documents, people and organisations, and the events that connect them.',
          'Findings such as **Contradiction**, **Bridge**, **Gap in the record**, **Pattern**, **Timeline** and **Other side\u2019s view**.',
          'The connections between them, so you can see how a fact in one document relates to another.',
        ],
      },
      { type: 'h2', text: 'Build the graph' },
      {
        type: 'steps',
        items: [
          'Upload the case documents and make sure they reach **Ready** on the **Documents** tab.',
          'Open the **Graph** tab.',
          'Click **Build the knowledge graph**.',
          'Wait for the build to finish, then select a node to read it.',
        ],
      },
      { type: 'expected', text: 'The graph draws the indexed documents and their connections. Every quote in a node opens the source passage.' },
      { type: 'note', title: 'The graph is empty', text: 'A case with no indexed sources has nothing to draw. Upload and approve the documents first, then build the graph. If the graph is out of date after new documents are added, use the refresh action on the tab.' },
      { type: 'h2', text: 'Read a node' },
      { type: 'p', text: 'Select a node to see its details, the documents that mention it and the findings around it. Use **View in graph** from an answer in **Ask Nyaya Setu** to jump straight to the related people and events.' },
    ],
  },
  {
    slug: 'review-grid',
    title: 'Review grid',
    navLabel: 'Review grid',
    group: 'cases',
    summary: 'Ask every document the same questions and compare the answers side by side, with a quote behind each one.',
    video: planned('/marketing/product/review.webp', 'A review grid with documents down the side and questions across the top.'),
    blocks: [
      { type: 'p', text: 'A review grid puts documents down the side and your questions across the top. Every answer is tied to a quote you can open and check.' },
      { type: 'h2', text: 'Create a grid' },
      {
        type: 'steps',
        items: [
          'Open the **Review grid** tab.',
          'Click **New review grid**, or **New grid** if a grid already exists.',
          'Choose the documents to review and the questions to ask.',
          'Start the review and wait for Nyaya Setu to fill the grid.',
        ],
      },
      { type: 'h2', text: 'Read the grid' },
      { type: 'p', text: 'Each cell is an answer for one document and one question. Click an answer to open its passage. A verified mark means the quote was found verbatim in the stored document; **Not verified** means you should check it before relying on it.' },
      { type: 'h2', text: 'Work with the results' },
      {
        type: 'list',
        items: [
          'Use the filters to find a document or a question.',
          'Open the grid as a document when you need a formal record of the review.',
          'Export the grid as a CSV file when you need to work with the table elsewhere.',
        ],
      },
      { type: 'note', title: 'A working aid, not a decision', text: 'A review grid helps a lawyer read consistently. It does not decide the case. Check the quote behind any answer you intend to rely on.' },
    ],
  },
  {
    slug: 'work-product',
    title: 'Work product',
    navLabel: 'Work product',
    group: 'cases',
    summary: 'Everything Nyaya Setu has drafted for the case: memos, letters, petitions and review grids.',
    video: planned('/marketing/product/work-doc.webp', 'A work product open with citations, versions and export options.'),
    blocks: [
      { type: 'p', text: 'Work product is everything Nyaya Setu has drafted for the case. Drafts stay labelled as Nyaya Setu-prepared until a lawyer approves them.' },
      { type: 'h2', text: 'Find a document' },
      {
        type: 'steps',
        items: [
          'Open the **Work product** tab.',
          'Search by title or case, and filter by case, type and status.',
          'Tick **Show earlier versions** to include older drafts.',
          'Click a row to open it.',
        ],
      },
      { type: 'h2', text: 'What the side panel shows' },
      {
        type: 'list',
        items: [
          'How many citations link back to their sources.',
          'Approval status and who approved it.',
          'The document\u2019s fingerprint and version history.',
          'Export options.',
        ],
      },
      { type: 'h2', text: 'Export' },
      { type: 'p', text: 'Click the export button and choose **PDF**, **Word**, briefing deck, workbook, **CSV** or Markdown, where available. The file matches the version you are reading, and the export is recorded.' },
      { type: 'h2', text: 'Approve' },
      { type: 'p', text: 'If a document needs sign-off, use the approval action. It appears in **Approvals**, and once approved it is marked final under the approver\u2019s name.' },
      { type: 'note', title: 'Drafts are not final', text: 'A draft can be useful before it is approved, but do not send it outside the firm until the approval is complete. The label tells you which state it is in.' },
    ],
  },
  {
    slug: 'ask',
    title: 'Ask Nyaya Setu about the case',
    navLabel: 'Ask Nyaya Setu',
    group: 'cases',
    summary: 'Ask anything about this case. Answers use the case documents and include citations you can open.',
    video: planned('/marketing/product/review.webp', 'An answer with a citation open beside it.'),
    blocks: [
      { type: 'p', text: 'The **Nyaya Setu** tab is the conversation about this case. It uses the case\u2019s documents, and every answer comes with citations.' },
      { type: 'h2', text: 'Ask a question' },
      {
        type: 'steps',
        items: [
          'Open the **Nyaya Setu** tab.',
          'Type a question, for example \u201cWhat is the deadline to file the stay application?\u201d',
          'Press **Enter**.',
          'Read the answer, then open a citation to check the passage it relies on.',
          'Use **Follow up** to continue the conversation.',
        ],
      },
      { type: 'h2', text: 'Read a citation' },
      {
        type: 'steps',
        items: [
          'Click a citation to open the exact passage in the source document.',
          'Use **View in graph** to see the related people and events.',
          'Close the passage to return to the answer.',
        ],
      },
      { type: 'note', title: 'Answers stay inside the case', text: 'The case chat uses the documents in this case. It does not answer from the open web or from another case you cannot see.' },
      { type: 'p', text: 'If an answer is not supported by a citation, treat it as a question to investigate, not as a finding. Ask a narrower follow-up or open the document directly.' },
    ],
  },
  {
    slug: 'library',
    title: 'Library',
    navLabel: 'Library',
    group: 'knowledge',
    summary: 'Everything your firm knows, ready to reuse: playbooks, clauses, templates, firm memory and search.',
    video: planned('/marketing/product/issue-playbook.webp', 'A playbook with its positions and guidance.'),
    blocks: [
      { type: 'p', text: 'The Library is everything your firm knows, ready to reuse on any case. It is shared knowledge, not case material.' },
      { type: 'h2', text: 'Playbooks' },
      { type: 'p', text: 'Your firm\u2019s standard positions for a type of agreement or dispute.' },
      {
        type: 'steps',
        items: [
          'Open **Library > Playbooks**.',
          'Click **Import from a document**, or open an existing playbook.',
          'Drop in a Word, PDF or text file.',
          'Review every position Nyaya Setu found. Edit the text, guidance and fallbacks.',
          'Click **Save**.',
        ],
      },
      { type: 'note', title: 'Nothing is saved unreviewed', text: 'A playbook is not saved until you have reviewed it. Saved playbooks can be used in review grids and plans.' },
      { type: 'h2', text: 'Clauses' },
      { type: 'p', text: 'Approved clause language with fallbacks. Search or browse, open a clause to see its **Text**, **Guidance** and **Fallbacks**, and use **Copy** or insert it from the Word add-in. Knowledge lawyers can **Approve** a clause or **Withdraw approval**. Clauses not yet approved are marked **Pending approval**.' },
      { type: 'h2', text: 'Templates and precedents' },
      { type: 'p', text: 'Reusable documents you can read, download, or use as the starting point for new work.' },
      { type: 'h2', text: 'Firm memory' },
      { type: 'p', text: 'Your firm\u2019s lasting knowledge: who knows what, standard positions, recurring facts and lessons learned. Nyaya Setu can use it across cases, always respecting ethical walls and permissions.' },
      { type: 'h2', text: 'Search' },
      { type: 'p', text: 'One search across playbooks, clauses, templates, firm memory and the case documents you can see. Cases you are walled from never appear.' },
    ],
  },
  {
    slug: 'recordings',
    title: 'Recordings',
    navLabel: 'Recordings',
    group: 'knowledge',
    summary: 'Record a client call, an internal discussion or a note to yourself, then read the transcript and summary.',
    video: planned('/marketing/product/crop-readings.webp', 'A recording with its transcript and summary.'),
    blocks: [
      { type: 'p', text: 'Record client calls, internal discussions or your own notes, and Nyaya Setu turns them into transcripts and summaries.' },
      { type: 'h2', text: 'Start and stop' },
      {
        type: 'steps',
        items: [
          'Use the listen button in the workspace, or the conversation option on a case.',
          'Speak. The transcript builds as you go.',
          'When you stop, choose what to do with the recording. Anything you keep appears in **Recordings** with its transcript and summary.',
        ],
      },
      { type: 'note', title: 'Consent', text: 'Record only where you have the consent the law and your firm require. A recording is case material like any other document.' },
      { type: 'h2', text: 'Read a recording' },
      {
        type: 'steps',
        items: [
          'Open **Recordings** from the user menu.',
          'Choose a conversation.',
          'Read the transcript, with speaker labels, the **Summary** and suggested follow-ups.',
          'Check the gaps panel for anything that was missed.',
        ],
      },
      { type: 'p', text: 'Restore a discarded recording from **Recently discarded**. If Nyaya Setu could not read a recording, click **Try again**; nothing is lost.' },
    ],
  },
  {
    slug: 'settings',
    title: 'Settings',
    navLabel: 'Settings',
    group: 'help',
    summary: 'Your profile, appearance, two-step sign-in, mail and calendar, phone line and connected tools.',
    video: planned('/marketing/product/overview.webp', 'The Settings page and its sections.'),
    blocks: [
      { type: 'p', text: 'Open **Settings** from your name menu. Changes save immediately, and connecting or disconnecting an app never changes your case data.' },
      { type: 'h2', text: 'Sections you may see' },
      {
        type: 'list',
        items: [
          '**Profile**: your name, email and the details your firm keeps about you.',
          '**Identity and courts**: how cause lists print your name and numbers, and the courts you practise in.',
          '**Two-step sign-in**: a code from your phone after your password or email code.',
          '**Phone line**: call Nyaya Setu from your mobile, if your firm has it.',
          '**Mail and calendar**: connect your own mailbox and calendar.',
          '**Brief and reminders**: your morning and end-of-day brief, and reminders before hearings.',
          '**Connected apps**, **Claude Code**, **ChatGPT & Claude.ai**: the tools that can work with your cases.',
          '**Word & Outlook**: install the add-ins and pair them with a code.',
        ],
      },
      { type: 'h2', text: 'Change appearance' },
      {
        type: 'steps',
        items: [
          'Click your name at the bottom of the sidebar.',
          'Choose **Appearance**.',
          'Pick **Light**, **Dark** or **Match system**.',
        ],
      },
      { type: 'expected', text: 'The appearance changes straight away and is remembered on this browser.' },
      { type: 'h2', text: 'Mail and calendar' },
      { type: 'p', text: 'Open **Settings > Mail and calendar** to connect Google or Microsoft. Allow read access. Choose whether Nyaya Setu may add events when you click **Add to my calendar**. Disconnecting removes the connection, not the case data.' },
      { type: 'h2', text: 'Connected tools' },
      { type: 'p', text: 'You can connect tools such as Claude, ChatGPT and Claude Code so they can work with your cases. They get the same access, ethical walls and activity record as the web app. They can read and prepare work, but approvals and anything sent outside the firm always stay in Nyaya Setu. Remove access whenever you are done.' },
      { type: 'note', title: 'Role and permission changes', text: 'Settings controls your own account. If you need a different role, access to a case or a firm-wide option, ask your firm administrator.' },
    ],
  },
  {
    slug: 'tools',
    title: 'Phone, Office add-ins and other tools',
    navLabel: 'Phone and add-ins',
    group: 'help',
    summary: 'Use Nyaya Setu in your phone browser or apps, in Word, in Outlook, and from connected tools.',
    video: planned('/marketing/product/crop-audit.webp', 'The Word and Outlook add-in pairing screen.'),
    blocks: [
      { type: 'h2', text: 'On your phone' },
      { type: 'p', text: 'Nyaya Setu works in your phone\u2019s browser and in the Android and iOS apps. The layout adapts to the smaller screen, the sidebar opens from a menu button, and the calendar opens in **Agenda** view. Your access is exactly the same as on your computer, and links in notifications open the right screen directly.' },
      { type: 'h2', text: 'Word add-in' },
      {
        type: 'steps',
        items: [
          'Install it from **Settings > Word & Outlook**.',
          'Pair it using the code shown.',
          'In Word, open the Nyaya Setu panel.',
          'Insert an approved clause, or save your draft to a case.',
        ],
      },
      { type: 'h2', text: 'Outlook add-in' },
      {
        type: 'steps',
        items: [
          'Install and pair it in **Settings > Word & Outlook**.',
          'In Outlook, open an email.',
          'File the email and its attachments to a case, or ask Nyaya Setu about it.',
        ],
      },
      { type: 'h2', text: 'Claude, ChatGPT and Claude Code' },
      { type: 'p', text: 'You can connect these tools in Settings so they can work with your cases. They get the same access, ethical walls and activity record as the web app. They can read and prepare work, but approvals and anything sent outside the firm always stay in Nyaya Setu. Remove access whenever you are done.' },
      { type: 'note', title: 'Availability', text: 'Phone, add-ins and connected tools appear only when your firm has enabled them. If a section is missing from Settings, ask your firm administrator.' },
    ],
  },
  {
    slug: 'troubleshooting',
    title: 'Troubleshooting',
    navLabel: 'Troubleshooting',
    group: 'help',
    summary: 'The problems people meet most often, and the first thing to check in each one.',
    video: planned('/marketing/product/overview.webp', 'The workspace, with the Plan tab and the status areas used in these checks.'),
    blocks: [
      { type: 'h2', text: 'I cannot sign in' },
      {
        type: 'list',
        items: [
          'Use your work email, not a personal address.',
          'The email code expires after 10 minutes. Request a new one if it has expired.',
          'Check spam or quarantine for the message from Nyaya Setu.',
          'If your firm uses two-step sign-in, check your phone\u2019s clock; a wrong clock makes authenticator codes fail.',
          'If none of this works, ask your firm administrator to check your account.',
        ],
      },
      { type: 'h2', text: 'I cannot see a case' },
      { type: 'p', text: 'Cases are limited by role and ethical walls. If a case is missing, you may not have access to it. Ask your firm administrator; do not ask a colleague to send you the contents outside the product.' },
      { type: 'h2', text: 'A document is stuck at Waiting to be read' },
      {
        type: 'steps',
        items: [
          'Open the case\u2019s **Plan** tab.',
          'If the plan is proposed, click **Approve & start**.',
          'Return to **Documents** and check the status again.',
        ],
      },
      { type: 'p', text: 'A new case reads its source documents as the first plan step. Until that plan is approved, the document cannot move forward. If the plan is approved and the status still does not change, refresh the page and contact your firm administrator if it remains stuck.' },
      { type: 'h2', text: 'The calendar is empty' },
      { type: 'p', text: 'The calendar shows hearings, filing deadlines, tasks and connected events. If the firm has none yet, it will be empty. Add a hearing or date, or connect Google or Outlook in Settings. A case target date is not a hearing.' },
      { type: 'h2', text: 'The graph is empty' },
      { type: 'p', text: 'The graph needs indexed source documents. Upload the case papers, approve the plan so they are read, then open **Graph** and click **Build the knowledge graph**.' },
      { type: 'h2', text: 'Nyaya Setu is paused' },
      { type: 'p', text: 'Use **Resume** in the case header or on the plan. **Pause** stops new steps after the current one finishes; it does not delete the work already done.' },
      { type: 'h2', text: 'I need a different role' },
      { type: 'p', text: 'Roles are set by your firm. Ask your firm administrator for the role or access you need. A role change takes effect the next time your session refreshes.' },
      { type: 'note', title: 'Still stuck?', text: 'Contact your firm administrator. Tell them the case, the screen and what you expected to happen; do not send case documents in the message.' },
    ],
  },
  {
    slug: 'glossary',
    title: 'Glossary',
    navLabel: 'Glossary',
    group: 'help',
    summary: 'The words Nyaya Setu uses, in plain language.',
    blocks: [
      { type: 'h2', text: 'Case' },
      { type: 'p', text: 'A piece of legal work with its own team, documents, plan, issues and work product. Cases are private to their team and protected by ethical walls.' },
      { type: 'h2', text: 'Plan' },
      { type: 'p', text: 'The set of steps Nyaya Setu proposes for an objective. Nothing runs until a person approves it.' },
      { type: 'h2', text: 'Step' },
      { type: 'p', text: 'One unit of work in a plan, such as reading the source documents or preparing a draft.' },
      { type: 'h2', text: 'Approval' },
      { type: 'p', text: 'A decision by the right person that allows an external action, such as sending an email or finalising a document. Approvals are recorded.' },
      { type: 'h2', text: 'Issue' },
      { type: 'p', text: 'A point that needs a lawyer\u2019s judgment: a gap, an inconsistency, a consent question or a finding. Issues are not decided by Nyaya Setu.' },
      { type: 'h2', text: 'Citation' },
      { type: 'p', text: 'A link from an answer or draft back to the exact passage it relies on.' },
      { type: 'h2', text: 'Evidence' },
      { type: 'p', text: 'The passage, transcript line or authority behind a conclusion. An answer without evidence is a lead to check, not a finding.' },
      { type: 'h2', text: 'Playbook' },
      { type: 'p', text: 'Your firm\u2019s standard positions for a type of agreement or dispute, reviewed and saved in the Library.' },
      { type: 'h2', text: 'Clause' },
      { type: 'p', text: 'Approved clause language with guidance and fallbacks, kept in the Library.' },
      { type: 'h2', text: 'Work product' },
      { type: 'p', text: 'A document Nyaya Setu has drafted for a case, such as a memo, letter, petition or review grid. It stays labelled Nyaya Setu-prepared until a lawyer approves it.' },
      { type: 'h2', text: 'Cause list' },
      { type: 'p', text: 'The court\u2019s list of matters listed for a day. On the India site, Nyaya Setu reads the Telangana and Andhra Pradesh High Court lists and asks you to confirm a match.' },
      { type: 'h2', text: 'Ethical wall' },
      { type: 'p', text: 'A screen that keeps a person out of a case or its documents. Walls apply to search, chat and drafts as well as to the case list.' },
      { type: 'h2', text: 'Firm memory' },
      { type: 'p', text: 'Your firm\u2019s lasting knowledge: who knows what, standard positions, recurring facts and lessons learned, used across cases within permissions.' },
      { type: 'h2', text: 'Source' },
      { type: 'p', text: 'A document, transcript or other item that Nyaya Setu reads. A source must be read before it can be cited.' },
    ],
  },
];

export const DOC_BY_SLUG = new Map(DOCS.map((doc) => [doc.slug, doc]));

export const NAV: { group: (typeof GROUPS)[number]; items: DocPage[] }[] = GROUPS.map((group) => ({
  group,
  items: DOCS.filter((doc) => doc.group === group.id),
}));

/** Home first, then the guide in sidebar order. */
export const READING_ORDER: { slug: string; title: string }[] = [
  { slug: '', title: 'Welcome' },
  ...NAV.flatMap(({ items }) => items.map((doc) => ({ slug: doc.slug, title: doc.navLabel }))),
];

export function neighbours(slug: string) {
  const index = READING_ORDER.findIndex((item) => item.slug === slug);
  if (index < 0) return { prev: null, next: null };
  return {
    prev: index > 0 ? READING_ORDER[index - 1] : null,
    next: index < READING_ORDER.length - 1 ? READING_ORDER[index + 1] : null,
  };
}

export function readingMinutes(doc: DocPage) {
  const text = [doc.summary, ...doc.blocks.map((block) => {
    if ('text' in block && typeof block.text === 'string') return block.text;
    if ('items' in block) return block.items.map((item) => typeof item === 'string' ? item : item.label).join(' ');
    if ('rows' in block) return block.rows.flat().join(' ');
    return '';
  })].join(' ');
  return Math.max(2, Math.round(text.split(/\s+/).length / 210));
}
