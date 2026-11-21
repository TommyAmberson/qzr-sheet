# Changelog — scoresheet

All notable changes to the scoresheet (Tauri desktop, Android APK, browser PWA) are documented here,
following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Released via `.github/workflows/release-scoresheet.yml` (Tauri matrix linux/windows/macos + signed
Android APK, auto-published as a GitHub release on a green matrix) plus the same workflow's `pwa`
job (PWA bundled into the `qzr-web` Worker deploy) on every `version` bump in
`apps/scoresheet/package.json` that lands on `master`.

Entries prior to 0.9.2 are from the era of unified monorepo versioning — every release tag
(`v0.x.y`) bumped scoresheet + portal + API in lockstep, so the same version section also documents
portal/API/infra work shipped on that tag.

## [Unreleased]

### Changed

* On a phone the team and quizzer column narrows as the sheet scrolls to the questions, its edge
  following the first question's until it is about a third as wide, then the questions slide under
  it. Each name shows as much as fits: a quizzer's full name, else first name and last initial
  ("Hannah K."), else the first name alone, cut short with "…"; a team's full name, else its short
  one. Back at the start it is whole again, and a tap on a name goes there to edit it
* The schedule picker shows a seat filled from a place or a re-rank ("1 of F", "New 11") faintly on
  its line rather than left of the bench colour, as the portal's schedule does

## [0.31.2] - 2026-11-21

### Fixed

* The scoresheet scores with the 3rd, 4th and 5th unique-quizzer bonus for a first correct answer in
  overtime (from `@qzr/shared`)

### Bundled contract

* `@qzr/shared@1.21.2` - bumped from 1.21.1

## [0.31.1] - 2026-11-21

### Fixed

