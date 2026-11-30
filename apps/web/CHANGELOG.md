# Changelog — @qzr/web

All notable changes to the web portal (coach roster management, admin dashboard) are documented
here, following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Released via `.github/workflows/deploy-web.yml` (the `qzr-web` Worker, serving
www.versevault.ca/qzr/) on every `version` bump in `apps/web/package.json` that lands on `master`.
The same Worker also gets redeployed by `.github/workflows/release-scoresheet.yml` on scoresheet
bumps: that workflow rebuilds the bundled scoresheet PWA at `/qzr/scoresheet/` alongside whatever
portal build is current. Releases up to 0.11.x went to the `versevault-www` Pages project.

The portal shipped as part of the unified monorepo versioning era under tags `v0.2.0`–`v0.9.1`; see
[`apps/scoresheet/CHANGELOG.md`](../scoresheet/CHANGELOG.md) for historical entries that covered the
portal. This per-package changelog starts fresh from 0.9.1 as the baseline.

## [Unreleased]

### Added

* A display schedule for a screen in the room, at `/<meet>/display` and linked from the Schedule
  tab: the sheet alone across the whole width with its results, kept current, with a button back and
  nothing else; on a phone, the list by time with the slot under way marked. It scrolls with the
  rooms and the day held at the top, opens on the quiz that last started, marks that quiz's row with
  a bar beside its time and "Now", following it as the next starts unless someone has scrolled in
  the last two minutes, and shows the time on the meet's clock at the top right. Nothing on it
  lights up under the pointer

### Changed

* Every team on the schedule is written by its short name ("FC 1"), its full name kept for the
  tooltip, so a quiz's lines read alike
* A seat filled from a place or a re-rank ("1 of F", "New 11") shows its source faintly on its line
  until its team is known, rather than left of the bench colour; the tooltip still names it, and the
  builder still shows it beside the bench

### Fixed

* With every division picked, the Standings tab shows every division's standings one after another,
  including any only stored quizzes name, rather than the first division's alone. Each is read on
  its own and printed on pages of its own; an admin's steps for every division head the tab
* The Quizzes tab lists scheduled quizzes by their time, then their room, so quizzes at the same
  time list Room 1 before Room 2
* A bench's source is never cut short to "3 of …": on a phone's width the result gives way instead

## [0.38.3] - 2026-11-21

### Fixed

* Stored quizzes show their scores with the 3rd, 4th and 5th unique-quizzer bonus for a first
  correct answer in overtime (from `@qzr/shared`)

### Bundled contract

* `@qzr/shared@1.21.2` - bumped from 1.21.1

## [0.38.2] - 2026-11-21

### Fixed

