const github = "https://github.com/daas-me/";
const projects = [
  {
    id: "readlr",
    name: "Readlr",
    tint: "#d9cbff",
    color: "#5833a3",
    title: "A child knows the sounds. How do they become a word?",
    role: "Full-stack developer · Curriculum & system architect",
    tools: "React, TypeScript, Supabase, speech recognition",
    intro:
      "A first grader can sound out each letter in “sat” and still need help blending them together. With limited one-on-one time in class, our team built Readlr so children could hear a model, practice and try again at their own pace.",
    question: "What happens when a child gets stuck?",
    insight:
      "In Lantern Lane, a child listens to Milo, builds words like “sat”, “set” and “sit”, then reads aloud. Speech recognition gives them a chance to try again. On selected activities, they can also practice without a microphone.",
    contribution:
      "I mapped the first 46 activities in DepEd’s ARAL Key Stage 1 materials to the learning sequence. I designed the system architecture and built Reading World and Chronicles, connecting the ten illustrated books to each learner’s progress.",
    links: [
      ["Open Readlr", "https://readlr-mu.vercel.app/"],
      ["GitHub", github + "Readlr"],
    ],
  },
  {
    id: "yonder",
    name: "Yonder",
    tint: "#afd7c8",
    color: "#146050",
    title: "Someone sent the itinerary. Now who owes what?",
    role: "Product designer & full-stack developer · Solo",
    tools: "React 19, TypeScript, Vite, Tailwind CSS 4, Spring Boot, PostgreSQL",
    intro:
      "A group trip often starts with a PDF in a chat. Then someone rebuilds it in a spreadsheet to split the cost. I designed Yonder for Filipino travelers who plan together, pay in pesos and want to keep their photos with the trip.",
    question: "Can the plan start with a file you already have?",
    insight:
      "Drop in a TXT, DOCX or PDF itinerary. I wrote a parser that finds days, times, places and peso amounts in the browser. Travelers can correct each activity on the timeline, then see the same stops on a Leaflet map with weather from Open-Meteo.",
    contribution:
      "I gave each trip a boarding pass and drew its fallback cover in code as an exportable SVG. Teal glass panels, orange details and custom two-tone icons carry through the trip. After a stop, a postcard opens the photo journal. Photos stay in the browser and can be exported together as a ZIP.",
    links: [
      ["Open Yonder", "https://yonder-liart.vercel.app/"],
      ["GitHub", github + "Yonder"],
    ],
  },
  {
    id: "navu",
    name: "NavU",
    tint: "#ffbd87",
    color: "#254299",
    title: "Which building has my room 301?",
    role: "UX researcher & interface designer · Team prototype",
    tools: "Figma, campus survey, user flows, usability testing",
    intro:
      "CIT-U’s campus map was an image on Facebook. You could zoom in, but you couldn’t search for a room. Our team designed NavU to get a student from a class schedule to the right door.",
    question: "What if the same room number appears twice?",
    insight:
      "Searching for “301” brings up the building and floor with each result. Students can save rooms in My Classes, preview a route in 2D or 3D and use a QR code to establish where they are.",
    contribution:
      "I worked on onboarding, QR scanning, saved places, multi-stop routes and the map. I prototyped NavAR to explore how arrows and distance cues could fit over a camera view. The walkthrough uses a video of our campus to illustrate that interaction.",
    links: [
      ["View in Figma", "https://www.figma.com/design/h981ildHFNZQXtHN6IOe5o/NavU-Mockup?node-id=144-74"],
      ["“I’m Lost” flow", "https://www.figma.com/design/h981ildHFNZQXtHN6IOe5o/NavU-Mockup?node-id=171-847"],
    ],
  },
  {
    id: "hangout",
    name: "HangOut",
    tint: "#b8a6eb",
    color: "#6530aa",
    title: "From a tap on RSVP to a scan at the door.",
    role: "UI design, system design & development",
    tools: "Figma, React, Kotlin, Spring Boot",
    intro:
      "I designed and developed HangOut for students and community organizers running small events. Guests need to know whether they have a spot. Hosts need to know which reservations still need attention.",
    question: "What does “reserved” mean for a paid event?",
    insight:
      "For a free event, the guest can go straight from RSVP to a QR ticket. A paid event adds a handoff. The guest uploads proof of an e-wallet payment, the host reviews it and approval unlocks the ticket.",
    contribution:
      "I wrote the system design document and mapped those states across web and Android. I kept the fee, time and capacity together on the event page and put RSVP within thumb reach on mobile. At capacity, the design disables RSVP to prevent another reservation.",
    links: [
      ["View in Figma", "https://www.figma.com/design/HWQbCo3WGb4B35GBG7BFxm/HangOut?node-id=8-41"],
      ["Web code", github + "hangout"],
      ["Android code", github + "hangout-android"],
    ],
  },
  {
    id: "lexicon",
    name: "Lexicon",
    tint: "#195553",
    color: "#115351",
    title: "From a gold wordmark to a one-night stay.",
    role: "Brand & mobile UI designer · Concept",
    tools: "Figma, Canva, visual identity, print design, video editing",
    intro:
      "Lexicon is a hotel concept for travelers who want a special stay within a budget. I designed its identity, print materials and core mobile screens, then made a short pitch to show how a guest would book a room.",
    question: "What kind of room is a Chamber Royale?",
    insight:
      "A guest comparing rooms needs more than a grand name. In the brand presentation I paired Chamber Royale with Standard Room, from ₱2,000 a night, and Imperial Suite with Deluxe Room, from ₱3,500. The room names carry the theme while the categories and prices explain the choice.",
    contribution:
      "In the mobile prototype, I gave the dates, room and guest count separate edit actions. A guest can correct just the dates, then check breakfast, fees and the final total together. The pitch shows how the confirmation screen would complete the flow.",
    links: [
      [
        "View in Figma",
        "https://www.figma.com/design/Y2TdAsPcxmYgs7MFRCPJ2q/Lexicon---Sabandal?node-id=2-76",
      ],
      [
        "Reservation summary",
        "https://www.figma.com/design/Y2TdAsPcxmYgs7MFRCPJ2q/Lexicon---Sabandal?node-id=120-327",
      ],
    ],
  },
  {
    id: "harborhop",
    name: "HarborHop",
    tint: "#ffcc87",
    color: "#804109",
    title: "Compare sailings across ferry lines.",
    role: "All UI design & front-end development · Team",
    tools: "HTML, CSS, JavaScript, Django, Barkota API",
    intro:
      "A passenger looking for a ferry from Cebu to Cagayan de Oro needs to compare schedules, seats and prices across operators. Our booking app pulls current sailings and fares from the Barkota API.",
    question: "What should stay visible while choosing a sailing?",
    insight:
      "I kept the route, dates and passenger count above the results. Each departure shows the operator, time, seat choice and fare. A separate summary keeps the outbound and return legs in view while the passenger compares options.",
    contribution:
      "I designed and built the entire interface for our team. For staff, I turned the same booking data into a dashboard with reservation counts, refunds and shortcuts to manage bookings, users and shipping lines.",
    links: [["View on GitHub", github + "HarborHop"]],
  },
  {
    id: "brlo",
    name: "BRLO",
    tint: "#c1d5fa",
    color: "#244e9a",
    title: "Business Registration & Licensing Office",
    role: "Website designer & developer · Business Registry 2026",
    tools: "HTML, CSS, JavaScript",
    intro:
      "I built a static website for an Entrepreneurship 1 simulation at Central Mindanao University Laboratory High School. Grade 12 students had to secure a business permit before they could open their enterprises.",
    question: "What if you only remember the class section?",
    insight:
      "I paired name search with four section filters. Choosing Archimedes, Aristotle, Galileo or Kepler narrows the directory to that class. Business cards show a photo, a short description and registration details.",
    contribution:
      "The About page explains the simulated office, where to reach it and how long a permit takes. The site records the 2025–26 school year. The subject instructor supervised the permits, which were valid through May 2026.",
    links: [
      ["View registry", "https://brlo.netlify.app/"],
      ["GitHub", github + "brlo"],
    ],
  },
  {
    id: "routago",
    name: "RoutaGo",
    tint: "#abcffe",
    color: "#1c52a6",
    title: "“Unsay sakyan from IT Park to Colon?”",
    role: "Chat UI & response handling · CogentX team",
    tools: "Streamlit, Python, retrieval-augmented generation (RAG), Ollama",
    intro:
      "A newcomer to Cebu might know the mall where they’re going and have no idea which jeepney to board. Our team built RoutaGo so riders could ask in everyday language and follow familiar landmarks.",
    question: "How do you make a route readable at a glance?",
    insight:
      "I worked on the chat interface and the code that keeps internal tool calls out of the conversation. The answer brings the jeepney code and boarding point forward, then lists landmarks, transfers and where to get off. A map makes the direction of travel easier to check.",
    contribution:
      "In our prototype, Python retrieves matching entries from a local route dataset before the model writes its reply. Riders can also look up a code in Route Explorer or check an estimated fare. The underlying routes are static, so the assistant can’t predict live traffic or arrival times.",
    links: [
      ["Try RoutaGo", "https://congentx--chatbot-routago-chourcjek9m2l6daskdtjw.streamlit.app/"],
      ["Team GitHub", "https://github.com/Choovyy/CongentX--Chatbot-RoutaGo"],
    ],
  },
  {
    id: "sharehub",
    name: "ShareHub",
    tint: "#f5c8b4",
    color: "#902e32",
    ...sharehubStory,
    links: [],
  },
  {
    id: "studysync",
    name: "StudySync",
    tint: "#ace1db",
    color: "#22615c",
    title: "My first Android app, one deadline at a time.",
    intro:
      "StudySync was my first Android project. A teammate and I built a student organizer for schedules, tasks and journal entries. Try the sample checklist above to see how a task tracks progress.",
    role: "Android development & wireframing · Team",
    tools: "Kotlin, Android Studio",
    question: "What does a student need between classes?",
    insight:
      "We used early wireframes to decide what should appear first. The schedule opens on today’s classes and the task list puts the closest deadline first.",
    contribution:
      "A task like “submit a team report” hides several smaller steps. We added checkpoints so students could mark one step complete and see how much was left. It taught me how a change in task state should update the screen.",
    links: [],
  },
];
