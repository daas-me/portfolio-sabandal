const sharehubStory = {
  title: "Leading five sprints for a student lending library.",
  intro:
    "CIT-U students can use ShareHub to borrow a calculator, book or lab equipment from another student. As Scrum Master for a team of six, I coordinated the work from the first sign-in through loan requests, returns and messaging.",
  caption: "Peer lending library · Scrum Master",
  tools: "Microsoft Teams, GitHub, sprint backlogs and Gantt charts",
  question: "How could we catch delays earlier?",
  insight:
    "A communication gap delayed a task at the end of our first sprint. We used Microsoft Teams for daily stand-ups, approvals and announcements so developers could flag problems in one place.",
  contribution:
    "When teammates couldn’t connect to GitHub, I wrote a guide and walked them through the problem live. I also coordinated planning, reviews and retrospectives. In each sprint report I compared our plan with what we finished and recorded which tasks needed another sprint.",
  role: "Scrum Master · Team of six",
};

// Each bar spans the weeks recorded on the cover of its sprint report.
// The week of November 3 falls between sprints 3 and 4.
const sprintLog = [
  {
    label: "Access",
    dates: "Sep 22 – Oct 5",
    weeks: "1 / 3",
    title: "The first sign-in",
    screen: "shareAccess",
    work: "Students could register with a CIT-U email, sign in and open their dashboard.",
    review:
      "One task ran late. At our retrospective, we proposed sending reminders before each deadline.",
  },
  {
    label: "Profiles",
    dates: "Oct 6 – 19",
    weeks: "3 / 5",
    title: "Account changes",
    work: "We added profiles and account settings. Testing changes to email addresses and passwords took longer than planned.",
    review:
      "We proposed a mid-sprint check-in so developers could raise unclear requirements before testing began.",
  },
  {
    label: "Lending",
    dates: "Oct 20 – Nov 2",
    weeks: "5 / 7",
    title: "The first loan request",
    work: "Students could list an item and request to borrow it. We still had to check whether settings stayed saved.",
    review:
      "We carried that work into Sprint 4 with a specific test in mind. Would a student’s privacy and notification choices still be there when they returned?",
  },
  {
    label: "Requests",
    dates: "Nov 10 – 23",
    weeks: "8 / 10",
    title: "Cancelling a request",
    work: "We finished the settings work and connected request cancellations, item availability and owner notifications.",
    review:
      "Stakeholders wanted borrowers and owners to talk directly. We put chat on the final sprint plan alongside interface fixes.",
  },
  {
    label: "Demo",
    dates: "Nov 24 – 30",
    weeks: "10 / 11",
    title: "The final walkthrough",
    work: "We checked chat in the deployed app and refined reporting, notifications and the tools administrators use to manage loans.",
    review:
      "By day seven the team had finished its internal checks and was ready to demonstrate the complete borrowing flow.",
  },
];

function sprintChart(interactive) {
  const rows = sprintLog.map(
    (sprint, i) =>
      `<span class="sprint-name"><span>${num(i)}</span>${sprint.label}</span>
       <span class="sprint-track" aria-hidden="true"><span style="grid-column:${sprint.weeks}"></span></span>`,
  );
  return `<div class="sprint-chart">
    <div class="sprint-axis" aria-hidden="true"><span>Sprint</span><span><span>Sep 22</span><span>Nov 30</span></span></div>
    ${
      interactive
        ? tabs(rows, "Choose a sprint to read its review")
        : rows.map((row) => `<div class="sprint-row">${row}</div>`).join("")
    }
    </div>`;
}

function sprintPreview() {
  return `<div class="sprint-preview">
    <div><strong>ShareHub</strong><span>Sprint log · 2025</span></div>
    ${sprintChart(false)}
  </div>`;
}

function sprintDemo() {
  return `<div class="sprint-log">
    <div><small>Choose a sprint · 2025</small>${sprintChart(true)}</div>
    <div class="stage" aria-live="polite" aria-atomic="true"></div>
  </div>`;
}

function initSprints(demo) {
  const stage = $(".stage", demo);
  controls(demo, (i) => {
    const sprint = sprintLog[i];
    const preview =
      sprint.screen && imageFiles[sprint.screen]
        ? `<button class="access-preview" data-zoom="${sprint.screen}" type="button">
          ${asset(sprint.screen, "ShareHub sign-in screen for CIT-U students", "", false)}
          <span>View sign-in screen</span>${icon("zoom")}
        </button>`
        : "";
    stage.innerHTML = `<small>Sprint ${num(i)} · ${sprint.dates}</small>
      <h3>${sprint.title}</h3>
      <p>${sprint.work}</p><p>${sprint.review}</p>${preview}`;
  });
}

function sprintExtras() {
  return `<section class="sprint-notes">
    <div>
      <small>Daily stand-ups · Sprint 05</small>
      <h3>Two days in my progress log</h3>
      <p>I recorded the plan, what the team finished and any blockers. On day six we were still fixing bugs across the main screens. By day seven, the team had finished testing and was ready for the demo.</p>
      <p>One change I’d make next time is to schedule a test on the deployed site as soon as a feature works locally. Chat passed our local checks but failed on the site, leaving less time for fixes.</p>
    </div>
    ${fig("standup", "Daily progress log, days 6 and 7. Sprint 5 report, page 6.")}
  </section>`;
}
