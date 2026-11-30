# Changelog — @qzr/api

All notable changes to the API (Hono + Drizzle on Cloudflare Workers, D1 database) are documented
here, following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Released via `.github/workflows/deploy-api.yml` (D1 migrations apply + `wrangler deploy`) on every
`version` bump in `packages/api/package.json` that lands on `master`.

The API shipped as part of the unified monorepo versioning era under tags `v0.2.0`–`v0.9.1`; see
[`apps/scoresheet/CHANGELOG.md`](../../apps/scoresheet/CHANGELOG.md) for historical entries that
covered API changes. This per-package changelog starts fresh from 0.9.1 as the baseline.

Each release section must include a `### Bundled contract` subsection naming the current
`@qzr/shared` version. A mismatch between the version named here and what consumers ship is a real
wire/state compatibility signal — see CONTRIBUTING.md "Contract package versioning".

## [Unreleased]

### Added

* `GET /divisions/state?division=` reads one division's state alone, so a page showing one division
  doesn't work out every division's stats for it

## [0.34.3] - 2026-11-21

### Fixed

* Stored quizzes are scored with the 3rd, 4th and 5th unique-quizzer bonus for a first correct
  answer in overtime (from `@qzr/shared`)

### Bundled contract

* `@qzr/shared@1.21.2` - bumped from 1.21.1

## [0.34.2] - 2026-11-21

### Fixed

* The meet day settles "New n" benches from a confirmed re-rank (from `@qzr/shared`)

### Bundled contract

* `@qzr/shared@1.21.1` - bumped from 1.21.0

## [0.34.1] - 2026-11-20

### Changed

* The older schedule routes time slots with `@qzr/shared`'s `slotTimes`, which the meet page now
  shares; a slot before the schedule's first day now takes that day's date rather than the meet's
  start, where the two differ, so slots keep the frame's order

### Bundled contract

* `@qzr/shared@1.21.0` - bumped from 1.20.0

## [0.34.0] - 2026-11-20

### Changed

* Officials are given every result, with its scores, and every standings table, as admins are,
  whatever the viewer settings and from before the meet is live; the settings say what viewers and
  coaches see. Warnings stay with admins, but for those on an official's own rooms' quizzes. An
  official's meet day is no longer the viewers' shared copy

### Bundled contract

* `@qzr/shared@1.20.0` - bumped from 1.19.0

## [0.33.1] - 2026-11-20

### Fixed

* A meet's rosters stay private until its phase allows them: before `live`, its officials read every
  church's teams and quizzers from `build` on, a coach their own church's, and its other members
  none, where any member could read them all before

### Bundled contract

* `@qzr/shared@1.19.0` - unchanged

## [0.33.0] - 2026-11-20

### Added

* A meet's stats settings take `warnIncompleteTypes`: turned off, its division stats flag no quiz or
  quizzer whose correct answers by question type don't add up

### Bundled contract

* `@qzr/shared@1.19.0` - bumped from 1.18.0

## [0.32.1] - 2026-11-20

### Fixed

* A meet's viewer code can't be `scoresheet`, `api` or `assets`, which the app's own addresses use,
  so its page would never open

### Bundled contract

* `@qzr/shared@1.18.0` - unchanged

## [0.32.0] - 2026-11-20

### Added

* `GET /api/meets/:id/day`: the published schedule's quizzes with their results and settled benches,
  and the stored quizzes it doesn't have, cut to the reader as a division's stats are. A stage a
  reader may not see yet hides every quiz of it, in or not. Admins also get how many things need
  attention. Viewers and coaches share one copy, kept 20 seconds

### Changed

