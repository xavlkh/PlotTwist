# PlotTwist

**A 2D floorplan, tag-rule, and shift allocator for CCA fairs, open houses, and pop-up markets.**

[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black&style=flat-square)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black&style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Create React App](https://img.shields.io/badge/Create%20React%20App-5.0.1-09D3AC?logo=createreactapp&logoColor=white&style=flat-square)](https://create-react-app.dev/)
[![Node.js 18+](https://img.shields.io/badge/Node.js-18%2B-5FA04E?logo=nodedotjs&logoColor=white&style=flat-square)](https://nodejs.org/)
[![C304](https://img.shields.io/badge/C304-Cloud%20App%20Development-0B3D91?style=flat-square)](#setup-and-run)
[![CA1](https://img.shields.io/badge/CA1-Frontend%20Prototype-2F6F4E?style=flat-square)](#ca1-submission-checklist)
[![Academic use](https://img.shields.io/badge/License-Academic%20use-6B7280?style=flat-square)](#academic-integrity-and-ai-use)

**C304 Cloud App Development** · CA1 Frontend Solution Proposal and Prototype · AY2026 Semester 2

---

> **Prototype status:** CA1 frontend build in progress. The [submission checklist](#ca1-submission-checklist) records what is done; do not treat planned items as finished.

## Contents

- [Setup and run](#setup-and-run)
- [Problem and users](#problem-and-users)
- [Features and views](#features-and-views)
- [Component tree](#component-tree)
- [Mock data and CA2 entities](#mock-data-and-ca2-entities)
- [Planned API endpoints for CA2](#planned-api-endpoints-for-ca2)
- [Team and evidence](#team-and-evidence)
- [Repository and commit insights](#repository-and-commit-insights)
- [Frontend screenshots](#frontend-screenshots)
- [CA1 submission checklist](#ca1-submission-checklist)
- [Academic integrity and AI use](#academic-integrity-and-ai-use)

## Setup and run

### Prerequisites
* **Node.js** 18 or newer
* **npm** 9 or newer (bundled with Node.js)

### Local Development Setup
```bash
git clone [GITHUB_REPO_URL]
cd plottwist
npm install
npm start
```

* `npm start` runs the Create React App development server at `http://localhost:3000`.
* The app is desktop-first. Use a browser window at least 1280 px wide so the full floorplan stays readable.
* `npm test` runs Jest and React Testing Library in watch mode.

### Available scripts

| Command | What it does |
| :--- | :--- |
| `npm start` | Start the development server with hot reload. |
| `npm test` | Run the Jest and React Testing Library suite. |
| `npm run build` | Create an optimized production build in `build/`. |
| `npm run eject` | Copy CRA configuration into the project. Do not run this for CA1. |

### Target project structure

```text
src/
├── App.js                 # top-level state and view switching
├── components/            # Navbar, TimeScrubber, FloorGrid, ZoneTile, ...
├── pages/                 # FloorplanStudioPage, RequestFormPage, ScheduleLookupPage
├── data/mockEvents.js     # event presets, zones, bookings
└── utils/conflictChecker.js
```

These paths are the target layout for the CA1 build; check the repository before assuming a file exists.

---

## Problem and users

### C304 Broad Domain
* **Primary Domain:** Event, activity, or participation coordination
* **Supporting Alignment:** Resource, inventory, or facility tracking; Small business, club, or organization workflow support

### Problem Statement
Organizers of school CCA fairs, open houses, pop-up markets, book conventions, and shared lab showcases still allocate physical spaces using **blind 1D spreadsheets (`Booths_v4.xlsx`), static PDF/MS Paint maps, and scattered WhatsApp/Telegram messages**. Because spreadsheets treat physical booths as isolated text rows and static maps cannot track changing shift schedules, organizers repeatedly suffer from:
1. **Unseen Neighbor Clashes:** Incompatible booths (e.g., loud live performances next to quiet counselling/demo booths, competing identical genres side-by-side, or high-queue signing tables choking narrow aisles) only discovered on setup morning.
2. **Utility & Space Mismatches:** Teams bringing high-power equipment or large queues are accidentally placed at spots lacking power outlets or wide-aisle clearance.
3. **Shift-Rotation & Double-Booking Chaos:** When clubs or speakers share booths across morning/afternoon time slots, manual schedule edits leave different sub-teams following outdated PDF versions.
4. **Dead-Zone Imbalances:** Back corners or end rows receive zero anchor attractions, causing uneven foot traffic.

### Real-World Research Context
* **Tool Gap:** Small-and-medium organizers (44.6% of the event sector, IMARC Oct 2026) still rely heavily on spreadsheets and email, while 81% of planners juggle 2–5 disconnected tools that drift out of sync by event day.
* **Pricing Barrier:** Commercial floorplan platforms such as `ExpoFP` ($149–$599/mo or $990–$2,100/event), `Map D` ($1,250–$2,499/event), `Cvent Social Tables` ($150/mo Pro), and `Skedda` ($99–$349/mo) are priced out for student clubs and small community events—and still lack combined **hourly shift scrubbing + configurable neighbor-compatibility rules**.
* **Local Relevance:** Singapore exhibition and school carnival guides highlight frequent setup-day electrical surprises (40–60% unplanned utility issues), narrow-aisle crowd bottlenecks at pop-up/art book fairs, and manual site walkthroughs to track power drops and noise conflicts.

### Research sources

| Claim | Source | Link |
| :--- | :--- | :--- |
| 44.6% of small organizers still rely on spreadsheets and email | IMARC, Oct 2026 | `[Add link]` |
| 81% of planners use 2-5 disconnected tools | `[Add source]` | `[Add link]` |
| 40-60% of Singapore exhibitors report utility surprises | `[Add source]` | `[Add link]` |
| ExpoFP, Map D, Social Tables, and Skedda pricing | Vendor pricing pages | `[Add links]` |

If the team cannot supply a URL for a number, remove the number and keep the qualitative claim. Do not invent a citation.

### Target users and needs

| User | Responsibilities | Needs | Where the app helps |
| :--- | :--- | :--- | :--- |
| Primary: organizer (CCA IC, student council, fair coordinator) | Lays out zones, reviews requests, resolves clashes, manages shift handover | A live 2D map, clear conflict reasons, hourly scrubbing, one source of truth | Floorplan Studio, Conflict Inspector, Schedule Lookup |
| Secondary: participant (club, vendor, author, student team) | Submits space and utility needs, checks the assigned slot | A validated intake form, a clear confirmation, a way to find the map at the right hour | Request Form, Schedule Lookup, Jump to Hour |

### Why a Web App Is Suitable
A desktop-first React + Node.js web application replaces scattered messages and static spreadsheets with a single live source of truth—enabling interactive 2D grid rendering, instant rule validation, hourly time scrubbing, and (in CA2) multi-user role-based intake, persistent storage, and shareable live read-only links.

---

## Features and views

### Key CA1 Features

| Feature | What the user does | What the app shows |
| :--- | :--- | :--- |
| Multi-preset switcher | Switches between CCA Fair and Book Convention | Different zones, traits, and bookings |
| 2D CSS-grid floorplan | Scans zones and clicks a participant or a zone | Traits, current assignments, conflict glow |
| Rule engine | Places or moves a participant | Red, amber, or blue reason for each flag |
| Time scrubber | Drags from 09:00 to 21:00 | Occupancy and overlaps at the selected hour |
| Click-to-place | Selects a participant, then a zone | Assign, move, or unassign |
| Request form | Enters details, tags, and a time window | Inline errors, success banner, new booking |
| Schedule lookup | Searches, filters, and jumps to an hour | Status, empty state, map jump |

### Conflict rules

| Rule | Trigger | Visual | What the organizer sees |
| :--- | :--- | :--- | :--- |
| Hard clash | Missing required trait, or two bookings overlap on the same zone at the selected hour | Red tile | "Needs power; this zone has no outlet" or "Double-booked 14:00-16:00" |
| Neighbor clash | Orthogonally adjacent zones share a conflicting `spreadTag`; distance is `Math.abs(rowA - rowB) + Math.abs(colA - colB) === 1` | Amber tile | "Loud next to Quiet" or "Two HighQueue tables side by side" |
| Dead zone | A section has no `Anchor` draw or an unbalanced mix | Blue notice | "Back corner has no anchor draw" |

### Page / View Structure & Intended Navigation Flow
*(CA1 uses state-based view switching via `<Navbar />`; CA2 will upgrade these views into React Router URLs.)*

```text
[Top Navigation Bar]
 ├── View 1: Floorplan Studio (/events/:id/floorplan)
 │     ├── Switch Event Preset (CCA Fair / Book Fair)
 │     ├── Scrub Time Slider (09:00 – 21:00)
 │     ├── Click Participant Card ─▶ Click 2D Zone Tile (Assign / Move / Unassign)
 │     └── Inspect Conflicts in Conflict Inspector Panel
 │
 ├── View 2: Submit Space Request (/events/:id/request)
 │     ├── Fill Participant Details, Time Slot, & Requirement Tags
 │     ├── Client-Side Validation & Feedback Banner
 │     └── Quick Action: "View Request in Floorplan Studio"
 │
 └── View 3: Schedule & Lookup (/events/:id/schedule)
       ├── Search & Filter Bookings (Status / Tag / Hour)
       ├── Empty / No-Result State Handling
       └── Quick Action: "Jump to Hour on Map" (navigates back to View 1 at booking.startHour)
```

### Suggested demo path

1. Open Floorplan Studio and switch from CCA Fair to Book Convention. Point out the trait icons.
2. Select a participant that requires power and place it on a zone without `hasPower`. Show the red reason.
3. Place two incompatible `spreadTag` participants in adjacent zones. Show the amber reason.
4. Scrub to 14:00. Show the seeded double-booking.
5. Submit a request with `endHour <= startHour`. Show the inline error, fix it, and submit.
6. Open Schedule, filter to Conflicts, and use Jump to Hour.

### CA1 requirements coverage

| CA1 requirement | Where it is demonstrated |
| :--- | :--- |
| React and JavaScript | Entire app; no TypeScript or backend in CA1 |
| Multiple meaningful views | Floorplan Studio, Request Form, Schedule Lookup |
| Clear component responsibilities | Component tree; each component has one job |
| Props between components | `App` passes zones, bookings, and handlers to pages and children |
| State for changing data | `activeView`, `selectedHour`, `selectedBookingId`, form fields, filters |
| Form with validation | `SpaceRequestForm` checks required fields, time order, and duplicate titles |
| List from an array of objects | Floorplan zones, participant cards, booking rows |
| Conditional rendering | Conflict glows, empty states, validation messages, selected states |
| Each student owns work | Team ownership table |
| Mock data maps to CA2 | `mockEvents`, `mockZones`, `mockBookings` mirror Events, Zones, Bookings |

---

## Component tree

```text
App (holds top-level state: events, activeEventId, zones, bookings, activeView, selectedHour, selectedBookingId)
├── Navbar (props: activeView, setActiveView, activeEvent, events, onSelectEvent, conflictCount)
│
├── [View 1] FloorplanStudioPage
│    ├── StudioStatsBar (props: activeCount, unassignedCount, conflictCount)
│    ├── TimeScrubber (props: startHour, endHour, selectedHour, onHourChange)
│    ├── ParticipantSidebar (props: bookings, selectedHour, selectedBookingId, onSelectBooking, filterStatus, setFilterStatus)
│    │    └── ParticipantCard (props: booking, isSelected, hasConflict, onSelect)
│    ├── FloorGrid (props: zones, bookings, selectedHour, selectedBookingId, conflictsByZone, onAssignZone, onUnassignZone)
│    │    └── ZoneTile (props: zone, activeBookings, conflictDetails, isHighlighted, onClickZone, onUnassign)
│    └── ConflictInspector (props: conflicts, selectedZone, zones, onJumpToZone)
│
├── [View 2] RequestFormPage
│    └── SpaceRequestForm (props: activeEvent, existingBookings, onAddBooking, onNavigateToStudio)
│         └── TagSelector (props: availableTags, selectedTags, onToggleTag)
│
└── [View 3] ScheduleLookupPage
     ├── ScheduleFilterBar (props: searchQuery, statusFilter, onSearchChange, onFilterChange)
     ├── BookingTable / BookingList (props: filteredBookings, zones, onJumpToMap, onDeleteBooking)
     │    └── BookingRow (props: booking, assignedZoneLabel, status, onJumpToMap, onDelete)
     └── EmptyStateNotice (conditional: shown when filteredBookings.length === 0)
```

---

## Mock data and CA2 entities

### CA1 Mock Data (`src/data/mockEvents.js`)
CA1 uses structured local JavaScript arrays/objects designed to mirror the exact relational entities planned for CA2:
* **`mockEvents`:** 2 event presets (`"CCA Fair — Hall A"` and `"Book Convention — Atrium"`), defining operating hours (`9`–`21`) and 2D grid dimensions (`rows: 3, cols: 4`).
* **`mockZones`:** 12 zone objects per event (`B1`–`B12`), each storing grid coordinates (`row`, `col`), area label (`"Entrance"`, `"Center"`, `"Back Corner"`), and physical trait arrays (`["hasPower", "wideAisle", "corner"]`).
* **`mockBookings`:** 8–10 realistic participants per event (including **2–3 intentional pre-seeded conflicts** at peak hours like `14:00` so conflict detection and time scrubbing are immediately demonstrable on first load).

### Planned Backend Data Entities (CA2 Database Schema)

| Entity | Key Fields & Data Types | Relationships / Purpose |
| :--- | :--- | :--- |
| **`Users`** | `id` (PK), `name` (String), `email` (String, Unique), `passwordHash` (String), `role` (`"organizer"` \| `"participant"`), `organizationName` (String), `createdAt` (Timestamp) | Supports role-based auth (`Organizer` manages layouts/approvals; `Participant` submits/tracks own requests). |
| **`Events`** | `id` (PK), `title` (String), `eventDate` (Date), `startHour` (Int), `endHour` (Int), `rows` (Int), `cols` (Int), `presetType` (String), `isPublished` (Boolean), `createdBy` (FK → `Users.id`) | Represents each fair/event space configuration and controls public live-map publishing. |
| **`Zones`** | `id` (PK), `eventId` (FK → `Events.id`), `label` (String), `row` (Int), `col` (Int), `areaName` (String), `traits` (JSON/Array of Strings) | Represents each physical booth/table slot on the 2D grid and its physical capabilities. |
| **`Bookings`** | `id` (PK), `eventId` (FK → `Events.id`), `zoneId` (FK → `Zones.id`, Nullable), `userId` (FK → `Users.id`), `title` (String), `category` (String), `requires` (JSON/Array), `spreadTag` (String \| Null), `drawLevel` (`"Anchor"` \| `"Standard"` \| `"Quiet"`), `startHour` (Int), `endHour` (Int), `status` (`"pending"` \| `"assigned"` \| `"conflict"` \| `"rejected"`), `notes` (String) | Stores participant requests, shift windows, tag requirements, and live zone assignments. |

---

## Planned API endpoints for CA2

| Method | Path | Purpose | Auth / Role | Expected Data (Request → Response) |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new organizer or participant account | Public | **Req:** `{ name, email, password, role, organizationName }`<br>**Res (201):** `{ user: { id, name, email, role }, token }` |
| `POST` | `/api/auth/login` | Authenticate user and issue JWT token | Public | **Req:** `{ email, password }`<br>**Res (200):** `{ token, user: { id, name, role, organizationName } }` |
| `GET` | `/api/events` | Retrieve list of available/managed events | Authenticated | **Req:** Query `?publishedOnly=true` (optional)<br>**Res (200):** `[{ id, title, eventDate, startHour, endHour, rows, cols, isPublished }]` |
| `POST` | `/api/events` | Create a new event and auto-seed grid zones | Organizer | **Req:** `{ title, eventDate, startHour, endHour, rows, cols, presetType }`<br>**Res (201):** `{ event, zones: [...] }` |
| `GET` | `/api/events/:id` | Fetch full event layout, zones, and bookings | Authenticated / Public (if published) | **Req:** Param `id`<br>**Res (200):** `{ event, zones: [...], bookings: [...] }` |
| `PATCH` | `/api/zones/:zoneId` | Update physical traits of a booth/zone | Organizer | **Req:** `{ traits: ["hasPower", "wideAisle"], areaName }`<br>**Res (200):** `{ updatedZone }` |
| `POST` | `/api/events/:id/bookings` | Submit a new participant space & tag request | Participant / Organizer | **Req:** `{ title, category, requires, spreadTag, drawLevel, startHour, endHour, notes }`<br>**Res (201):** `{ booking }` |
| `PATCH` | `/api/bookings/:id/assign` | Assign/move booking to a zone (or `null`) + validate overlaps/rules | Organizer | **Req:** `{ zoneId }`<br>**Res (200):** `{ booking, detectedConflicts: [...] }` |
| `GET` | `/api/bookings/:id/suggest` | Score empty compatible zones for a booking | Organizer | **Req:** Param `bookingId`<br>**Res (200):** `[{ zoneId, label, score, reasons: [...] }]` |
| `PATCH` | `/api/bookings/:id` | Edit time slot, tags, or booking details | Owner (if pending) / Organizer | **Req:** `{ startHour?, endHour?, requires?, spreadTag?, status? }`<br>**Res (200):** `{ updatedBooking }` |
| `DELETE` | `/api/bookings/:id` | Cancel or remove a space request | Owner / Organizer | **Req:** Param `id`<br>**Res (200):** `{ message: "Booking deleted", id }` |

### Risks and CA2 next steps

| Risk now | Impact | CA2 plan |
| :--- | :--- | :--- |
| A refresh resets state | Assignments are lost | Persist events, zones, and bookings in the database |
| No authentication | Anyone can edit | Add JWT auth and organizer/participant roles |
| Desktop-first layout | Small screens are cramped | Add responsive breakpoints and a read-only mobile map |
| Mock data only | No real intake | Add APIs and server-side validation |
| Conflict rules run only on the client | Rules can be bypassed | Reuse the same rules in API validation |

---

## Team and evidence

### Team Ownership Summary
*(Edit rows to match 2 or 3 students and replace bracketed fields with actual file paths and commit hashes.)*

| Student | Owned page, component, or feature | Key files | Commit references |
| :--- | :--- | :--- | :--- |
| **[Student 1 Name (`StudentID`)]** | **Floorplan Studio & Rule Engine:** Built 2D `FloorGrid`, `ZoneTile` conditional conflict glows, and spatial/time-overlap validation logic (`requires`, `spreadTag`, `drawLevel`, Manhattan neighbor checks). | `src/components/FloorGrid.jsx`, `src/components/ZoneTile.jsx`, `src/utils/conflictChecker.js` | `[commit pending]` |
| **[Student 2 Name (`StudentID`)]** | **Time Scrubber & Assignment Controls:** Built `TimeScrubber` range slider, `ParticipantSidebar` click-to-assign queue, `ConflictInspector` explanations, and `StudioStatsBar`. | `src/components/TimeScrubber.jsx`, `src/components/ParticipantSidebar.jsx`, `src/components/ConflictInspector.jsx` | `[commit pending]` |
| **[Student 3 Name (`StudentID`)]** | **Request Intake, Schedule Lookup & Mock Presets:** Built `SpaceRequestForm` with inline validation/feedback, `ScheduleLookupPage` search/filter/empty states, `Navbar`, and `mockEvents.js` presets. | `src/components/SpaceRequestForm.jsx`, `src/pages/ScheduleLookupPage.jsx`, `src/data/mockEvents.js` | `[commit pending]` |

Every row must name at least one page, component, or feature, one file, and one commit or `[commit pending]`.

### Individual contribution evidence

| Student | 3-minute code explanation video | Improvement made after testing |
| :--- | :--- | :--- |
| `[Student 1 Name (StudentID)]` | `[Video link]` | After testing, users saw red/amber tile borders but didn't know which rule failed, so I added explicit trait icons (`⚡`, `↔`) and conflict reason badges inside `ZoneTile.jsx`. |
| `[Student 2 Name (StudentID)]` | `[Video link]` | Added a "Highlight Compatible Spots" helper and instant unassigned counter after testers struggled to spot plug-equipped empty booths during busy hours. |
| `[Student 3 Name (StudentID)]` | `[Video link]` | Added a "Jump to Hour on Map" button inside `ScheduleLookupPage` and preset switching after feedback showed users wanted to test quiet book-convention rules separately from CCA fair rules. |

Each video explains one component or function the student wrote, in their own words, and points to the file listed in the ownership table.

2-person teams: delete the third row in both tables and redistribute the Schedule and Request Form ownership.

---

## Repository and commit insights

- **Repository:** [GITHUB_REPO_URL]
- **Lecturer collaborator:** [Lecturer GitHub username]
- **Default branch:** master

GitHub Insights counts commits on the default branch, so every member must push before the screenshot is taken.

### GitHub commit insights

| Evidence | File | Status |
| :--- | :--- | :--- |
| Contributor commit distribution | `screenshots/github-insights.png` | Pending capture |

Capture GitHub, Insights, Contributors after all members have pushed.

---

## Frontend screenshots

| View | File | What to show | Status |
| :--- | :--- | :--- | :--- |
| Floorplan Studio | `screenshots/floorplan-studio.png` | 2D grid, one red tile, one amber tile, scrubber at 14:00 | Pending capture |
| Request Form | `screenshots/request-form.png` | Filled form with one validation error visible | Pending capture |
| Schedule Lookup | `screenshots/schedule-lookup.png` | Conflict filter and Jump to Hour action | Pending capture |

Capture these after the views work, save them with the exact filenames, and add image embeds only for files that exist. The CA1 brief allows screenshots, but the GitHub Insights capture is required.

---

## CA1 submission checklist

### Build and behavior

- [ ] Three views render and switch from the navbar.
- [ ] Click-to-place assigns, moves, and unassigns a participant.
- [ ] The time scrubber filters bookings at the selected hour.
- [ ] Red, amber, and blue conflict states appear with a text reason.
- [ ] The request form rejects empty fields, `endHour <= startHour`, and duplicate titles.
- [ ] Schedule search, status filter, empty state, and Jump to Hour work.
- [ ] `npm test -- --watchAll=false` passes.
- [ ] `npm run build` succeeds.

### Evidence and submission

- [ ] The team table is complete for 2 or 3 members.
- [ ] Each member's 3-minute code explanation video is linked.
- [ ] Each member has one improvement note tied to testing or feedback.
- [ ] The repository URL is filled in and the lecturer is a collaborator.
- [ ] The prototype status callout matches the final state of the build.
- [ ] The GitHub Insights screenshot is captured after all commits.
- [ ] Frontend screenshots are captured and embedded, or clearly marked pending.
- [ ] Research links are filled in, or unsourced numbers are removed.
- [ ] The AI use statement names the tools and the work they assisted.
- [ ] The zip is named `C304_CA1_StudentID_StudentName`, excludes `node_modules`, and is submitted to SA by 7 Dec 2026, 8 AM.

## Academic integrity and AI use

- AI tools were used to draft and edit this README, check the setup commands against `package.json`, and review Markdown structure and links; the documentation assistant was OpenCode with DeepSeek V4.1 Flash.
- Every member reviewed, tested, and can explain the code they own.
- No AI-generated code, data, or text was submitted without verification.
- The team followed the RP AI-use and academic-integrity instructions.