* A team on the schedule shows its full name where its line has room and its short name where it
  doesn't, and its number always: a name too long is cut short before the number, never through it
  (#236)
* A quiz's benches on the schedule share their columns, so each team's line takes the room beside
  its source and result; on a narrow phone the source and result are cut short before the line

### Bundled contract

* `@qzr/shared@1.21.0` - unchanged

## [0.38.1] - 2026-11-21

### Fixed

* The home page lists each meet once: an official of several rooms of a meet saw it once per room,
  in identical rows. A meet's row names each of the account's roles in it, an official's with its
  rooms ("official: Room 1, Room 2") (#234)

### Bundled contract

* `@qzr/shared@1.21.0` - unchanged

## [0.38.0] - 2026-11-20

### Added

* At phone width the Schedule tab lists the meet's quizzes by time, each with its room and benches,
  results and settled teams as on the sheet, and marks the slot under way (specs/010-meet-day
  FR-021)

### Fixed

* The Quizzes, Setup and Roster tabs' headers wrap their controls at phone width rather than push
  the page sideways

### Bundled contract

* `@qzr/shared@1.21.0` - bumped from 1.20.0

## [0.37.0] - 2026-11-20

### Changed

* Officials see results and standings on the meet page as admins do, from before the meet is live;
  Setup's stats section says the viewer settings are for viewers and coaches

### Bundled contract

* `@qzr/shared@1.20.0` - bumped from 1.19.0

## [0.36.1] - 2026-11-20

### Fixed

* A meet's address opens it for a signed-out visitor: `/qzr/<viewer code>` joins them as a viewer,
  as the scoresheet's `?meet=` link does, rather than asking them to sign in, and the address stays
  as it is for bookmarks and sharing. A viewer who joins with the code on the home page goes to the
  same address, not one by the meet's number

### Bundled contract

* `@qzr/shared@1.19.0` - unchanged

## [0.36.0] - 2026-11-20

### Added

* The Roster tab lists each church's teams with their division and quizzers, for whoever may read
  them in the meet's phase: its admins always, each church's coach their own, its officials from
  `build` on and everyone from `live` on. The division picker narrows the teams, and a church's page
  for editing opens from its Edit button

### Bundled contract

* `@qzr/shared@1.19.0` - unchanged

## [0.35.0] - 2026-11-20

### Added

* Every upload ends with a summary, such as "5 files: 4 stored, 1 not sent", shown as one line
  beside the upload button in the meet page's header that opens the full report. Files not saved, on
  a server error, a timeout or with the meet out of reach, stay in a Not sent list with the reason
  in plain words, Retry and Dismiss, whatever is uploaded meanwhile (#52)
* The upload review shows each file's division, consolation flag and quiz number as read, and says
  whether it matched a scheduled quiz by name, was picked by hand or matched none. A file that
  matches none is offered the scheduled quiz with the consolation flag the other way, in one click
  (#52)

### Bundled contract

* `@qzr/shared@1.19.0` - unchanged

## [0.34.0] - 2026-11-20

### Added

* Setup's stats section has a "Question types" choice: a meet that doesn't record question types can
  turn off the warnings that a quizzer's correct answers by type don't add up

### Fixed

* Discard in the stats settings undoes unsaved changes again; it had stopped on an error, leaving
  them

### Bundled contract

* `@qzr/shared@1.19.0` - bumped from 1.18.0

## [0.33.0] - 2026-11-20

### Added

* A meet is one page in tabs: Schedule, Quizzes, Standings, Roster and Setup, with the tab in the
  address and the division picked in `?division=`, so a reload or a shared link opens the same view
  (specs/010-meet-day)
* The Schedule tab shows each quiz's result on the published schedule: every team's place, and its
  score where the meet shows scores, beside its bench, and a quiz needing attention, under review,
  not counted or not shown yet says so. Elimination benches name the team that earned them as orders
  are confirmed and quizzes count (#16)
* The Quizzes tab lists each stage's scheduled quizzes, in or not, with when and where, then the
  quizzes the schedule doesn't have. Viewers and coaches see it too, cut as the stats are
* The page keeps itself current while open: it reads the meet again every 30 seconds while the
  browser tab is visible, on switching tabs, on coming back to it, and on Refresh
* Admins see on the Quizzes tab how many things need attention, and on the Standings tab the
  division's steps

### Changed

* Uploading quiz files and sheets is in the meet page's header, on every tab
* The Standings tab shows one division at a time, the meet's first when every division is picked;
  the stats settings, with every division's steps, are a section of the Setup tab
* The results, stats, division stats and stats settings pages give way to the tabs; their addresses
  redirect there. A guest's code opens the meet's Schedule, or for an official its Quizzes

### Bundled contract

* `@qzr/shared@1.18.0` - unchanged

## [0.32.1] - 2026-11-20

### Fixed

* Opening a page in a tab left open over a deploy no longer does nothing: the portal reloads onto
  the page to pick up the new build, and asks to try again if the page still won't load
* A file missing from the build answers 404 instead of a page, so a failure to load one says what
  went wrong

### Bundled contract

* `@qzr/shared@1.18.0` - bumped from 1.17.0

## [0.32.0] - 2026-11-20

### Added

* A Scoring template section on the meet page: an admin uploads or replaces the meet's
  `Scoresheet.ots`, and anyone on the page downloads it, so a room can fall back to LibreOffice
  (#52)
* The Results page uploads LibreOffice scoring sheets (`.ods`) alongside saved quiz files, read as
  the scoresheet reads them. A file the meet already holds exactly is reported unchanged, and the
  first "already submitted" question of an upload can be answered for the rest of it (#52)
* The Results page downloads the quizzes it lists, as filtered, as one zip of quiz files (`.json`)
  or spreadsheets (`.ods`) filled from the meet's template. Spreadsheets leave out 15-question
  quizzes and questions past Q26, and the page lists what was left out (#52)
* A stored quiz's page downloads each revision as a quiz file or a spreadsheet; a past revision's
  file name says which revision it is (#52)
* An upload shows each file's quiz before anything is sent, with the published schedule's quiz it
  matches and, for an admin, that quiz's room. An unmatched file can be given a scheduled quiz,
  whose name it then takes, or sent unlinked; two files of one quiz are flagged. An admin's upload
  sends each quiz for its own room, so a whole meet goes in one batch (#52)

### Fixed

* The meet page shows the roster as it is after any roster import, failed ones included, without a
  refresh

### Bundled contract

* `@qzr/shared@1.17.0` - bumped from 1.16.0

## [0.31.0] - 2026-11-19

### Changed

* The roadmap page lists guest access as available, and its Coming soon section follows the
  project's roadmap: past meets' results, elim brackets that fill themselves, a review step and
  stats across meets
* Links from the portal to the scoresheet (header, footer, home page, schedule, a stored quiz's
  "Open in scoresheet") open a new tab on a desktop, so the portal page stays open; on a phone they
  still open in place
* A stored quiz's Names form lines its teams up in one grid, a row per team and a column per seat,
  with empty seats marked, in place of a boxed group per team whose names wrapped unevenly
* Picking which room to upload saved quizzes for has a Cancel button, not only Escape
* Stats settings' "As a viewer sees it" link reads "Preview as viewer", and the page it opens says
  "Previewing as a viewer"
* The results page's quiz list drops its From column, which mostly repeated Last saved beside it
* The meet page no longer shows a separate Team names list: a meet's team names come from its roster
  under Churches
* "+ Room" and the new meet form's "+ Division" put the cursor in the new box, so its name can be
  typed straight away

### Fixed

* Saving names on a stored quiz's page, or merging names on the results page, no longer undoes a
  change saved since the page loaded, such as a correction sent from the scoresheet: the API refuses
  the stale save. The quiz's page then brings itself up to date, keeping the user's changes where
  they still apply, for them to save again; a merge skips such quizzes and says how many to merge
  again
* A link to a meet's page opened while signed out lands on the home page asking to sign in, then
  goes on to that page once signed in, instead of dropping the link
* The results page places a quiz accepted as scored by its scores, instead of showing it "not placed
  yet" with no places. Teams level in an overtime that wasn't played stay unplaced for now (#199)
* A new admin, coach or room code no longer reads as one-time: the dialog says it won't be shown
  again, and that a lost code is replaced by generating a new one
* The new meet form's division example is `2`, not `2C`: consolation lanes such as `2C` come from
  the schedule, not from the meet's divisions

### Bundled contract

* `@qzr/shared@1.16.0` - unchanged

## [0.30.1] - 2026-11-20

### Changed

* The roadmap page lists stats as available, with what it does

### Bundled contract

* `@qzr/shared@1.16.0` - unchanged

## [0.30.0] - 2026-11-19

### Added

* The results page opens, for an admin, on what needs attention across the meet, each item leading
  to what clears it; quizzer names merge across a team's quizzes as team names do, and look-alike
  names can be marked as different
* The list of stored quizzes narrows by division, stage and whether a quiz needs attention
* On a division's stats page, a team or a quizzer opens to the quizzes behind its totals
* An admin downloads a division's stats as three CSV files: teams by quiz, quizzers by quiz, and the
  standings

### Bundled contract

* `@qzr/shared@1.16.0` - bumped from 1.15.0

## [0.29.0] - 2026-11-19

### Changed

* A division's stats page reads as the statistician's report: the Finals' first three first, then
  the standings, the quizzer standings with the consolation list apart, and the quizzes by stage.
  Each table leads with its place, name and ranking figure so a phone shows them, and each quizzer
  list says how many quizzers it ranks
* Printed, the page is the report for that division: the Finals' first three, the standings and the
  quizzers with averages, errors and jumps, without controls, warnings or the quizzes. Quizzers with
  no jumps are left off the printed list and still counted
* The stored quiz page's Division box shows no "Div" of its own, since its label already says
  "Division"

### Bundled contract

* `@qzr/shared@1.15.0` - bumped from 1.14.0

## [0.28.0] - 2026-11-18

### Added

* A stats settings page: each division's steps with whether it is ready for the next and the control
  to confirm it or take it back, warnings shown in the page; what viewers see of each thing and from
  when, with what each division's viewers have right now; the scoring settings, with the quizzes
  scored the other way and the action that sets them to match. Before saving, it says what viewers
  will newly see and stop seeing
* A stats page listing the meet's divisions for every member, reached from the meet page, and from
  the home page by a guest viewer

### Changed

* A division's stats page serves every member, a guest viewer included, as far as the meet's
  settings give it: each standings table says whether it is a live preview, a preview or locked in,
  and a table not yet available says so. Admins see a confirmed order with the current one beside
  it, and can keep a quiz seated from a withdrawn order, or look at the page as a viewer

### Bundled contract

* `@qzr/shared@1.14.0` - bumped from 1.13.0

## [0.27.0] - 2026-11-17

### Changed

* Selects, their lists and date pickers follow the dark theme, and the results page's stage and link
  selects are outlined like the buttons beside them
* A division's name is typed in a box that shows its prefix ("Div"), when creating a meet, adding a
  division, naming a builder division or renaming a stored quiz, so it is entered bare (`1`, `2C`,
  `Junior`). A prefix typed anyway (`Div 1`, `Division 1`, `D1`) is dropped
* The builder stores a division's name bare and shows it as "Div 1" in its headings, menus and quiz
  labels; a linked schedule names the divisions it takes from the meet bare
* A stored quiz renamed to a division the meet spells another way (`2c` for `2C`) keeps the meet's
  spelling, so it stays under the name its other quizzes are stored under
* A division shown on its own is titled "Division 1": the stats page, its links and the meet page's
  headings
* A division saved with its prefix by mistake shows as saved ("Div Div 1", "Division Div 1", "DDiv 1
  Q3") and is not taken as the meet's division `1`, so it can be found and fixed
* The results page heads each group with its division as saved ("Division: Div 1"), so a quiz whose
  division is spelled another way stands out in a group of its own

### Bundled contract

* `@qzr/shared@1.13.0` - bumped from 1.12.0

## [0.26.0] - 2026-11-16

### Added

* On the results page each quiz has a stage in place of the Counted box: an admin sets it for one
  quiz or for every quiz shown, or leaves it to the schedule. Each quiz shows the scheduled quiz it
  is linked to, by its name unless someone linked it otherwise; an admin or the room's official
  links, relinks or unlinks it
* Every problem of a quiz is listed on it, on the results page and on the quiz's own page: scoring
  errors with team, quizzer and question, names that are not on the roster with the name the roster
  has, and differences from its scheduled quiz. An admin accepts a quiz as scored, or withdraws
  that, one quiz or all those with errors at once
* A quiz's history shows the decisions made about it: stage, link, acceptance
* The division stats page shows the teams re-ranked after their intermediate, a Finals' first three,
  and marks a quiz accepted as scored

### Removed

* The Counted box and Count all, which stages replace

### Bundled contract

* `@qzr/shared@1.12.0` - bumped from 1.11.0

## [0.25.0] - 2026-11-14

### Added

* A stats page for each division, for the meet's admins, reached from the results page: the
  division's prelim standings and its counted quizzes with each team's place and score, as the API
  works them out. A quiz with errors is listed as under review, with each error named
* Quizzer standings on the division's stats page: each quizzer's place, average to two decimals,
  errors, jumps, points and their team's quiz count, the quizzers of consolation teams listed apart,
  and a note beside a quizzer listed in a different number of quizzes from their team or whose
  question types are incomplete

### Changed

* The results page no longer ranks teams itself. It links to each division's stats page and shows
  the warnings the API gives for the division, where look-alike team names are still merged

### Bundled contract

* `@qzr/shared@1.11.0` - bumped from 1.10.0

## [0.24.1] - 2026-11-12

### Fixed

* Stored quizzes are checked and scored with overtime counting towards quiz-out, error-out and
  foul-out, as the scoresheet now does: an answer from a quizzer who went out in overtime is a
  validation error, and a quiz-out bonus or foul-out in overtime changes the team's final score
  (#165)

### Bundled contract

* `@qzr/shared@1.10.0` - bumped from 1.9.0

## [0.24.0] - 2026-11-11

### Added

* The meet page's phase bar has a Review step between Live and Done, for checking and correcting
  results once quizzing is over (#117)

### Bundled contract

* `@qzr/shared@1.9.0` - bumped from 1.8.0

## [0.23.2] - 2026-11-11

### Changed

* The browser tab icon is the new qzr app icon, replacing the stock Tauri logo

### Bundled contract

* `@qzr/shared@1.8.0` - unchanged

## [0.23.1] - 2026-11-11

### Fixed

* Sort prelims is always in Prelim settings, not only while late teams count, so prelims moved by
  hand can be put back in quiz order

### Bundled contract

* `@qzr/shared@1.8.0` - unchanged

## [0.23.0] - 2026-11-11

### Added

* Elim settings has a Finals card choosing where consolation Finals run: with the other Finals, or
  in the lane's rooms. Left alone, a schedule keeps the old rule (with the others at two divisions,
  in the lane's rooms at three or more).

### Changed

* A generated schedule's prelims take the fewest rows that hold them, borrowing a smaller division's
  room once it is done, so meets like Nov 2021 and Nov 2022 fit their prelims in 7 rows instead
  of 8.

### Bundled contract

* `@qzr/shared@1.8.0` - bumped from 1.7.1

## [0.22.4] - 2026-11-04

### Changed

* A 9-team lane's bracket options are named by their opening quizzes, such as "Snake: 1-6-7, 2-5-8,
  3-4-9" and "Rule book B: 1-4-9, 2-5-7, 3-6-8", and the lane's note says how the chosen one plays.
  "Bracket B order" and "Rule book B", the same bracket under two names, are now one option; a
  schedule saved with either opens on Rule book B.

### Bundled contract

* `@qzr/shared@1.7.1` - unchanged

## [0.22.3] - 2026-11-04

### Fixed

* Scrolling the schedule builder's grid with a finger no longer starts dragging the quiz or seat
  under it, which then dropped it wherever the next tap landed. On a touch screen quizzes move with
  Move; a mouse or pen still drags.
* Rows no longer show above the builder grid's room names or left of its times, in the gap the
  grid's padding left.
* The settings sheet on a phone has a solid header bar with a clear Done button; before, Done was
  see-through text over the settings scrolling under it.

### Bundled contract

* `@qzr/shared@1.7.1` - unchanged

## [0.22.2] - 2026-11-04

### Fixed

* The published schedule scrolls sideways in its own box on a phone, instead of dragging the whole
  page and its header with it, and uses the window's full width on a laptop.
* Day labels, notes and events' names stay in view when a schedule scrolls sideways.
* The schedule builder's settings sheet on a phone fills the screen and has a Done button; before,
  it covered the Settings button and couldn't be closed. Tablets and half-screen windows get the
  sheet too, and on a wider screen the Settings button hides the panel to give the grid the room.
* While moving a quiz, the "Choose where it goes" prompt floats at the bottom of the window instead
  of scrolling away with the grid; the builder's other notices stay in view too.
* On a meet's page, the phase name no longer overlaps the Advance button on a narrow screen.
* On a touch screen the builder's buttons and fields are at least 40 pixels tall.
* The builder's grid can be pinched to zoom on a phone or tablet.

### Bundled contract

* `@qzr/shared@1.7.1` - unchanged

## [0.22.1] - 2026-11-04

### Changed

* The schedule builder runs the quizzes using an intermediate's results (the XY quizzes) in the next
  row, with no empty slot between them, since the app totals the results.

### Bundled contract

* `@qzr/shared@1.7.1` - bumped from 1.7.0

## [0.22.0] - 2026-11-04

### Added

* The schedule builder page at `/builder`, open without an account: a left panel of settings
  sections, one open at a time, beside the grid, with undo and redo for every change.
* Building from team counts: set the number of divisions and each one's teams, and the whole weekend
  appears on the grid, laid out like the printed schedules, with each room's divisions, every
  conflict marked and counted, and quizzes that fit nowhere listed as unplaced.
* Time slots and rooms, and Prelim settings: slot length, rooms (a number or as many as needed), the
  days, each renamed or deleted and more added, quizzes per team, and the prelim draw source with an
  (i) explaining it. Settings re-flow the grid around anything moved by hand; with Auto-apply off
  they wait, each marked with the value the grid uses, until Apply, which first says how many
  quizzes will move.
* Editing on the grid: a quiz's menu renames it (seats that refer to it follow), sets any seat by
  picking from the division's letters, ranks or earlier quizzes, moves it, sends it to the unplaced
  tray, pins or unpins it, deletes it, or turns it into an event. Events sit in a row's rooms like
  quizzes, over any rooms or all of them, and move, unplace, pin and turn into quizzes the same way;
  a row of only events is drawn short. An empty cell adds a quiz or an event. Quizzes, events and
  seats move and swap by dragging or by choosing Move and then the target, with every place they can
  go outlined. Times open a menu to retime, set a length, delete, or insert a slot, an event or a
  note; rooms, rows, divisions or everything can be pinned and unpinned; rooms and days can be added
  from the grid. Everything done by hand is pinned, nothing is refused, and every popup closes with
  its × or a click elsewhere. On a phone the settings open as a sheet over the grid.
* Elim settings, lanes first: how many ranks each lane takes, splitting and merging lanes, an
  intermediate of one to four quizzes on any line (rerank or play-in, its window sliding with ▲▼),
  each lane as a bracket (the 9-team one in either order, or the rule book's A to C) or a round
  robin of 1 to 3 each, whether its deciding quiz is called a Finals, and its lettering. Anything
  that won't fit says why in the page.
* Schedules are kept in this browser as they change: `/builder` lists them to open, rename,
  duplicate or delete, and starts new ones. A schedule saves to and opens from a `.qzrschedule.json`
  file; a newer or invalid file says why and changes nothing. Editing needs no network once the page
  is open.
* Printing: the room grid a page or more per day, each seat a line to write the team on with its
  source and bench colour beside it, or the basic schedule of events and "Quizzing" blocks; and a
  Letters / Teams switch once a division has a draw.
* The draw: team names in Teams, then per division (or all at once) Draw, Redraw and Clear, which
  only decide which team holds which letter and never move a quiz. Teams marked late, behind a
  collapsed row, get letters that play late. A team that drops out can lower the count or be marked
  absent. Sort moves the prelims so late teams play late, within each division's rooms or across
  rooms, saying first how many quizzes will move. In Teams view a seat's letter is picked by team.
* A meet's schedule in the builder, at the meet's Schedule edit page in place of the old editor: it
  starts from the meet's divisions, teams and rooms, or links a schedule kept in this browser after
  showing where it differs from the meet. The draft is kept in this browser and sent shortly after
  each change; edits made offline are sent when the connection is back, even after a reload, and a
  draft another admin saved meanwhile is shown so you keep yours or take theirs. Publish lists hard
  conflicts and asks before publishing past them, then turns Auto-apply off; the history lists every
  version with when and by whom, to view or restore as the draft. A quiz with results changes only
  after confirming, and is then marked changed after results. Unlinking leaves a schedule of its own
  in this browser.
* The meet's schedule page shows the newest published schedule, in letters until the meet goes live
  and team names after, each quiz linking to the scoresheet. Before anything is published it says
  so.
* Pinning many quizzes at once: a room's menu pins or unpins its column, a time slot's menu its row,
  Teams unpins a division, and the panel unpins everything, handing it back to the generator.

### Removed

* The old schedule editor, which the builder replaces.

### Bundled contract

* `@qzr/shared@1.7.0` - bumped from 1.6.0

## [0.21.0] - 2026-11-01

### Added

* "Forgot password?" on the sign-in form: a code by email, then a new password
* After sign-up the form asks for the verification code, with "Skip for now", or says when the code
  couldn't be sent
* Account settings at `/account`, from the signed-in address: whether the address is verified, a
  verification code to send and enter, and Connect or Disconnect for GitHub and Google
* `/account/provider`, where a GitHub or Google sign-in onto an unverified account goes: the code
  step, then "That's me" or "That's not me"

### Changed

* Failed GitHub or Google sign-ins and connections explain why, including an address the provider
  hasn't verified, and a failed connection no longer opens the sign-in menu
* Superuser controls show only once the account's address is verified, as the API requires

### Bundled contract

* `@qzr/shared@1.6.0` - adds the email-code and account calls to the auth client

## [0.20.0] - 2026-11-01

### Added

* **Rotate and clear room codes** - a room's access dialog offers "Generate + remove all members",
  as the admin and coach code dialogs do

### Changed

* "Generate + remove all members" asks before removing anyone, for admin, coach and room codes

### Bundled contract

* `@qzr/shared@1.5.0` - unchanged

## [0.19.1] - 2026-10-31

### Changed

* Creating or editing a meet explains the viewer code rule before sending: letters, digits, and
  hyphens, not only digits

### Fixed

* A guest's meet pages read only a value of digits as a meet id, so a viewer code like `1e3` no
  longer passes for meet 1000

### Bundled contract

* `@qzr/shared@1.5.0` - unchanged

## [0.19.0] - 2026-10-09

### Added

* **Your meets, without signing in** - the home page lists the meets you joined with a code, with
  your role and room, and lets you leave each one; an official's opens its results
* **Room code needed** - a guest official whose session has ended is asked for the room code on
  opening the results, and before an upload, a correction, a restore, or a merge, which then goes
  ahead
* **Signing in keeps your meets** - signing in adds the meets joined with a code to the account: a
  viewer's straight away, and each official's room once its code is entered in one dialog

### Changed

* Signing out also ends the meets joined with a code on this device
* An upload by an official of one room names the room and asks to confirm it first
* A guest viewer who joins from the home page stays there with the meet listed
* Links to the scoresheet name the meet as `meetId`

### Bundled contract

* `@qzr/shared@1.5.0` - unchanged

## [0.18.0] - 2026-10-04

### Added

* **Merging look-alike team names** - the standings flag two names in a division that look like one
  team spelt two ways, such as "Calgary 1" and "Calgry 1", with a Merge button. The admin picks the
  name to keep, and each of the division's quizzes using the other is saved with it as a `merged`
  revision. A failure part-way says how many were merged; merging again finishes the rest
* **Team names** - the meet page has a Team names section for admins: one list per division, one
  team per line, which the meet's scoresheets offer when officials name teams

### Changed

* The roadmap lists practice meet results as available now

### Bundled contract

* `@qzr/shared@1.5.0` - bumped from 1.4.1

## [0.17.2] - 2026-10-03

### Fixed

* **Standings and quiz pages** - 15-question quizzes have A/B questions from 12 and score error
  points and 10-point bonuses from 13, so placement points for those quizzes are recomputed

### Bundled contract

* `@qzr/shared@1.4.1` - bumped from 1.4.0

## [0.17.1] - 2026-10-02

### Fixed

* The Results page fits a phone: each quiz becomes a card, with its name and Counted box, its teams,
  where it came from, its revision and when it was last saved, each labelled. Teams are listed one
  per line at every width, with a team's place set apart from its score ("200 1st, 20 pts"), and a
  quiz page's history keeps each team's score beside its name
* A division whose counted quizzes can't be placed shows only its warning, not an empty standings
  table

### Bundled contract

* `@qzr/shared@1.4.0` - unchanged

## [0.17.0] - 2026-10-02

### Added

* **A quiz's page** - each quiz on the Results page links to a page of its own, open to the meet's
  admins and the quiz's room officials: a quick form to change team and quizzer names, division and
  quiz number; the quiz's history, each save with who, when and how, its teams and scores, and
  counting changes; Restore for an earlier revision; and Open in scoresheet for any revision

### Bundled contract

* `@qzr/shared@1.4.0` - bumped from 1.3.0

## [0.16.0] - 2026-10-02

### Added

* **Uploading quizzes** - the Results page has an upload area for a meet's admins and officials:
  saved quiz files are sent one at a time, by name, for a room (an admin may pick none), asking
  about any name the meet already has, with a report of what became of each
* **Results for officials** - officials, signed in or by room code, see the quizzes their rooms have
  saved, without counting or standings; the meet page links signed-in officials to them

### Fixed

* Joining a meet with a code while signed out now keeps the session, so the portal can use it; an
  official is taken to the meet's results

### Bundled contract

* `@qzr/shared@1.3.0` - unchanged

## [0.15.0] - 2026-10-02

### Added

* **Standings** - a meet's Results page now ranks each division's teams over the quizzes its admins
  count: placement points, quizzes played, the tie-break that decided a tie (head-to-head, total
  points, then fewest errors), and the three finalists. Warnings name teams with different numbers
  of counted quizzes, counted quizzes that can't be placed, and a tie for the last places in the
  final
* **Counting quizzes** - each quiz on the Results page has a Counted box, with Count all and Uncount
  all, and every change is recorded with who made it and when

### Fixed

* The Results page names each quiz as officials know it ("D1c Q3" for consolation), and shows where
  it came from, the room that first submitted it or who uploaded it, even once that room is deleted
  (#104)

### Bundled contract

* `@qzr/shared@1.3.0` - bumped from 1.2.0

## [0.14.0] - 2026-10-02

### Added

* **Meet results** - a meet's admins get a Results page listing the quizzes officials submit, by
  division as each quiz records it, with the teams' scores (and, once placed, their places and
  placement points), the room, the revision number, who saved it last, how and when, and whether it
  counts in the standings

### Bundled contract

* `@qzr/shared@1.2.0` - bumped from 1.1.0

## [0.13.0] - 2026-10-02

Switch day: verse-vault takes the root of www.versevault.ca, and qzr's old addresses move to
`/qzr/`.

### Added

* **Old addresses redirect into `/qzr/`** - the `qzr-web` Worker takes the routes `/scoresheet`,
  `/scoresheet/*`, and `/roadmap` and answers `308` to the same path under `/qzr/`, query kept, so
  shared scoresheet links (`/scoresheet/?meet=...`) keep working. Old meet links (`/<slug>`) are
  sent to `/qzr/<slug>` by verse-vault's catch-all route
* **Old scoresheet installs clean themselves up** - `/scoresheet/sw.js` serves a self-destroying
  service worker. The next time an install made from `/scoresheet/` is opened online, it deletes the
  old offline copy, unregisters, and moves to `/qzr/scoresheet/`. Saved scoresheets are kept, and
  scoring offline still works until then

### Bundled contract

* `@qzr/shared@1.1.0` - bumped from 1.0.0 (scoring and quiz-file reading moved into shared; the
  portal doesn't use them yet)

## [0.12.2] - 2026-10-01

### Changed

* The roadmap page lists 15-question quizzes under "Available now".

### Bundled contract

* `@qzr/shared@1.0.0` - bumped from 0.10.0

## [0.12.1] - 2026-10-01

### Fixed

* **Refused social sign-in explained** - since API 0.12.1 (better-auth 1.6.33), signing in with
  GitHub or Google on an address that already has a password account is refused rather than merged,
  and the browser landed on Better Auth's bare error page. It now returns to the page it started on
  with the sign-in menu open on email sign-in and a note to sign in the way the account was created.
  Other failed social sign-ins return with a "try again" message. The `?error=` is removed from the
  address once read
* **Signing in from the mobile menu** - tapping Sign in in the phone sidebar closed the sidebar, and
  the sign-in form with it. The sidebar now stays open until you sign in

### Bundled contract

* `@qzr/shared@0.10.0` - bumped from 0.9.2 (`signInSocial` error return, `socialSignInError()`)

## [0.12.0] — 2026-10-01

### Changed

* **Served at `/qzr/`** - the portal moves from the root of www.versevault.ca to `/qzr/` so
  verse-vault can take the root. Hosting moves from the `versevault-www` Pages project to the
  `qzr-web` Worker (Workers Static Assets), which also serves the bundled scoresheet at
  `/qzr/scoresheet/`

### Added

* **Not-found page** - unknown multi-level addresses show a "Page not found" page instead of a blank
  screen. Single-level addresses are still treated as meet slugs

### Bundled contract

* `@qzr/shared@0.9.2` — unchanged

## [0.11.0] — 2026-10-01

### Added

* **Open a scheduled quiz in the scoresheet** — on the read-only schedule view, each quiz label is a
  link to the scoresheet with `?meet=<id>&quiz=<id>`, which prefills that quiz's teams and rosters.
  The link is same-origin, so the scoresheet inherits the signed-in session or guest token. The
  editable schedule keeps its edit button

### Changed

* **Schedule grid shared with the scoresheet** — the grid renderer and its helpers (`buildGrid`,
  `groupRowsByDay`, `formatSlotTime`, seat helpers) move to `@qzr/ui` as `ScheduleGrid`, so the
  scoresheet's schedule picker draws the same grid. `ReviewSection` wraps it and supplies its
  editing controls through named slots; `apps/web/src/scheduleGrid.ts` re-exports for existing
  importers

### Bundled contract

* `@qzr/shared@0.9.2` — unchanged

## [0.10.0] — 2026-05-21

First per-package web release. Covers everything shipped on master since unified tag `v0.9.1`.

### Added

* **Draft-and-save schedule editor** — `ScheduleEditView` now accumulates slot/quiz/seat edits,
  prelim assignments, and team lateness locally; **Save** commits the whole draft via the bulk
  `POST /schedule/sync` endpoint; **Discard** reverts to the last-saved snapshot. Mirrors the roster
  editor pattern in `MeetTeamsView`. Populate, Roll Teams, and Sort by Lateness now run instantly
  with no network round-trips
* **Unified Populate pipeline** — 4-layer pipeline (grid cell allocator → rule-book row sort by
  lateness → flexible per-slot division ownership → disjointness-aware row placement) replaces the
  ad-hoc populate logic. Drives the Populate button + the per-slot configuration
* **Per-team Late toggle in Prelim setup** — admins flag late teams; the populate pipeline pushes
  them to the back of the row order
* **Roll Teams** — generates letter→teamId prelim assignments locally as part of the draft
* **Stats break separator** — required slot kind that marks the prelim/elim boundary; Populate uses
  it to know where prelim quizzes end and elim quizzes begin
* **Per-division team counts in Prelim setup** — surfaces the new API field

### Changed

* `runPopulate` now mutates draft state only — no per-quiz API round-trips during
  populate/sort/roll; one bulk POST on Save
* Schedule grid splits view by day
* Prelim round-robin shape validation
* `d{div}-q{n|letter}` quiz label format for stable references across draft state

### Removed

* **Push-late button** — superseded by the per-slot Late toggle + populate pipeline. Bipartite
  matching and k-room push-late logic gone

### Bundled contract

* `@qzr/shared@0.9.2` — unchanged from 0.9.1
