/**
 * Onboarding guides for /onboarding and /onboarding/[role].
 *
 * Plain data so the copy can be edited without touching the pages. Every
 * function described here exists in the hub (altvivo-web / altvivo-core) or
 * in the spokes (XPRISM: lab/urls.py, aMaze); keep it in step when they change.
 */

export type AppTag = "AltVivo" | "XPRISM" | "aMaze";

export interface GuideSection {
  id: string;
  app: AppTag;
  title: string;
  intro: string;
  steps: [head: string, body: string][];
  tips?: string[];
}

export interface RoleGuide {
  slug: "student" | "faculty" | "researcher" | "institute";
  title: string;
  /** Shown on the role picker. */
  pick: string;
  who: string;
  summary: string;
  uses: { app: AppTag; why: string }[];
  setup: [head: string, body: string][];
  sections: GuideSection[];
  faq: [q: string, a: string][];
}

export const XPRISM_URL = "https://xprism.altvivo.bio";
export const AMAZE_URL = "https://amaze.altvivo.bio";

/** The steps every new account goes through, whatever the role. */
export const commonSetup = (days: number): [string, string][] => [
  ["Create your AltVivo account", `Open altvivo.bio and choose Start your free month, or Sign in → Create an account. You can also sign in with Google or ORCID. Pick the role that fits you: Student, Researcher / faculty, or Principal investigator.`],
  ["Use your institutional email", "Register with the address your college or lab knows you by. If your institution has an AltVivo licence for that email domain, you join it automatically and its licence covers you."],
  ["Verify your email", `Open the link we send you. Your ${days} days of full access to XPRISM and aMaze start at that moment: no card, no form, no waiting.`],
  ["Open your Workspace", "Workspace → Applications shows every application with a Launch button and your licence status. You sign in once at altvivo.bio and stay signed in across XPRISM and aMaze."],
  ["Accept the policies and the ethics agreement", "The first time you open XPRISM you accept the Privacy Policy and Terms, then the ethics agreement (the 3Rs, CCSEA and PCI guidelines, learning-only undertaking). You accept again only when a policy changes."],
  ["Secure your account", "Workspace → Security: turn on two-factor authentication with an authenticator app, save your recovery codes, and review the devices that are signed in."],
];

/** Which application each role mainly uses. */
export const moduleMatrix: { task: string; app: AppTag; roles: RoleGuide["slug"][] }[] = [
  { task: "Run virtual pharmacology practicals (44 experiments)", app: "XPRISM", roles: ["student", "faculty", "researcher"] },
  { task: "Do assignments, viva and exam-mode practicals", app: "XPRISM", roles: ["student"] },
  { task: "Create batches, assign, grade and export marks", app: "XPRISM", roles: ["faculty"] },
  { task: "Manage staff, experiments, branding and the audit log for a college", app: "XPRISM", roles: ["institute"] },
  { task: "Track rodent behaviour videos, heatmaps and zone measurements", app: "aMaze", roles: ["researcher", "faculty", "student"] },
  { task: "Plan studies: IAEC protocol, clinical-trial design, docking, assays", app: "XPRISM", roles: ["researcher", "faculty"] },
  { task: "Licences, GST invoices, proformas and renewals", app: "AltVivo", roles: ["institute", "researcher", "faculty"] },
  { task: "One sign-in for every app, and two-factor security", app: "AltVivo", roles: ["student", "faculty", "researcher", "institute"] },
];

