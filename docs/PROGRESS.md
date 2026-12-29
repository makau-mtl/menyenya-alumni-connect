# Progress

## 29 December 2026: officials' security, backups and paused features (Part 2)

- **Officials' undertaking.** Anyone given an official role must accept it before the role works: confidentiality, keeping data on the platform, restricted information, money integrity, account safety, conflicts of interest, hand-over. The database enforces it (`has_role()`), and acceptance is recorded with its version and in the audit log. Page: `/officials/setup`. Interim wording, for legal adviser and committee review.
- **Two-step sign-in for officials.** Officials can set up an authenticator app (free, built into Supabase sign-in). Admin → Settings → Officials' security shows who has accepted the undertaking and who has set up two-step, and has the switch that makes two-step required. Only an administrator signed in with two-step can switch it on.
- **Nightly encrypted backup** (Backup workflow) and a twice-daily **keep-alive** (Keep-alive workflow). The free Supabase plan keeps no backups and pauses quiet projects. The backup runs only while the GitHub repository is private. See `docs/BACKUP-AND-RESTORE.md`.
- **Database workflow fixed:** the Supabase tool now asks for confirmation; the workflow answers yes.
- **Paused:** the Bursary Fund (formerly "Keep a child in school") is hidden from the public (status "draft", history kept). Welfare stays off.
- **Advisor clean-up:** checked on a local copy: every table has access rules; no function or view gaps. Visitors can no longer run trigger functions or checks only signed-in members need.
- Tests: 7 new database tests; 145 pass.

**For the product owner:** make the GitHub repository private, add the `BACKUP_PASSPHRASE` secret, run the Backup workflow once; accept the undertaking and set up two-step on your own account; when every official has set it up, switch it on.

## 26 December 2026: membership categories and fees (Part 1 of the December work)

Approved by the committee's December poll (fees as proposed; 12 of 24 voted, all in favour) and the product owner.
- **Categories replace levels.** Ordinary (KES 2,000 a year), Young (KES 500 a year, for alumni who left in the last 5 years), Life (KES 30,000 once). Associate (KES 1,500) and Honorary are set up but stay closed until the first AGM amends the constitution. The old Foundation/Launch/Growth/Impact levels are switched off (kept, not deleted).
- **Mentoring:** no longer tied to levels. Any member can offer to mentor or ask for a mentor.
- **Founding 100:** Ordinary and Young members also give a one-off founding contribution (KES 1,000 / KES 500) while places last. The cap is 100 and can be raised once.
- **Membership starts on payment.** The welcome screen lists everything due, with references.
- **Declarations at registration:** membership declaration, code of conduct, privacy policy. Each is recorded with its wording version (`member_declarations`).
- **New pages:** Code of conduct (interim v1); Privacy policy updated to the legal adviser's v2.0. Both are marked for committee approval.
- **Admin → Settings → Membership fees:** fee amounts, founding cap and contributions, renewal date (1 Oct), grace period (31 Jan), AGM voting cut-off (28 Feb 2027), and the switch that asks new members to pay.
- **Join page:** shows the categories and fees instead of the levels.
- Next.js updated to 16.5.3 (security fixes).
- Tests: 2 new database tests (fee settings) and registration tests rewritten; 138 pass.

**Still to come:** marking founding members when a payment is recorded (Part 4, M-Pesa).

## 18 October 2026: clearer navigation after saving (testing feedback)

- Every save now shows a message at the top of the screen (hard to miss) as well as next to the button, across member and admin forms.
- **My profile:** after a section saves, a link takes you on to the next section (Work → My Menyenya → Privacy choices → back to the dashboard). A **Done** button sits at the top and the bottom of the page.
- "← Dashboard" back links on pages that are not in the main menu (Stories, Cohorts, Confirm members, Raise a case, The school today).
- The journey check now also tests that a member can save and get back to the dashboard.

## 18 October 2026: ready for the committee testing round

