# PlotTwist

**A 2D floorplan, tag-rule, and shift allocator for CCA fairs, open houses, and pop-up markets.**

![Status](https://img.shields.io/badge/Status-active-brightgreen?style=flat-square)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black&style=flat-square)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black&style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Create React App](https://img.shields.io/badge/Create%20React%20App-5.0.1-09D3AC?logo=createreactapp&logoColor=white&style=flat-square)](https://create-react-app.dev/)
[![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-5FA04E?logo=nodedotjs&logoColor=white&style=flat-square)](https://nodejs.org/)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue?style=flat-square)](https://www.gnu.org/licenses/gpl-3.0)

---

> **Prototype status:** CA1 is in progress. The mock data, conflict engine, and Floorplan Studio grid are built; the Request Form and Schedule Lookup views, screenshots, and evidence are still planned. The [submission checklist](#ca1-submission-checklist) records what is done; do not treat planned items as finished.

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

- **Node.js** 22 LTS or newer
- **npm** 10 or newer (bundled with Node.js)

This project is tested on Node 26.13.1 and npm 12.2.3.

### Local Development Setup

```bash
git clone https://github.com/xavlkh/PlotTwist
cd plottwist
npm install
npm start
```

- `npm start` runs the Create React App development server at `http://localhost:3000`.
- The planned CA1 floorplan is desktop-first; when it is built, use a browser window at least 1280 px wide so the full floorplan stays readable.
- `npm test` runs Jest and React Testing Library in watch mode.

### Available scripts

| Command         | What it does                                                      |
| :-------------- | :---------------------------------------------------------------- |
| `npm start`     | Start the development server with hot reload.                     |
| `npm test`      | Run the Jest and React Testing Library suite.                     |
| `npm run build` | Create an optimized production build in `build/`.                 |
| `npm run eject` | Copy CRA configuration into the project. Do not run this for CA1. |

### Target project structure

```text
src/
├── App.js                 # top-level state and view switching
├── components/            # Navbar, TimeScrubber, FloorGrid, ZoneTile, ...
├── pages/                 # FloorplanStudioPage, RequestFormPage, ScheduleLookupPage
├── data/
│   ├── mockEvents.js      # event presets, zones, bookings
│   └── mockEntities.js    # CA2 entity field lists
└── utils/conflictChecker.js
```

These paths are the target layout for the CA1 build; check the repository before assuming a file exists.

---

## Problem and users

### Domain: Resource, inventory, or facility tracking

### Problem Statement

Organizers of school CCA fairs, open houses, pop-up markets, book conventions, and shared lab showcases still allocate physical spaces using **blind 1D spreadsheets (for example, a booth allocation list), static PDF/MS Paint maps, and scattered WhatsApp/Telegram messages**. Because spreadsheets treat physical booths as isolated text rows and static maps cannot track changing shift schedules, organizers repeatedly suffer from:

1. **Unseen Neighbor Clashes:** Incompatible booths (e.g., loud live performances next to quiet counselling/demo booths, competing identical genres side-by-side, or high-queue signing tables choking narrow aisles) only discovered on setup morning.
2. **Utility & Space Mismatches:** Teams bringing high-power equipment or large queues are accidentally placed at spots lacking power outlets or wide-aisle clearance.
3. **Shift-Rotation & Double-Booking Chaos:** When clubs or speakers share booths across morning/afternoon time slots, manual schedule edits leave different sub-teams following outdated PDF versions.
4. **Dead-Zone Imbalances:** Back corners or end rows receive zero anchor attractions, causing uneven foot traffic.

### Real-World Research Context

- **Tool Gap:** IMARC's 2026 event management software report puts SMEs at 44.6% of the market by organization size and notes that the segment remains underpenetrated, with many small organizers still relying on manual processes and generic tools such as spreadsheets and email. Forrester's Q1 2024 B2B events survey, summarized by Hotel Online, also found that 73% of event teams use between one and five event technology solutions, so schedules, floorplans, and messages often sit in separate tools.
- **Pricing Barrier:** Commercial floorplan platforms are priced for venues and professional show organizers. As of 29 November 2026, `ExpoFP` lists DIY plans from $149/month and managed plans at $990, $1,500, or $2,100 for up to 100 booths; `Map D` lists Booth Sales at $1,250 per event and Booth Plus from $3,499; `Cvent Social Tables` lists $49 to $320/month with a 12-month commitment; and `Skedda` lists $99 to $199/month per space on its EMEA and APAC plans, billed annually. These prices are out of reach for student clubs and small community events. Our review of their public feature pages suggests they do not combine hourly shift scrubbing with configurable neighbor-compatibility rules.
- **Local Relevance:** Large Singapore venues plan power before build-up. The Sands Expo service manual requires booth layout plans to show power supply points and the estimated electrical load, caps noise at 75 dB(A), and requires aisles of at least 2.5 m (3 m for public exhibitions). Smaller events face the same constraints at a tighter scale: Singapore Art Book Fair booths can be as small as 120 x 150 cm with a 120 x 60 cm table, so a late change to one booth can affect the space beside it. A static plan does not carry hourly occupancy or tag compatibility, so the team has to reconcile the plan by hand on site.

### Research sources

| Claim                                                                                                                                                     | Source                                                                                 | Link                                                                                                                                                                             |
| :-------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SMEs account for 44.6% of the event management software market by organization size, and many still rely on spreadsheets and email                        | IMARC Group, Event Management Software Market 2026-2034                                | [IMARC report](https://www.imarcgroup.com/event-management-software-market)                                                                                                      |
| 73% of event teams use between one and five event technology solutions                                                                                    | Forrester Q1 2024 State of B2B Events Survey, summarized by Hotel Online (25 Mar 2025) | [Hotel Online summary](https://www.hotel-online.com/news/five-key-trends-shaping-venue-and-event-management-in-2025-and-beyond)                                                  |
| Exhibition layout plans must show power points and electrical load, aisles must be at least 2.5 m (3 m for public shows), and noise is capped at 75 dB(A) | Sands Expo and Convention Centre Service Manual, Sections 1 and 5.7                    | [Service manual PDF](https://www.isuog.org/static/uploaded/c9058f82-71dc-45e5-a22e52271ca1d57d.pdf)                                                                              |
| Singapore Art Book Fair booths can be as small as 120 x 150 cm with a 120 x 60 cm table                                                                   | Singapore Art Book Fair 2025 exhibitor FAQ                                             | [SGABF exhibitor FAQ](https://singaporeartbookfair.org/SGABF2025-FAQ-General-Questions)                                                                                          |
| ExpoFP, Map D, Cvent Social Tables, and Skedda pricing and feature pages                                                                                  | Vendor pricing pages, checked 29 Nov 2026                                              | [ExpoFP](https://expofp.com/pricing), [Map D](https://mapdevents.com/pricing/), [Social Tables](https://www.socialtables.com/pricing/), [Skedda](https://www.skedda.com/pricing) |

All links checked 29 November 2026. Vendor prices change, so recheck them before submission.

### Target users and needs

| User                                                           | Responsibilities                                                           | Needs                                                                                  | Where the app will help                               |
| :------------------------------------------------------------- | :------------------------------------------------------------------------- | :------------------------------------------------------------------------------------- | :---------------------------------------------------- |
| Primary: organizer (CCA IC, student council, fair coordinator) | Lays out zones, reviews requests, resolves clashes, manages shift handover | A live 2D map, clear conflict reasons, hourly scrubbing, one source of truth           | Floorplan Studio, Conflict Inspector, Schedule Lookup |
| Secondary: participant (club, vendor, author, student team)    | Submits space and utility needs, checks the assigned slot                  | A validated intake form, a clear confirmation, a way to find the map at the right hour | Request Form, Schedule Lookup, Jump to Hour           |

### Why a Web App Is Suitable

A desktop-first React + Node.js web application will replace scattered messages and static spreadsheets with a single live source of truth, enabling interactive 2D grid rendering, instant rule validation, hourly time scrubbing, and (in CA2) multi-user role-based intake, persistent storage, and shareable live read-only links.

---

## Features and views

### Planned CA1 features

The Floorplan Studio is built; the Request Form and Schedule Lookup views are still planned. The table below is the CA1 build target.

| Feature               | What the user will do                          | What the app will show                      |
| :-------------------- | :--------------------------------------------- | :------------------------------------------ |
| Multi-preset switcher | Switches between CCA Fair and Book Convention  | Different zones, traits, and bookings       |
| 2D CSS-grid floorplan | Scans zones and reads current assignments      | Traits, current assignments, conflict glow  |
| Rule engine           | Assigns or moves a participant                | Red, amber, or blue reason for each flag    |
| Time scrubber         | Drags from 09:00 to 21:00                      | Occupancy and overlaps at the selected hour |
| Booth dropdowns       | Chooses a booth for each participant           | Assign, move, or unassign                   |
| Request form          | Enters details, tags, and a time window        | Inline errors, success banner, new booking  |
| Schedule lookup       | Searches, filters, and jumps to an hour        | Status, empty state, map jump               |

### Planned conflict rules

| Rule           | Trigger                                                                                                                        | Visual      | What the organizer will see                                           |
| :------------- | :----------------------------------------------------------------------------------------------------------------------------- | :---------- | :-------------------------------------------------------------------- |
| Hard clash     | Missing required trait, or two bookings overlap on the same zone at the selected hour                                          | Red tile    | "Needs power; this zone has no outlet" or "Double-booked 14:00-16:00" |
| Neighbor clash | Orthogonally adjacent zones share a conflicting `spreadTag`; distance is `Math.abs(rowA - rowB) + Math.abs(colA - colB) === 1` | Amber tile  | "Loud next to Quiet" or "Two HighQueue tables side by side"           |
| Dead zone      | A section has no `Anchor` draw or an unbalanced mix                                                                            | Blue notice | "Back corner has no anchor draw"                                      |

**Key terms:** `spreadTag` is a compatibility label such as Loud, Quiet, or HighQueue; `drawLevel` is Anchor, Standard, or Quiet; an Anchor is a strong draw; a dead zone has no Anchor draw. `hasPower` and `wideAisle` are physical zone traits.

### Page / View Structure & Intended Navigation Flow

_(The CA1 build will use state-based view switching via `<Navbar />`; CA2 will upgrade these views into React Router URLs. The paths in parentheses are the planned CA2 routes.)_

```text
[Top Navigation Bar]
 ├── View 1: Floorplan Studio (/events/:id/floorplan)
 │     ├── Switch Event Preset (CCA Fair / Book Convention)
 │     ├── Scrub Time Slider (09:00 – 21:00)
 │     ├── Choose a Booth for Each Participant (Assign / Move / Unassign)
 │     └── Inspect Conflict Reasons on the Tiles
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

### Planned demo path (after the CA1 build is complete)

Run this only after the three views are implemented; it does not describe the current CRA starter.

1. Open Floorplan Studio and switch from CCA Fair to Book Convention. Point out the trait icons.
2. Choose a booth without `hasPower` for a participant that requires power. Show the red reason.
3. Assign two incompatible `spreadTag` participants to adjacent zones. Show the amber reason.
4. Scrub to 14:00. Show the seeded double-booking.
5. Submit a request with `endHour <= startHour`. Show the inline error, fix it, and submit.
6. Open Schedule, filter to Conflicts, and use Jump to Hour.

### Planned CA1 requirements coverage

The Floorplan Studio covers the React, component, prop, state, list, and conditional-rendering rows. The request form and schedule rows are still planned.

| CA1 requirement                  | Planned demonstration in the CA1 build                                      |
| :------------------------------- | :-------------------------------------------------------------------------- |
| React and JavaScript             | Entire app; no TypeScript or backend in CA1                                 |
| Multiple meaningful views        | Floorplan Studio, Request Form, Schedule Lookup                             |
| Clear component responsibilities | Component tree; each component has one job                                  |
| Props between components         | `App` passes zones, bookings, and handlers to pages and children            |
| State for changing data          | `bookings`, `selectedHour`, `activeView`, form fields, filters              |
| Form with validation             | `SpaceRequestForm` checks required fields, time order, and duplicate titles |
| List from an array of objects    | Floorplan zones, participant cards, booking rows                            |
| Conditional rendering            | Conflict glows, empty states, validation messages, selected states          |
| Each student owns work           | Team ownership table                                                        |
| Mock data maps to CA2            | `mockEvents`, `mockZones`, `mockBookings` use the Events, Zones, Bookings fields |

---

## Component tree

**Partially implemented.** Only the Floorplan Studio is mounted today. `StudioStatsBar`, `ParticipantSidebar`, and `ConflictInspector` exist in `src/components/` but are not imported by any page, so they do not appear in the rendered tree.

### Current tree

```text
App (state: bookings, selectedHour; event = mockEvents[0])
└── FloorplanStudioPage (props: event, zones, bookings, selectedHour, onHourChange, onAssignBooking)
     ├── TimeScrubber (props: startHour, endHour, selectedHour, onHourChange)
     ├── FloorGrid (props: zones, bookings, selectedHour, conflictsByZone, cols)
     │    └── ZoneTile (props: zone, activeBookings, conflict)
     └── AssignmentPanel (props: bookings, selectedHour, zones, onAssignBooking)
```

### Planned tree (not mounted)

```text
Navbar (props: activeView, setActiveView, activeEvent, events, onSelectEvent, conflictCount)

[View 2] RequestFormPage
└── SpaceRequestForm (props: activeEvent, existingBookings, onAddBooking, onNavigateToStudio)
     └── TagSelector (props: availableTags, selectedTags, onToggleTag)

[View 3] ScheduleLookupPage
├── ScheduleFilterBar (props: searchQuery, statusFilter, onSearchChange, onFilterChange)
├── BookingTable / BookingList (props: filteredBookings, zones, onJumpToMap, onDeleteBooking)
│    └── BookingRow (props: booking, assignedZoneLabel, status, onJumpToMap, onDelete)
└── EmptyStateNotice (conditional: shown when filteredBookings.length === 0)
```

**Existing but unused:** `StudioStatsBar`, `ParticipantSidebar`, and `ConflictInspector`. `ConflictInspector` expects an array of conflicts, but `checkConflicts` returns `{ byZone, deadZones }`, so it needs adapting before it can be mounted.

---

## Mock data and CA2 entities

### CA1 mock data (`src/data/mockEvents.js`)

The mock data is plain arrays of objects. Each object uses the same field names as the CA2 table below so the data can move into the database later. User ids are placeholders until CA2 adds authentication.

- **`mockEvents`:** defines 2 event presets (`"CCA Fair, Hall A"` and `"Book Convention, Atrium"`), operating hours (`9`–`21`), and 2D grid dimensions (`rows: 3, cols: 4`).
- **`mockZones`:** contains 12 zone objects per event (`B1`–`B12`), each storing grid coordinates (`row`, `col`), area label (`"Entrance"`, `"Center"`, `"Back Corner"`), and physical trait arrays (`["hasPower", "wideAisle", "corner"]`).
- **`mockBookings`:** holds 10 realistic bookings per event, including **pre-seeded double-booking, neighbor-clash, and missing-trait conflicts** at `14:00` so conflict detection and time scrubbing are immediately demonstrable on first load.

### CA2 data entities (`src/data/mockEntities.js`)

`mockEntities.js` lists the same fields as plain arrays for quick reference. The table below is the full definition.

| Entity         | Key Fields & Data Types                                                                                                                                                                                                                                                                                                                                                                      | Relationships / Purpose                                                                                      |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------- |
| **`Users`**    | `id` (PK), `name` (String), `email` (String, Unique), `passwordHash` (String), `role` (`"organizer"` \| `"participant"`), `organizationName` (String), `createdAt` (Timestamp)                                                                                                                                                                                                               | Supports role-based auth (`Organizer` manages layouts/approvals; `Participant` submits/tracks own requests). |
| **`Events`**   | `id` (PK), `title` (String), `eventDate` (Date), `startHour` (Int), `endHour` (Int), `rows` (Int), `cols` (Int), `presetType` (String), `isPublished` (Boolean), `createdBy` (FK → `Users.id`)                                                                                                                                                                                               | Represents each fair/event space configuration and controls public live-map publishing.                      |
| **`Zones`**    | `id` (PK), `eventId` (FK → `Events.id`), `label` (String), `row` (Int), `col` (Int), `areaName` (String), `traits` (JSON/Array of Strings)                                                                                                                                                                                                                                                   | Represents each physical booth/table slot on the 2D grid and its physical capabilities.                      |
| **`Bookings`** | `id` (PK), `eventId` (FK → `Events.id`), `zoneId` (FK → `Zones.id`, Nullable), `userId` (FK → `Users.id`), `title` (String), `category` (String), `requires` (JSON/Array), `spreadTag` (String \| Null), `drawLevel` (`"Anchor"` \| `"Standard"` \| `"Quiet"`), `startHour` (Int), `endHour` (Int), `status` (`"pending"` \| `"assigned"` \| `"conflict"` \| `"rejected"`), `notes` (String) | Stores participant requests, shift windows, tag requirements, and live zone assignments.                     |

---

## Planned API endpoints for CA2

| Method   | Path                        | Purpose                                                             | Auth / Role                           | Expected Data (Request → Response)                                                                                                          |
| :------- | :-------------------------- | :------------------------------------------------------------------ | :------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------ |
| `POST`   | `/api/auth/register`        | Register a new organizer or participant account                     | Public                                | **Req:** `{ name, email, password, role, organizationName }`<br>**Res (201):** `{ user: { id, name, email, role }, token }`                 |
| `POST`   | `/api/auth/login`           | Authenticate user and issue JWT token                               | Public                                | **Req:** `{ email, password }`<br>**Res (200):** `{ token, user: { id, name, role, organizationName } }`                                    |
| `GET`    | `/api/events`               | Retrieve list of available/managed events                           | Authenticated                         | **Req:** Query `?publishedOnly=true` (optional)<br>**Res (200):** `[{ id, title, eventDate, startHour, endHour, rows, cols, isPublished }]` |
| `POST`   | `/api/events`               | Create a new event and auto-seed grid zones                         | Organizer                             | **Req:** `{ title, eventDate, startHour, endHour, rows, cols, presetType }`<br>**Res (201):** `{ event, zones: [...] }`                     |
| `GET`    | `/api/events/:id`           | Fetch full event layout, zones, and bookings                        | Authenticated / Public (if published) | **Req:** Param `id`<br>**Res (200):** `{ event, zones: [...], bookings: [...] }`                                                            |
| `PATCH`  | `/api/zones/:zoneId`        | Update physical traits of a booth/zone                              | Organizer                             | **Req:** `{ traits: ["hasPower", "wideAisle"], areaName }`<br>**Res (200):** `{ updatedZone }`                                              |
| `POST`   | `/api/events/:id/bookings`  | Submit a new participant space & tag request                        | Participant / Organizer               | **Req:** `{ title, category, requires, spreadTag, drawLevel, startHour, endHour, notes }`<br>**Res (201):** `{ booking }`                   |
| `PATCH`  | `/api/bookings/:id/assign`  | Assign/move booking to a zone (or `null`) + validate overlaps/rules | Organizer                             | **Req:** `{ zoneId }`<br>**Res (200):** `{ booking, detectedConflicts: [...] }`                                                             |
| `GET`    | `/api/bookings/:id/suggest` | Score empty compatible zones for a booking                          | Organizer                             | **Req:** Param `id`<br>**Res (200):** `[{ zoneId, label, score, reasons: [...] }]`                                                          |
| `PATCH`  | `/api/bookings/:id`         | Edit time slot, tags, or booking details                            | Owner (if pending) / Organizer        | **Req:** `{ startHour?, endHour?, requires?, spreadTag?, status? }`<br>**Res (200):** `{ updatedBooking }`                                  |
| `DELETE` | `/api/bookings/:id`         | Cancel or remove a space request                                    | Owner / Organizer                     | **Req:** Param `id`<br>**Res (200):** `{ message: "Booking deleted", id }`                                                                  |

### Risks and CA2 next steps

| Risk now                              | Impact                    | CA2 plan                                              |
| :------------------------------------ | :------------------------ | :---------------------------------------------------- |
| A refresh resets state                | Assignments are lost      | Persist events, zones, and bookings in the database   |
| No authentication                     | Anyone can edit           | Add JWT auth and organizer/participant roles          |
| Desktop-first layout                  | Small screens are cramped | Add responsive breakpoints and a read-only mobile map |
| Mock data only                        | No real intake            | Add APIs and server-side validation                   |
| Conflict rules run only on the client | Rules can be bypassed     | Reuse the same rules in API validation                |

---

## Team and evidence

### Team Ownership Summary

_(Edit rows to match 2 or 3 students and replace bracketed fields with actual file paths and commit hashes.)_

| Student                      | Owned page, component, or feature                                                                                                                                                                                                | Target files (to be created)                                                                                                                            | Commit references  |
| :--------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------ | :----------------- |
| [Student 1 Name (StudentID)] | **Floorplan Studio & Rule Engine:** Built the 2D `FloorGrid`, `ZoneTile` conditional conflict glows, and spatial/time-overlap validation logic (`requires`, `spreadTag`, `drawLevel`, Manhattan neighbor checks). | `src/pages/FloorplanStudioPage.jsx`, `src/components/FloorGrid.jsx`, `src/components/ZoneTile.jsx`, `src/utils/conflictChecker.js`                      | `[commit pending]` |
| Student 2 Bryan Ng (25044100) | **Time Scrubber & Assignment Controls:** Added active, all, and unassigned booking filters; booth-trait filtering; requirement-based booth options; participant timing indicators; 30-minute time scrubbing; half-hour formatting; and color-coded time periods. | `src/components/AssignmentPanel.js`, `src/styles/AssignmentPanel.css`, `src/components/TimeScrubber.js`, `src/styles/TimeScrubber.css`, `src/utils/timingColors.js` | `7b4c624` |
| [Student 3 Chan Jia Xi Joshua (25045878)] | **Request Intake, Schedule Lookup & Mock Presets (planned):** Will build `SpaceRequestForm` with inline validation/feedback, `ScheduleLookupPage` search/filter/empty states, `Navbar`, and `mockEvents.js` presets.             | `src/components/Navbar.jsx`, `src/components/SpaceRequestForm.jsx`, `src/pages/ScheduleLookupPage.jsx`, `src/data/mockEvents.js`                        | `f28cf930a6c1ae4cb0d7be07aa458a3dbcb1bda4`, `1751a0db2562a2b22f025416120dc555a66d0d92` |

The target file paths and `[commit pending]` markers must be replaced with actual files and commit hashes before submission.

Every row must name at least one page, component, or feature, one file, and one commit or `[commit pending]`.

### Individual contribution evidence

| Student                      | 3-minute code explanation video | Improvement made after testing |
| :--------------------------- | :------------------------------ | :----------------------------- |
| [Student 1 Name (StudentID)] | `[Video link]`                  | `[What changed and why]`       |
| [Student 2 Name (StudentID)] | `[Video link]`                  | `[What changed and why]`       |
| [Student 3 Chan Jia Xi Joshua (StudentID)] | `[Video link]`                  | `[What changed and why]`       |

Each video explains one component or function the student wrote, in their own words, and points to the file listed in the ownership table.

2-person teams: delete the third row in both tables and redistribute all of its work: Navbar, SpaceRequestForm, ScheduleLookupPage, and the mockEvents presets.

---

## Repository and commit insights
Default branch: master (update if the GitHub repository uses main)
GitHub Insights counts commits on the default branch, so every member must push before the screenshot is taken.

### GitHub commit insights

| Evidence                        | File                              | Status          |
| :------------------------------ | :-------------------------------- | :-------------- |
| Contributor commit distribution | `screenshots/github-insights.png` | Pending capture |

Capture GitHub, Insights, Contributors after all members have pushed.

---

## Frontend screenshots

| View             | File                               | What to show                                             | Status          |
| :--------------- | :--------------------------------- | :------------------------------------------------------- | :-------------- |
| Floorplan Studio | `screenshots/floorplan-studio.png` | 2D grid, one red tile, one amber tile, scrubber at 14:00 | Pending capture |
| Request Form     | `screenshots/request-form.png`     | Filled form with one validation error visible            | Pending capture |
| Schedule Lookup  | `screenshots/schedule-lookup.png`  | Conflict filter and Jump to Hour action                  | Pending capture |

Capture these after the views work, save them with the exact filenames, and add image embeds only for files that exist. The CA1 brief allows screenshots, but the GitHub Insights capture is required.

---

## CA1 submission checklist

### Build and behavior

- [ ] Three views render and switch from the navbar.
- [x] The assignment dropdowns assign, move, and unassign a participant.
- [x] The time scrubber filters bookings at the selected hour.
- [x] Red, amber, and blue conflict states appear with a text reason.
- [ ] The request form rejects empty fields, `endHour <= startHour`, and duplicate titles.
- [ ] Schedule search, status filter, empty state, and Jump to Hour work.
- [x] `npm test -- --watchAll=false` passes for the CRA starter test.
- [x] `npm run build` succeeds for the current starter.
- [ ] Add tests for the three CA1 views and rerun `npm test -- --watchAll=false`.

### Evidence and submission

- [ ] The ownership and individual-evidence tables are complete for 2 or 3 members with real names and IDs.
- [ ] Each member has commits on the repository's default branch.
- [ ] Each member's 3-minute code explanation video is linked.
- [ ] Each member has one improvement note tied to testing or feedback.
- [ ] The repository URL is filled in both the setup command and the repository section, and the lecturer is a collaborator.
- [ ] The prototype status callout matches the final state of the build.
- [ ] The GitHub Insights screenshot is captured after all commits.
- [ ] Frontend screenshots are captured and embedded (currently pending in the screenshot table).
- [x] Research links are filled in, or unsourced numbers are removed.
- [x] The AI use statement names the tools and the work they assisted.
- [ ] The zip contains the React frontend source folder (excluding `node_modules`) and `README.md`, is named `C304_CA1_StudentID_StudentName`, and is submitted to SA by 7 Dec 2026, 8 AM; each member submits their own zip individually to their own SA, as required by PDF Section 7.

## Academic integrity and AI use

- AI tools were used to draft and edit this README, check the setup commands against `package.json`, and review Markdown structure and links.
- Before submission, every member must review, test, and be able to explain the code they own.
- All AI-assisted content will be verified by the team before submission; no unverified AI output will be submitted.