* An elimination or Finals quiz is held against the teams its benches settle to, from the confirmed
  orders and the quizzes that count, so a swapped team is in error as in a prelim; while a bench is
  unsettled it is matched on its name alone, as before (#16)

### Bundled contract

* `@qzr/shared@1.18.0` - bumped from 1.17.0

## [0.31.0] - 2026-11-20

### Added

* A scoring template per meet: `PUT /api/meets/:id/template` stores the admin's `Scoresheet.ots`,
  replacing any earlier one, and refuses a file with no Quiz sheet, a filled sheet, one over 1.9 MB,
  or any upload once the meet is done. `GET` (and `HEAD`) serves it to anyone who may read the
  meet's rosters (#52)

### Changed

* `POST /api/meets/:id/results` answers `unchanged: true` with the current revision, and adds no
  revision, when the file sent is exactly the quiz's current one, whatever `onExisting` says, so
  uploading a meet's files a second time asks nothing (#52)

### Fixed

* The roster import takes a large meet's roster in one go (60 teams and more), where it failed above
  about 15 teams on D1's bound-parameter cap. It is now one transaction: a failure adds nothing,
  where it used to leave churches with no teams, and answers with a message saying so

### Bundled contract

* `@qzr/shared@1.17.0` - bumped from 1.16.0

## [0.30.0] - 2026-11-19

### Added

* Saving a stored quiz's file (`PUT /api/meets/:id/results/:resultId`) takes an optional
  `baseRevision`, the revision the file was made from. When a newer revision has been saved since, a
  save racing it included, the API answers 409 with the newest `revision` instead of saving over it.
  It is checked before the name, so a stale save is reported as stale even when its file carries a
  name another quiz has since taken. A save without `baseRevision` behaves as before

### Bundled contract

* `@qzr/shared@1.16.0` - unchanged

## [0.29.1] - 2026-11-19

### Fixed

* Signing in with Google after signing out shows Google's account chooser, instead of signing
  straight back in as the account the browser is still signed in to (#181)

### Bundled contract

* `@qzr/shared@1.16.0` - unchanged

## [0.29.0] - 2026-11-19

### Added

* `GET /stats/attention`: everything that needs an admin's attention across a meet, in one list,
  scoring a few revisions for the whole request
* `POST /stats/dismissals`: an admin says two look-alike team or quizzer names are different, kept
  in the new `meet_name_dismissals` table (migration `0017`), so they are not flagged again
* Two quizzer names on one team that look alike are flagged

### Changed

* Viewers get the quizzes behind each total in a table, as far as each stage's results are shown,
  with a team's score and errors only where the full sheet is

### Bundled contract

* `@qzr/shared@1.16.0` - bumped from 1.15.0

## [0.28.1] - 2026-11-19

### Changed

* A request indexes the meet's rosters once, rather than filtering every team for each stored quiz
* Old schedules are converted with the shared quiz labels

### Bundled contract

* `@qzr/shared@1.15.0` - bumped from 1.14.0

## [0.28.0] - 2026-11-18

### Added

* Table `meet_stats_settings` (migration `0015`): a meet's stats settings, one row per save, the
  newest being the settings. `GET /stats/settings` for any member, `PUT /stats/settings` for admins
  (400 for an invalid document, 409 once the meet is done)
* Table `division_confirmations` (migration `0016`): each confirmation or withdrawal of a division's
  prelim order or re-rank, with the order as it stood or the quizzes seated from it
* A division's state gains `finals`, between `elim_running` and `division_done`. Moving on warns,
  409 with `missing`, of scheduled quizzes of the stage it ends that are missing or not counting;
  moving to `stats_break` confirms the prelim order and to `elim_running` the re-rank where the
  division has intermediates; moving back withdraws it, 409 with `affected` first where quizzes
  seated from it are stored, which are then flagged. `confirm` goes ahead
* `GET /divisions/state` gives each division whether it is ready for its next step, what is missing,
  who confirmed its orders, and the stages its schedule has
* `POST /results/:id/keep` keeps a quiz seated from a withdrawn order as it is
* `GET /stats` says whether the caller is one of the meet's admins, and `GET /stats/settings` tells
  admins how many stored quizzes score level teams another way than the meet
* `POST /results/formula` sets quizzes scored another way to the meet's way of scoring level teams,
  each by an `edited` revision keeping its acceptance; `GET /results` marks such a quiz
  `otherFormula`, and a quiz seated from a withdrawn order `withdrawnOrder`

### Changed

* `GET /stats` and `GET /stats/:division` answer every member, a guest included, cut to what the
  meet's settings give them; admins still get everything, or what a viewer gets with `?as=viewer`.
  An official also gets what is wrong with their own rooms' quizzes. Before `live`, anyone but an
  admin gets nothing
* Standings and the re-rank follow the meet's tie-break order and way of scoring level teams, and a
  confirmed order stands as it was confirmed, admins seeing the current one beside it
* Overtime played in a prelim or intermediate is a problem of the quiz where the meet plays them
  without overtime, on by default
* The division in a state route's path is taken as the meet spells it

### Bundled contract

* `@qzr/shared@1.14.0` - bumped from 1.13.0

## [0.27.1] - 2026-11-17

### Changed

* A quiz whose division is saved with its prefix (`Div 1` in a meet whose division is `1`) is no
  longer taken as that division, so its roster errors show
* A schedule converted from the old format names its divisions bare

### Bundled contract

* `@qzr/shared@1.13.0` - bumped from 1.12.0

## [0.27.0] - 2026-11-16

### Added

* Table `quiz_result_changes` (migration `0014`): one row for each decision about a stored quiz, its
  stage, its link to a scheduled quiz, an acceptance, never changed afterwards
* `POST /results` takes `scheduleQuizId`, the scheduled quiz the sheet is linked to, and answers
  with the quiz's `link`. Any quiz without such a link is linked, when read, to the scheduled quiz
  of its name, so quizzes stored before the schedule was published link too. A scheduled quiz the
  published schedule does not have is let go, the quiz stored and linked by its name; a scheduled
  quiz another quiz's explicit link holds leaves the submission stored, linked by its name if it can
  be
* `PUT /results/:id/link` (admin, or an official of the quiz's room): link, relink or unlink by
  hand; 409 naming the stored quiz that already holds the scheduled quiz
* `PATCH /results/stage` (admin): set what several quizzes count for, or with `null` return them to
  their link's stage
* `PUT /results/:id/acceptance` (admin): accept a quiz in error as scored at its current revision,
  or withdraw that
* `GET /results` gives each quiz's `stage`, `stageFrom`, `link`, `accepted` and `problems`: its
  scoring errors with team, quizzer, question and code, its roster errors against the teams of its
  division, and its schedule errors, a quiz linked to no scheduled quiz included where the meet has
  a published schedule. `problems` is null while the quiz's score is still to be made
* `GET /results/:id/revisions` lists the decisions among the saves
* `GET /stats/:division` uses each quiz's stage, link and acceptance and the division's roster, so
  it now carries the re-rank, a Finals' first three, and quizzes accepted as scored

### Removed

* `PATCH /results/counted` and `counted` on `GET /results`: a stage replaces counting. The old
  counting records are kept and still shown in a quiz's history; a quiz with no stage of its own and
  no link is a prelim where its newest record says it counts

### Bundled contract

* `@qzr/shared@1.12.0` - bumped from 1.11.0

## [0.26.0] - 2026-11-14

### Added

* `GET /api/meets/:id/stats` and `GET /api/meets/:id/stats/:division`, for admins: a meet's
  divisions with their states, and one division's quizzes by stage with its prelim standings,
  computed by the shared `divisionStats`. Mounted where guest tokens reach it, ahead of the
  account-only routers
* Table `quiz_result_scores` (migration `0013`): what scoring makes of a revision's quiz file, kept
  when the revision is saved and keyed by the `@qzr/shared` version that scored it, so a stats
  request ranks without scoring. A division with scores missing, or made by another shared version,
  scores a few per request and answers 503 with `Retry-After: 1` until all are kept

### Bundled contract

* `@qzr/shared@1.11.0` - bumped from 1.9.0

## [0.25.0] - 2026-11-11

### Added

* A meet moves `live → review → done`, one step at a time like the other phases, and a `done` meet
  reopens into `review` (flagged as a reverse). Nothing advances into `review` automatically (#117)

### Changed

* Division states can be changed while the meet is in `review` as well as `live`, and no longer once
  it is `done`
* Quizzes are sent, edited, restored and counted only while the meet is `live` or in `review`, and
  in `review` only by an admin. In any other phase the request is refused with a 409 naming the
  meet's phase, where before the phase was never checked. A meet has to be moved to `live` before
  its first quiz is sent

### Bundled contract

* `@qzr/shared@1.9.0` - bumped from 1.8.0

## [0.24.1] - 2026-11-11

### Fixed

* **Quiz create is one save** - a new quiz and its first revision are saved together, so a failed
  save no longer leaves a quiz with no revision, which broke its meet's results.

### Bundled contract

* `@qzr/shared@1.7.1` - bumped from 1.7.0. A new schedule document's `totallingMinutes` now defaults
  to 0, so an old-editor meet converted on first open gets 0 rather than 15, as the portal already
  does.

## [0.24.0] - 2026-11-04

### Added

* **Linked schedules** - a meet's schedule is kept as one schedule document: a draft the builder
  saves (`GET /api/meets/:id/schedule`, `PUT .../schedule/draft`, refused with the newer draft when
  stale), published as numbered versions that are never changed or deleted
  (`POST .../schedule/publish`, `GET .../schedule/versions` and `.../versions/:version`,
  `POST .../versions/:version/restore`), and unlinked with `DELETE .../schedule`. Publishing past
  hard conflicts needs confirming, and makes the meet's rooms match the schedule's, keeping an
  unused room that has an official code, officials or results. `GET .../schedule/published` gives
  anyone with access to the meet, guests included, the newest version: letters before the meet goes
  live, team names after.
* A meet built with the old editor is converted on first open, every quiz pinned and its ids kept,
  as the draft and version 1. The old read routes (`/rooms`, `/slots`, `/quizzes`,
  `/quizzes/:quizId/teams`, `/prelim-assignments`) answer from the newest published version in their
  old shapes, so installed scoresheets keep working.
* `builder` is reserved as a viewer code, beside `account` and `roadmap`, since the portal's
  schedule builder lives at `/builder`.

### Removed

* `POST /api/meets/:id/schedule/sync`, the old schedule editor's save, which the builder replaces.

### Bundled contract

* `@qzr/shared@1.7.0` - bumped from 1.6.0

## [0.23.2] - 2026-11-03

### Changed

* **Request log** - one line per request with the method, path, status and time, without the query
  string; replaces hono's logger
* **hono 4.13** - up from 4.12, matching verse-vault

### Bundled contract

* `@qzr/shared@1.6.0` - unchanged

## [0.23.1] - 2026-11-02

### Changed

* **Origin check in the API router** - the check on form posts from an origin Better Auth doesn't
  trust runs once in the router, for every route outside Better Auth's
* **Refused sends** - a request the per-address email limit refuses gives the client's daily count
  back
* **Password changes** - the breached-password check on `/change-password` runs only for a signed-in
  request

### Bundled contract

* `@qzr/shared@1.6.0` - unchanged

## [0.23.0] - 2026-11-01

### Added

* **Email through Resend** - reset, verification and code-step emails, and notices, from
  `VerseVault <no-reply@versevault.ca>` with the `RESEND_API_KEY` secret; without it each message is
  logged. Sends never delay a response
* **Password reset by code** - `/api/auth/email-otp/request-password-reset` and `reset-password`. A
  reset ends every session, disconnects GitHub and Google (listed in its response as
  `providersDisconnected`), cancels pending provider sign-ins and emails a notice
* **Email verification by code** - sent at password sign-up (not provider sign-up, which has no step
  for it) and from account settings; verifying needs a session on the account; a sign-up whose code
  the daily limit skipped says `codeSkipped: true`
* **Email limits** - 3 per address per hour and 30 per client per day, with sign-up codes counted
  apart (30 per client per day), in the new `email_sends` table; the cron deletes past windows
* **Pending provider sign-ins** - a GitHub or Google sign-in onto an unverified password account
  goes to the portal's `/account/provider` with an HTTP-only cookie; `/api/account/provider` reports
  the step, `confirm` and `resend` handle the code step, `claim` connects for the account's own
  session, and `takeover` hands the account to whoever proved the inbox and signs them in. A code
  lasts 10 minutes from when it was sent; wrong guesses don't extend it, and a client may enter 10
  codes per 15 minutes
* **Disconnect** - `POST /api/account/disconnect` with the password, from a sign-in within the last
  day, while a password remains; ends every other session; 5 password checks per account per 15
  minutes, then 429; `NOT_CONNECTED` for a provider the account doesn't have
* **Notices** - the address is emailed when GitHub or Google joins or leaves an account
* **Breached passwords refused** - a new password at sign-up or reset that appears in a data breach
  is refused with `PASSWORD_COMPROMISED`, checked against Pwned Passwords before a reset spends its
  code; a new password set through `/change-password` is checked too
* **Sign-in rate limit** - Better Auth's limiter is on in production with its counts in the new
  `rate_limit` table: 15 a minute per network for sign-in, sign-up and the email-code routes, 30 for
  starting a provider sign-in

### Changed

* **Provider sign-in rules** - a sign-in joins an existing account only when Google hosts the
  address (Gmail or Workspace); otherwise one onto a verified account is refused with
  `account_not_linked`, or onto an account with no password with `sign_in_with_provider`. A sign-in
  whose address the provider doesn't report verified is refused with `provider_email_unverified`.
  GitHub uses only the primary address
* **Connecting from settings** - `/link-social` needs a sign-in within the last day and lands only
  while the session that started it lasts. Connecting an account whose address differs reports
  `email_doesn't_match`
* **Account routes refuse cross-origin forms** - a form-like request to `/api/account/*` from an
  origin Better Auth doesn't trust gets 403
* **Sending a verification code needs a session on that account**
* **Superuser only on a verified address** - the role counts as normal until the address is verified
* **Unique indexes** on `verification.identifier` and `account(provider_id, account_id)`
* Better Auth's link-based reset and verification routes, unused email-code routes and
  `/unlink-account` are disabled

### Bundled contract

* `@qzr/shared@1.6.0` - adds the email-code and account calls to the auth client

## [0.22.0] - 2026-11-01

### Added

* **Rotate and clear room codes** - `POST /api/meets/:id/official-codes/:codeId/rotate` takes
  `{ clearMembers: true }`, like the coach code route, and then removes the room's official
  memberships. Other rooms keep theirs

### Fixed

* **Rotate routes clear only on an explicit true** - the admin and coach code rotate routes no
  longer clear memberships for a truthy non-boolean `clearMembers` such as `"false"`, and a `null`
  body rotates only instead of failing with 500
* **Rotate and clear in one batch** - the admin and coach code routes update the code and remove the
  old code's memberships together, so a failure no longer leaves a new code with the old members

### Bundled contract

* `@qzr/shared@1.5.0` - unchanged

## [0.21.0] - 2026-10-31

### Changed

* **Guests get 403 on account-only meet routes** - a route under `/api/meets/:id` that needs an
  account answers a guest whose accepted token is for that meet 403, not 401, so the apps' renewal
  no longer rejoins for nothing. Routes about no meet, such as `/api/my-meets`, keep 401
* **Guests see the viewer code** - `GET /api/meets/:id` returns the meet's viewer code to every
  viewer, guest viewers and guest officials included, so they can share its link. Guests still get
  no room list

### Bundled contract

* `@qzr/shared@1.5.0` - unchanged

## [0.20.0] - 2026-10-31

### Changed

* **Viewer codes are unique and never all digits** - creating a meet, or changing its viewer code,
  refuses a code that isn't letters, digits, and hyphens or is only digits (400), and one another
  meet uses, ignoring case (409). Joining and `GET /api/meets/:id` match a viewer code in any case.
  A migration adds a unique index on `lower(viewer_code)`
* **Meet id or viewer code** - `GET /api/meets/:id` reads only an all-digits value as a meet id;
  values like `1e3` are now looked up as viewer codes

### Bundled contract

* `@qzr/shared@1.5.0` - unchanged

## [0.19.0] - 2026-10-07

### Added

* **Viewer token tag** - viewer guest tokens carry `codeTag`, a tag of the meet's viewer code, like
  official tokens carry one of their room's code
* **The room in a guest join** - joining with a room code (`POST /api/join/guest`) also answers
  `room: { id, name }`; `label` stays

### Changed

* **Guest tokens are checked against their code** - the session middleware treats a guest token as
  absent unless its `codeTag` matches the current code it was issued for: the meet's viewer code, or
  the room's code with the room in the token's meet. Changing a viewer code, rotating a room code,
  or deleting a room revokes its tokens on every route at once. A token without a tag, including a
  viewer token issued before this release, is no longer accepted; its holder joins again with the
  code
* **A guest official's send names their room** - a send naming a room other than the token's is
  refused with 403; one naming none uses the token's room, as before. An official token without a
  room gets 401 rather than 403 "Rejoin with your room code"

### Bundled contract

* `@qzr/shared@1.5.0` - unchanged

## [0.18.0] - 2026-10-04

### Added

* **Team names** - a meet may keep team names per division (migration `0007`, table
  `meet_team_names`) for its scoresheets to offer. `GET /api/meets/:id/team-names` gives them, in
  the order given, to anyone who may view the meet; `PUT` replaces them, for admins, as one change.
  Names are tidied and blank ones dropped; a division listed twice, or a name listed twice in its
  division ignoring case and spaces, is a 400

### Bundled contract

* `@qzr/shared@1.5.0` - bumped from 1.4.0

## [0.17.0] - 2026-10-02

### Added

* **History and restore** - `GET /api/meets/:id/results/:resultId/revisions` lists a stored quiz's
  saves, each with its file and whether it shows the current content, and its counting records,
  newest first, with who, when and how; `GET .../revisions/:revision` gives one revision's file for
  the scoresheet, a restoring revision giving the file it restores; `POST .../restore` makes an
  earlier revision current again by adding a revision that restores it, moving the quiz back to that
  content's name, and adds nothing when that content is already current
* **Officials' corrections** - an official of a room a quiz already has may read its history, edit
  it with `PUT`, and restore it, each change recorded for one of their rooms the quiz already has

### Changed

* Revision and counting times are kept to the millisecond (migration `0006` converts older rows), so
  a quiz's history orders changes made close together
* `PUT` changes a quiz's name and adds its revision together, in one D1 batch, so a failed save
  can't leave a quiz renamed but unchanged; a name taken by another quiz in the meantime is a 409,
  not a 500

### Bundled contract

* `@qzr/shared@1.4.0` - bumped from 1.3.0

## [0.16.0] - 2026-10-02

### Added

* **Uploads and rooms** - `POST /api/meets/:id/results` takes `upload: true` for a saved file sent
  without being opened, recorded as `uploaded`. A meet admin may send a quiz for any room of the
  meet, recorded as from that room ("Pat, Room 2"), or for none, recorded as their own edit
* **Officials' quizzes** - `GET /api/meets/:id/results` lets an official list the quizzes their
  rooms have saved; a quiz belongs to every room a revision of it was saved for, so saving another
  room's quiz name adds it. A signed-in official of several rooms sees all of theirs
* **Who may send** - `GET /api/meets/:id/results/sender` tells the caller whether they're an admin
  and which rooms they may send for, so the scoresheet and portal don't work it out themselves

### Bundled contract

* `@qzr/shared@1.3.0` - unchanged

## [0.15.0] - 2026-10-02

### Added

* **Counting quizzes** - `PATCH /api/meets/:id/results/counted` lets a meet's admins count or
  uncount several of its quizzes at once, for the standings. Each change is recorded with who made
  it and when; a quiz whose value doesn't change gets no record, and an id outside the meet changes
  nothing (404)

### Changed

* Whether a stored quiz counts is now its newest counting record rather than a column of its own
  (migration `0005` drops `quiz_results.counted` and indexes the records by quiz), so a quiz and its
  record can't disagree. Large changes are written in chunks that fit D1's parameter limit. Nothing
  was counted before this release
* Quiz names are folded with `@qzr/shared`'s `foldName`, the rule the standings use for team names,
  and named with its `quizName`
* `GET /api/meets/:id/results` gives each quiz's `origin`, its first revision's action and saver,
  instead of `roomId` and `roomName`, so a quiz whose room was deleted still says where it came from
  (#104)

### Bundled contract

* `@qzr/shared@1.3.0` - bumped from 1.2.0

## [0.14.0] - 2026-10-02

### Added

* **Meet results** - `POST /api/meets/:id/results` stores a quiz an official submits from their
  room, or a quiz file an admin uploads. A quiz is known by its name (division, consolation and quiz
  number, ignoring case and spaces): a name the meet already has gets 409 with the stored quiz's
  current revision, and when sent again with `onExisting` is saved as the new current revision
  (`newRevision`) or saved while keeping the current one (`keepCurrent`, which adds a revision
  restoring it). A revision carries a quiz file or restores an earlier one, so nothing is copied and
  the newest revision is always current. `PUT /api/meets/:id/results/:resultId` lets admins edit a
  stored quiz, refusing a rename onto another quiz's name; `GET /api/meets/:id/results` lists the
  meet's quizzes for its admins. Every save is kept as a revision with who saved it, when and how.
  Files are checked as the scoresheet reads them, with no loose values, and a file from a newer
  scoresheet is refused with 422
* **Room on official guest tokens** - an official's guest token now names its room, so a submission
  is recorded against it, and is tied to the room's current code, so rotating the code or deleting
  the room revokes it. Officials holding a token from before this change are asked to rejoin
* **Official's room in `GET /api/my-meets`** - official memberships now include `roomId`, so a
  signed-in official's scoresheet can submit for its room

### Bundled contract

* `@qzr/shared@1.2.0` - bumped from 1.1.0

## [0.13.0] - 2026-10-02

Switch day: verse-vault takes the root of www.versevault.ca.

### Removed

* **The public `/api/*` route** - the Worker answers only under `www.versevault.ca/qzr/api/*`, and
  verse-vault's router takes `/api/*`. App builds before 0.11.0 (which call `/api/...`) lose their
  connected features; scoring is unaffected. The root mount stays in the code for local dev and the
  tests. The root `/api/auth/callback/{github,google}` URLs can come out of the OAuth providers

### Bundled contract

* `@qzr/shared@1.1.0` - bumped from 0.9.2. The API code doesn't change with it: the newer shared
  versions add the social sign-in error helper, 15-question quiz formats, and the scoring and
  quiz-file functions moved out of the scoresheet, none of which this release calls

## [0.12.2] - 2026-10-01

### Fixed

* **Meet admins confined to their own meet** - routes scoped to one meet acted on child rows from
  any meet when given a foreign ID. An admin of one meet could rotate another meet's official code
  (and use the returned code to join as its official) or delete another meet's room, cascading to
  its scheduled quizzes, via `POST/DELETE /api/meets/:id/official-codes/:codeId`, and remove a
  coach's membership in another meet via `DELETE /api/meets/:id/members/:userId`. Each now matches
  the child row against the meet in the URL and returns 404 otherwise
* **Admin code kept on a refused clear** - `POST /api/meets/:id/rotate-admin-code` with
  `clearMembers` from a non-superuser rotated the code before refusing with 403, so the new code was
  never shown. It now refuses first and changes nothing
* **Schedule sync confined to its meet** - `POST /api/meets/:id/schedule/sync` trusted positive
  quiz, slot and room IDs from the payload. A foreign quiz ID skipped the completed-quiz guard and
  had its seats deleted and rewritten, even for a completed quiz in another meet, and foreign rooms
  or slots linked the two meets' rows. Any slot, quiz or room that isn't the meet's is now refused
  with 400 before anything is written
* **Roster sync confined to its church** - `POST /api/churches/:churchId/roster/sync` trusted
  positive team IDs from the payload, so a coach (or an admin, via a throwaway church) could add or
  move quizzers into any team in any meet. A team that isn't the church's is now refused with 400
  before anything is written
* **No coach-code hashes in church lists** - `GET /api/meets/:meetId/churches`, which any viewer of
  the meet can read, no longer returns `coachCodeHash`

### Bundled contract

* `@qzr/shared@0.9.2` - unchanged

## [0.12.1] - 2026-10-01

### Fixed

* **Account takeover via OAuth auto-link** - upgrade better-auth 1.5.6 -> 1.6.33
  (GHSA-g38m-r43w-p2q7). Signing in with Google or GitHub no longer links onto an existing account
  whose email is unverified, so pre-registering someone's address with a password no longer captures
  their account. Since email/password accounts are never verified here, OAuth sign-in on an address
  that already has a password account now fails with "account not linked"; the user signs in with
  the password instead
* **Localhost trusted only in development** - Better Auth's `trustedOrigins` no longer includes
  `http://localhost:5173` / `:5174` when `ENVIRONMENT` is `production`

### Bundled contract

* `@qzr/shared@0.9.2` - unchanged

## [0.12.0] - 2026-10-01

### Added

* **Served at `/qzr/api/*`** - every route answers under `/qzr/api/` as well as `/api/`, ahead of
  qzr moving under `/qzr/` so verse-vault can take the root. Better Auth picks its base path per
  request (`/qzr/api/auth` or `/api/auth`), so OAuth callbacks return to the address sign-in started
  on. The root `/api/*` route stays until switch day

### Changed

* **Session cookies use the `qzr` prefix** - `__Secure-qzr.session_token` and friends instead of
  Better Auth's default `better-auth.` names, which verse-vault also uses on the same host. Each app
  was overwriting the other's session. Existing qzr sessions are not read after this, so everyone
  signs in once more

### Bundled contract

* `@qzr/shared@0.9.2` - unchanged since api 0.10.0

## [0.11.0] - 2026-10-01

### Added

* **`GET /api/meets/:id/quizzes/:quizId/teams`** - one scheduled quiz with its 3 seats resolved to
  teams (via `prelim_assignments` or `seed_resolutions`) and their rosters, in one request.
  Unresolved seats return `team: null` and `quizzers: []`. Backs the scoresheet's load-from-schedule
  flow

### Fixed

* **Schedule reads gated per meet** - `GET /api/meets/:id/rooms`, `/slots`, `/quizzes`,
  `/prelim-assignments`, and the new quiz-teams route now require membership of that meet (any role)
  or superuser, and return 403 to anyone else. Previously any signed-in account could read any
  meet's schedule
* **Schedule sync on full-sized meets** - `POST /api/meets/:id/schedule/sync` chunks its slot, quiz,
  seat, and prelim-assignment inserts to stay under D1's 100 bound-parameter cap. A full-meet
  Populate, or a division of 20+ teams, failed with `too many SQL variables`

### Bundled contract

* `@qzr/shared@0.9.2` - unchanged since api 0.10.0

## [0.10.0] — 2026-05-21

First per-package API release. Covers everything shipped on master since unified tag `v0.9.1`.

### Added

* **Bulk `POST /api/meets/:id/schedule/sync` endpoint** — replaces the per-row schedule CRUD with a
  single full-state-replace request. Server diffs payload against current state, resolves tempId
  references between new slots and quizzes, full-replaces seats per editable quiz, full-replaces
  prelim assignments per division in payload, and per-team lateness diff. Rejects with 409 on
  attempts to delete or mutate completed quizzes. Mirrors the roster-sync pattern in
  `POST /api/churches/:churchId/roster/sync`
* **Team lateness flag** — `PATCH /api/teams/:teamId` accepts `lateness: boolean`; surfaces in the
  joined `GET /api/meets/:id/teams` rows
* **Roll Teams binding in prelim assignments** — server-side letter→teamId binding when populating
  prelim assignments
* **Per-division team counts** — `GET /api/meets/:id/teams` response includes per-division totals
  for the prelim setup UI

### Changed (breaking)

* **Removed per-row schedule endpoints** — `POST /meets/:id/slots`,
  `PATCH/DELETE /meets/:id/slots/:slotId`, `POST /meets/:id/quizzes`,
  `PATCH/DELETE /meets/:id/quizzes/:quizId`, `PATCH /meets/:id/quizzes/:quizId/seats`, and the
  standalone `POST /meets/:id/prelim-assignments` are gone. Clients must migrate to the bulk
  `POST /schedule/sync` endpoint. The web portal landed the migration in `@qzr/web@0.10.0`; any
  out-of-tree consumer needs the same change

### Bundled contract

* `@qzr/shared@0.9.2` — unchanged from 0.9.1 (no wire/schema changes; bump is the per-package
  baseline)