export const roleGuides = (days: number): RoleGuide[] => [
  // ------------------------------------------------------------- student --
  {
    slug: "student",
    title: "Student onboarding",
    pick: "I am a student",
    who: "B.Pharm, M.Pharm, Pharm.D, MBBS and life-science students doing practicals, assignments or exam preparation.",
    summary: "You do your practicals in XPRISM: assigned experiments with automatic marking, unlimited practice on every enabled experiment, and exam-mode tests set by your faculty.",
    uses: [
      { app: "XPRISM", why: "Assignments, practice lab, viva, exam mode, marks and feedback" },
      { app: "AltVivo", why: "Your account, free month and security" },
      { app: "aMaze", why: "Optional: behaviour video analysis for a project or dissertation" },
    ],
    setup: [
      ["Register as a Student", "Create your AltVivo account with your college email and choose Student under I am a. Your own account only: never share a password with classmates."],
      ["Verify your email", `Your ${days}-day free month starts automatically, so you can practise even before your class is set up.`],
      ["Launch XPRISM from your Workspace", "Workspace → Applications → XPRISM → Launch. Accept the policies and the ethics agreement the first time."],
      ["Join your class", "In XPRISM choose Join a class and enter the class code your faculty shared. The batch and its assignments then appear under My assignments."],
      ["Got an XPRISM username from your teacher instead?", `If your faculty uploaded your class list, you received a username and a temporary password. Sign in at ${XPRISM_URL} with them and set your own password at first sign-in.`],
    ],
    sections: [
      {
        id: "assignments",
        app: "XPRISM",
        title: "Doing an assignment",
        intro: "Assigned experiments are listed under My assignments with their due date, attempts allowed and maximum marks.",
        steps: [
          ["Start", "Open My assignments and press Start. The experiment opens with an ASSIGNMENT bar under its title, so you always know you are working on marked work."],
          ["Do the practical", "Read the aim and procedure, set up the preparation, give the doses and record each response as you would at the bench."],
          ["Fill the observation sheet", "Enter your readings in the observation tables. XPRISM draws the graph (for example a dose-response curve) from them."],
          ["Answer the viva and the unknown", "Answer the viva questions, and for experiments with an unknown or a numeric answer (an unknown concentration, a pA2 value, an IC50) enter your result."],
          ["Submit to faculty", "Submit shows a checklist first: viva answered, answer entered, observations present. Fix anything missing, then submit."],
        ],
        tips: [
          "Automatic score = viva 40% + correct unknown or numeric answer 30% (where the experiment has one) + completed observation sheet 30%. It is provisional until your faculty grades it.",
          "Each student gets their own randomised unknowns, so copying a classmate's answer does not work.",
          "Submitting after the due date is allowed when attempts remain, but it is flagged as late.",
        ],
      },
      {
        id: "feedback-report",
        app: "XPRISM",
        title: "Your feedback report and marks",
        intro: "Straight after you submit you see what each part earned.",
        steps: [
          ["Read the report", "It shows the marks for the viva, the unknown and the observation sheet, the viva questions to revise, and how many attempts are left."],
          ["Try again if allowed", "If your faculty allowed more than one attempt, start again from My assignments. Your best attempt counts on the marks sheet."],
          ["Rate the experiment", "Give a rating from 1 to 5, say how hard it was and add a comment if you like. Faculty see ratings without your name."],
          ["Final marks", "When your faculty grades the submission, the final marks and their written feedback appear on the same assignment page."],
        ],
      },
      {
        id: "exam-mode",
        app: "XPRISM",
        title: "Exam mode",
        intro: "An assignment set in exam mode is a timed test of the practical.",
        steps: [
          ["The timer starts when you open it", "A countdown begins as soon as the experiment opens. It keeps running if you close the tab, so open it only when you are ready."],
          ["Aids are switched off", "Reference datasets, auto-run, complete-all and assistant buttons, skip waiting, answer Verify buttons and result summaries are hidden."],
          ["Viva marked only at the end", "Your viva answers are recorded but not marked until you submit, and the correct answers stay hidden afterwards."],
          ["Auto-submit at zero", "If time runs out, the attempt is submitted automatically with whatever you have entered."],
        ],
      },
      {
        id: "practice",
        app: "XPRISM",
        title: "Practice lab",
        intro: "Every experiment your college has switched on is open for practice, as often as you like.",
        steps: [
          ["Open Practice lab", "Browse the experiments by area: routes of administration, isolated tissue and organ bath, bioassays and pA2, analgesia, anticonvulsants, behaviour mazes, GI models, cell and molecular assays, protocols."],
          ["Use the learning aids", "In practice you can use reference datasets, auto-run and skip waiting to see the whole experiment, and Verify to check your answer."],
          ["Rate this module", "Use Rate this module on any bench to tell your faculty which experiments need more class time."],
        ],
        tips: ["Practise an experiment once before its assignment opens: you will finish faster and score higher on the observation sheet."],
      },
      {
        id: "my-data",
        app: "XPRISM",
        title: "Your data and privacy",
        intro: "You control the data held about you, as the DPDP Act 2023 requires.",
        steps: [
          ["Download your data", "My data downloads everything held about you (profile, submissions, marks, feedback, ratings) as a JSON file."],
          ["Ask for a correction or deletion", "Send a request from My data. Your college admin handles it; deletion removes your name, roll number, email, submissions and feedback, and keeps only de-identified marks."],
        ],
      },
      {
        id: "amaze-student",
        app: "aMaze",
        title: "Using aMaze for a project",
        intro: "Postgraduate students running behaviour studies can analyse their own videos.",
        steps: [
          ["Launch aMaze", "Workspace → Applications → aMaze → Launch, during your free month or under your lab's licence."],
          ["Follow the researcher guide", "Create a project, add your video, confirm the arena and zones, then export the measurements. The researcher guide covers each step."],
        ],
      },
    ],
    faq: [
      ["XPRISM says my college account is not active.", "XPRISM could not match you to an active class. Join with the class code, or ask your faculty to add you to the batch. If your college's subscription has lapsed, your faculty or college admin needs to renew it."],
      ["The class code does not work.", "Codes are not case-sensitive, but the class must be open for joining and not archived. Check the code with your faculty; they can switch joining back on."],
      ["I forgot my password.", "Use Forgot password on the AltVivo sign-in page; the link is valid for one hour. If you sign in with an XPRISM username, use Forgot password there or ask your faculty or lab assistant to reset it."],
      ["My free month ended.", "Practice and assignments continue if your college has an active subscription. Otherwise each experiment opens once and then shows Subscription only."],
      ["I closed the tab during an exam.", "The timer kept running. Open the assignment again straight away to continue; at zero it is submitted automatically."],
    ],
  },

  // ------------------------------------------------------------- faculty --
  {
    slug: "faculty",
    title: "Faculty onboarding",
    pick: "I teach",
    who: "Teaching staff and lab assistants running pharmacology practical classes, internal assessments and practical exams.",
    summary: "You run your class in XPRISM: batches with a class code, student lists by CSV or Excel, assignments and exams with automatic marking, grading, feedback and marks export.",
    uses: [
      { app: "XPRISM", why: "Batches, students, assignments, exam mode, grading, marks export, viva analysis" },
      { app: "AltVivo", why: "Account, free month, licences, GST invoices and security" },
      { app: "aMaze", why: "Behaviour video analysis for demonstrations and student projects" },
    ],
    setup: [
      ["Register as Researcher / faculty", "Create your AltVivo account with your college email. In XPRISM this makes you Faculty."],
      ["Verify your email", `Your ${days}-day free month gives you the full product, XPRISM and aMaze, with your own class.`],
      ["Launch XPRISM", "Workspace → Applications → XPRISM → Launch, then accept the policies and the ethics agreement. Your Faculty dashboard opens."],
      ["Is your college already on XPRISM?", "Then your college admin adds you as faculty and you work inside the college. If not, you can still create batches on your own straight away."],
      ["Brand your reports (optional)", "Under your branding settings in XPRISM, add your department, a header line and a logo. They are printed on reports you print and on reports your students print for assignments you set."],
    ],
    sections: [
      {
        id: "batches",
        app: "XPRISM",
        title: "Create a batch (class)",
        intro: "A batch is one class or section. Every batch gets its own class code.",
        steps: [
          ["New batch", "Faculty → Batches → New batch. Enter a name (for example B.Pharm III Year, Section A) and the academic year."],
          ["Allow joining by class code", "Tick joining to let students add themselves with the class code. Share the code on the board or in your class group."],
          ["Co-teach", "Tick other faculty of your college under Faculty for this batch so you share its assignments and marking."],
          ["Archive at the end of term", "Archive a batch when the term ends. Its marks stay available and its class code stops working."],
        ],
      },
      {
        id: "students",
        app: "XPRISM",
        title: "Enrol students",
        intro: "Three ways, which can be mixed in one batch.",
        steps: [
          ["Upload a class list", "On the batch page choose Upload students and add a CSV or Excel file with name, roll number and (optionally) email."],
          ["Download the credentials once", "After the upload, download credentials.csv with each student's username and temporary password. It can be downloaded only once, so keep it safe and hand it out privately."],
          ["Add one student", "Add student creates a single account, useful for late admissions."],
          ["Let them join by code", "Students with their own AltVivo account choose Join a class in XPRISM and enter the class code."],
          ["Manage accounts", "From the batch, reset a student's password, or deactivate and reactivate an account."],
        ],
        tips: ["Students added by you must change their temporary password at first sign-in, and accept the policies and the ethics agreement before they can work."],
      },
      {
        id: "assign",
        app: "XPRISM",
        title: "Assign an experiment",
        intro: "Choose any experiment your college has switched on.",
        steps: [
          ["New assignment", "Open the batch → New assignment and pick the experiment."],
          ["Set the rules", "Due date, number of attempts allowed and maximum marks."],
          ["Exam mode (optional)", "Turn on exam mode and set a time limit for a timed practical test. Learning aids are hidden, viva answers are marked only on submission, and the attempt auto-submits at zero."],
          ["Edit or remove", "Change the due date or attempts later from the assignment page, or delete an assignment that has not been used."],
        ],
        tips: ["Students see the assignment under My assignments immediately.", "Automatic score = viva 40% + correct unknown or numeric answer 30% + completed observation sheet 30%, scaled to your maximum marks."],
      },
      {
        id: "grade",
        app: "XPRISM",
        title: "Review and grade submissions",
        intro: "Every submission arrives with provisional marks already calculated.",
        steps: [
          ["Open the assignment", "The assignment page lists each student's attempts, provisional marks and late flags."],
          ["Review an attempt", "Open it to see the observation tables, results summary, viva answers and the unknown answer the student entered."],
          ["Grade", "Accept or override the marks and write feedback. The student sees the final marks and your feedback on their assignment page."],
          ["Save & next", "Move through the queue without going back to the list."],
        ],
        tips: ["The answer check runs in the browser, so your review is the final authority on marks."],
      },
      {
        id: "marks",
        app: "XPRISM",
        title: "Marks sheet, export and viva analysis",
        intro: "Everything you need for internal assessment records.",
        steps: [
          ["Marks sheet", "Batch → Marks shows every student against every assignment, using each student's best attempt."],
          ["Export", "Download the marks sheet as Excel or CSV for your internal assessment records."],
          ["Viva item analysis", "Each assignment page lists the viva questions the batch got wrong most often, so you know what to revise in the next class."],
          ["Feedback", "Feedback shows students' ratings and comments on each experiment for your college, without names."],
        ],
      },
      {
        id: "lab-assistant",
        app: "XPRISM",
        title: "Lab assistants",
        intro: "Your college admin can add lab assistants to support practical classes.",
        steps: [
          ["What they can do", "See batches and submissions, enrol students and reset student passwords."],
          ["What they cannot do", "Assign experiments, grade, or export marks: those stay with faculty."],
        ],
      },
      {
        id: "amaze-faculty",
        app: "aMaze",
        title: "aMaze in teaching",
        intro: "Show how behaviour is measured objectively, or supervise student projects.",
        steps: [
          ["Demonstrate", "Analyse a sample open-field or elevated-plus-maze video in class and show the track, heatmap and zone times."],
          ["Supervise projects", "Students analyse their own videos; see the researcher guide for the full workflow."],
        ],
      },
      {
        id: "faculty-billing",
        app: "AltVivo",
        title: "After the free month",
        intro: "Choose how your teaching continues.",
        steps: [
          ["Through your college", "If your college takes a licence, your access continues under it. Ask your principal or head of department to contact us for a quotation."],
          ["On your own", "Buy XPRISM yearly from Pricing. One XPRISM account covers up to 100 students and 4 teachers."],
          ["Invoices", "Every payment produces a GST tax invoice PDF under Workspace → Billing. Add your GSTIN at checkout for a B2B invoice."],
        ],
      },
    ],
    faq: [
      ["A student cannot see my assignment.", "Check the student is in that batch and their account is active. Students who joined by code appear in the batch list straight away."],
      ["I lost the credentials file.", "It is shown only once for security. Reset the passwords of the students who need one from the batch page."],
      ["Can I reuse a batch next year?", "Archive it and create a new batch for the new academic year. Archived batches keep their marks."],
      ["An experiment is missing from the list.", "Your college admin may have switched it off for the college. Ask them to switch it on."],
      ["Can I try everything without real students?", "Yes. Create a batch, join it yourself with a second account as a student, and submit an attempt to see both sides."],
    ],
  },

  // ---------------------------------------------------------- researcher --
  {
    slug: "researcher",
    title: "Researcher onboarding",
    pick: "I do research",
    who: "Preclinical scientists, research scholars and principal investigators running behavioural studies or planning in-vivo and in-vitro work.",
    summary: "You measure behaviour in aMaze (markerless tracking, zones, heatmaps, CSV/JSON export) and use XPRISM's protocol and assay modules to rehearse and design studies before any animal is used.",
    uses: [
      { app: "aMaze", why: "Video tracking, arena and zones, trials, heatmaps, group statistics, PDF/CSV/XLSX exports" },
      { app: "XPRISM", why: "IAEC protocol, trial design, docking, PCR, MTT, ELISA, oxidative stress, pA2" },
      { app: "AltVivo", why: "Account, ORCID sign-in, pay per use, GST invoices" },
    ],
    setup: [
      ["Register as Researcher (or Principal investigator)", "Create your AltVivo account with your institutional email, or sign in with ORCID so your iD is linked."],
      ["Verify your email", `Your ${days}-day free month covers aMaze and XPRISM in full, with no limit on videos during the month.`],
      ["Launch aMaze", "Workspace → Applications → aMaze → Launch."],
      ["Use the same computer for a study", "aMaze keeps projects and settings in the browser on the device you used. Continue a project on that computer, and export your results regularly."],
    ],
    sections: [
      {
        id: "recording",
        app: "aMaze",
        title: "Record videos that track well",
        intro: "Good input is what makes the numbers comparable between trials.",
        steps: [
          ["Camera", "Mount it top-down and steady, covering the whole arena. Do not move or zoom it between trials."],
          ["Lighting", "Even light without strong shadows or reflections, and a clear contrast between the animal and the floor."],
          ["One animal per arena", "Record each animal in its own trial; keep the start of each video consistent."],
        ],
      },
      {
        id: "project",
        app: "aMaze",
        title: "Create a project and add videos",
        intro: "A project holds one study: one assay, its arena and its trials.",
        steps: [
          ["New project", "Name it, record the experimental conditions and subject details, and choose the arena: open field, elevated plus maze, Y-maze, T-maze, radial arm maze, Barnes maze or Morris water maze."],
          ["Add a video", "Upload a recording (MP4, WebM or MOV, up to 500 MB), use a live webcam, or try a built-in demo scene first. Give each trial its animal number and group so your export is ready for analysis."],
          ["Confirm the arena and zones", "Fit the arena to the video and drag the zones (centre and periphery, open and closed arms, maze arms, quadrants, platform) into place."],
          ["Track", "Start tracking. aMaze detects the animal without markers (mice or rats, albino or pigmented) and draws its posture: body ellipse, nose, centroid, tail base and spine."],
          ["Save the trial", "Save each tracked trial to the project, then add the next animal's video."],
        ],
        tips: ["Check the detected arena before running a batch of videos; correct the first one, then keep the camera where it is."],
      },
      {
        id: "results",
        app: "aMaze",
        title: "Review results",
        intro: "Each trial gives a full set of measurements.",
        steps: [
          ["Check the track", "Look at the path overlay on the video to confirm the animal was followed throughout."],
          ["Read the measurements", "For each zone: entries, time, percentage of time and latency to first entry, with distance and speed for the trial."],
          ["Charts", "Trajectory with zone overlays, an occupancy heatmap (adjustable radius and opacity), time-in-zone distribution, a zone transition timeline and a speed profile over time."],
          ["Compare groups", "The project page gives group statistics: mean, median, standard deviation, SEM, ANOVA and t-tests."],
        ],
      },
      {
        id: "export",
        app: "aMaze",
        title: "Export and keep your data",
        intro: "Take the numbers to your statistics software.",
        steps: [
          ["Data tables", "Download each table as CSV or Excel (XLSX), or everything in one workbook. A trial's full data can also be downloaded as JSON."],
          ["Reports", "Download formatted PDF reports, for a trial or the whole experiment, with the figures and tables embedded."],
          ["Figures", "Save any chart as PNG or SVG for posters and papers."],
          ["Keep copies", "Projects are stored in the browser on the computer you used, so download your exports after each session and keep them with your study records."],
        ],
      },
      {
        id: "xprism-research",
        app: "XPRISM",
        title: "Plan and rehearse with XPRISM",
        intro: "Use the simulations to design better studies and to train new lab members before they handle animals.",
        steps: [
          ["Ethics and design", "Animal ethics (IAEC) protocol, clinical-trial protocol design and pharmacovigilance with the Naranjo scale."],
          ["Cell and molecular", "PCR analysis, MTT cell viability with IC50, ELISA cytokine quantification, antioxidant and oxidative-stress assays, serum biochemistry, molecular docking and binding affinity."],
          ["Pharmacology and behaviour", "Dose-response curves, bioassays, pA2 by Schild plot, and simulated behaviour models (elevated plus maze, Y-maze, radial arm, water maze, Barnes maze, light-dark box, forced swim)."],
          ["Train the team", "New students rehearse techniques such as routes of administration and blood collection in simulation first, which supports Reduction and Refinement."],
        ],
      },
      {
        id: "buy-research",
        app: "AltVivo",
        title: "Buying for yourself or your lab",
        intro: "For principal investigators and anyone with a budget.",
        steps: [
          ["Let the group evaluate", "Ask each member to create their own account; each gets their own free month."],
          ["aMaze: pay per use or yearly", "Pay per use buys a number of analyses (one per animal or video) and suits a single study. The yearly subscription has unlimited videos and suits regular work."],
          ["XPRISM yearly", "One account covers up to 100 students and 4 teachers, for teaching labs and training."],
          ["Pay and get your invoice", "Pay by UPI, card or NetBanking in rupees. Add your GSTIN for a B2B tax invoice; it appears under Workspace → Billing."],
          ["Renew", "We email a reminder before a term ends. Renewing early adds the new term after the current one."],
        ],
      },
    ],
    faq: [
      ["My project is not on my other computer.", "Projects live in the browser where you created them. Use that computer and browser to continue it; your downloaded exports are your permanent copy."],
      ["The arena was detected wrongly.", "Adjust the arena and zones by hand before tracking. Uneven lighting and a moving camera are the usual causes."],
      ["How many pay-per-use analyses do I need?", "One per animal per video. aMaze shows how many you have left, and stays open while you have analyses remaining."],
      ["Can I cite aMaze in a paper?", "Yes. Report the assay, the zone definitions and the tracking settings you used, as you would for any tracking software."],
      ["Can I buy from outside India?", "Write to us through Contact and we will arrange it."],
    ],
  },

  // ----------------------------------------------------------- institute --
  {
    slug: "institute",
    title: "Institute onboarding",
    pick: "I run an institution",
    who: "Principals, deans, heads of department, IQAC and IT coordinators, and procurement offices of colleges, universities and research institutes.",
    summary: "AltVivo licenses your whole institution: members join by email domain, staff and students are managed by your College Admin in XPRISM, and billing runs on proforma and GST tax invoices for your procurement process.",
    uses: [
      { app: "AltVivo", why: "Site licence, seats, email-domain joining, proformas, NEFT, GST invoices" },
      { app: "XPRISM", why: "College Admin: staff, experiments, settings, branding, data requests, audit log" },
      { app: "aMaze", why: "Research departments and postgraduate projects" },
    ],
    setup: [
      ["Evaluate with your staff", `Ask the faculty who will use it to create their own accounts. Each gets ${days} days of full access, so the department can judge it with a real class.`],
      ["Request a quotation", "Write to us through Contact → Quotation or purchase order with the number of seats (students and staff) and the applications you need. Site licences are priced per seat."],
      ["Receive a proforma invoice", "We issue a proforma for your procurement office, with your PO number if you have one. It shows its validity date; you can download it under Workspace → Billing."],
      ["Pay", "Pay by NEFT or RTGS against the proforma (or online). Once the payment is recorded, the GST tax invoice is issued and the licence switches on for every member."],
      ["We set up your institution", "Your institution is created with its seat limit and your email domains. Anyone who registers with an address at those domains joins automatically and takes one seat; others can be invited."],
      ["Your College Admin account", "We create the XPRISM College Admin for your college. That person adds staff and runs the college's settings."],
    ],
    sections: [
      {
        id: "college-admin",
        app: "XPRISM",
        title: "College Admin: people",
        intro: "The College Admin manages who teaches and supports practicals.",
        steps: [
          ["Add staff", "College → Users: add faculty, lab assistants and other college admins. Each gets a temporary password to change at first sign-in."],
          ["Reset and deactivate", "Reset a staff password, or deactivate an account when someone leaves; their batches and marks stay with the college."],
          ["See every batch", "College admins see all batches of the college, so teaching can be handed over when staff change."],
        ],
      },
      {
        id: "college-settings",
        app: "XPRISM",
        title: "College Admin: experiments and settings",
        intro: "Make XPRISM match your syllabus and your institution.",
        steps: [
          ["Switch experiments on or off", "College → Experiments: offer only the experiments in your syllabus. Switched-off experiments disappear for your faculty and students."],
          ["College settings", "Set the header line shown to your users and the grievance officer for data-protection queries."],
          ["Report branding", "College → Branding: add the college name and logo printed at the top of every observation report your students produce."],
        ],
      },
      {
        id: "compliance",
        app: "XPRISM",
        title: "Compliance, data and audit",
        intro: "What you need for CCSEA and PCI inspections and for the DPDP Act.",
        steps: [
          ["Ethics agreement on record", "Every user accepts the ethics agreement (3Rs, CCSEA, PCI computer-assisted modules), stored as a consent record with its version, time and IP address."],
          ["Data requests", "College → Requests: approve or reject students' correction and deletion requests. Approving a deletion keeps de-identified marks for your records."],
          ["Audit log", "College → Audit: sign-ins, lock-outs, account changes, uploads, assignments, submissions, grading, exports, consents and data requests. Entries cannot be edited."],
          ["Feedback", "Feedback shows anonymous ratings of each experiment across the college, useful for IQAC and curriculum review."],
        ],
      },
      {
        id: "rollout",
        app: "XPRISM",
        title: "Roll it out in a term",
        intro: "A plan that works for most departments.",
        steps: [
          ["Week 1: staff", "College Admin adds faculty and lab assistants and switches on the syllabus experiments."],
          ["Week 1: classes", "Each faculty member creates batches and uploads the class lists, or shares the class code."],
          ["Week 2: first practical", "Assign one familiar experiment, for example routes of drug administration, so students learn the workflow."],
          ["Each practical after that", "Assign the experiment of the week; use exam mode for internal practical tests; export marks at the end of term."],
        ],
      },
      {
        id: "licence",
        app: "AltVivo",
        title: "Managing your licence",
        intro: "Seats, members, invoices and renewals.",
        steps: [
          ["Seats", "Each member uses one seat of your licence. To add more seats, ask us for a new proforma for the extra seats."],
          ["Members", "Members join by your email domain or by invitation. Tell us when to add another domain (for example a hostel or alumni domain) or to remove a member."],
          ["Invoices and payments", "Proformas, tax invoices, credit notes and payment history are under Workspace → Billing as PDFs."],
          ["Renewal", "We email a reminder before the term ends. Renewing early adds the new term after the current one, so no days are lost."],
          ["If the licence lapses", "Applications lock for members; accounts, marks, reports and invoices are kept and come back on renewal."],
        ],
        tips: ["Members see Your institution's licence on their Workspace, so they know their access comes from you."],
      },
    ],
    faq: [
      ["A staff member registered with a personal email.", "Domain joining only recognises your institutional domains. Ask them to register with their college email, or ask us to invite their address."],
      ["We need a purchase order on our proforma.", "Send us the PO number with your quotation request and it is printed on the proforma and the tax invoice."],
      ["Who should be College Admin?", "Usually the HoD of pharmacology or a senior faculty member; you can have more than one. Lab staff can be lab assistants instead."],
      ["Can departments outside pharmacology use it?", "Yes. aMaze suits any department doing rodent behaviour work; include those users in your seat count."],
      ["How do I see usage?", "Batches, marks sheets, feedback and the audit log in XPRISM show what is being used. Write to us for an institution-wide summary."],
    ],
  },
];
