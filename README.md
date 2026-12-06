# PlotTwist

**A 2D floorplan, tag-rule, and shift allocator for CCA fairs, open houses, and pop-up markets.**

![Status](https://img.shields.io/badge/Status-active-brightgreen?style=flat-square)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black&style=flat-square)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black&style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Create React App](https://img.shields.io/badge/Create%20React%20App-5.0.1-09D3AC?logo=createreactapp&logoColor=white&style=flat-square)](https://create-react-app.dev/)
[![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-5FA04E?logo=nodedotjs&logoColor=white&style=flat-square)](https://nodejs.org/)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue?style=flat-square)](https://www.gnu.org/licenses/gpl-3.0)

---

> **Prototype status:** The CA1 build is complete. The event presets, conflict engine, Floorplan Studio, Schedule Lookup, and Space Request Form are implemented, and the production build and Jest suite pass. Remaining work is the final submission zip and the separate video zip. Code-explanation videos are submitted separately in their own zip. The [submission checklist](#ca1-submission-checklist) records the exact status.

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

This project is tested on Node 26.14.0 and npm 12.2.3.

### Local Development Setup

```bash
git clone https://github.com/xavlkh/PlotTwist
cd PlotTwist
npm install
npm start
```

- `npm start` runs the Create React App development server at `http://localhost:3000`.
- The layout is desktop-first; use a browser window at least 1280 px wide so the full floorplan stays readable.
- `npm test` runs Jest and React Testing Library in watch mode.
- `npm test -- --watchAll=false` runs the suite once, as used before submission.

### Available scripts

| Command         | What it does                                                      |
| :-------------- | :---------------------------------------------------------------- |
| `npm start`     | Start the development server with hot reload.                     |
| `npm test`      | Run the Jest and React Testing Library suite.                     |
| `npm run build` | Create an optimized production build in `build/`.                 |
| `npm run eject` | Copy CRA configuration into the project. Do not run this for CA1. |

### GitHub Pages deployment

`npm run build` produces `build/` with asset paths under `/PlotTwist`, set by the `homepage` field in `package.json`. Publish the contents of `build/` with your preferred GitHub Pages setup.

### Project structure

```text
src/
├── App.js                 # active event, bookings, selected hour, current view
├── index.js               # Create React App entry point
├── components/            # Navbar, TimeScrubber, FloorGrid, ZoneTile,
│                          # AssignmentPanel, SpaceRequestForm, StudioStatsBar
├── pages/                 # FloorplanStudioPage, ScheduleLookupPage
├── data/
│   ├── mockEvents.js      # 2 event presets, 24 zones, 20 bookings
│   └── mockEntities.js    # CA2 entity field lists
├── styles/                # all stylesheets, including App, index, and components
├── tests/                 # Jest and React Testing Library suites
└── utils/                 # conflictChecker.js, timingColors.js
```

Every stylesheet lives in `src/styles`. `StudioStatsBar.js` is tracked but not mounted; see the component tree.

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

- **Tool Gap:** IMARC's 2026 report values the global event management software market at USD 7.2 billion in 2025 and projects USD 14.7 billion by 2034. By organization size, large enterprises hold about 55.3% of the 2025 market, leaving SMEs as the remaining share; many small organizers still rely on manual processes and generic tools such as spreadsheets and email. Forrester's Q1 2024 B2B events survey, summarized by Hotel Online, also found that 73% of event teams use between one and five event technology solutions, so schedules, floorplans, and messages often sit in separate tools.
- **Pricing Barrier:** Commercial floorplan platforms are priced for venues and professional show organizers. As of 29 November 2026, `ExpoFP` lists DIY plans from $149/month and managed plans at $990, $1,500, or $2,100 for up to 100 booths; `Map D` lists Booth Sales at $1,250 per event and Booth Plus from $3,499; `Cvent Social Tables` lists $49 to $320/month with a 12-month commitment; and `Skedda` lists $99 to $199/month per space on its EMEA and APAC plans, billed annually. These prices are out of reach for student clubs and small community events. Our review of their public feature pages suggests they do not combine hourly shift scrubbing with configurable neighbor-compatibility rules.
- **Local Relevance:** Large Singapore venues plan power before build-up. The Sands Expo service manual requires booth layout plans to show power supply points and the estimated electrical load, caps noise at 75 dB(A), and requires aisles of at least 2.5 m (3 m for public exhibitions). Smaller events face the same constraints at a tighter scale: Singapore Art Book Fair booths can be as small as 120 x 150 cm with a 120 x 60 cm table, so a late change to one booth can affect the space beside it. A static plan does not carry hourly occupancy or tag compatibility, so the team has to reconcile the plan by hand on site.

### Research sources

| Claim                                                                                                                                                     | Source                                                                                 | Link                                                                                                                                                                             |
| :-------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The event management software market was USD 7.2 billion in 2025 and is projected to reach USD 14.7 billion by 2034; large enterprises hold 55.3% of the 2025 market by organization size | IMARC Group report (February 2026), via Research and Markets                          | [Research and Markets listing](https://www.researchandmarkets.com/reports/5946466/event-management-software-market-size-share)                                                    |
| 73% of event teams use between one and five event technology solutions                                                                                    | Forrester Q1 2024 State of B2B Events Survey, summarized by Hotel Online (25 Mar 2025) | [Hotel Online summary](https://www.hotel-online.com/news/five-key-trends-shaping-venue-and-event-management-in-2025-and-beyond)                                                  |
| Exhibition layout plans must show power points and electrical load, aisles must be at least 2.5 m (3 m for public shows), and noise is capped at 75 dB(A) | Sands Expo and Convention Centre Service Manual, Sections 1 and 5.7                    | [Service manual PDF](https://www.isuog.org/static/uploaded/c9058f82-71dc-45e5-a22e52271ca1d57d.pdf)                                                                              |
| Singapore Art Book Fair booths can be as small as 120 x 150 cm with a 120 x 60 cm table                                                                   | Singapore Art Book Fair 2025 exhibitor FAQ                                             | [SGABF exhibitor FAQ](https://singaporeartbookfair.org/SGABF2025-FAQ-General-Questions)                                                                                          |
| ExpoFP, Map D, Cvent Social Tables, and Skedda pricing and feature pages                                                                                  | Vendor pricing pages, checked 29 Nov 2026                                              | [ExpoFP](https://expofp.com/pricing), [Map D](https://mapdevents.com/pricing/), [Social Tables](https://www.socialtables.com/pricing/), [Skedda](https://www.skedda.com/pricing) |

Research links were checked on 29 November 2026, and the IMARC replacement was checked on 7 December 2026. Vendor prices change, so recheck them before submission.

### Target users and needs

| User                                                           | Responsibilities                                                           | Needs                                                                                  | Where the app helps                                   |
| :------------------------------------------------------------- | :------------------------------------------------------------------------- | :------------------------------------------------------------------------------------- | :---------------------------------------------------- |
| Primary: organizer (CCA IC, student council, fair coordinator) | Lays out zones, reviews requests, resolves clashes, manages shift handover | A live 2D map, clear conflict reasons, hourly scrubbing, one source of truth           | Floorplan Studio, Schedule Lookup                    |
| Secondary: participant (club, vendor, author, student team)    | Submits space and utility needs, checks the assigned slot                  | A validated intake form, a clear confirmation, a way to find the map at the right hour | Space Request Form, Schedule Lookup, Jump to Hour    |

### Why a Web App Is Suitable

A desktop-first React + Node.js web application replaces scattered messages and static spreadsheets with a single live source of truth, enabling interactive 2D grid rendering, instant rule validation, and hourly time scrubbing. CA2 adds multi-user role-based intake, persistent storage, and shareable live read-only links.

---

## Features and views

### CA1 features

All three views are implemented. The table describes current behaviour.

| Feature               | What the user does                                                         | What the app shows                                                                      |
| :-------------------- | :------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------- |
| Multi-preset switcher | Selects CCA Fair or Book Convention in the navbar                          | The active event's zones, traits, and bookings; the selected hour resets to 09:00       |
| 2D CSS-grid floorplan | Reads the grid as the hour or an assignment changes                        | 12 booths with area, traits, active bookings, and red/amber conflict glows              |
| Rule engine           | Assigns, moves, or unassigns a participant                                 | Hard-clash and neighbour-clash reasons on tiles, plus a blue dead-zone notice            |
| Time scrubber         | Drags from 09:00 to 21:00                                                  | Occupancy, overlaps, and dead zones at the selected hour                                |
| Booth dropdowns       | Uses Active / All / Unassigned and the trait filter, then chooses a booth  | Assign, move, or unassign; zones missing a requirement are disabled                     |
| Request form          | Enters a title, category, requirements, tags, draw level, time, and notes  | Inline errors, success banner, and a new unassigned booking                             |
| Schedule lookup       | Searches, sorts, filters, deletes, or jumps to an hour                     | Status and draw-level filters, empty state, delete action, and Jump to Hour             |

### Conflict rules

| Rule           | Trigger                                                                                                                        | Visual      | What the organizer sees                                                |
| :------------- | :----------------------------------------------------------------------------------------------------------------------------- | :---------- | :--------------------------------------------------------------------- |
| Hard clash     | Missing required trait, or two bookings overlap on the same zone at the selected hour                                          | Red tile    | "Missing required trait for Makerspace Demo: hasPower, wideAisle" or "Double-booked 14:00-16:00" |
| Neighbor clash | Orthogonally adjacent zones share a conflicting `spreadTag`; distance is `Math.abs(rowA - rowB) + Math.abs(colA - colB) === 1` | Amber tile  | "Loud next to Quiet" or "Two HighQueue tables side by side"            |
| Dead zone      | No active `Anchor` booking in an area at the selected hour                                                                     | Blue notice | "Dead zone: Back Corner has no Anchor draw at 14:00."                  |

**Key terms:** `spreadTag` is a compatibility label such as Loud, Quiet, or HighQueue; `drawLevel` is Anchor, Standard, or Quiet; an Anchor is a strong draw. A dead zone is **area-level**: zones are grouped by `areaName`, and an area is alive only while at least one active booking has `drawLevel: "Anchor"`. Occupied Standard or Quiet booths do not clear it. `hasPower`, `wideAisle`, and `corner` are physical zone traits.

### Page / View Structure and Navigation Flow

_(The CA1 build uses state-based view switching via `<Navbar />`; CA2 will upgrade these views into React Router URLs. The paths in parentheses are the planned CA2 routes.)_

```text
[Navbar]
 ├── Event picker (CCA Fair / Book Convention)
 │
 ├── View 1: Floorplan Studio (/events/:id/floorplan)
 │     ├── Scrub Time Slider (09:00-21:00)
 │     ├── Choose a Booth for Each Participant (Active / All / Unassigned + trait filter)
 │     └── Inspect Conflict Reasons on Tiles and the Dead-Zone Notice
 │
 ├── View 2: Schedule & Lookup (/events/:id/schedule)
 │     ├── Search, Sort, and Filter Bookings (Status / Draw Level)
 │     ├── Empty / No-Result State
 │     └── Quick Actions: Jump to Hour on Map, Delete Booking
 │
 └── View 3: Submit Space Request (/events/:id/request)
       ├── Title, Category, Requirements, Spread Tag, Draw Level, Time Window, Notes
       └── Client-Side Validation and Success Banner
```

### Demo path

1. Open Floorplan Studio. Switch from CCA Fair to Book Convention; the zones, traits, and bookings change and the hour resets to 09:00.
2. Scrub to 14:00. Point out B1 double-booked (Robotics Club and Coding Club) and B6/B7 flagged amber for Loud next to Quiet.
3. Point out B9 flagged red because Makerspace Demo needs power and a wide aisle. The Back Corner dead-zone notice sits below the grid.
4. Move Coding Club from B1 to B2 to clear the double-booking and create a HighQueue neighbour clash; the amber reason updates immediately.
5. Open Space Request Form. Fill the required fields, submit with the end hour equal to the start hour, then fix the time and submit.
6. Open Schedule Lookup, filter Status to Conflict, and use Jump to hour on a row.

### CA1 requirements coverage

All rows are demonstrated in the current build.

| CA1 requirement                  | Where it is demonstrated                                                        |
| :------------------------------- | :------------------------------------------------------------------------------ |
| React and JavaScript             | Entire app; no TypeScript or backend in CA1                                     |
| Multiple meaningful views        | Floorplan Studio, Schedule Lookup, Space Request Form, switched by `Navbar`     |
| Clear component responsibilities | Component tree; each component has one job                                      |
| Props between components         | `App` passes event, zones, bookings, and handlers to pages and children         |
| State for changing data          | `activeEventId`, `bookings`, `selectedHour`, `currentView`, filters, form fields |
| Form with validation             | `SpaceRequestForm` checks required fields, duplicate titles, time order, and event-hour bounds |
| List from an array of objects    | Floorplan zones, assignment rows, schedule rows                                  |
| Conditional rendering            | Conflict glows, dead-zone notice, empty states, validation messages, success banner |
| Each student owns work           | Team ownership table                                                            |
| Mock data maps to CA2            | `mockEvents`, `mockZones`, `mockBookings` use the Events, Zones, Bookings fields |

---

## Component tree

**Current tree.** `Navbar` switches between three state-based views and contains the event picker; each view receives only the active event's data.

```text
App (state: activeEventId, bookings, selectedHour, currentView)
├── Navbar (props: events, activeEventId, activeView, onSelectEvent, onNavigate)
├── [View 1] FloorplanStudioPage (props: event, zones, bookings, selectedHour, onHourChange, onAssignBooking)
│    ├── TimeScrubber (props: startHour, endHour, selectedHour, onHourChange)
│    ├── FloorGrid (props: zones, bookings, selectedHour, conflictsByZone, cols)
│    │    └── ZoneTile (props: zone, activeBookings, conflict)
│    └── AssignmentPanel (props: bookings, selectedHour, zones, onAssignBooking)
├── [View 2] ScheduleLookupPage (props: event, bookings, zones, onJumpToMap, onDeleteBooking)
└── [View 3] SpaceRequestForm (props: activeEvent, existingBookings, onAddBooking, onNavigateToStudio)
```

**Planned refactors (not built):** a `RequestFormPage` wrapper, `TagSelector`, `ScheduleFilterBar`, `BookingTable` / `BookingRow`, and `EmptyStateNotice`. The current pages render those controls and rows inline.

**Existing but unused:** `StudioStatsBar` is tracked in `src/components/` but is not imported by any page. `ConflictInspector` and `ParticipantSidebar` were removed from the repository in commit `0c7b616`; the Floorplan Studio shows conflict reasons directly on `ZoneTile`.

---

## Mock data and CA2 entities

### CA1 mock data (`src/data/mockEvents.js`)

The mock data is plain arrays of objects. Each object uses the same field names as the CA2 table below so the data can move into the database later. User ids are placeholders until CA2 adds authentication.

- **`mockEvents`:** defines 2 event presets (`"CCA Fair, Hall A"` and `"Book Convention, Atrium"`), operating hours (`9`-`21`), and 2D grid dimensions (`rows: 3, cols: 4`).
- **`mockZones`:** contains 12 zone objects per event (`B1`-`B12`), each storing grid coordinates (`row`, `col`), area label (`"Entrance"`, `"Center"`, `"Back Corner"`), and physical trait arrays (`["hasPower", "wideAisle", "corner"]`). Zone ids repeat across the two presets; records are always filtered by `eventId` first. CA2 will assign unique database ids.
- **`mockBookings`:** holds 10 realistic bookings per event, including **pre-seeded double-booking, neighbor-clash, and missing-trait conflicts** at `14:00` so conflict detection and time scrubbing are immediately demonstrable on first load. In the CCA Fair, B1 is shared by Robotics Club and Coding Club, B6/B7 are Loud next to Quiet, and B9's Makerspace Demo is missing power and aisle space. Book Convention seeds the same conflict types with different bookings.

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

_(Members are listed by first name. Commit references point to work on the master branch.)_

| Student | Owned page, component, or feature                                                                                                                                                                                                | Files                                                                                                                            | Commit references  |
| :------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------- | :----------------- |
| Xavier  | **Floorplan Studio & Rule Engine:** Built the 2D `FloorGrid`, `ZoneTile` conditional conflict glows, and spatial/time-overlap validation logic (`requires`, `spreadTag`, `drawLevel`, Manhattan neighbor checks). | `src/pages/FloorplanStudioPage.js`, `src/components/FloorGrid.js`, `src/components/ZoneTile.js`, `src/utils/conflictChecker.js`                      | `3ce35cb`, `71526bd` |
| Bryan   | **Time Scrubber & Assignment Controls:** Added active, all, and unassigned booking filters; booth-trait filtering; requirement-based booth options; participant timing indicators; 30-minute time scrubbing; half-hour formatting; and colour-coded time periods. | `src/components/AssignmentPanel.js`, `src/styles/AssignmentPanel.css`, `src/components/TimeScrubber.js`, `src/styles/TimeScrubber.css`, `src/utils/timingColors.js` | `8e8607e`, `16fb912`, `75ce841` |
| Joshua  | **Request Intake, Schedule Lookup, Navigation & Event Presets:** Built `SpaceRequestForm` with inline validation/feedback and duplicate-title checks, `ScheduleLookupPage` search/filter/sort/empty states, the `Navbar` with event picker and active view, and the `mockEvents.js` presets. | `src/components/Navbar.js`, `src/components/SpaceRequestForm.js`, `src/pages/ScheduleLookupPage.js`, `src/data/mockEvents.js`                        | `f28cf93`, `1751a0d` |

### Individual contribution evidence

| Student | Improvement made after testing |
| :------ | :----------------------------- |
| Xavier  | Added an event picker to the navbar so organisers can switch between multiple floor plan presets, with each event's zones and bookings loading and the scrubber resetting to 09:00. |
| Bryan   | Added a booth-trait filter with requirement-aware disabled options, timing-based participant row colours, 30-minute scrubber steps with half-hour labels and quarter-based colour bands, and grey occupied-booth styling while preserving conflict states. |
| Joshua  | Added additional Schedule Lookup filters (status, draw level, and sort order) plus search across booking titles, categories, and draw levels so bookings can be found more easily. |

Each member records a 3-minute code explanation in their own words, points to the file listed in the ownership table, and submits it in the separate video zip.

---

## Repository and commit insights

Default branch: `master` (verified with `git branch --show-current`). GitHub's contributor commit distribution is available dynamically under the repository's **Insights → Contributors** tab, so no screenshot is stored in the repository. All members' commit references are listed in the ownership table above.

---

## Frontend screenshots

| View             | File                               | What it shows                                                          | Status   |
| :--------------- | :--------------------------------- | :--------------------------------------------------------------------- | :------- |
| Floorplan Studio | `screenshots/floorplan-studio.png` | Default 09:00 grid with the dead-zone notice              | Captured |
| Request Form     | `screenshots/request-form.png`     | Filled form with one end-hour validation error visible                 | Captured |
| Schedule Lookup  | `screenshots/schedule-lookup.png`  | Status filter set to Conflict and Jump to hour actions                 | Captured |

Click any screenshot to open the full-resolution image.

### Floorplan Studio at 09:00

<p align="center">
  <a href="screenshots/floorplan-studio.png">
    <img src="screenshots/floorplan-studio.png" alt="Floorplan Studio at 09:00 showing the grid, assignments panel, and the Center and Back Corner dead-zone notice" width="1200">
  </a>
</p>

<p align="center">
  <sub>At 09:00, the blue notice reports Center and Back Corner as dead zones because neither area has an active Anchor. Scrub to 14:00 to see the seeded red and amber clashes.</sub>
</p>

### Space Request Form: validation feedback

<p align="center">
  <a href="screenshots/request-form.png">
    <img src="screenshots/request-form.png" alt="Space Request Form filled with Chess Club details and an end-hour validation error" width="1200">
  </a>
</p>

<p align="center">
  <sub>A filled request with an end hour equal to the start hour; the inline error clears once the time window is valid.</sub>
</p>

### Schedule Lookup: conflict filter

<p align="center">
  <a href="screenshots/schedule-lookup.png">
    <img src="screenshots/schedule-lookup.png" alt="Schedule Lookup filtered to conflict bookings with Jump to hour and Delete actions" width="1200">
  </a>
</p>

<p align="center">
  <sub>Status is filtered to Conflict; each row offers Jump to hour and Delete.</sub>
</p>

The screenshots come from the production build.

---

## CA1 submission checklist

### Build and behavior

- [x] Three views render and switch from the navbar, with the active view highlighted.
- [x] The assignment dropdowns assign, move, and unassign a participant.
- [x] The time scrubber filters bookings at the selected hour.
- [x] Red and amber clash states appear with a text reason, and dead zones appear as a blue notice.
- [x] The request form rejects empty fields, `endHour <= startHour`, duplicate titles, and out-of-range hours.
- [x] Schedule search, status/draw-level filters, empty state, Jump to Hour, and Delete work.
- [x] `npm test -- --watchAll=false` passes (4 suites, 12 tests).
- [x] `npm run build` succeeds.
- [x] Automated tests cover the rule engine, Floorplan Studio, request form, and navbar/app switching.

### Evidence and submission

- [x] The ownership table lists all three members, their files, and commit references.
- [x] Each member has commits on the repository's default branch.
- [ ] Each member's 3-minute code explanation video is included in the separate video zip.
- [x] Each member has one improvement note tied to testing or feedback.
- [x] The repository URL is filled in both the setup command and the repository section.
- [x] The lecturer is added as a collaborator in the GitHub repository settings.
- [x] The prototype status callout matches the final state of the build.
- [x] Frontend screenshots are captured and embedded.
- [x] Research links are filled in, or unsourced numbers are removed.
- [x] The AI use statement names the tools and the work they assisted.
- [ ] The zip contains the React frontend source folder (excluding `node_modules`) and `README.md`, is named `C304_CA1_StudentID_StudentName`, and is submitted to SA by 7 Dec 2026, 8 AM; each member submits their own zip individually to their own SA, as required by PDF Section 7.

## Academic integrity and AI use

- AI tools, including the OpenCode coding agent (DeepSeek V4.1 Flash), were used to draft and edit this README, implement and review React components and styles, debug tests, and check the setup commands against `package.json`.
- Before submission, every member must review, test, and be able to explain the code they own.
- All AI-assisted content will be verified by the team before submission; no unverified AI output will be submitted.