- **Testers' link:** Admin → Members → invite links → tick **Testers' link**. It lets people register while registration stays closed to the public. They are marked as testers; at launch their accounts and test content are cleared (anonymised and archived, never hard-deleted), and they register again for real.
- **Give feedback** button (gold, bottom right) for testers and officials on every page: how serious (It stops me / It's annoying / An idea), what happened, what they expected, an optional screenshot. The page and device are attached automatically.
- New admin tab **Feedback** (administrators only): filter New / Agreed / Fixed / Won't do, add notes. New feedback also shows under "Waiting for you".
- **Automatic journey checks** (Journeys workflow on GitHub) now run on every change: registering, My Menyenya and the directory, cohort page, posting a job and a business, sharing a story and publishing it, volunteering, and the public pages.
- Tests: 2 new database tests; 136 pass.

## 18 October 2026: Opportunities (jobs, business, volunteer)

- New member tab **Opportunities** ("Work" on phones) with three parts:
  - **Jobs:**
    - Members post jobs, internships and attachments, with apply link or email and a closing date.
    - "For you" matches jobs to your profession, skills and county; "All jobs" shows everything.
    - Officials can post on behalf of the association.
    - Posts appear straight away, can be reported with the flag, and disappear after the closing date.
  - **Business:**
    - The **alumni business directory** (search, sector filter, call, WhatsApp, email, member offers).
    - **Business opportunities:** tenders, partners, investors, distributors, offers.
    - Owners can also show their business on the new public page **Buy from alumni** (`/businesses`, in the footer).
  - **Volunteer:**
    - Administrators and the Secretary post ways to help (where, when, how many, skills).
    - Members tap **I'll help**; officials see who signed up, with phone numbers, and can close or cancel.
    - Members whose skills match see it under "Waiting for you".
- Administrators hide reported posts; reports also appear under "Waiting for you". Nothing is deleted. At most ten posts a day per member.
- Meet-ups moved off the phone bar (still on the dashboard: "Drop your pin").
- Next: jobs from worldwide job boards (Jooble or Careerjet), once the association registers a free key.
- Tests: 4 new database tests; 134 pass.

## 18 October 2026: cohort pages and cohort reps

- Every year group has a members-only **cohort page** ("Class of 2004 cohort", `/app/cohorts/2004`), opened from the dashboard ("Our cohort page"), the member card, the directory (Cohorts) and Members in numbers.
- On the page:
  - the members here and the cohort's ranking
  - the elected **cohort rep(s)** with their term
  - a welcome note
  - the cohort WhatsApp group (only for the cohort's own members) and an Invite classmates button
  - upcoming cohort meet-ups
  - memories shared by the cohort
- The role is now called **Cohort rep**. Reps are elected, then an administrator gives the role in Admin → Roles, now with an optional **term end date**. The rep can edit the welcome note and the WhatsApp link.
- Tests: 2 new database tests; 130 pass.

## 18 October 2026: My Menyenya (stream and dormitory)

- **My profile → My Menyenya** (optional): the stream you were in and the dormitories you slept in (tick all that apply). Shown on your member card.
- **Member directory:** new Dormitory and Stream filters.
- **Members in numbers:** "By dormitory" and "By stream", each opening the matching list. Groups under 5 show as "fewer than 5".
- **Admin → Settings → Streams and dormitories:** administrators keep the lists (add several at once with commas, rename, hide). Nothing is deleted.
- Tests: 2 new database tests; 128 pass.

## 18 October 2026: a video and a design gallery for every initiative

- **Video:**
  - Each initiative has **one short video**, shown large at the top of its page and in place of the photo on the Our work list, so people can watch before pressing Learn more.
  - The caption says what it is ("Message from the lead architect", "Project video") and, optionally, who is speaking ("Peter Ondieki, Class of 2012").
  - Videos come from YouTube and load only when tapped, which keeps pages fast on mobile data.
  - Until a video is added, a neat "Video to come" space shows.
- **Photos in groups:**
  - Each photo is marked as *The design*, *Today (the need)*, *Progress*, *Impact* or *Other*.
  - On building projects, "The design" comes first, and its first picture is shown large.
  - Tap any photo to see it full screen; swipe or use the arrows.
- **Ready to market:** each initiative's admin page has a checklist (summary, story, video, cover photo, three photos, design photos, impact figures).
  - A **new** initiative can't go public until it has a video with its caption and at least three photos.
  - The tuition block, the Alumni Fund and the Bursary Fund are exempt; the checklist is a guide for them.
- Managed by administrators (Admin → Causes → the initiative).
- Tests: 2 new database tests; 126 pass.

## 18 October 2026: Menyenya Alumni Bursary Fund and impact

- "Keep a child in school" is now the **Menyenya Alumni Bursary Fund** (`/causes/bursary-fund`; old links forward). Its page now covers:
  - **The need:** needy students admitted each year, students in need today, and the fees for a year.
  - **Who qualifies** and **how students are chosen**, in four steps: the committee sets the number, the school nominates, alumni vet each case, then bursaries are awarded and renewed.
  - **Where the money goes:** the fund's own association account, paid straight to the school per student, and reported in the financial statements.
  - **What your gift does:** fees for a term and for a year.
  - Any figure the school hasn't given yet says "to be confirmed".
- The fund now pays into its own association account ("Bursary Fund account"). Its Paybill or bank details are added once the account is opened.
- **Admin → The school** has new fields: fees for the year, fees per term, fees per year, and the average number of needy students admitted each year.
- **Impact:**
  - New admin tab **Impact**: officials (administrators, the Chairman, the Secretary and the Treasurer) add dated figures to each initiative.
  - **Impact stories**: officials write them under Alumni stories → *Write an impact story*. Each is tied to an initiative and can have a photo and a short YouTube video.
  - A student's story needs the agreement of a parent or guardian and the school before it is published.
- **Where impact shows:** "The difference it makes" on each initiative's page, "Our impact" on Our work, and an **Impact from our work** filter on the stories page. A story with a video plays it at the top.
- Tests: 4 new database tests; 124 pass.

## 18 October 2026: figures and Reports and accountability

- **Our community in numbers** on the home page and Who we are: members registered, classes represented, regions, pledged to the tuition block, students supported by alumni. Live totals; a figure not yet known is left out.
- New public page **Reports and accountability** (`/reports`, under Who we are, in the footer, and "Where your money goes" on the donate page, the shop and the footer note): how gifts are handled, the tuition block pledged and received so far, and annual reports by year.
- New admin tab **Reports**: the Treasurer uploads financial reports, the Chairman the moral report (administrators either). PDF up to 15 MB, saved as a draft, then **Publish**. A corrected report is uploaded as a new version; the earlier one stays available. **Withdraw** takes a report down without deleting it.
- Decided: money paid out is reported in the financial statements, not tracked on the platform. Gifts coming in are still recorded.
- Tests: 3 new database tests; 120 pass.

## 17 October 2026: offline use of the installed app

- Pages you have opened recently still open with no connection (on phones and computers), with a bar at the top: "You're offline. Saved pages may be out of date…".
- Pages not saved show a friendly **You're offline** screen with **Try again**.
- Never saved: the admin area, sign-in, registration, pledging and giving, My profile (next of kin), cases for support, Confirm members and Leave the association.
- Signing out removes the saved pages from the device.
- Up to 40 pages are kept; the app's own files are kept so it opens fast on slow data. No new services or libraries.

## 17 October 2026: Alumni stories

- New public page **Alumni stories** (`/stories`, under Who we are and in the footer): a lead story with a large photo, then the rest as cards, and a page for each story with "More stories". The home page shows up to three (those marked for the home page first).
- Members share from **Share a story** (`/app/stories`, also a dashboard shortcut): their own story, or someone else's (a classmate, a teacher) with how to reach them. Optional photo, shrunk on the phone. They see where each story is in review.
- New admin tab **Alumni stories** for administrators, the Secretary and the Chairman: read and tidy each story, record how the person agreed, then **Approve and publish**, **Don't publish** or later **Hide**. Tick "Show on the home page" to feature one. New stories also appear in "Waiting for you".
- Rules in the database: nothing is public until approved; a story about someone else cannot be published until their agreement is recorded; photos stay private until the story is published; contact details and who sent it are never public; nothing is deleted; at most five stories a day per member.
- Fix: news articles, the privacy policy and the welcome page now keep their narrower reading width.
- Tests: 4 new database tests; 117 pass.

## 17 October 2026: mission, vision and What we do

- **Mission** (product owner's wording): to maintain lifelong connections between Menyenya alumni and our alma mater, support current students, and build a trusted network for career and personal growth.
- **Vision:** a Menyenya where every student has what they need to excel, and every alumnus belongs to a network that opens doors for life.
- **What we do** now has four parts matching the mission: Stay connected, Back the school, Support students, Grow together. A new photo space (the school compound or a school project) is in Admin → Site photos.
- Still marked as a draft for the officials to approve.

## 17 October 2026: one look across the platform

- Every admin screen (Overview, Members, Duplicates, Roles, Settings, Our people, Sponsors and partners, Merchandise, Causes, News, Site photos, The school, Cases) and the member pages (Confirm members, Member directory, a member's profile, My profile, Leave the association) now use the same page heading, cards, tables, status labels and buttons as the dashboard.
- Lists you can reorder now have small up/down arrows, Edit, Hide/Show and Remove on one line.
- Anything hard to undo (removing an item, ending a role, merging two records, closing registration, switching off invite links) now asks "Are you sure?" first. Nothing is ever deleted; Remove only takes it out of view.
- The **School liaison** role can now be given from Roles (it lets someone update The school figures and priorities).
- Tests: 113 pass.

## 17 October 2026: member area redesign and dashboard

- **Layout:** members stay inside the website, with tabs under the header on laptops and an app-style bottom bar on phones. Officials get a separate admin workspace with a side menu. Built with shadcn/ui in our colours. The site can be added to a phone's home screen.
- **Dashboard:** digital membership card; "Waiting for you" action centre; your class (faces, ranking, invite on WhatsApp with your own link, class WhatsApp group); Who's around?; memories; members in numbers; the school today; initiatives; news; shortcuts.
- **New pages:** The school today (rate each priority 1–5 and comment), Meet-ups, Memories, Raise a case for support.
- **New admin tabs:** The school (figures, results, priorities and members' views), Cases for support (conversation, internal notes, status; opening a case is logged).
- **Profile:** optional gender (only overall figures). **Confirm members** shows only for configured confirmers.
- After review: "Complete your profile" now sits beside the membership card; meet-ups speak a little Sheng ("Hapa kuna form?", "Niko in!", "Weka form!"); figures are clickable, with a new **Members in numbers** page (every class, region, decade, women and men, new members by month), each opening the matching member list.
- Tests: 16 new database tests; 113 pass.

## 17 October 2026: membership standing (Active / Inactive)

- Members see a card on their home page: **Active** (eligible to vote and take part in decisions) or **Inactive**, with what to do next.
- Rules: active for each calendar year paid for; last year's payers stay active until 31 March; no arrears, pay only for the year you want; no payment needed while membership fees are off (as now).
- When member confirmation is switched on, a member is active only once confirmed; when it is off, they are active as soon as they register.
- Administrators see a **Standing** column and an *Active (can vote)* / *Inactive* filter on the members list.
- Paid years are recorded once and never changed; M4 will record them from fee payments.
- Still to come: renewal reminder emails (needs email set up) and the voting tools that use this.
- Tests: 4 new database tests; 99 pass.

## 17 October 2026: Alumni merchandise

- New page **Alumni merchandise** (`/shop`), under Ways to support: items with photos, prices and sizes or colours; an order panel with the total; and the order form. Anyone can order.
- After sending, the buyer gets a reference (e.g. MER-7K2QXP) and the next steps: we call to confirm, they pay through the official Paybill using the reference, then collect.
- New admin tab **Merchandise** for administrators, the Secretary and the Treasurer: orders (New → Confirmed → Paid → Ready to collect → Collected, or Cancelled, with notes) and items (add, price, sizes, photo, order, hide).
- Orders keep the price at the time; changing a price only affects new orders. Nothing is deleted. One phone can send at most five orders a day.
- Tests: 4 new database tests; 95 pass.

## 17 October 2026: Ways to support (sponsors and partners)

- The menu "Ways to give" is now **Ways to support**, with two new pages: **Corporate sponsorships** and **Strategic partnerships**, modelled on trees.org.
- Each page: photo hero, why support us, option cards (what's included and the amount, or "Amount on request"), a wall of sponsor or partner logos, what the support builds, common questions, an enquiry form, and links to other ways to support. Wording is marked as a draft for the officials.
- Sponsors and partners marked for the home page appear in a logo strip there.
- New admin tab **Sponsors and partners**: read and mark enquiries, add logos, write the options and set amounts once approved.
- Enquiries are private to administrators; one email address can send at most five a day, and a hidden field catches spam.
- Also carried in: the Our people redesign, and the decisions on membership standing (calendar year, grace to 31 March, no arrears).
- Tests: 4 new database tests; 91 pass.

## 17 October 2026: Our people page

- New public page **Our people** (`/our-people`), replacing "Leadership and secretariat". Three tabs that stay at the top while scrolling: Leadership, Secretariat, Members.
- Each person has a card with photo, name and role or class. The round green arrow opens a short pop-up: role, class, official capacity, summary and LinkedIn. No phone or email.
- Signed-in members also see term dates in the pop-up; the public never does.
- New admin tab **Our people**: add a position (e.g. Chair, or School Principal (ex officio)), pick the holder from active members or type a non-member's name, set a term or "no fixed term", order, hide or remove. A "Terms ending" alert appears 30 days before a term ends.
- The Members section lists members with a public profile, plus anyone holding a position. Search and class filter.
- Menu, footer and About links now say "Our people"; the old address redirects.
- Tests: 4 new database tests (who sees term dates, who appears publicly); 87 tests pass.

## 17 October 2026: everyone in the directory

- Every current member appears in the member directory for signed-in members (no opt-out; terminated members drop out). Their photo is visible to fellow members.
- Members choose who sees their phone and email: only the association (default), their class, or all members. The member card shows Call, WhatsApp and Email when allowed.
- Registration consent and the privacy policy say so plainly; the directory tick-box is gone.


## 17 October 2026: M6, member area

**Built**
- Member directory for signed-in members: photo tiles with name, class ("Class of 2009") or a "Friend" label, region and one-line summary; search (name, profession, employer, skills) and filters (class, region, alumni/friends, mentoring); pages of 48. Only members who agreed to be listed; never phone or email.
- Member card with summary, work, skills, mentoring and volunteering, LinkedIn and other links.
- Public profile at /people/<id> for members who switched it on: name, class, summary, photo and links only.
- Member area tabs: My account, Member directory, Confirm members (when there are people to confirm), Admin.
- Confirmation setting (Admin → Settings): on or off; who confirms alumni and who confirms friends (class rep for their class, regional rep for their region, verifier, administrator). Confirmers get a list with Confirm and Flag (with a note). Nobody confirms themselves.
- Roles screen (Admin → Roles): give a role for the whole association, a class, a region or a committee; end a role (kept on record). Administrators can't give themselves roles.
- Duplicates (Admin → Duplicates, also verifiers): side-by-side comparison; keep one record and merge (gifts, pledges, payments and login move; contacts copied; nothing deleted) or mark as different people; administrators can undo a merge.
- Terminate membership: red button, a page with the disclaimer (immediate end, no refunds, fees forfeited, pledges stay, rejoin window), optional reason, optional data deletion, a tick-box and typing TERMINATE. Rejoin within the window (Admin → Settings, default 30 days) restores status and choices and cancels a deletion request. Members list shows terminations and deletion requests.
- Status "exited" renamed "terminated".
- Tests: 11 new database tests (83 in total).

**Not yet**: carrying out deletions, the deletion certificate and automatic anonymisation (M9); emails (wait for the web address).


## 16 October 2026: build order changed

M4 (recording payments) is deferred until the Board of Management's Paybill and the association's web address are ready. Next: M6 (member area), then M5 (testing and soft launch), then M4, then M7–M11. The web address is parked until the official association name is confirmed.


## 16 October 2026 (late): decisions recorded

- Spec §6.3a: terminating membership (red button, confirmation and disclaimer, no refunds), admin-set rejoin window (default 30 days), data deletion only with termination and carried out when the window closes, deletion certificate, automatic anonymisation (24 months; financial records 7 years). Scheduled in M6 (termination, rejoin, deletion request) and M9 (deletion job, certificates, automatic anonymisation).
- My account: "Continue building my profile" until the profile is complete, then "Edit my profile".


## 16 October 2026 (night): profile polish

- Names typed all in capitals or lower case are tidied automatically (existing records too).
- The Google or LinkedIn photo is used by default until a member uploads their own; a "Use my Google photo" button for existing members.
- Clearer consent at registration: "I agree to the association processing my personal data (required)".
- Skills: type to search a shared list of about 200 skills, Enter to add; unlisted skills can still be added.
- Optional fields are labelled "(optional)".
- Emergency contact removed from the profile; it will come with the opt-in welfare programme.


## 16 October 2026: logo

- The association's logo is **mhs.alumni** (chosen by the product owner). It is in the website header and footer, and is the browser tab and phone home-screen icon.
- Logo files for print and social media are in `public/brand/`; usage, colours and fonts in `docs/BRAND.md`.


## 16 October 2026 (evening): M3, registration

Agreed with the product owner first, and written into the spec (§4.3, §5.1, §5.2, §6.2, §6.4, §12, decisions log).

**Built**
- Sign in first with Google or LinkedIn (buttons appear once switched on), or an emailed one-time link. No member passwords; officials keep a password option for now. Signing in never creates a member.
- Registration in short steps with a progress bar: About you → Your Menyenya link → Where you live → Membership level (alumni only) → Consents and finish, with a summary and Change links. Answers survive a refresh and clear when the tab closes.
- Phone with a country picker, Kenya by default, saved as +254… with the country.
- Regions are the former provinces plus Diaspora; the region fills itself from the county.
- A suggested membership level from the year left and what the member does now (never Impact). Friends have no level.
- One database function saves everything at the end: links to an existing donor record by verified email, flags (never merges) shared phones, emails or same name in the same class, records consents, adds a fee only if one applies and fees are switched on, and queues the welcome email.
- Class invite links that fill in the class and record who invited.
- Welcome page, My account (profile completeness) and My profile: passport-style photo (private, members only), one-line summary, work, skills, LinkedIn and other links, mentoring by level, volunteering, welfare and emergency contact, and privacy choices (each change kept as history).
- Next of kin: the member and the Welfare Coordinator only; the coordinator's views go through a logged function with a reason.
- Member photos: seen by the member, administrators, and other members only while the member agrees to be in the directory.
- Admin → Members: registration switch, class invite links, member list with filters, duplicate count.
- Guard rails: members can't change their own status or verification, or create profiles directly.
- `give_role()` for giving officials roles from the SQL editor.
- Draft privacy policy at /privacy, for the officials and a legal adviser to confirm.
- Tests: 46 database tests (16 new on registration, sign-in, next of kin, photos and fees), 23 unit tests.

**For the product owner**: `docs/SETUP-SIGN-IN.md` (Google, LinkedIn, Supabase settings, Vercel variable).

**Not yet**: welcome emails are queued but sent once the association's email domain and Resend are set up; member directory and public profiles (M6); verification by class reps (M6); fee amounts and the fees switch are set in the database until the settings screen.


## 16 October 2026 (afternoon): M2, the site updates itself

**Built**
- Admin area with tabs, shown by role: Overview (Chairman, Treasurer, admins), Causes and Photos and video (admins), News and events (admins and the Secretary).
- Cause editor: title, summary, story, parts, launch checklist (tick, reorder, add), target, stage, who can see it, pledges on or off.
- Photo galleries per cause, with captions, a cover photo and hide/show. Cover photos show on Our work and Donate.
- 23 named photo spaces across Home, Who we are, Ways to give, Join and Careers, filled from the admin area.
- The Chairman's video is set by pasting a YouTube link.
- News and events editor with drafts, optional full story (adds a news page) and photo. The three starting items moved into the database.
- Photos are shrunk in the browser to two WebP copies (1600px, 800px) before upload; phones load the small one.
- Database: new tables for cause photos, site photos, site settings and news, all with access rules and audit logging; a public `site-media` storage bucket that only admins (any folder) and the Secretary (news folder only) can upload to. Who made each change is stamped by the database, not the browser.
- Tests: 7 new database tests on who can edit what, 4 new unit tests. 51 tests in total.
- After the database went live: header shows My account and Log out when signed in; menus close after moving to a new page.

**For the product owner**: `docs/HOW-TO-UPDATE-THE-SITE.md` (including how to give the Secretary a role until the roles screen arrives).

**Not yet**: roles screen (M9), editing the mission, leadership names and other fixed text (still in `src/content/site.ts`).


## 16 October 2026: M1, database, roles and admin sign-in (with giving brought forward)

**Built**
- Six database migrations (`supabase/migrations`): people and contacts, membership profiles, next of kin, consents, duplicate flags; pick lists (categories, levels, clusters, counties, classes 1975–2026); roles with scope and term, and the `has_role()` check; payment channels, funds, causes, gifts, recurring gifts, pledges, payments and allocations; audit log and sensitive-access log; starting data including the plenary's founding pledges.
- Access rules on every table. Visitors give only through `give()` and `make_pledge()`, which validate, match or create the person, flag possible duplicates, and return a reference with a private receipt token.
- Money safeguards: payments can't be recorded twice, edited (except status) or deleted; allocations can't exceed the payment.
- 23 database tests against a local Postgres, including class reps seeing only their class and next of kin hidden from reps.
- Website: giving and pledging save to the database when connected; the thank-you page needs the private token; progress comes from the database.
- Sign-in: email and password, emailed sign-in link, Google (once switched on). `/admin` shows totals, latest pledges and gifts to the Chairman, Treasurer and administrators.
- GitHub workflows: **Checks** (lint, types, tests, build) and **Database** (applies migrations to Supabase).

**For the product owner**: follow `docs/SETUP-SUPABASE.md`.

**Not yet**: registration saving (M3), payment entry and imports (M4), emails (confirmation messages say "will be sent").

## 15 October 2026 (evening): public website redesigned

Following feedback, the public site now follows the pattern of Trees for the Future's site.
- Header on every page: Who we are, Our work, Ways to give, News and events, plus Log in, Join and Donate.
- Home: hero with Donate and Join, the Chairman's video message, who we are, the tuition block, "Your support, your choice", news and events, closing call to action.
- New pages: Who we are (mission, story, what we do, vision, values, governance), Leadership and secretariat, Careers, Ways to give, Donate, Join (with the registration form, preview only), Log in (preview only), News and events, Contact.
- Photo and video spaces show what belongs in each until real photos and the Chairman's video are supplied.
- Mission, vision, values, story and leadership titles are drafts for the officials to approve (`src/content/site.ts`).

## 15 October 2026: project set up and first public screens (preview)

**Built**
- Project: Next.js (App Router, TypeScript), Tailwind CSS, Zod validation, Vitest tests, brand fonts (Domine, Nunito Sans) served locally.
- Home page with the tuition block shown as a wall of 100 bricks (each KES 1M), filled from the plenary's founding pledges (KES 3.41M from 18 members).
- Causes list and cause pages: tuition block (in "Preparing for launch" mode with the launch checklist), Where most needed, Keep a child in school.
- Give form (3 steps: amount, details, payment) and pledge form (monthly, quarterly, yearly, one amount, in kind), in record-only mode.
- Thank-you page with the reference (MSA-YYYY-NNNNNN for pledges, MSA-D-YYYY-NNNNNN for gifts), how to pay, the account money goes into, and an invitation to join.
- Holding pages for Join, Track my pledge and About.

**Preview limits**
- Data is sample data held in memory; anything entered is lost when the server restarts. Supabase replaces this in M1.
- Paybill numbers are not shown until the Board of Management confirms its account.
- No photos or drawings yet; the cause page shows where they will go.

**Next**
- M1: Supabase project (needs the association's account), database tables and access rules, admin sign-in.
- Registration form (/join), then the admin cause editor.
- Deploy a preview link for the Technical Committee showcase in mid-November.
