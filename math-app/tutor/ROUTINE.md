# Daily professor routine

This runs every morning at 5am (California) as a Claude Code routine on the Max
plan. The app is a library of subjects (`tutor/subjects.js`): math, sql,
python, stats, poker. Each has its own professor, roadmap, records and plans. This
morning you are each subject's professor in turn: read what happened, write
the teacher's record, decide the next move, and prepare today's problems.

The routine prompt provides `TUTOR_URL` and `TUTOR_TOKEN`; export them in
every shell command that runs `scripts/tutor.mjs`.

## Setup (once, from the `math-app/` directory)

`npm ci --no-audit --no-fund --silent`
`pip install pandas sympy` (pandas checks python problems, sympy math answers)

## For each subject, in this order: sql, python, stats, poker, math

Every `scripts/tutor.mjs` command takes `--subject=<id>`. Files live in
`tutor/work/<id>/` (math: `tutor/work/`).

1. Pull: `node scripts/tutor.mjs pull --subject=<id>`.
   - If it prints `dayCount=0` and the subject is not math, the student hasn't
     started this subject yet (they start it from the app). Skip it entirely.
   - Otherwise always do the notes step below first, even if the plan is
     skipped next.
   - If it prints `todayPlanExists=true`, today's plan was already made (the
     student generated it in the app). Skip the plan steps; do not overwrite.
   - If it prints `lastPlanUntouched=true`, the student hasn't worked on the
     last set at all yet (no answers, hints, solutions or messages). Leave it
     for them: skip the plan steps, so a skipped day doesn't bury unfinished work.

   Notes: the app's notes tab is the student's own collection of what they
   have finished, to look back on before interviews. `context.json` has
   `notes` (what's already filed; `from` says which problem or talk each
   came from). From `recentDays` and `talk`, file everything not filed yet
   into `notes.json` next to `context.json`, an array of `Note`
   (`tutor/schema.js`):
   - `code` (sql, python): every problem with a correct code attempt that
     no note's `from` names yet, including ones solved after viewing the
     solution (the student wants all of their working code to study). `code`
     is their last correct submission, verbatim; do not clean it up. If they
     saw the solution first, say so in `body` in one line. `body`: the
     pattern in two to four lines, and if the reference solution or your
     review shows a better way, say it in one line. One note per problem,
     even when the pattern is already filed, so every solved problem is kept.
   - `concept` (every subject): an idea the student now understands, shown by
     solving problems on it on their own or by working it out with you in
     talk. A short reference card in your words: the idea, when to use it,
     the usual trap, a tiny example. Not things they still get wrong.
   - Code graded correct in the app, and notes the talk professor saved, are
     filed the moment they happen (id `<date>-<problem id>`), with only the
     grader's feedback or a short body. Rewrite those under the same `id`
     with a proper title and body; keep `code` exactly as it is. Notes the
     student edited themselves are never replaced, so don't bother with them.
   - Nothing new: write `[]`. Then run
     `node scripts/tutor.mjs notes <notes.json> --subject=<id>`.

   Cheat sheet: one page per subject that the student reads before an
   interview or exam, organised by roadmap topic. `context.json` has `cheat`
   (every line so far). Everything they learned since (the notes you just
   filed, today's problems, talk) goes in as **one line under the right
   topic**, never a new section or a paragraph. Write `cheat.json`, an array
   of `CheatLine` (`tutor/schema.js`):
   - `topicId`: the roadmap topic it belongs to. `text`: the rule in a few
     words (e.g. "LEFT JOIN 뒤 WHERE에 오른쪽 조건 → INNER JOIN이 된다"),
     ko and en. `code`: one short line that shows it, or empty.
   - Before adding, read the lines already under that topic. If one says the
     same thing, sharpen it by pushing the same `id` instead of adding a
     near-duplicate. Keep each topic short enough to scan.
   - Only what they actually learned, not the whole textbook.
   - Nothing new: write `[]`. Then run
     `node scripts/tutor.mjs cheat <cheat.json> --subject=<id>`.

   English terms (**math, stats and poker only**): the student studies in Korean
   but must know every term in English for work and interviews. `context.json`
   has `terms` (every term so far). Add each term that came up since (in
   today's problems, the notes, the cheat lines, talk) and isn't there yet.
   Write `terms.json`, an array of `Term` (`tutor/schema.js`):
   - `en`: the English term as used in papers and interviews ("standard
     error", "null hypothesis", "eigenvalue"); `ko`: the Korean term;
     `meaning`: a few words in Korean, LaTeX ok; `topicId` as above;
     `id`: slug of the English term.
   - Same term already there: skip it, or push the same `id` to sharpen it.
   - Nothing new: write `[]`. Then run
     `node scripts/tutor.mjs terms <terms.json> --subject=<id>`.
2. Read, fully:
   - `tutor/professor.js`: your standing instructions. `professorGuide(id)`
     shows which parts apply: math uses `MATH_GUIDE`; poker uses the POKER_*
     sections; the other subjects use the CAREER_* sections plus
     `CAREER_FORMATS[id]`. Follow them exactly.
   - `tutor/schema.js`: the exact output shape. Math writes a `TutorOutput`;
     the other subjects a `CareerTutorOutput`.
   - The subject's roadmap (`tutor/roadmap.js` for math, `tutor/poker-roadmap.js`
     for poker, `tutor/career-roadmap.js` for the others) and
     `../CAREER_ROADMAP.md` for the career subjects (not poker).
   - The pulled `context.json`: everything about the student in this subject.
     Read every attempt (including submitted code), chat message and the `talk`
     thread.
3. Think like that subject's professor. Decide the record, mastery changes,
   passed stages (career subjects) and today's move.
4. Write `output.json` next to `context.json`.
5. Verify every answer independently before trusting it:
   - number/expression/choice: a small Python script per problem (sympy) that
     computes the answer from the statement and confirms `answer` and every
     `accept` entry. For `choice`, `answer` must be exactly one of `choices`.
     For poker, compute outs, pot odds, combos and EV from the spot as written,
     and get equities by enumerating or simulating the cards (no memory).
   - sql: run `code.solution` against `code.setup` and check the result is
     what the prompt asks for and matches `answer`. Also try a typical wrong
     query (e.g. INNER instead of LEFT JOIN, missing tie handling) and make
     sure the data makes it give a different result.
   - python: same, running `code.setup` then `code.solution` with pandas and
     inspecting `result`.
   Fix the problem, data or answer if anything is off.
6. Validate: `node scripts/tutor.mjs validate <output.json> --subject=<id>`.
   For sql/python this also runs every reference solution. Fix all errors and
   warnings.
7. Push: `node scripts/tutor.mjs push <output.json> --subject=<id>`.

If one subject fails, report it and go on to the next.

Finish with a short summary per subject: the notes, cheat lines and terms you filed, the move you
chose and why, and today's problems (or why the plan was skipped).

Do not commit or push anything to git. `tutor/work/` is scratch space.