* Greyed-out cells, and the no-jump cells of answered questions, have darker stripes, in light and
  dark, so they can be told from blank cells on a dim or washed-out screen (#241)
* An error cell's E is light on the red in dark mode, as the other answer letters are, where it was
  dark red on red
* The error notice and the quiz header's error state show a validation red on the header's own
  surface, in light and dark, so their text can be read on a dim screen; in dark mode it was red on
  dark red. An invalid timeout's mark takes the validation red too
* The "Team name" prompt on a team's bar can be read, where it was grey on the bar's own grey
* Question types under the column numbers are no longer faded

### Bundled contract

* `@qzr/shared@1.21.0` - unchanged

## [0.31.0] - 2026-11-21

### Added

* A quizzer who quizzes out, errors out or fouls out has their name shown in that answer's colour,
  as the answer cells are, in light and dark: green, red or the foul colour, with the badge beside
  it inverted and their score on a chip (#243)

### Bundled contract

* `@qzr/shared@1.21.0` - unchanged

## [0.30.3] - 2026-11-21

### Fixed

* A team on the schedule picker shows its full name where its line has room and its short name where
  it doesn't, and its number always: a name too long is cut short before the number, never through
  it (#236)
* A quiz's benches on the schedule picker share their columns, so each team's line takes the room
  beside its source and result; on a narrow phone the source and result are cut short before the
  line

### Bundled contract

* `@qzr/shared@1.21.0` - unchanged

## [0.30.2] - 2026-11-20

### Fixed

* Opening a `?meet=` link on a sheet already linked to that meet, without a guest session for it,
  reads the meet with the link's session: the requests sent while it joined went without one and
  were refused until a reload (#229)

### Bundled contract

* `@qzr/shared@1.21.0` - unchanged

## [0.30.1] - 2026-11-20

### Changed

* The schedule picker's benches are no longer buttons that do nothing; a quiz is picked by its
  title, as before (from `@qzr/ui`)

### Bundled contract

* `@qzr/shared@1.21.0` - bumped from 1.20.0

## [0.30.0] - 2026-11-20

### Added

* Opening a scheduled elimination quiz fills each bench the meet has settled with its team and
  roster, from the confirmed orders and the quizzes that count, as a prelim quiz's drawn teams fill;
  with the meet out of reach it opens as before (#16)

### Bundled contract

* `@qzr/shared@1.20.0` - bumped from 1.19.0

## [0.29.1] - 2026-11-20

### Changed

* A `?meet=` link's viewer code stays in the address once it has joined, so the page can be
  bookmarked or shared, until another meet is picked, the meet is left, or you sign in or out; a
  rejected code is still taken out

### Bundled contract

* `@qzr/shared@1.19.0` - unchanged

## [0.29.0] - 2026-11-20

### Changed

* Export ODS fills the linked meet's own scoring template, when the meet has one, without asking for
  a file; "Export ODS, another template…" picks one as before, and an unlinked sheet, a meet with no
  template, or no network falls back to the picker (#52)

### Fixed

* Exported sheets keep their no-jumps on A and B questions (from `@qzr/shared`)
* Submitting the quiz the meet already holds says nothing changed, rather than that it was stored as
  a new revision

### Bundled contract

* `@qzr/shared@1.17.0` - bumped from 1.16.0

## [0.28.0] - 2026-11-20

### Changed

* Submitting a quiz linked to a scheduled quiz asks to submit for the room the schedule places it
  in, with another room a click away, instead of asking which room

### Fixed

* Each question type picker in the column headers is named for its question, for screen readers

### Bundled contract

* `@qzr/shared@1.16.0` - unchanged

## [0.27.0] - 2026-11-19

### Changed

* Picking which room to submit for has a Cancel button, not only Escape

### Fixed

* The division picker and quiz box in the sheet's header use the header's font and weight, so a
  picked division matches the quiz number beside it

### Bundled contract

* `@qzr/shared@1.16.0` - unchanged

## [0.26.1] - 2026-11-19

### Fixed

* A quiz set aside by the tutorial is no longer written over a quiz opened, restored or started
  while the tutorial runs, nor replaced by the practice quiz when the tutorial is started twice
* A tab the browser restores later, with nothing scored yet, keeps its quiz and meet link
* A quiz saved to a file or submitted is marked as it was saved or sent, not with edits made while
  waiting
* A quiz restored at its saved state keeps counting as unsaved while its later, unsaved work is
  held, so it is offered and never dropped first
* Typing in a field and back to what it was no longer drops the redo steps
* A scoresheet tab of the previous version left open after updating no longer loses what it saves
  afterwards, nor fills Recent quizzes with copies of one quiz, and opening a file no longer writes
  over a newer version's quiz
* A quiz replaced while it was being saved or submitted is not marked with the other quiz's state
* Starting a new quiz or opening one while the tutorial runs ends it even when the device can't keep
  quizzes

### Bundled contract

* `@qzr/shared@1.16.0` - unchanged

## [0.26.0] - 2026-11-19

### Added

* **Each tab keeps its own quiz** and meet link. Quizzes opened side by side from the portal no
  longer overwrite each other, a reload brings back the tab's own quiz and link, and a duplicated
  tab keeps its own copy from then on
* **Recent quizzes**: every quiz a tab stops showing, because the tab closed or New, Open or a
  restore replaced it, is kept on the device. Open ▸ Recent quizzes… lists them, unsaved ones first,
  with a row for the state it was left in, saved to a file in and submitted in, to restore or
  discard, offline too. Up to 80 unsaved and 40 saved quizzes are kept
* A new tab brings back the one unsaved quiz a closed tab left, or offers several, each once. A tab
  opened by a portal link says how many wait instead
* Undo and redo survive a reload and a restore, and go back up to 1000 steps (was 100)
* Undo and redo take back every change to the quiz: names, on-time marks, quizzer order, question
  types, division, quiz number, consolation, overtime and the way level teams are scored too. Typing
  a name is one step
* Clear answers and Clear names can be undone
* The sheet says when the quiz can't be kept on the device, such as when it is full
* Opening a file or a quiz from the meet continues the recent quiz it came from, with its link and
  undo history, rather than starting afresh

### Changed

* New and Open no longer ask about unsaved changes: the quiz they replace is kept as a recent quiz
* A quiz counts as saved when it matches the state it was last saved or submitted in, however it got
  there, so undoing back to a save makes it saved again
* A quiz auto-saved by a newer version is listed among the recent quizzes instead of in a notice
* Quizzes are kept in the browser's IndexedDB rather than localStorage, moved over on the first
  start of this version

### Bundled contract

* `@qzr/shared@1.16.0` - bumped from 1.15.0

## [0.25.1] - 2026-11-19

### Fixed

* The Division box of a sheet not linked to a meet no longer shows a "D" of its own: its label
  already says "Division". A prefix typed into it is still dropped

### Bundled contract

* `@qzr/shared@1.15.0` - bumped from 1.14.0

## [0.25.0] - 2026-11-18

### Changed

* A quiz linked to a meet, or loaded from it, scores teams level in a quiz the meet's way, taken
  when it is linked and before it is sent, so its placement points match the meet's tables. A sheet
  that can't reach the meet keeps the quiz's own way.

### Bundled contract

* `@qzr/shared@1.14.0` - bumped from 1.13.0

## [0.24.0] - 2026-11-17

### Changed

* The division box of a sheet not linked to a meet shows its prefix ("D"), and drops a prefix typed
  into it, so `Div 1` is saved as `1`

### Bundled contract

* `@qzr/shared@1.13.0` - bumped from 1.12.0

## [0.23.0] - 2026-11-16

### Added

* A quiz sent to the meet the sheet is linked to says which scheduled quiz it is, so the meet links
  the stored quiz to it. Nothing is added to the quiz file

### Changed

* Team names are matched against the linked meet's roster by the comparison the meet itself uses,
  from `@qzr/shared`, so a name the sheet takes for a roster team is one the meet takes for it too

### Bundled contract

* `@qzr/shared@1.12.0` - bumped from 1.11.0

## [0.22.0] - 2026-11-15

### Added

* **New from schedule** starts the scheduled quiz on a blank sheet, linked to it, with its division,
  number and the teams the schedule has decided in place. It asks first when the meet already holds
  a result for that quiz, and offers to open it instead. The portal's schedule links do the same
* **Open** has three sources: a file, the meet's stored quizzes (the current version, or an earlier
  one by choice), and the schedule, which opens the quiz stored for the scheduled quiz picked. A
  quiz opened from the meet or the schedule comes up linked, with its teams picked from the roster
* **Link** a meet or a scheduled quiz to the quiz already on the sheet, at any time. The header
  shows what the sheet is linked to, the meet and the scheduled quiz, and opens the menu that links
  and unlinks them. "Unlink quiz" keeps the meet and the picks
* A refresh symbol beside the linked display fetches the meet's roster and schedule afresh and links
  again: a team the admin has since added is picked, and a seat the schedule has since decided fills
  a blank slot
* Linked to a scheduled quiz, the sheet warns where the quiz differs from it: the division with its
  consolation flag, the quiz number, the team in each slot, and a quiz the schedule no longer has.
  Each warning offers the schedule's value in one step. Where the right team sits in another slot,
  that step moves the whole team, with its quizzers and answers, and undo takes it back
* The warning count opens a list of the warnings with those fixes as buttons

### Changed

* Linking changes nothing typed or scored. It picks the roster team each typed name names, keeps
  picks already made in the same meet, and fills only what is blank. A slot is never given the
  schedule's team over a name someone typed
* Opening a file unlinks the sheet: the file is shown as saved, tied to no meet. It used to keep the
  meet link and drop the picks. Link the meet again to have the quiz checked against it
* While the sheet waits on the meet it shows that it is waiting and takes nothing but Cancel, and
  cancelling leaves it exactly as it was. Nothing is changed until the meet has answered
* The sheet fetches the meet afresh once before the submit question, so the question lists warnings
  as the meet stands. That fetch, and the one on reload, pick and fill nothing

### Removed

* "Load from schedule" and "Load teams from meet". Loading from the schedule kept the answers on the
  sheet and replaced its teams; New from schedule and Link a scheduled quiz now do one or the other.
  "Unlink meet" moved from the New menu to the linked display's menu

* New and Open ask before replacing names typed since the sheet was last saved, started or opened,
  as they ask about unsaved answers. Only loading a scheduled quiz used to ask about names; New and
  Open file replaced them unasked
* "Clear names" also unpicks a linked meet's teams

### Fixed

* A portal link to a stored quiz no longer relinks the meet, losing the picks, before the quiz is
  known to open, or when the unsaved-changes question is declined

### Bundled contract

* `@qzr/shared@1.11.0` - bumped from 1.10.0

## [0.21.0] - 2026-11-14

### Added

* The count of name warnings beside a quiz's status is a button: a click or tap shows the list,
  which a touch screen couldn't reach by hovering
* Linked to a meet, typing a quizzer's exact roster name into another seat of their team ties that
  seat to them, swapping with the seat they were in, so a team seated in a different order than its
  roster no longer shows every seat as disagreeing

### Changed

* A saved file's name shows `_` for a blank division or quiz number, so a new quiz saves as
  `D_Q_.json`. A division or quiz number typed as `_` counts as blank
* A new quiz starts with no names, no division and no quiz number. It used to come with "Team 1" to
  "Team 3" and "Quizzer 1" to "Quizzer 4" written in, which read as real names and could be scored
  and sent as they were. Team and quizzer names are now blank until typed or picked from a meet, and
  "Clear names" blanks them
* An answer in a seat with no name is a scoring error in every seat, as it already was in the fifth.
  Name the quizzer to clear it. A quiz with such errors can still be submitted, and the meet's
  portal shows them
* An empty seat's name box prompts "Seat 1" to "Seat 5" in place of "Quizzer 1" to "Quizzer 5", in
  smaller, paler text that can't be taken for a name
* Linked to a meet, a quiz with no division offers no teams to pick until a division is chosen; it
  used to offer every team in the meet. A meet with one division has it chosen for a new quiz
* Linked to a meet, a quiz with no division, one the meet doesn't list, or no quiz number is counted
  with the name warnings and asked about when submitting. With no meet linked, submitting no longer
  asks about a team still called "Team 1", "Team 2" or "Team 3": that question is gone with the
  default names
* A file saved with "Team 1" or "Quizzer 1" in it opens with those names kept as written. The sheet
  no longer treats them as unnamed: linking a meet doesn't replace them, and they are held against
  the roster like any other name

### Bundled contract

* `@qzr/shared@1.10.0` - unchanged

## [0.20.0] - 2026-11-14

### Added

* Linked to a meet, names that disagree with its roster are counted beside the quiz's status, with
  the list on hover: a team never picked, a team name typed or edited away from the roster's, a
  quizzer whose name differs from the roster's or who isn't on it. Submitting asks once about them
  and sends the quiz as typed if confirmed. They never block. With no meet linked, or sending to
  another meet than the linked one, submitting asks only about a team still called "Team 1", "Team
  2" or "Team 3"

### Changed

* A quiz with scoring errors can be submitted to a meet. Submitting used to refuse it until they
  were fixed; it now lists them, asks once, and sends the quiz if confirmed, for the meet's admin to
  sort out. The meet can't place such a quiz until a corrected one is sent

### Fixed

* Opening a file, an ODS sheet or a stored quiz while linked to a meet no longer keeps the last
  quiz's teams picked against the opened quiz's names. The opened quiz's teams start unpicked
* Linking a meet picks a typed team name from the quiz's own division before another division's team
  of the same name, and no longer picks one team for two slots
* A team added to the roster after the meet was linked can be picked once a scheduled quiz seats it,
  without reloading the page
* Unlinking the meet, or linking another, while a picked team's roster is still loading no longer
  fails or files the team under the wrong meet

### Bundled contract

* `@qzr/shared@1.10.0` - unchanged

## [0.19.1] - 2026-11-12

### Fixed

* A quizzer who makes a third error, answers a fourth question correctly or takes a third foul in
  overtime is now out: the row is marked and a later answer from them is flagged. A quiz-out in
  overtime with no errors gives the team the +10 bonus, and a foul-out in overtime costs the team
  10. The quizzer's own points still leave overtime out (#165)
* The counts beside a quizzer's name (`2c`, `1e`, `1f`) include overtime, since they show how close
  the quizzer is to going out. The score beside them stays the quizzer's own
* A quizzer who quizzes out and then fouls out has their bonus cells greyed too. They were left
  open, as for a quizzer still on the bench, though an answer there was flagged

### Bundled contract

* `@qzr/shared@1.10.0` - bumped from 1.8.0

## [0.19.0] - 2026-11-12

### Added

* Linked to a meet, a team's name can be typed over, the way quizzer names can: for a team the
  roster has wrong, or doesn't have. The roster's teams are still a click away, behind the arrow
  beside the name. A name that differs from the picked team's, or that was never picked from the
  roster, is underlined, and a picked team's roster name can be restored. The quiz is submitted with
  the names as typed, for the meet's admin to sort out afterwards
* Linking a meet to a sheet that already has names picks a misspelt team too, when at least two
  quizzers are typed and exactly one similarly named team has all of them on its roster. The typed
  name is kept

### Changed

* A picked team shows its full name, no longer swapping to the church's short name when cramped. A
  team name too long for its cell ends in an ellipsis

### Bundled contract

* `@qzr/shared@1.8.0` - unchanged

## [0.18.6] - 2026-11-11

### Fixed

* Opening a LibreOffice scoresheet (`.ods`) reads questions 16 and up by how the quiz went, where
  the old sheet's single column was misread before: a no-jump marked under a question that already
  has an error is a no-jump on its A or B question, a bonus after one error on a toss-up is on the B
  question, and two errors are put in their most likely order, going by the bonus seat. Such quizzes
  no longer load with validation errors, so they place and can be submitted, and their question
  types line up (#159)

### Bundled contract

* `@qzr/shared@1.8.0` - unchanged

## [0.18.5] - 2026-11-11

### Changed

* New app icon: "qzr" in light grey on the app's dark surface, replacing the stock Tauri logo on the
  desktop app, the Android app, the installed web app, and the browser tab
* The installed web app's title bar and launch screen use the app's dark surface colour, matching
  the icon and the meet portal, instead of navy

### Bundled contract

* `@qzr/shared@1.8.0` - bumped from 1.7.1

## [0.18.4] - 2026-11-11

### Fixed

* A quiz saved with the Team bonus rule keeps it when reopened or restored from auto-save, instead
  of coming back as the seat rule
* Clicking anywhere in a team or quizzer name box starts typing in it, and an empty name shows a
  placeholder ("Team name", "Quizzer 5") rather than a tiny blank

### Bundled contract

* `@qzr/shared@1.7.1` - bumped from 1.7.0

## [0.18.3] - 2026-11-04

### Changed

* Load from schedule shows the meet's published schedule, drawn the way the portal and builder draw
  it, and loading a quiz fills its division, consolation flag and number so its results are saved
  under the name the schedule gives it. A meet with nothing published says so. Links from the portal
  name the quiz by its id in the schedule.

### Bundled contract

* `@qzr/shared@1.7.0` - bumped from 1.6.0

## [0.18.2] - 2026-10-31

### Added

* "Forgot password?" on the sign-in form, and the verification code step after creating an account,
  which says when the code couldn't be sent

### Changed

* The desktop app offers email sign-in only; GitHub and Google there never worked
* Closing the sign-in menu during the code step after sign-up shows you signed in, not "Sign in"

### Bundled contract

* `@qzr/shared@1.6.0` - adds the email-code and account calls to the auth client

## [0.18.1] - 2026-10-31

### Fixed

* A `?meet=` link whose viewer code differs only in case from the one you joined with finds that
  meet's session, as the server now matches codes ignoring case

### Bundled contract

* `@qzr/shared@1.5.0` - unchanged

## [0.18.0] - 2026-10-09

### Added

* **Room code needed** - when a guest official's session has ended (it ran out, or the room's code
  was changed), Submit to meet asks for the room code in a dialog and carries on with the submit,
  keeping any choice already made about a quiz the meet has. Cancelling stops without sending.
  Another room's code switches to that room, and another meet's code offers to submit there instead,
  linking the sheet to it
* **Signing in keeps your meets** - signing in, or opening the scoresheet signed in, adds the meets
  joined with a code to the account: a viewer's straight away, and each official's room once its
  code is entered in one dialog
* **Leave** - the meet picker lets you leave a meet joined with a code

### Changed

* A guest official's room is kept and shown in the meet picker. Submit to meet names the room before
  sending, asking an official of one room to confirm it, and again in the confirmation after. The
  room code itself isn't kept on the device any more; one saved by an earlier version is removed
  when the scoresheet starts
* A viewer's session renews itself from the meet's viewer code; when that code no longer works, the
  meet is removed and a notice says so
* Signing out also ends the meets joined with a code on this device, and the team names and last
  submitted meet kept for them
* A `?meet=` link's code is removed from the address bar once it has been used, and a link the meet
  doesn't recognize says so. Links from the portal to a quiz name the meet as `meetId`; older links
  keep working

### Bundled contract

* `@qzr/shared@1.5.0` - unchanged

## [0.17.0] - 2026-10-04

### Added

* **Team names from the meet** - when a meet's admin lists team names for a division, the team name
  field offers them for a quiz in that division, and a typed name is still accepted. They come from
  the linked meet, or else the meet last submitted to, so a practice meet's sheet needn't be linked,
  and they stay on the device for when it goes offline

### Changed

* **Submit to meet** is always in the Save menu. When the sheet isn't linked to a meet you may send
  to, and you may send to other than exactly one meet, it opens the meet picker: the meets you may
  send to, the last one used marked, and "Have a code?" to join one with your room code. Picking a
  meet submits there without linking the sheet
* A sheet linked to a meet with no teams in the quiz's division names its teams by typing, as an
  unlinked sheet does, rather than offering an empty team picker; a team already picked keeps its
  picker, so it can still be cleared

### Bundled contract

* `@qzr/shared@1.5.0` - bumped from 1.4.1

## [0.16.1] - 2026-10-03

### Fixed

* **15-question quizzes** - A/B questions begin at 12, not 11, and error points and 10-point bonuses
  at 13, not 12: a quizzer's first error on Q12 is free, a Q12 bonus is worth 20, and timeouts are
  allowed through Q12. A stored quiz with answers on 11A or 11B flags them as orphaned

### Bundled contract

* `@qzr/shared@1.4.1` - bumped from 1.4.0

## [0.16.0] - 2026-10-03

### Changed

* **Submit to meet** - the Save menu offers it to anyone who is an admin or official of a meet,
  signed in or joined with a room code, not only once the sheet is linked through "Load teams from
  meet". A sheet linked to such a meet submits there; otherwise it asks which meet, the last one
  used preselected, without linking the sheet or loading teams, so a practice meet with no teams
  takes quizzes too. An admin's "Save to meet" is now "Submit to meet" as well

### Removed

* **Upload file to meet** - upload saved quiz files from the portal's results page instead, or open
  a file and submit it

### Bundled contract

* `@qzr/shared@1.4.0` - unchanged

## [0.15.0] - 2026-10-02

### Added

* **Opening a stored quiz** - the portal's quiz page opens any revision of a stored quiz in the
  scoresheet, asking first if the sheet has unsaved changes and linking it to the meet; Save to meet
  sends it back by name, as a new revision

### Bundled contract

* `@qzr/shared@1.4.0` - bumped from 1.3.0

## [0.14.0] - 2026-10-02

### Added

* **Upload file to meet** - officials and admins of a linked meet can upload saved quiz files from
  the Save menu without opening them. Each is sent by name, one at a time; a name the meet already
  has asks the same three choices as Submit, and a report says what became of each file
* **Saving as an admin** - a meet admin can save the sheet to the meet too, for any of its rooms,
  recorded as from that room, or for no room, recorded as their own edit

### Changed

* Guest sessions and the "already submitted" question now come from `@qzr/ui`, shared with the
  portal, so a code joined in either app works in both. Saved file names come from the shared quiz
  name, unchanged ("D1Q3.json")

### Bundled contract

* `@qzr/shared@1.3.0` - bumped from 1.2.0

## [0.13.1] - 2026-10-02

### Fixed

* A guest who has joined several meets by code now sends each meet's own code with its requests.
  Before, loading a meet's teams, a scheduled quiz, or a team's quizzers sent whichever meet was
  picked last, so the request could be refused and the sheet kept stale teams (#103).

### Bundled contract

* `@qzr/shared@1.2.0` - unchanged

## [0.13.0] - 2026-10-02

### Added

* **Submit to meet** - an official whose sheet is linked to a meet (Load teams from meet, then their
  room code) can send the quiz to the meet from the Save menu. The meet knows each quiz by its
  division and quiz number: submitting one it already has says which revision is current and who
  saved it, and offers to skip it, save it as the new current revision, or save it while keeping the
  current revision. A signed-in official of several rooms in the meet picks the room. New quiz now
  keeps the sheet linked to its meet, so the next quiz can be submitted too. A quiz with validation
  errors isn't sent, and a failed submission leaves the quiz as it was, ready to try again or save
  as a file

### Changed

* Overtime columns for a loaded quiz, and which seats count as empty, come from `@qzr/shared`, the
  same rules the portal uses to score submitted quizzes. No change to how quizzes are scored.

### Bundled contract

* `@qzr/shared@1.2.0` - bumped from 1.1.0

## [0.12.1] - 2026-10-02

### Changed

* Scoring and quiz file reading now come from `@qzr/shared`, so the portal can score submitted
  quizzes the same way. No change to how quizzes are scored or files are read.

### Bundled contract

* `@qzr/shared@1.1.0` - bumped from 1.0.0

## [0.12.0] - 2026-10-01

### Added

* **15-question quizzes** for practice meets: the New menu offers "New 20-question quiz" and "New
  15-question quiz", and a badge in the header shows which one is open. A 15-question quiz has A/B
  sub-questions on 11 to 15, error points and 10-point bonuses from 12, quiz-out (and its bonus) at
  3 correct, and overtime from 16. The rulebook doesn't define this format; it is the 20-question
  quiz with its final stretch moved five questions earlier.
* **15-question quizzes are saved** in quiz files and auto-save. A file records the version needed
  to read it: 20-question quizzes are still version 2, so older scoresheets open them as before, and
  15-question quizzes are version 3, which older scoresheets refuse rather than misscore.
* **Opening a file from a newer scoresheet** asks whether to try anyway instead of failing. A quiz
  opened that way shows a warning that it may be scored wrong until another quiz replaces it. An
  unknown quiz format still fails, by name.
* **Auto-saves from a newer scoresheet are kept**, not deleted. The sheet starts empty and shows a
  notice offering to try opening the kept quiz or to discard it. If storage is too full to set it
  aside, auto-save pauses and the tutorial is unavailable until it is discarded, so nothing
  overwrites it.

### Changed

* The timeout warning now reads "Timeouts can't be called once error points begin", which holds for
  both quiz formats.
* Ctrl+N starts a new quiz in the current quiz's format, so a practice meet can run 15-question
  quizzes back to back. The New menu still offers both formats.
* "Export ODS" is disabled for 15-question quizzes: the spreadsheet template only scores 20-question
  quizzes. Importing an ODS file still gives a 20-question quiz.

### Bundled contract

* `@qzr/shared@1.0.0` - bumped from 0.10.0

## [0.11.1] - 2026-10-01

### Fixed

* **A refused GitHub or Google sign-in says why** - signing in with GitHub or Google on an email
  that already has a password account no longer merges the two (since API 0.12.1), and used to leave
  you on a bare error page. You now come back to the scoresheet with the sign-in menu open on email
  sign-in and a note to sign in the way you first did. Any other failed GitHub or Google sign-in
  comes back with a "try again" message

### Bundled contract

* `@qzr/shared@0.10.0` - bumped from 0.9.2 (`signInSocial` error return, `socialSignInError()`)

## [0.11.0] — 2026-10-01

Needs API 0.12.0 or later, which serves the API at `/qzr/api/`.

### Changed

* **Served at `/qzr/scoresheet/`** - the web app moves from `/scoresheet/` to `/qzr/scoresheet/` so
  verse-vault can take the root of www.versevault.ca, and calls the API at `/qzr/api/`. The PWA
  manifest gains an explicit `id`, so an install from the old address must be reinstalled from the
  new one. Saved scoresheets are kept: they live in the browser's storage for the site, which does
  not change
* **Desktop and Android apps call `/qzr/api/`** - the API base built into the native apps moves to
  `https://www.versevault.ca/qzr`. Older app versions keep scoring offline, but lose sign-in once
  verse-vault takes over `/api/`, so update before then

### Bundled contract

* `@qzr/shared@0.9.2` — unchanged

## [0.10.0] — 2026-10-01

Load a scheduled quiz straight into the scoresheet. Needs API 0.11.0 or later, which added the
`GET /api/meets/:id/quizzes/:quizId/teams` endpoint this uses.

### Added

* **Load from schedule** — a new "Load from schedule…" menu item opens the meet's schedule as the
  same grid the portal shows (picking the meet first if none is loaded). Choosing a quiz fills in
  its division, quiz number, team names, and rosters
* **Open a quiz from the portal** — links from the portal's schedule (`?meet=<id>&quiz=<id>`) load
  that quiz the same way. The parameters are removed from the address afterwards, so reloading does
  not overwrite later edits

### Changed

* **Loading a quiz keeps names you typed where it can** — for each team slot: the same team keeps
  its quizzer names; a different team keeps your name order if every typed name is on its roster,
  filling the rest from the roster; otherwise the roster replaces the names. You are asked first if
  any team or quizzer name has been edited, and the team label always resets to the schedule's

### Fixed

* **Drop highlight when dragging a quizzer** — the blue outline showing where a dragged quizzer will
  land now appears, surrounds the whole row, and lines up with the neighbouring cells

### Bundled contract

* `@qzr/shared@0.9.2` — unchanged

## [0.9.2] — 2026-05-21

First per-package scoresheet release. No source changes since 0.9.1 — bumping to establish the
per-package baseline so future releases ship as `scoresheet@x.y.z` independently of the web portal
and API.

### Bundled contract

* `@qzr/shared@0.9.2` — unchanged from 0.9.1

## [0.9.1]

Completes the guest-via-URL feature shipped in 0.9.0 — the API rejected guest reads on the path the
scoresheet actually uses, and the picker UX needed work before guests could discover the meet they
were sent to.

### Added

* **Guest can join more meets via the "Have a code?" form** — anonymous viewers can keep adding
  meets to their picker beyond the single one from `?meet=<viewerCode>` by typing any viewer or
  official code into the existing form. The code is sent to `POST /api/join/guest`, the resulting
  token is stored alongside the URL-shared one, and the meet appears as another clickable row.
  Selecting a row switches the active session before loading so the request is signed by the right
  meet's JWT (each guest JWT is scoped to a single meetId). Signed-in users still use the
  membership-join path (`/api/join`); the form auto-dispatches based on whether `getMyMeets()`
  returned 401

### Changed

* **Meet picker stays open for guests instead of auto-loading** — visiting `?meet=<code>` previously
  skipped the picker and went straight to loading the meet's teams, which made sign-in and the "Have
  a code?" form unreachable, and any load error surfaced as an empty dialog. The picker now always
  opens with the URL-shared meet as the first clickable row, with any signed-in memberships layered
  on top
* **Multi-session guest storage** — the `qzr-guest-session` localStorage key is now
  `{ active, joined[] }` instead of a single session. Old single-session storage auto-migrates on
  load, so existing 0.9.0 guest sessions carry over without re-joining

### Fixed

* **Guest URL meet load was actually broken in 0.9.0** — `phase` and `schedule` sub-apps register
  `use('*', requireAuth())` and were mounted at `/api/meets` ahead of the guest-friendly `churches`
  handler, so guest requests to `GET /api/meets/:meetId/teams` were short-circuited with 401 before
  reaching the real handler. Reordered mounts so `churches` / `join` / `my-meets` land before
  `phase` / `schedule`. Added a regression test that mirrors the index.ts mount order
* **Click-before-init race in the meet picker** — `initGuestSession()` now caches its in-flight
  promise so the meet picker (and any future caller) can await the same join round-trip
  idempotently. Previously, clicking "Load teams from meet" before the join request resolved
  surfaced "Not signed in." instead of the URL-shared meet
* **Off-centre meet picker dialog on Firefox/desktop** — replaced the `position:fixed` / `top:50%` /
  `left:50%` / `transform:translate` centering combo with `inset:0` plus `margin:auto`. The previous
  approach collided with the user-agent `:modal` stylesheet's `inset:0` and rendered off-centre

### Infrastructure

* **Mass results importer roadmap entry (#52)** — `ROADMAP.md` backlog now lists a CLI for
  bulk-uploading historical meet quiz files into the DB, useful for testing stats logic against real
  meets. Blocked by the API portion of #7
* **Winkler 2026 worked example** — `docs/example-winkler-2026.md` documents a real sister-org meet
  draw spreadsheet as inspiration for scheduling design where `docs/rules.md` underspecifies how
  meets actually run (multi-bracket elims, lateness handling, slot pitches)

## 0.9.0

### Added

* **Guest viewer access without an account** — visiting
  `https://www.versevault.ca/scoresheet/?meet=<viewerCode>` auto-issues a 24h guest viewer JWT,
  stashes it in `localStorage`, and pre-loads the meet's roster in "Load teams from meet" without
  requiring sign-in. Token reuse is `exp`-aware: the join endpoint is only re-hit when the stored
  token has < 5 min remaining. Cookie-based signed-in sessions take precedence on the server when
  both are present
* **Bearer-token auth on read endpoints** — `sessionMiddleware` now also parses
  `Authorization: Bearer <jwt>` and verifies via `verifyGuestJwt`. New `requireAuthOrGuest()` for
  read-heavy routers; mutations keep `requireAuth()` (signed-in account required). New
  `isViewerOf(c, db, meetId)` permission helper short-circuits guest reads to the meet in their JWT
  and rejects cross-meet access (single SQL `UNION ALL` round-trip for member checks). Guest
  responses also redact the meet's `viewerCode` and official-code list — those stay admin-only

### Changed

* **Tightened read scope on churches/teams/quizzers GETs** — `GET /api/meets/:meetId/churches`,
  `/churches/:churchId/teams`, `/teams/:teamId/quizzers`, `/meets/:meetId/teams`, and
  `/meets/:meetId/roster/export` now require viewer-of-meet (member or scoped guest) rather than
  any-authenticated-user. Behavioral change for any client that was reading meet data they had no
  membership in

### Fixed

* **Tutorial breaks when linked to a meet** — the interactive tutorial now snapshots and unlinks the
  active meet session on start, then restores the link on finish (and on crash recovery). Pre-fix,
  team and quizzer name editing during the tutorial was disabled (replaced by the team-picker
  dropdown) or flagged as diverged from the DB roster

## 0.8.0

### Added

* **Schedule data spine + phase control plane** — meet-wide phase model (`registration` → `build` →
  `live` → `done`) plus per-division state machine (`prelim_running` → `stats_break` →
  `elim_running` → `division_done`) for the `live` phase. New API endpoints:
  `POST /api/meets/:id/phase`, `POST /api/meets/:id/divisions/:division/state`, plus rooms / slots /
  scheduled-quizzes / seats CRUD under `/api/meets/:id/...`. New tables (`meet_slots`,
  `scheduled_quizzes`, `scheduled_quiz_seats`, `prelim_assignments`, `seed_resolutions`,
  `division_states`) and three new fields on `quiz_meets` (`phase`, `registrationClosesAt`,
  `meetStartsAt`). Phase header bar in the portal `QuizMeetView` with admin Advance / Revert
  controls
* **Phase auto-advance cron** — Cloudflare Worker scheduled handler runs every 5 min to promote
  meets from `registration → build` and `build → live` when their admin-set timestamp has passed
* **`@qzr/ui` package** — shared Vue components (currently `SignInForm`, `SignInWidget`,
  `SignInMenu`) extracted from the scoresheet for reuse by the web portal

### Changed

* **`officialCodes` table renamed to `meet_rooms`** — internal-only schema rename plus added `name`,
  `sortOrder`, and a nullable `codeHash`. Existing API endpoints (`/official-codes/...`) and
  response field names (`officialCodes`, `officialCodeId`, `label`) preserved for backwards
  compatibility
* **Per-column nested ValidationErrors + GreyedOutResult** — `useScoresheet` validation and
  greyed-out outputs now indexed by column rather than flat string-keyed sets, with a `TeamSeat`
  brand for composite keys. Hot-path scans (`columnHasErrors`, `columnValidationMessages`,
  `noJumpHasConflict`) collapse from per-column iteration to O(1) map lookups
* **Native quizStore reactivity** — the in-memory quiz store now exposes Vue refs directly instead
  of going through a `version` counter, eliminating an extra render trigger on every mutation
* **Pre-grouped per-quizzer / per-team validation aggregations** — derived `Map`s computed once per
  change instead of per-render scans

### Infrastructure

* **Schedule design doc** — `docs/scheduling.md` documents the meet phase model, prelim draw
  (lookup-table-based per `rules.md`), stats-break pivot, XYZ/XXYYZZ intermediates, Bracket A/B/C
  templates, def/resolution layering, and the full data model. Source of truth for the schedule epic
  (#9) and its sub-issues (#12–#16, #39–#42)
* **Issue conventions guide** — `docs/issue-conventions.md` codifies labels, titles, AI attribution,
  and how issues relate to `ROADMAP.md`
* **Tighter commitlint** — header capped at 50 chars (error), body and footer at 72 chars (warn);
  scope-enum warning for the known package scopes
* **CLAUDE.md comment guidance** — clarified comment policy (avoid `what`, prefer `why`); merge +
  history conventions; feature-branch requirement
* **Trusted-author CI gating** — Claude review GitHub Action allowlist narrowed to `gh pr`
  operations needed for posting reviews

## 0.7.1

### Fixed

* **Round-boundary border placement** — the dotted vertical border separating regulation from
  overtime (after Q20) and consecutive OT rounds (after Q23, Q26, …) now lands on the last visible
  column for that question. Previously, when an A/B sub-column appeared after an error, the border
  was stuck on the Normal column, so it ended up between Q20 and Q20A (or Q23 and Q23A) instead of
  between the rightmost sub-column and the next round

### Infrastructure

* **Claude Code GitHub Actions** — added `claude.yml` (responds to `@claude` mentions in issues and
  PR comments) and `claude-code-review.yml` (auto-reviews opened/synced PRs); both gated on trusted
  `author_association` (OWNER/MEMBER/COLLABORATOR), with the review workflow set to allow the Claude
  bot's own pushes via `allowed_bots: 'claude'`
* **Slimmed ROADMAP** — moved active planning to GitHub Issues; ROADMAP.md is now a short ordered
  pointer with a backlog list

## 0.7.0

### Added

* **Interactive tutorial** — step-by-step walkthrough covering team setup, scoring (C/E/F/B/MB),
  toss-ups, bonuses, no-jumps, timeouts, substitutions, A/B sub-questions (Q18 demo), and overtime
  with two full OT rounds; starts from the `?` help button; current quiz is snapshot-saved and
  restored on completion
* **Seat bonus rule** — `BonusRule` enum (`Team`/`Seat`) stored per quiz; in seat bonus mode, only
  the quizzer in the seat matching the last error can answer a bonus question; non-matching seats
  are greyed out; defaults to `Seat`
* **Timeout validation** — timeouts called after error-point questions (Q17+) are flagged as
  validation errors in the column header and meta bar

### Changed

* **Branded index types** — `TeamIdx`, `SeatIdx`, `ColIdx`, and `QuizzerId` are now branded numeric
  types (in `types/indices.ts`) to prevent argument-swap bugs at compile time; all loop variables
  renamed from `ti`/`qi`/`ci` to `teamIdx`/`seatIdx`/`colIdx` throughout the scoring, composable,
  and component layers
* **`isEmptySeat` → `isQuizzerUnnamed`** — the store-level helper was renamed to clarify that it
  checks quizzer identity (name), not seat position

## 0.6.0

### Added

* **Timeout tracking** — each team gets up to 2 timeouts per quiz; click a team header cell at any
  question column to toggle a "T" marker; only one team can take a timeout at a given question;
  timeouts persist to the QuizFile (v2 schema) and survive page reload
* **QuizFile v2** — file format version bumped from 1 to 2; adds optional `timeouts` array per team;
  v1 files load without issue (no timeouts assumed)

### Changed

* **Quizzer drag-reorder** — reordering quizzers within a team now swaps positions instead of
  inserting and shifting

## 0.5.3

### Fixed

* **Email/password auth** — sign-in and sign-up were failing with a 503 (CPU limit exceeded) on
  Cloudflare Workers. Replaced Better Auth's default pure-JS scrypt with native `node:crypto`
  scryptSync, which runs as compiled C++ in the Workers runtime

## 0.5.2

### Fixed

* **Android APK signing** — release APK is now signed with a keystore so it can be installed

## 0.5.1

### Added

* **Android APK** — unsigned APK included in releases; new `pnpm android:build` script

### Improved

* **Sticky running total** — team score row stays fixed while scrolling horizontally; shows baseline
  (pre-scroll) score once the first question column is obscured
* **Mobile scoresheet** — larger tap targets, visible controls, clamped cell-selector popup on touch
  devices
* **Mobile portal** — hamburger sidebar nav, responsive team cards grid, pointer-event drag reorder
  for rosters (replaces HTML5 drag API, which crashes on Linux/X11 and doesn't work on touch)

## 0.5.0

### Added

* **Quizmeet mode (4.7a–c)** — scoresheet can link to a live meet: sign in with GitHub, Google, or
  email from within the scoresheet; pick a meet from your joined list; select teams from a
  searchable dropdown that auto-populates quizzer names; quizzer names that diverge from the roster
  get an amber underline with a restore button
* **Sign-in widget (4.7c)** — auth UI built into the scoresheet's meta bar; works in both the PWA
  and Tauri desktop app; signing out clears the meet session
* **Tauri auth support (4.7c)** — Tauri webview origins added to CORS and Better Auth trusted
  origins; `useHttpsScheme` enabled so cookies are delivered correctly on Windows
* **Save / New submenus (4.7a)** — `[Save ▼]` offers Save as JSON and Export ODS; `[New ▼]` offers
  New quiz, Clear answers, Clear names, and Load teams from meet
* **Consolation division support (4.7e)** — `consolation` boolean column on teams; scoresheet
  division field becomes a dropdown when meet-linked, with `"{div}c"` options for divisions that
  have consolation teams; team picker filters to the selected division/bracket;
  `POST/DELETE /api/teams/:id/consolation` endpoints for admin use; `GET /api/meets/:id/teams`
  returns consolation flag and canonical division list
* **Roadmap page** — user-facing `/roadmap` route on the portal listing available and upcoming
  features; linked from the header, footer, and home page

### Improved

* **Scoresheet meta-bar** — Division + consolation + Quiz# grouped into a single bordered pill;
  undo/redo wrapped in a joined pill; status shown as a colored-accent-border badge; `·` dot
  separators removed; theme toggle styled to match file-action buttons
* **Meet picker dialog** — join-code input added so users can join a new meet without leaving the
  scoresheet; dialog properly centered in Tauri/WebKit

### Fixed

* **Division select dark mode (Tauri)** — native `<select>` ignored CSS variables in the WebKit
  webview; `appearance: none` with a CSS background-image arrow fixes rendering
* **Meet picker dialog centering (Tauri)** — `<dialog>` default centering ignored by WebKit;
  switched to `position: fixed` + `transform: translate(-50%, -50%)`

## 0.4.1

### Added

* **Batch roster sync (4.6b)** — `POST /api/churches/:id/roster/sync` replaces `saveDraft`'s ~10
  sequential API calls with a single request; client sends full desired state (ordered teams +
  quizzer names + unassigned pool), server diffs and applies all creates/updates/deletes/moves,
  returns resolved state with real IDs in payload order
* **Roster import endpoint** — `POST /api/meets/:id/roster/import` replaces the client-side
  `applyRosterImport` loop; matches churches by name or shortName (case-insensitive), creates
  missing ones, deduplicates teams by `(division, quizzer-set)` exact match so re-importing an
  unchanged CSV is a no-op
* **Roster export endpoint** — `GET /api/meets/:id/roster/export` returns all churches → teams →
  quizzers in a single join query; replaces the export loop that made 1 + N_churches + N_teams
  sequential requests
* **Team counts on churches list** — `GET /api/meets/:id/churches` now includes `teamCount` per
  church via left-join + group-by; eliminates the N per-church team requests that fired on every
  `QuizMeetView` load

## 0.4.0

### Added

* **Meet join codes (4.4)** — `POST /api/join` resolves admin, coach, and official codes via SHA-256
  hash matching; `POST /api/join/guest` issues short-lived guest JWTs for officials and viewers;
  `GET /api/my-meets` returns all meets the user has joined with their role(s)
* **Superuser dashboard (4.5)** — meet CRUD (`POST/GET/PATCH/DELETE /api/meets`), official code
  management (create/delete/rotate), typed API client with cookie credentials, admin router with
  auth guard and lazy-loaded views, create-meet form on home page
* **Coach roster flow (4.6)** — churches/teams/quizzers API routes with integration tests, coach
  meets list with join form, single-church roster view with team cards, draft-mode editing
  (Save/Discard bar flushes minimal diff to API), drag-to-reorder quizzers and teams, per-team size
  and division-order warnings, inline division select, quizzer rename via pencil icon
* **Role model and dashboard (4.6a)** — per-church coach codes, meet-scoped admin role
  (`admin_memberships`/`coach_memberships` tables), consolidated `QuizMeetView` dashboard replacing
  separate admin page, access dialog with member list and individual revocation, church name editing
  (`PATCH /api/churches/:churchId`), `DELETE /api/churches/:churchId` with cascade
* **Divisions** — `divisions` JSON column on `quiz_meets`, exposed on create/patch/format; pill tags
  on dashboard with inline add/remove editing
* **Viewer-code slug URLs** — meet routes use the admin-set `viewerCode` as a human-readable slug
  (`/fall-2025` instead of `/meets/1`); `GET /api/meets/:id` accepts slug or numeric ID
* **Roster CSV import/export** — admin can import a tournament roster from CSV (4-column or legacy
  8-column format) and export the current roster back to CSV; duplicate detection on re-import
* **Copy and share buttons** — viewer code row shows hover-revealed copy (clipboard) and share (Web
  Share API with URL fallback) icons
* **Multi-day meets** — `date_from` + `date_to` on `quiz_meets` (replaces single `date`)
* **Portal unit tests** — vitest + jsdom setup for `@qzr/web`; tests for `rosterCsv`, `api` client,
  router guards, and `meetAccess` helpers
* **Meet access helpers** — `coachChurchIds`, `isAdminOrSuperuser`, `canAccessChurchRoster`
  extracted to `meetAccess.ts` with full test coverage

### Changed

* **Renamed admin → superuser** throughout codebase (API, shared enums, portal, tests) to
  distinguish account-level superusers from meet-scoped admins
* **Redesigned meet edit form** — flat unlabeled inputs replaced with a structured card: labeled
  fields, side-by-side date pickers, viewer-code URL-change hint, divisions tag editor, field order
  matching the display layout
* **Team card grid** — unified pool and team cards into a single 4-column CSS grid; cards stretch to
  fill available width with consistent min-height (~5 quizzers)
* **Church name display** — responsive CSS truncation with full name + short name in parentheses;
  pencil icon appears on hover for inline editing
* **Division pills** — smaller font and tighter padding for subtler metadata appearance
* **Viewer code on its own line** — separated from divisions in the meet header
* **Church shortName optional** — defaults to full name when omitted on create
* **Home page** — redesigned with QuizMeets list and join form as primary content; scoresheet
  section secondary
* **Roster access gating** — Roster button only visible to admins and the church's own coach;
  unauthorized users redirected from teams view
* **Sign-in preserves page** — OAuth callback returns to the page the user was on, not `/`
* **Unified monorepo versioning** — bump script now updates all package.json files and
  tauri.conf.json in one step

### Infrastructure

* Session middleware reads Better Auth cookies; `requireAuth` (401) and `requireSuperuser` (403)
  guards
* Code hashing and generation utilities (`lib/codes.ts`)
* Guest JWT signing via `jose` + Web Crypto
* `sql.js` replaces `better-sqlite3` for in-memory test DB
* Drizzle migrations regenerated from clean schema
* `@qzr/web`, `@qzr/api`, `@qzr/shared` versions synced to monorepo version

### Fixed

* Sign-in redirected to API server after OAuth callback instead of web app
* `GET /api/meets/:id` was unrestricted — now requires meet membership
* Admin code `clearMembers` restricted to superuser only
* Team number auto-increments per-church (was per-church-per-division)
* Add-quizzer form sentinel collision between pool and first temp team
* Quizzer reorder now marks draft dirty and is restored on discard
* Team drag shows correct before/after insert indicator based on cursor position
* Long team names truncate with ellipsis; team number always visible

## 0.3.3

### Fixed

* Cloudflare Pages was intercepting `/api/*` with a 503 before the Worker route could handle it —
  added `_routes.json` to exclude `/api/*` from Pages

## 0.3.2

### Fixed

* Auth client used an invalid relative URL in production — now falls back to
  `window.location.origin` so Better Auth always receives a valid absolute base URL
* OAuth social sign-in redirected to the API server after callback instead of the web app —
  `callbackURL` now uses `window.location.origin`

## 0.3.1

### Fixed

* API now served at `www.versevault.ca/api/*` (same origin as the web app) via a Cloudflare Worker
  route, eliminating all cross-origin CORS issues in production
* CORS middleware restricted to localhost only — no longer needed in production
* `bump-version.mjs` used `bumpToml` on `tauri.conf.json` (which is JSON) — switched to `bumpJson`
* Removed pre-push type-check hook

## 0.3.0

### Added

* **Authentication** — sign in with GitHub, Google, or email/password via
  [Better Auth](https://better-auth.com)
* **SignInMenu** — popover in the portal header with provider picker and inline email/password form
  (sign-in / create-account toggle)
* Cookie-based sessions — no localStorage JWTs, no redirect dance
* Account linking for GitHub and Google (both verify email addresses)
* `role` additionalField on user (`normal` by default, not user-settable; `admin` provisioned
  out-of-band)
* Drizzle schema migrated to Better Auth tables (`user`, `session`, `account`, `verification`); FK
  columns updated from integer to text UUID

### Infrastructure

* `better-auth` replaces `arctic` — OAuth, email/password, sessions, and account linking in one
  library
* Hand-rolled `routes/auth.ts`, `routes/me.ts`, `lib/jwt.ts`, `lib/upsertAccount.ts` removed
* `JWT_SECRET` replaced by `BETTER_AUTH_SECRET` (≥ 32 chars)
* CI deploy workflow applies D1 migrations before deploying the Worker

## 0.2.0

### Added

* Monorepo conversion — pnpm workspaces with `apps/scoresheet`, `apps/web`, `packages/shared`,
  `packages/api`
* Portal app (`apps/web`) — Vue 3 + vue-router landing page at `www.versevault.ca`
* API (`packages/api`) — Hono + Cloudflare Workers + D1 + Drizzle; `GET /health`; full schema
* Shared package (`packages/shared`) — QuizFile TypeBox schema and role enums extracted
* Combined build and deploy (`pnpm build:all`, `pnpm deploy`) — scoresheet nested under portal

## 0.1.1

### Fixed

* Tauri native builds now work (correct Vite base/outDir for Tauri vs web, renamed binary from `app`
  to `qzr-sheet`, fixed frontendDist path)
* Linux X11 env vars moved to `pnpm tauri:linux-x11` script so CI builds work on Windows
* ESLint no longer lints `scripts/` directory; removed `any` casts in `fileIO.ts`

### Added

* Version number and links footer below the scoresheet table
* `workflow_dispatch` trigger on release workflow for manual build testing
* MIT license and NOTICE file for third-party rule documents
* `scripts/bump-version.mjs` to sync version across `package.json` and `tauri.conf.json`

## 0.1.0

Initial release.

### Features

* **Live scoring** — running totals, per-quizzer stats (quiz-out, error-out, foul-out), running
  total annotations (3rd/4th/5th quizzer bonus, quiz-out bonus, free error, foul deduction)
* **Question types** — inline INT/FTV/REF/MA/Q/SIT selector per column header
* **A/B columns** — Q16–20 sub-columns auto show/hide based on errors, with enter animation
* **Overtime** — toggle enables extra rounds; columns appear when tied scores require them
* **Placement points** — 1st/2nd/3rd calculated after completion, with tied-placement support
* **Validation** — invalid cells pulse red with tooltip reasons; column headers pulse on errors
* **Greyed-out cells** — disabled for answered questions, toss-up teams, after-out quizzers, and
  fouled-on-question situations
* **Keyboard navigation** — arrow keys, letter shortcuts (c/e/f/b/m), Enter/Space opens selector,
  Escape clears; focus indicators only show during keyboard use
* **Drag-drop reordering** — pointer-event drag to reorder quizzers within a team
* **Undo/redo** — Ctrl+Z / Ctrl+Shift+Z / Ctrl+Y, capped at 100 entries
* **Editable names** — inline team and quizzer name fields sized to content
* **Save/load JSON** — Ctrl+S / Ctrl+O; native file dialog in Tauri, browser fallbacks
* **ODS export/import** — fill a LibreOffice template with quiz data, or import a filled ODS back
* **Auto-save** — debounced persist to localStorage; restored on startup
* **Offline PWA** — installable from any browser, full offline support via Workbox
* **Sticky headers + touch panning** — thead and name column stay fixed; smooth 2-axis scroll
* **Dark/light theme** toggle

### Infrastructure

* Tauri 2 + Vue 3 + Vite + TypeScript
* CI: type-check, lint, unit tests on every push/PR
* Web deploy to Cloudflare Pages on tag push
* Native release builds (Linux, Windows, macOS) via GitHub Actions on tag push
