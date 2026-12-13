// These dimensions are export targets. The site accepts other resolutions of the same shape.
const assetPlan = (() => {
  const phone = [1170, 2532];
  const studyPhone = [1080, 2340];
  const desktop = [1640, 1000];
  const wide = [1920, 1080];
  const navScreen = [440, 956];
  const web = [1680, 1080];
  const logo = [512, 512];
  const item = (filename, size, subject, opening = false) => ({ filename, size, subject, opening });
  return {
    readlr: {
      name: "Readlr",
      files: {
        rd1: item(
          "01-reading-world.png",
          [2559, 1336],
          "The reading world with Milo and the cover of The First Gate.",
          true,
        ),
        read3: item(
          "02-books.mp4",
          [1920, 1002],
          "9.5 s. Browse the carousel and open Hall of Changing Words.",
        ),
        read6: item(
          "03-word-building.mp4",
          [1920, 1010],
          "11.5 s. Match sounds, build “am” on the letter train and read it to open the gate.",
        ),
        milo: item(
          "04-mascot.svg",
          [600, 600],
          "Milo in a resting pose. The transparent vector scales to any display size.",
        ),
      },
    },
    yonder: {
      name: "Yonder",
      files: {
        yon1: item(
          "01-timeline.png",
          [2545, 1336],
          "Baguio weekend itinerary with daily activities and the running budget.",
          true,
        ),
        yon3: item("02-tripboard.png", [2543, 1342], "Show those same stops as pinned photo cards."),
        yon2: item("03-map.png", [2543, 1342], "Show the same trip on the map with its pins and budget."),
        yon4: item("04-landing.png", [2559, 1341], "Capture the first visit with the boarding pass design."),
        yon5: item("05-trips.png", [2549, 1342], "Show a returning traveler’s trip cards using sample data."),
      },
    },
    navu: {
      name: "NavU",
      files: {
        nav2: item("01-library.png", navScreen, "Campus map with the university library preview open."),
        nav3: item("02-route.png", navScreen, "Route overview from NGE207 to GLE201."),
        nav7: item(
          "03-straight.png",
          navScreen,
          "Straight-ahead guidance with the recovery action visible.",
          true,
        ),
        nav8: item("04-turn.png", navScreen, "Right turn with the updated arrow and instruction.", true),
        walk: item(
          "05-ar.mp4",
          phone,
          "6.77 s. Silent NavAR video prototype with arrows tracked to the paving under the covered walkway.",
          true,
        ),
      },
    },
    hangout: {
      name: "HangOut",
      files: {
        hang1: item(
          "01-discover-web.png",
          web,
          "Desktop home with a hosted event and activity summary.",
          true,
        ),
        hang6: item(
          "02-discover-mobile.png",
          phone,
          "Android home showing the same event in the feed.",
          true,
        ),
        hang3: item(
          "03-event-web.png",
          web,
          "Desktop event details with the date, location and RSVP visible.",
        ),
        hang7: item(
          "04-event-mobile.png",
          phone,
          "Android details for the same event with the RSVP at the bottom.",
        ),
        hang5: item(
          "05-host-mobile.png",
          phone,
          "Host dashboard with payment proofs waiting for review. Use sample names.",
        ),
      },
    },
    lexicon: {
      name: "Lexicon",
      files: {
        lex1: item(
          "01-home.png",
          phone,
          "Hotel home with the hero photograph and booking entry point.",
          true,
        ),
        lex2: item("02-search.png", phone, "Show the search form with sample dates and guest count."),
        lex3: item("03-dates.png", phone, "Show the calendar with a highlighted stay.", true),
        lex4: item("04-rooms.png", phone, "Capture room options, prices and amenities.", true),
        lex5: item("05-review.png", phone, "Booking summary with the dates, room and total."),
        brand: item(
          "06-brand.png",
          wide,
          "One identity board with the mark, stationery, brochure and selected UI.",
        ),
        lexCover: item(
          "07-cover.webp",
          wide,
          "Brand presentation cover with the hotel and gold wordmark. Also used as the video poster.",
        ),
        lexPosition: item(
          "08-positioning.webp",
          wide,
          "Luxury for All slide from the Lexicon brand presentation.",
        ),
        lexPitch: item(
          "09-pitch.mp4",
          wide,
          "Full silent concept pitch, 30.53 seconds. Chapter links are timed to this cut.",
        ),
      },
    },
    harborhop: {
      name: "HarborHop",
      files: {
        ferry1: item(
          "01-passenger.png",
          desktop,
          "Passenger search results with sailing times, seats and fares.",
          true,
        ),
        ferry2: item(
          "02-admin.png",
          desktop,
          "Administrator dashboard with booking controls and sample counts.",
        ),
        harbor: item("03-full-page.png", desktop, "Round-trip search panel on the harbor background."),
      },
    },
    brlo: {
      name: "BRLO",
      files: {
        brlo1: item("01-home.png", desktop, "Opening section of the promotional site with navigation.", true),
        brlo3: item("02-shortcuts.png", desktop, "About page with contact information and office hours."),
        brlo2: item(
          "03-directory.png",
          desktop,
          "Business registry with the section filters and results visible.",
        ),
      },
    },
    routago: {
      name: "RoutaGo",
      files: {
        route2: item("01-chat.png", desktop, "Initial chat screen with the welcome message and input.", true),
        route3: item(
          "02-sm-city.png",
          desktop,
          "Sample SM City to Colon response. Include the boarding point and jeepney code.",
        ),
        route4: item(
          "03-route-finder.png",
          desktop,
          "Route Explorer showing the 01K route from V. Urgello Street to Parkmall.",
        ),
        route1: item(
          "04-logo.png",
          logo,
          "Transparent square app mark. Keep the artwork clear of the corners.",
        ),
      },
    },
    sharehub: {
      name: "ShareHub",
      files: {
        standup: item(
          "01-standup.png",
          [1356, 1155],
          "Sprint 5 daily progress log, days 6 and 7. Use only the excerpt with no personal or account information.",
        ),
        shareAccess: item(
          "02-sign-in.png",
          [2559, 1339],
          "The team’s ShareHub sign-in screen for CIT-U students, shown with Sprint 1 and the project preview.",
        ),
      },
    },
    studysync: {
      name: "StudySync",
      files: {
        studyWelcome: item(
          "01-welcome.jpeg",
          studyPhone,
          "Sign-in screen. The case study also uses the cap and arrows at the top as the logo.",
          true,
        ),
        studySchedule: item(
          "02-schedule.jpeg",
          studyPhone,
          "Monday timetable and countdown to MATH 211.",
          true,
        ),
        studyTasks: item("03-tasks.jpeg", studyPhone, "Activity 1 before adding checkpoints (0/0)."),
        studySteps: item(
          "04-checkpoints.jpeg",
          studyPhone,
          "Activity 1 with two unchecked checkpoints (0/2).",
        ),
        studyJournal: item("05-journal.jpeg", studyPhone, "Journal entry with a campus photo and date."),
        studySettings: item(
          "06-settings.jpeg",
          studyPhone,
          "Profile, notification switch and developer link.",
        ),
        studyTeam: item("07-team.jpeg", studyPhone, "About the Developers with both team members."),
      },
    },
  };
})();
if (typeof module !== "undefined") module.exports = assetPlan;
