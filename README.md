# Dwight Angelo Sabandal · UI/UX and front-end portfolio

## Run the site

In PowerShell, open the portfolio folder and run the following commands.

```powershell
Set-Location "C:\Users\saban\Documents\2026-2027\Portfolio"
npm start
```

Open [the local portfolio](http://127.0.0.1:4173/). Press Ctrl+C in the terminal to stop it. On a fresh copy of the source, run `npm ci` once before starting.

## DS logo and Home Screen icon

The header uses [the transparent DS logo](public/icon.svg). Run `npm run icons` after changing the logo or [the blue glass background](brand/glass.svg). This rebuilds the browser and Home Screen PNGs in `public` and exports the standalone artwork as SVG and PNG files in `tmp/ds-kit`. The generated icons are included in the site, so deployment needs no extra build step.

The [web app manifest](public/manifest.webmanifest) opens the portfolio home in standalone mode. After deployment, open the site in Safari on your iPhone, choose **Share** and **Add to Home Screen**, turn on **Open as Web App** if shown, then tap **Add**. See [Apple’s iPhone guide](https://support.apple.com/guide/iphone/iphea86e5236/ios). The suggested name is **DS Portfolio**. The app needs an internet connection.

## Add project screens

Open the [asset checklist](Asset-checklist.html) in your browser to track all 47 assets. Choose **Opening screens** to fill all 15 device screens first, or **Videos** for the four videos. The checklist stays in the source folder and reads `asset-plan.js` and `public/media.js` locally.

Missing assets leave a blank device screen. Each project's `slots.txt` file inside [public/media](public/media/) lists the filename, pixel dimensions and shot. Use those sizes as export targets. Keep the proportions of the interface when using a different native resolution.

1. Put a screenshot or recording in the matching project folder. For example, save the Readlr opening screen as `public/media/readlr/01-reading-world.png`.
2. Use a single extension per slot. Choose PNG, JPG, JPEG, WebP, AVIF or SVG for images and MP4 or WebM for clips. Use still images for logos and the mascot. Export the interface without a device frame. The site adds the frame.
3. Run `npm run media` and refresh the browser. Starting the site with `npm start` also scans the folders. Removing a file and rescanning restores its blank placeholder.

The first four projects have full-width scroll animations. The showcase adds preview controls when a project has multiple matching screens. The case studies also use the files for close-ups, comparisons and walkthroughs. Check that the captions in `public/cases.js` still match the final exports.

| Project | Suggested first export | Format |
|---|---|---|
| [Readlr](public/media/readlr/slots.txt) | 01-reading-world | Landscape |
| [Yonder](public/media/yonder/slots.txt) | 01-timeline | Desktop |
| [NavU](public/media/navu/slots.txt) | 05-ar, 03-straight and 04-turn | Phone video and screens |
| [HangOut](public/media/hangout/slots.txt) | 01-discover-web and 02-discover-mobile | Desktop and phone |
| [Lexicon](public/media/lexicon/slots.txt) | 01-home | Phone |
| [HarborHop](public/media/harborhop/slots.txt) | 01-passenger | Desktop |
| [BRLO](public/media/brlo/slots.txt) | 01-home | Desktop |
| [RoutaGo](public/media/routago/slots.txt) | 01-chat | Desktop |
| [ShareHub](public/media/sharehub/slots.txt) | 01-standup and 02-sign-in | Daily progress record and team sign-in screen |
| [StudySync](public/media/studysync/slots.txt) | 01-welcome and 02-schedule | Android sign-in and timetable |

## Edit and check

See [NavAR editing files](NavU-AR/README.md) for the motion-tracked clip and separate interface. Only the compressed silent video belongs in the site's `public/media/navu` folder.

- `public/index.html` contains the introduction, headshot, work experience, credentials, résumé and contact links.
- `public/projects.js` holds project descriptions, roles and links. `public/cases.js` contains the project interactions and ICONRES material. Direct links use hashes such as [Readlr](http://127.0.0.1:4173/#project/readlr).
- `public/sprints.js` and `public/sprints.css` contain the ShareHub case study, sprint timeline and daily progress excerpt.
- `public/app.js` handles navigation, project cards, previews and scroll effects. `public/optic.js` renders the WebGL background. The site supports reduced motion and includes a static fallback.
- `public/style.css` and `public/cases.css` control the layouts. The Inter font, license, headshot, awards, presentation material and badges are in `public/a`.
- `asset-plan.js` defines the shots, sizes and names. `media.cjs` scans the folders, adds missing guides and generates `public/media.js`.
- Run `npm test` with Google Chrome installed to check all ten projects, mobile and desktop navigation, accessibility with axe-core, the clipboard and the résumé download.

## Case study sources

These notes stay with the project source. Keep the underlying research and team files outside the public website.

| Case | Source and scope |
|---|---|
| Readlr | The ICONRES manuscript, pp. 8–10, covers formative feedback. The award is in `Certificate of Award.jpg`. The classroom results are from `02_Final_Editable_ACM_Manuscript.pdf`, pp. 8–11. The medians use 30 matched assessments. The survey and activity log cover 32 children. See the project management plan, p. 20, for roles. |
| Yonder | The supplied product notes describe the importer and expense rules. The equal-split example uses the ₱22,900 Baguio itinerary and ₱3,200 bus ride in the timeline screenshot. |
| NavU | `U&I_FINAL_REPORT.pptx`, slides 3–4 and 32–43, plus the original survey, rows 2–60, columns E and V. The prototype progress report, pp. 3–4, identifies Dwight’s work. |
| HangOut | `HangOut - System Design Document (1).pdf`, pp. 1–2, 4, 15–17 and 37. The ticket and payment flow describes the system design. |
| Lexicon | The cover and brand positioning are slides 1 and 5 of `lexicon-brand.pptx`. Slides 6 and 8 explain the room names and starting rates. The 1080p copy of `Video Pitch.mp4` is silent. If you recut the film, update `lexiconChapters` in `public/cases.js`. |
| HarborHop and BRLO | The supplied context and screenshots cover the Barkota integration and the 2025–26 school registry. The second BRLO screenshot has a legacy filename and shows the About page. |
| RoutaGo | `CogentX_ Midterm Project Proposal (1).pdf`, pp. 1–2 and 5, and `RoutaGo - CogentX PPT (1).pdf`, slides 7–14. The third screenshot shows Route Explorer for 01K. |
| ShareHub | The five sprint reports establish dates, roles and reviews. Sprint 1, p. 10, documents GitHub troubleshooting. Sprint 5, p. 6, supplies the excerpt for days 6 and 7. The original sign-in screenshot illustrates the team’s first milestone. |
| StudySync | Seven original 1080 × 2340 Android screenshots supply the tour. The logo comes from the sign-in screen. If the captures change, check the logo framing and navigation targets in `public/cases.css`. The sample checklist illustrates the checkpoint counts in `TaskAdapter.kt` and the ten-step limit in `AddEditTasksActivity.kt`. |

The December 14 LinkedIn text supplies the work history, education and credentials. The original résumé supplies the working scholar dates. All four résumé links use an unchanged copy of the owner’s PDF at `public/Dwight_Angelo_Sabandal_Resume.pdf`. The site does not sync profile changes automatically.

## Distribution

The ZIP is a static snapshot. Extract it and open `index.html`. To update the screens, work from this source folder and regenerate the snapshot after scanning the media. Only the contents of `public` belong on a static host. Keep `tmp`, `previous-media` and the personal project inventory private. The downloadable résumé includes the phone number and email address from the original résumé.
