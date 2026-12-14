// Each slot stays empty until the owner provides its image or clip.
function still(name, alt, cls = "") {
  if (!imageFiles[name]) return blank("still " + cls);
  if (isClip(imageFiles[name])) return asset(name, alt, cls || "clip", false);
  return (
    '<button type="button" class="still ' +
    cls +
    '" data-zoom="' +
    name +
    '" aria-label="Enlarge ' +
    alt +
    '">' +
    asset(name, alt, "", false) +
    "<span>" +
    icon("zoom") +
    "</span></button>"
  );
}
const movie = (name, label) => still(name, label, name === "walk" ? "device" : "clip");
const tabs = (labels, group) =>
  `<div role="group" aria-label="${group}" class="choices">${labels.map((label, i) => `<button data-index="${i}" aria-pressed="${i === 0}">${label}</button>`).join("")}</div>`;
const screen = (name, label) => still(name, label, "device");
const fig = (name, alt) => `<figure>${still(name, alt)}<figcaption>${alt}</figcaption></figure>`;
const routeSteps = [
  ["nav3", "Plan", "Check the route from NGE207 to GLE201 before starting the walk."],
  ["nav7", "Go straight", "The instruction stays above the map, with an “I’m Lost” option in reach."],
  ["walk", "NavAR", "In this video prototype, arrows follow the pavement toward GLE201 as the camera moves."],
  ["nav8", "Turn right", "The next turn changes both the arrow and the instruction."],
];
const roomSteps = [
  ["lex1", "Explore", "Photography introduces the hotel. The search action stays within reach."],
  ["lex2", "Search", "Dates, room type and guest count are grouped in a single summary."],
  ["lex3", "Dates", "The highlighted range keeps check-in and check-out visible together."],
  ["lex4", "Rooms", "Select the Imperial Suite and breakfast together, then apply both choices."],
  ["lex5", "Review", "Dates, room and guest count can each be edited before confirming the ₱3,400 total."],
];
const studyScreens = [
  {
    key: "studyWelcome",
    label: "Sign in",
    title: "Start the day.",
    note: "Tap Sign In on the phone to open the timetable. You can explore this preview without an account.",
  },
  {
    key: "studySchedule",
    label: "Schedule",
    title: "Next stop, AS1.",
    note: "The clock counts down to MATH 211 at 9 AM. Tap Task on the phone to see what’s due next.",
  },
  {
    key: "studyTasks",
    label: "Tasks",
    title: "Due on Wednesday.",
    note: "Activity 1 is due on December 16. The 0/0 on its card means there are no checkpoints yet.",
  },
  {
    key: "studySteps",
    label: "Checkpoints",
    title: "Two steps to go.",
    note: "The same assignment now has two checkpoints. Both are unchecked, so the counter reads 0/2.",
  },
  {
    key: "studyJournal",
    label: "Journal",
    title: "Campus after dark.",
    note: "A photo, a date and the opening lines help students find an entry without opening each one.",
  },
  {
    key: "studySettings",
    label: "Settings",
    title: "App settings.",
    note: "The app keeps reminders one tap away. Tap About the Developers on the phone to meet our team.",
  },
  {
    key: "studyTeam",
    label: "Team",
    title: "Behind StudySync.",
    note: "Trixie and I added our profiles and a short note about why we built the planner.",
  },
];
const studyTasks = [
  ["Activity 1 · MATH 233", ["Solve the problem set", "Check the answers"]],
  [
    "Submit a team report",
    ["Confirm the outline", "Write my section", "Review with the team", "Upload the report"],
  ],
];
function studyTour() {
  return `<div class="study-tour">
    <div class="study-copy">
      <div class="study-brand">
        <span class="study-logo">${asset("studyWelcome", "StudySync cap and arrows", "", false)}</span>
        <small>Android <span class="study-count"></span></small>
      </div>
      <div aria-live="polite"><h3></h3><p class="caption"></p></div>
      ${tabs(
        studyScreens.map((s) => s.label),
        "Explore StudySync screens",
      )}
    </div>
    <div class="stage"></div>
  </div>`;
}
// The tap areas follow the Android navigation in the original 1080 × 2340 captures.
function studyNavigation(key, previous) {
  const link = (target, area) =>
    `<button type="button" class="study-tap ${area}" data-screen="${target}" aria-label="Preview ${studyScreens.find((s) => s.key === target).label}"></button>`;
  if (!imageFiles[key]) return "";
  switch (key) {
    case "studyWelcome":
      return link("studySchedule", "sign-in");
    case "studySettings":
      return link(previous, "back") + link("studyTeam", "about-team");
    case "studyTeam":
      return link("studySettings", "back");
    default:
      return `<div class="study-nav">${["studySchedule", "studyTasks", "studyJournal", "studySettings"].map((target) => link(target, "")).join("")}</div>`;
  }
}
function stepper(steps, title, group) {
  return `<div class="stepper"><div class="step-copy"><small>${group}</small><h3>${title}</h3>${tabs(
    steps.map((s) => s[1]),
    group,
  )}<p class="caption" aria-live="polite"></p></div><div class="stage"></div></div>`;
}
const examples = {
  readlr: () =>
    `<div class="story-player">${tabs(["Reading world", "Choose a book", "Build a word"], "Learner journey")}<div class="stage"></div><p class="caption" aria-live="polite"></p></div>`,
  yonder: () =>
    `<div class="travel"><div class="boarding"><div><small>Sample itinerary · 3 days · 15 stops</small><h3>Baguio Cool Breeze Weekend</h3></div>${tabs(["Timeline", "Tripboard", "Map"], "Trip view")}</div><div class="stage"></div><p class="caption" aria-live="polite"></p></div>`,
  navu: () =>
    `<svg aria-hidden="true" class="case-route" viewBox="0 0 1000 460" preserveAspectRatio="none"><path d="M-10 450Q260 330 455 411T689 134Q719 -11 1030 40"/></svg>` +
    stepper(routeSteps, "One turn at a time.", "Navigation prototype"),
  hangout: () =>
    `<div class="parallel">${tabs(["Home", "Event details"], "Compare web and mobile")}<div class="stage"></div><p class="caption">Web and Android</p></div>`,
  lexicon: () => stepper(roomSteps, "A guest’s journey.", "Booking prototype"),
  harborhop: () =>
    `<div class="crossing">${tabs(["Passenger", "Administrator"], "Choose whose view to explore")}<div class="stage"></div><p class="caption" aria-live="polite"></p></div>`,
  brlo: () =>
    `<div class="directory"><div class="stage"></div><div class="registry-bar"><button data-move="-1" aria-label="Previous screen">${icon("right")}</button><p class="caption" aria-live="polite"></p><button data-move="1" aria-label="Next screen">${icon("right")}</button></div></div>`,
  routago:
    () => `<div class="chat"><div>${asset("route1", "RoutaGo logo", "chat-brand")}<h3>Where to?</h3><p>Choose a sample route to explore the interaction.</p>
    ${tabs(["SM City to Colon", "Explore route 01K"], "Sample route")}<button class="reset" data-reset>Reset preview</button></div><div class="stage"></div></div>`,
  sharehub: sprintDemo,
  studysync: studyTour,
};
const extras = {
  studysync: () =>
    `<div class="planner"><div><small>Interactive example</small><h3>Break a task into checkpoints.</h3><p>StudySync supports up to ten checkpoints per assignment. Try checking off a step, then switch tasks to see how each list keeps its own count.</p></div><div class="checkpoint">${tabs(["Activity 1", "Report"], "Sample task")}<div class="stage"></div></div></div>`,
  readlr: () => `<section class="conference">
   <div><small>December 6, 2026 · Global Virtual Session</small><h3>Presenting Readlr at ICONRES 2026</h3><p>Our team received the <strong>Best AI-Assisted EdTech Innovation in Foundational Literacy</strong> award at the 5th International Conference for Researchers. I presented our study on how guided games and speech recognition can help first graders practice reading.</p><p><em>Readlr: Design and Formative Validation of a Gamified, Speech Recognition-Assisted Platform for Foundational Literacy</em></p></div>
   <div class="proof">
    ${fig("award", "Team award certificate")}
    ${fig("iconres", "Oral presentation certificate")}
    ${fig("research", "Presentation title slide")}
   </div>
   </section>
   <section class="evidence">
     <small>Classroom study · November 23–26, 2026 · Cebu City</small>
     <h3>Four days with 32 first graders.</h3>
     <p>Thirty children completed both assessments. We measured how they read printed words, blended sounds and read against the clock.</p>
     <table class="outcomes">
       <thead><tr><th scope="col">Median score</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
       <tbody>
        <tr><th scope="row">Printed words</th><td>66.7%</td><td>90%</td></tr>
        <tr><th scope="row">Sound blending</th><td>50%</td><td>90%</td></tr>
        <tr><th scope="row">Correct words per minute</th><td>28.0</td><td>43.1</td></tr>
       </tbody>
     </table>
     <p class="methods">The same group practiced and took both tests using the same word pools. Without a comparison group, we can’t say how much of the change came from Readlr.</p>
     <div class="results"><div><b>78 retries</b><p>Seven learners accounted for these retries in Lantern Lane. We added clearer prompts, replayable audio and tap or keyboard controls for children who struggled to drag letters.</p></div><div><b>31 of 32</b><p>gave the highest rating for wanting to use Readlr again. Only six resumed during the optional home practice window. That gap makes returning to the app a priority for further testing.</p></div></div>
   </section>`,
  yonder: () =>
    `${budgetTicket()}<div class="pair">${fig("yon4", "A boarding pass introduces Yonder on the landing page.")}${fig("yon5", "Trip tickets keep travel dates, activities and budget visible at a glance.")}</div>`,
  navu: () =>
    `<div class="map-detail"><div><small>Campus survey</small><b>52 / 59</b><p>respondents wanted a visual route, either alone or with written directions. Classrooms were the most requested destination, selected by 51 people.</p><p>We kept the building visible on the map during preview. If a student loses their bearings, “I’m Lost” offers a nearby landmark, a new route or a way to contact campus security.</p></div>${screen("nav2", "University library preview on the campus map")}</div>`,
  hangout: () =>
    `<div class="map-detail">${screen("hang5", "Host reviewing three pending payment proofs on mobile")}<div><small>Host dashboard</small><h3>Three payments need a decision.</h3><p>The host sees three pending reviews alongside attendance and capacity. Each row pairs the guest’s proof of payment with Approve and Reject, so the host can handle the queue without leaving the event.</p></div></div>`,
  lexicon: lexiconShowcase,
  harborhop: () =>
    `<div class="long-page">${still("harbor", "Trip search with a round trip selected")}<div><h3>Start with the crossing.</h3><p>One-way or round trip comes first. I grouped ports, dates, shipping line and passenger counts on a dark panel so the labels stay readable over the harbor photograph.</p></div></div>`,
  sharehub: sprintExtras,
};
function projectLink([label, url], primary = false) {
  return `<a target="_blank" rel="noopener" class="${primary ? "button launch" : "inline-link"}" href="${url}">${label}${icon("ne")}</a>`;
}
const lexiconChapters = [
  [0, "Brand idea"],
  [10, "Sign in"],
  [14, "Choose a stay"],
  [19, "Review & book"],
];
const brandPages = [
  ["brand", "In use", "The phone, brochure and stationery share a gold monogram and a deep teal background."],
  ["lexCover", "Wordmark", "Original title slide with gold flourishes around the Lexicon wordmark."],
  ["lexPosition", "Brand idea", "Luxury for All, the positioning slide from my original brand presentation."],
];
function lexiconShowcase() {
  const film = imageFiles.lexPitch;
  return `${
    film
      ? `<section class="lex-film" aria-labelledby="film-title">
   <div class="film-head">
     <div><small>Concept pitch · Silent · 31 seconds</small><h3 id="film-title">A reservation in half a minute.</h3></div>
   </div>
   <video id="lex-pitch" playsinline muted controls preload="metadata" aria-label="Lexicon concept pitch" aria-describedby="film-description" ${imageFiles.lexCover ? 'poster="' + imageFiles.lexCover + '"' : ""} src="${film}"></video>
   <div role="group" aria-label="Play a chapter" class="film-chapters">
    ${lexiconChapters.map(([t, title]) => `<button type="button" data-start="${t}" aria-controls="lex-pitch"><span>0:${String(t).padStart(2, "0")}</span>${title}</button>`).join("")}
   </div>
   <p id="film-description">The pitch follows a guest from sign-in through room selection, a price check and booking confirmation. The closing store badges illustrate a proposed launch.</p>
 </section>`
      : ""
  }
 <section class="lex-gallery">
  <div class="brand-copy"><small>Visual identity</small><h3>Teal, gold and a little drama.</h3>
    <p>I used a decorative serif for the Baroque-inspired wordmark. On the phone, a simpler typeface makes room for dates and rates, and gold draws the eye to the booking button.</p>
    <div class="palette"><span>Deep teal</span><span>Gold</span><span>White</span></div>
  </div>
  <div class="brand-art">${tabs(
    brandPages.map((b) => b[1]),
    "Brand presentation",
  )}<div class="stage" aria-live="polite"></div></div>
 </section>`;
}
function initLexicon() {
  const gallery = $(".brand-art", detail);
  controls(gallery, (i) => {
    const [key, , caption] = brandPages[i];
    $(".stage", gallery).innerHTML = fig(key, caption);
  });
  const video = $("#lex-pitch", detail);
  if (!video) return;
  const buttons = $$(".film-chapters button", detail);
  const highlight = () => {
    const active = lexiconChapters.findLastIndex(([time]) => time <= video.currentTime);
    buttons.forEach((button, index) => {
      if (index === active) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
  };
  video.ontimeupdate = video.onseeked = highlight;
  highlight();
  const startAt = (time) => {
    video.currentTime = time;
    video.play().catch(() => video.focus({ preventScroll: true }));
  };
  buttons.forEach((button) => (button.onclick = () => startAt(Number(button.dataset.start))));
  $(".pitch-link", detail).onclick = () => {
    video.scrollIntoView({ block: "center", behavior: stopped() ? "instant" : "smooth" });
    video.focus({ preventScroll: true });
    startAt(0);
  };
}

function budgetTicket() {
  return `<section class="split-demo">
    <div>
      <small>Interactive example · Baguio</small>
      <h3>Split the trip in pesos.</h3>
      <p>Change the group size or cancel the bus ride to see each person’s share. This example splits every cost equally. Yonder lets the group choose a different split for each activity.</p>
      <p>On the trip timeline, travelers can mark a stop on time, delayed or cancelled and log the actual cost. The budget shows spending by category and exports estimates and actuals to CSV.</p>
    </div>
    <div class="ticket">
      <div class="ticket-head"><span>Baguio City</span><span>3 days</span></div>
      <label for="party-size">Travelers <output for="party-size" id="party-count">4</output></label>
      <input type="range" min="2" max="8" value="4" id="party-size" />
      <label class="cancel-ride"><input type="checkbox" />Cancel bus ride (₱3,200)</label>
      <div class="ticket-totals" aria-live="polite" aria-atomic="true">
       <div>Trip total<strong id="trip-total"></strong></div><div>Per person<strong id="per-person"></strong></div>
      </div>
    </div>
  </section>`;
}
function setupBudget() {
  const group = $("#party-size", detail);
  const cancelled = $(".cancel-ride input", detail);
  const pesos = new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  function update() {
    const amount = 22900 - (cancelled.checked ? 3200 : 0);
    $("#party-count", detail).value = group.value;
    $("#trip-total", detail).textContent = pesos.format(amount);
    $("#per-person", detail).textContent = pesos.format(amount / Number(group.value));
    group.setAttribute("aria-valuetext", group.value + " travelers");
  }
  group.oninput = cancelled.onchange = update;
  update();
}
function renderCase(index) {
  const p = projects[index],
    next = projects[(index + 1) % projects.length];
  detail.innerHTML = `<div class="wrap case case-${p.id}" style="--case-tint:${p.tint};--case-tone:${p.color}">
    <div class="case-top"><a href="#work">${icon("right")}All work</a><span>${num(index)} / ${projects.length}</span></div>
    <div class="case-title">
      <div><small>${p.role}</small><h1>${p.name}</h1></div>
      <div><h2>${p.title}</h2>${p.id === "readlr" ? '<p class="recognition">ICONRES 2026 · Presenter & team award</p>' : ""}${p.links.length ? projectLink(p.links[0], true) : ""}${p.id === "lexicon" && imageFiles.lexPitch ? `<button class="pitch-link" aria-controls="lex-pitch"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M6 3 17 10 6 17Z" fill="currentColor" /></svg>Watch pitch</button>` : ""}</div>
    </div>
    <div class="demo">${examples[p.id]()}</div>
    <div class="story">
      <aside><small>My role</small><p>${p.role}</p><small>Toolkit</small><p>${p.tools}</p>
        <div class="sources">${p.links
          .slice(1)
          .map((link) => projectLink(link))
          .join("")}</div>
      </aside>
      <div class="writing"><p class="lead">${p.intro}</p><h3>${p.question}</h3><p>${p.insight}</p><p>${p.contribution}</p></div>
    </div>
    <div class="extra">${extras[p.id]?.() || ""}</div>
    <a class="next" href="#project/${next.id}"><div><small>Next project</small><h2>${next.name}</h2></div>${icon("right")}</a>
  </div>`;
  if (p.id === "readlr" && !imageFiles.rd1) {
    $(".case-title", detail).after($(".conference", detail));
  }
  initPreview(p.id);
}
function controls(root, select, initial = 0) {
  const buttons = $$("[data-index]", root);
  function show(i) {
    buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
    select(i);
    const stage = $(".stage", root);
    if (!stopped() && stage)
      stage.animate(
        [
          { opacity: 0.4, transform: "perspective(1100px) translate3d(0,10px,-42px) rotateX(4deg)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 475, easing: "cubic-bezier(.2,.7,.16,1)" },
      );
  }
  buttons.forEach((button, i) => (button.onclick = () => show(i)));
  show(initial);
  return show;
}
function initPreview(id) {
  const demo = $(".demo", detail),
    stage = $(".stage", demo),
    caption = $(".caption", demo);
  function shot(name, label, note) {
    stage.innerHTML = still(name, label);
    if (caption) caption.textContent = note;
  }
  function playClip() {
    if (!$("video", stage)) return;
    if (!stopped())
      $("video", stage)
        .play()
        .catch(() => {});
  }
  switch (id) {
    case "readlr":
      controls(demo, (i) => {
        if (!i)
          return shot(
            "rd1",
            "The First Gate, the opening book in Readlr",
            "Milo guides the learner through ten illustrated books.",
          );
        stage.innerHTML = movie(
          i === 1 ? "read3" : "read6",
          i === 1 ? "Opening Hall of Changing Words" : "Building and reading the word am",
        );
        caption.textContent =
          i === 1
            ? "Browse the book covers and open Hall of Changing Words to start a lesson."
            : "Build “am” on the letter train, get feedback, then read the word to open the gate.";
        playClip();
      });
      break;
    case "yonder": {
      setupBudget();
      const notes = [
        "Check the bus departure and hotel check-in alongside the group’s ₱22,900 budget.",
        "Each stop becomes a postcard that opens a journal for photos and stories.",
        "Numbered pins match the stops below the map, with the same budget beside the route.",
      ];
      const titles = [
        "Baguio timeline and budget",
        "Postcards on the tripboard",
        "Numbered stops on the Baguio map",
      ];
      controls(demo, (i) => shot(["yon1", "yon3", "yon2"][i], titles[i], notes[i]));
      break;
    }
    case "navu":
    case "lexicon": {
      if (id === "lexicon") initLexicon();
      const steps = id === "navu" ? routeSteps : roomSteps;
      const start = id === "navu" && imageFiles.walk ? steps.findIndex(([key]) => key === "walk") : 0;
      controls(
        demo,
        (i) => {
          const [name, label, note] = steps[i];
          const flank = (index) => {
            const frame = steps.at(index)?.[0];
            return frame && frame !== "walk" ? asset(frame, "", "flank", false) : "";
          };
          stage.innerHTML =
            (i === 0 ? "" : flank(i - 1)) +
            (name === "walk"
              ? movie(
                  "walk",
                  "NavAR prototype showing straight-ahead directions along the covered campus walkway",
                )
              : screen(name, label)) +
            flank(i + 1);
          caption.textContent = note;
          if (name === "walk" && $("video", stage)) {
            $("video", stage).loop = true;
            playClip();
          }
        },
        start,
      );
      break;
    }
    case "hangout":
      controls(demo, (i) => {
        const name = i ? "Event details" : "Home";
        caption.textContent = i
          ? "Event details · Date, venue, price and availability stay together above RSVP."
          : "Home · The mobile layout puts hosting and attendance counts above the event feed.";
        stage.innerHTML =
          still(i ? "hang3" : "hang1", name + " on desktop", "web-shot") +
          screen(i ? "hang7" : "hang6", name + " on mobile");
      });
      break;
    case "harborhop":
      controls(demo, (i) =>
        shot(
          i ? "ferry2" : "ferry1",
          i
            ? "Administration dashboard"
            : "Sailing times, seat types and fares from Cebu City to Cagayan de Oro",
          i
            ? "Review booking status, process refunds and manage shipping lines."
            : "Compare departure times and seat options from Cebu City to Cagayan de Oro.",
        ),
      );
      break;
    case "brlo": {
      let i = 0;
      const pages = [
        ["brlo1", "Promotional homepage"],
        ["brlo3", "About · Contact & office hours"],
        ["brlo2", "Registered businesses · Search and section filters"],
      ];
      const show = () => shot(...pages[i], num(i) + " / 03  ·  " + pages[i][1]);
      $$("[data-move]", demo).forEach(
        (b) =>
          (b.onclick = () => {
            i = (i + Number(b.dataset.move) + 3) % 3;
            show();
          }),
      );
      show();
      break;
    }
    case "routago": {
      const show = controls(
        demo,
        (i) => {
          shot(
            ["route2", "route3", "route4"][i + 1],
            [
              "Chat welcome screen",
              "SM City to Colon chat response",
              "Route Explorer showing 01K to Parkmall",
            ][i + 1],
          );
          $(".chat p", demo).textContent = [
            "Ask about two landmarks or look up a jeepney code.",
            "The chat leads with a jeepney code and a boarding point, then lists landmarks in order.",
            "Route Explorer shows both terminals, an estimated fare and the path of 01K on the map.",
          ][i + 1];
          $(".reset", demo).disabled = i < 0;
        },
        -1,
      );
      $(".reset", demo).onclick = () => show(-1);
      break;
    }
    case "sharehub":
      initSprints(demo);
      break;
    case "studysync": {
      let previous = "studySchedule";
      const show = controls(
        demo,
        (i) => {
          const { key, label, title, note } = studyScreens[i];
          $(".study-count", demo).textContent = num(i) + " / " + num(studyScreens.length - 1);
          $("h3", demo).textContent = title;
          caption.textContent = note;
          stage.innerHTML = screen(key, "StudySync " + label) + studyNavigation(key, previous);
          if (!["studyTeam", "studySettings"].includes(key)) previous = key;
        },
        1,
      );
      stage.onclick = (event) => {
        const tap = event.target.closest("[data-screen]");
        if (!tap) return;
        const index = studyScreens.findIndex((s) => s.key === tap.dataset.screen);
        show(index);
        if (!event.detail) $('[data-index="' + index + '"]', demo).focus({ preventScroll: true });
      };
      const states = studyTasks.map(() => new Set());
      const checkpoint = $(".checkpoint", detail);
      const checklist = $(".stage", checkpoint);
      controls(checkpoint, (i) => {
        const [title, steps] = studyTasks[i],
          done = states[i];
        checklist.innerHTML = `<h3>${title}</h3><div class="progress-row"><progress aria-label="Completed checkpoints" max="${steps.length}"></progress><output></output></div>${steps.map((step, j) => `<label><input type="checkbox" ${done.has(j) ? "checked" : ""}> ${step}</label>`).join("")}`;
        const update = () => {
          $("progress", checklist).value = done.size;
          $("output", checklist).textContent = done.size + " / " + steps.length + " complete";
        };
        $$("input", checklist).forEach(
          (box, j) =>
            (box.onchange = () => {
              if (box.checked) done.add(j);
              else done.delete(j);
              update();
            }),
        );
        update();
      });
      break;
    }
  }
}
function installViewer() {
  detail.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-zoom]");
    if (!trigger) return;
    const label = $("img", trigger).alt;
    $("#viewer-label").textContent = label;
    const full = $(".full-image");
    full.innerHTML = asset(trigger.dataset.zoom, label, "", false);
    full.classList.toggle("certificate", ["award", "iconres"].includes(trigger.dataset.zoom));
    full.classList.remove("magnified");
    $("#magnify").textContent = "+";
    $("#magnify").setAttribute("aria-pressed", "false");
    viewer.showModal();
    full.scrollTo(0, 0);
  });
  viewer.onclick = (e) => {
    if (e.target === viewer || e.target.closest("#close-viewer")) return viewer.close();
    if (!e.target.closest("#magnify,.full-image img")) return;
    const full = $(".full-image"),
      img = $("img", full);
    const rect = img.getBoundingClientRect();
    const x = e.target === img ? (e.clientX - rect.left) / rect.width : 0.5;
    const y =
      e.target === img
        ? (e.clientY - rect.top) / rect.height
        : (full.scrollTop + Math.min(full.clientHeight, rect.height) / 2) / rect.height;
    const on = full.classList.toggle("magnified");
    $("#magnify").textContent = on ? "−" : "+";
    $("#magnify").setAttribute("aria-pressed", on);
    full.scrollTo(x * img.clientWidth - full.clientWidth / 2, y * img.clientHeight - full.clientHeight / 2);
  };
}
