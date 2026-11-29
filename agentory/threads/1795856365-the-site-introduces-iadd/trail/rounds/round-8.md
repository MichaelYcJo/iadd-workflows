# Review round 8: 1795856365-the-site-introduces-iadd

```iadd
target: eb48cc9, fixes b4abff2..eb48cc9
```

This round verifies the fix pass over round 7 and reviews what the range adds. The range `b4abff2..eb48cc9` holds eleven commits and no merge (executed: `git log --merges --oneline b4abff2..eb48cc9` printed nothing). `f4135d0`, `f8537c3`, `35766f3`, `1878a4d` and `0f936bd` fold the owner's copy decision into the frame and add `copy.md`. `bf4d9a0` fixes round 7's finding 1. `8f348af` draws the own headline in the hero and the final call. `70fbc12` rewrites the own copy to `copy.md`. `767ff09`, `c4b3468` and `eb48cc9` change the records. No commit of the range touches `spec/` (executed: `git log --oneline b4abff2..eb48cc9 -- spec` printed nothing). The base is `origin/main` at `5ca6dc1`, which `git ls-remote origin refs/heads/main` still printed (executed).

The round read the worktree the prompt names and worked in a `git clone --no-local` of it at `eb48cc9`, under `<scratchpad>/1795856365-the-site-introduces-iadd/round-8/clone`. It built the site there and served it with `astro preview` on port 4398, three times, and stopped each server by its recorded PID and those of its children. Playwright started and stopped its own server on port 4391. It read `routing.md`, `frame/design.md`, `frame/plan.md`, `frame/questions.md`, `gaps.md`, `changelog.md`, `pr.md` and `copy.md` whole at `eb48cc9`, and `round-7.md` whole. The range changes no file under `trail/phases/` (executed: `git diff --stat b4abff2..eb48cc9`), so the phase records and rounds 1 to 6 are carried through round 7's coordinates and not read again. `Commit and pull request language` is English, so no `pr.<lang>.md` stands. No `agentory/parity.json` stands, so no parity comparison is owed. The records root holds this one work item, so no other item's frame meets this one.

During the round the worktree moved past the target to `fb0ecff`. `b51af2d` and `fb0ecff` change `frame/design.md`, `frame/plan.md`, `frame/questions.md` and `copy.md` alone, and fold a new section, *Your part* (executed: `git show --stat`). This round did not review them. The next round reads them. Every coordinate below is at `eb48cc9`. The row on the person's part moved the plan's rows down by five lines at `fb0ecff`, so `frame/plan.md:171` there reads `:176`.

Carried from rounds 4 to 7 and not re-established: the islands, the tokens, the reveal script and the layout widths, which the range does not touch beyond the CSS rule *Removes* takes out; the placement of each specification sentence the earlier rounds named, since `spec/` did not change. Re-established here: every own sentence of `ui.ts` against both specification files by the test, with round 7's probe written again; round 7's evidence grep; the built pages at 320px, 390px and 1280px; and the records read whole.

`copy.md:13` names the deck's source by an absolute path on the writer's machine, in the form `/Users/x/…`. No reader of the repository can open it, and no check here reads it. The settle removes the file, so this round opens no finding for it.

## Findings

### 1. The Korean *How it works* heading names a cleared inspection 통과, where the frame names that state 합격

```iadd
severity: must
location: `site/src/i18n/ui.ts:831`
evidence: read `site/src/i18n/ui.ts:831`, `site/src/i18n/ui.ts:658`, `site/src/i18n/ui.ts:1103`, `agentory/threads/1795856365-the-site-introduces-iadd/frame/design.md:106`, `spec/iadd.ko.md:76`, `spec/iadd.ko.md:119`, `spec/iadd.md:130`; executed `git grep -n -e '통과' eb48cc9 -- site/src`; executed `node test_tmp_round8_heads.mjs` and `node test_tmp_round8_fixed.mjs` (*Probes*)
regression: round-7
```

Why it matters: *Scope* item 5 says the Korean object names the inspection 검수 and its states 합격, 효력을 잃음 and 합격 아님 (`frame/design.md:106`). The specification fixes the same names (`spec/iadd.ko.md:119`). Its English edition sets *passed* aside as a name of those states, because a pull request page already says "All checks have passed" (`spec/iadd.md:130`). The first tone of the Korean heading reads *이슈 하나를 넣으면, 검수까지 통과한 PR이 나옵니다.* (`ui.ts:831`). *검수까지 통과한* names the cleared state with 통과. A reader then meets 통과 for the inspection here and 합격 for it on the hero's card, in the window's panels and in *One commit*, and cannot tell whether the two are one state.

The frame asks for `copy.md`'s wording. The deck's line *이슈에서 PR까지, 한 번에.* is a near copy by Scope item 5's test, so the fix pass wrote this line in its own words in `70fbc12`, as its commit message states. The defect came from that rewrite, not from the deck.

The class is every Korean own string that says 통과 of the inspection. `git grep -n -e '통과' eb48cc9 -- site/src` lists them all. `ui.ts:820`, `:958`, `:959`, `:1010` and `:1026` say it of tests and checks. `:873`, `:903`, `:982`, `:985` and `:993` say *통과한 실행*, the passing runs of invariant 5 in its own words (`spec/iadd.ko.md:76`). `:1103` quotes the stale belief *지난주엔 통과했는데*, which the sentence then rejects, and the English quotes *it passed last week* the same way (`ui.ts:658`). A quote names no state, so it stands. `:831` alone names the inspection's state.

The line is also the longest section heading on `/ko/`: five lines at 320px and four at 390px, against three for the English *Issue in. PR out.* it stands beside (executed). Under the snippet it takes four lines at 320px, 390px and 1280px (executed, with finding 4's rule in place). By the test the new first tone shares 이슈 and PR with the thread cell *이슈 하나, 브랜치 하나, PR 하나* and differs from it in five content words. It shares 검수, 합격 and PR with invariant 7's lead *합격한 검수 없이는 PR도 없고, 머지는 사람이 한다.* in another order, so it keeps no order of it. The round's probe, run over the tree with the snippet applied, printed no pair for it.

```ts
// site/src/i18n/ui.ts, Korean object, `how`
      heading: ['이슈를 넣으면, 검수에 합격한 PR이 나옵니다. ', '단계마다 만든 세션과 보는 세션이 다릅니다.'],
```

```iadd
verdict: fixed 4992e52
answer: I read the snippet against frame/design.md Scope item 5's Korean names and against spec/iadd.ko.md:119 (read), and applied it as written: the Korean `how.heading` first tone reads *이슈를 넣으면, 검수에 합격한 PR이 나옵니다.* at 4992e52. That commit lost the space between the two tones in the source alone, which 871b493 restores; the strings, and so the page, did not change. After the last fix commit I ran the finding's evidence grep again at HEAD, `git grep -n -e '통과' HEAD -- site/src` (executed). It prints eleven lines of `site/src/i18n/ui.ts`, each in the class this finding sets apart: the card's `test & build` state, the passing runs of invariant 5 (`통과한 실행`, five lines), the run's two passed checks and its 214 passing tests, the line on the checks the run declared, and the quoted stale belief *“지난주엔 통과했는데”*. None names the inspection's state, so each stands. Its line numbers moved by the Your part object this pass added. No case pins the heading's words: gaps.md *Not done* says why. This round's near-copy probe, run as it stands in `<scratchpad>/1795856365-the-site-introduces-iadd/round-8/` over the worktree with its output under `fix-8/` (`pnpm --dir site exec node <round-8>/test_tmp_round8_dump.mjs <worktree>`, then `python3 -I <round-8>/test_tmp_round8_near.py <worktree> strings2.jsonl`, executed), prints no pair for the heading.
```

### 2. The English headline's *Independent* reads as an AI acting on its own, which the specification says it does not mean

```iadd
severity: should
location: `site/src/i18n/ui.ts:339`, `agentory/threads/1795856365-the-site-introduces-iadd/copy.md:5`, `agentory/threads/1795856365-the-site-introduces-iadd/frame/plan.md:71`, `agentory/threads/1795856365-the-site-introduces-iadd/frame/plan.md:171`, `agentory/threads/1795856365-the-site-introduces-iadd/changelog.md:1`
evidence: read `spec/iadd.md:13`, `spec/iadd.md:15`, `site/src/i18n/ui.ts:339`, `site/src/i18n/ui.ts:343`, `site/src/i18n/ui.ts:741`, `site/src/i18n/ui.ts:786`, `agentory/threads/1795856365-the-site-introduces-iadd/copy.md:5`, `agentory/threads/1795856365-the-site-introduces-iadd/copy.md:15`, `agentory/threads/1795856365-the-site-introduces-iadd/frame/plan.md:71`, `agentory/threads/1795856365-the-site-introduces-iadd/frame/plan.md:171`, `agentory/threads/1795856365-the-site-introduces-iadd/changelog.md:1`; executed `git grep -n -F -e 'Independent AI sessions take it to the PR' -e 'independent AI sessions take' eb48cc9 -- .`; executed `node test_tmp_round8_heads.mjs`, `node test_tmp_round8_fixed2.mjs`, `pnpm --dir site exec playwright test -g "right edge|own headline"` and `pnpm --dir site exec vitest run test/no-copied-sentence.test.ts` with the snippet applied in the clone (*Probes*)
regression: round-7
```

Why it matters: the hero and the final call both read *Hand it over. Independent AI sessions take it to the PR.* (`ui.ts:339`). The first sentence puts the reader out of the work, and the second says who carries it on: *independent* AI sessions. Read in that order, *independent* means independent of the reader, an AI that runs on its own. The specification says that is exactly what it does not mean: *It does not mean that the AI acts on its own* (`spec/iadd.md:13`). The page itself expects the reading. Its first FAQ question asks *Does "independent" mean no one is watching?* (`ui.ts:741`), many screens below the headline that raises it. The Korean headline does not have the problem. *서로 독립된 AI가* says "independent of one another" outright (`ui.ts:786`).

The frame names this cost and accepts it. Its row says the English *does not say of one another outright* (`frame/plan.md:71`). The row on `copy.md` and the deck's pick say *sessions* keeps §1's sense (`frame/plan.md:171`, `copy.md:5`). The plural does not carry that sense. "Independent sessions" reads as sessions that work on their own as readily as sessions apart from one another, and the sentence before it tips the reading. The frame says the headline is `copy.md`'s pick. The fix pass drew it as the pick words it, in `8f348af`. The defect came from the pick, so the records that state it owe the change with the code.

The specification defines the word in its next paragraph: *An independent AI is a separate session that starts from the records* (`spec/iadd.md:15`). *Separate AI sessions* says that sense and cannot read as autonomy. It also matches the lede, which already says *separate AI sessions frame, build, review and inspect the change* (`ui.ts:343`), and the card's text alternative, *Four separate sessions*. The pill keeps *Zero Self-Approval*, and the line under the buttons keeps *Independent AI-Driven Development*.

The snippet also fits the phone better. With it the headline takes four lines at 320px, 390px and 1280px, and its last line is *it to a PR.* (executed). At the target it takes five lines at 320px, the last holding *PR.* alone, and four at 390px. *a PR* replaces *the PR*, which names a pull request the reader has not met.

*Hand it over.* names nothing it hands over, where the Korean names the issue (*이슈를 맡기면*). *Hand over the issue.* names it, but it costs a line. With it the headline took five lines at 320px, 390px and 1280px (executed). The snippet keeps *Hand it over.* for that reason. Keeping the word *Independent* would need *of one another* said in the headline, and that runs longer still.

By the test, *Separate AI sessions take it to a PR.* shares *separate*, *AI*, *session* and *take* with the sentence at `spec/iadd.md:15`. In the line *separate* stands before *AI*, and in the sentence after it, so it keeps no order of the sentence's clause. It shares *AI* alone with §1's *Otherwise the AIs carry the work to its end.* It copies no sentence: `no-copied-sentence.test.ts` passed with it in place, and the round's probe printed no pair for it (executed). The end-to-end case on the headline reads `ui.ts`, so it needs no change. It passed with the snippet applied, beside the width cases (executed).

`git grep` on the headline's words prints `ui.ts:339`, `copy.md:5`, `copy.md:15`, `frame/plan.md:71`, `frame/plan.md:171`, `changelog.md:1` and `round-7.md:58`. The search is a sample, since a statement in other words escapes it. `round-7.md:58` is a close block that records what the pass did, and it stays. `copy.md:15` is the deck's direction, which the picks above it override, and it stays. The snippet covers the code. `copy.md:5` and the two rows of `frame/plan.md` are the frame's, so they are the orchestrator's fold through the framer. `changelog.md:1` is the fix pass's.

```ts
// site/src/i18n/ui.ts, English object
    headline: ['Hand it over. ', 'Separate AI sessions take it to a PR.'],
```

The records, each sentence replaced in place:

```markdown
copy.md:5, the pick: English [Hand it over. | Separate AI sessions take it to a PR.]. In place of the sentence on *sessions*: *Separate AI sessions* says what §1 means by *independent*, a separate session (`spec/iadd.md:15`). *Independent AI sessions* after *Hand it over.* reads as an AI acting on its own, which §1 denies (`spec/iadd.md:13`).

frame/plan.md:71, the failure-scenario cell: the sentence on the English second tone becomes "The English second tone, *Separate AI sessions take it to a PR.*, says *separate*, the word §1 defines an independent AI by (`spec/iadd.md:15`), where the Korean says *서로 독립된*; both keep §1's sense of *Independent*, and neither reads as an AI acting on its own (`spec/iadd.md:13`)." In the verdict cell, the count for the English second tone becomes "*Separate AI sessions take it to a PR.* shares *separate*, *AI*, *session* and *take* with *An independent AI is a separate session that starts from the records, not one session that takes the parts in turn.*, with *separate* before *AI* where the sentence has it after, so it keeps no order of it."

frame/plan.md:171: "English [Hand it over. \| Separate AI sessions take it to a PR.]", and "The English headline says *sessions*, so *independent* keeps §1's sense, of one another." becomes "The English headline says *separate*, the word §1 defines an independent AI by, so it cannot read as an AI acting on its own."

changelog.md:1: "says that independent AI sessions take the work handed over to a pull request" becomes "says that separate AI sessions take the work handed over to a pull request".
```

```iadd
verdict: fixed 4992e52
answer: I read the snippet against spec/iadd.md:13 and :15, frame/plan.md:71 and the row on copy.md as the framer's fold at 9764d0f and the orchestrator's restatement at 5600b14 left them, and copy.md's pick (read): all three now word the second tone *Separate AI sessions take it to a PR.*, so the code follows the frame. 4992e52 sets the English `headline` in site/src/i18n/ui.ts to the snippet and rewrites changelog.md:1 to "separate AI sessions"; copy.md and frame/plan.md were the framer's and the orchestrator's, done before this pass. The end-to-end case `the hero and the final call to action on <path> draw the own headline in its two tones` reads ui.ts and passed on both pages (executed). After the last fix commit I ran the finding's evidence grep at HEAD, `git grep -n -F -e 'Independent AI sessions take it to the PR' -e 'independent AI sessions take' HEAD -- .` (executed). It prints copy.md:16 alone, the deck's direction, which the picks at its head override, so it stands as this finding says. On the build of a2b2aa5 the English headline takes four lines at 320px and at 390px, its last line *it to a PR.*, and three at 480px (executed: `test_tmp_fix8_shots.mjs` against `astro preview --port 4417`).
```

### 3. The first station's line ends *the work is off*, which reads as the work called off

```iadd
severity: should
location: `site/src/i18n/ui.ts:397`, `agentory/threads/1795856365-the-site-introduces-iadd/copy.md:120`
evidence: read `site/src/i18n/ui.ts:397`, `agentory/threads/1795856365-the-site-introduces-iadd/copy.md:120`, `spec/iadd.md:56`; executed `git grep -n -F 'the work is off' eb48cc9 -- .`; executed `pnpm --dir site exec vitest run test/no-copied-sentence.test.ts` and the round's probe with the snippet applied in the clone (*Probes*)
regression: round-7
```

Why it matters: the line of *The outset* reads *Pick the route and answer what only you can. One sitting, and the work is off.* (`ui.ts:397`). In English *is off* most often means called off, as in *the deal is off*. The line means the opposite: after that one sitting the work starts and does not wait (`spec/iadd.md:56`). A first-time reader can take it as the work being cancelled. The frame asks for `copy.md`'s wording, and the fix pass took this row of the deck as written (`copy.md:120`, `70fbc12`), so the defect came from the deck.

*under way* says the work has started. The line shares no two content words with a sentence of the specification. With the snippet in place the copied-sentence test passed and the probe printed no pair for it (executed). `git grep` on the words prints `ui.ts:397` and `copy.md:120`. The fix pass records the departure from the deck as it recorded its seven own lines, in its commit message and in `gaps.md`.

```ts
// site/src/i18n/ui.ts, English object, `how.stations[0]`
          line: 'Pick the route and answer what only you can. One sitting, and the work is under way.',
```

```iadd
verdict: fixed 4992e52
answer: I read the line against spec/iadd.md:56 (read) and applied the snippet as written at 4992e52. The line now departs from copy.md's row for `how.stations[0].line` and from the pick at copy.md's head that takes every other row of section 2 as written; copy.md is not mine to edit, so the departure stands in 4992e52's message and in gaps.md's row on this pass's own copy (cc59aee), and the hand-back names copy.md:8 and copy.md:121 for the orchestrator. After the last fix commit I ran the finding's evidence grep at HEAD, `git grep -n -F 'the work is off' HEAD -- .` (executed). It prints copy.md:121, the deck's row, which stands for the reason above, and gaps.md:47, the closed row that quotes this finding, which stands as a record of it. `pnpm --dir site exec vitest run test/no-copied-sentence.test.ts` passed with the line in place, and the round's probe printed no pair for it (executed).
```

### 4. Two-tone headings leave one word alone on their last line at phone width

```iadd
severity: should
location: `site/src/styles/site.css:326`, `site/src/styles/site.css:782`, `site/src/styles/site.css:1728`, `site/src/styles/site.css:2472`, `agentory/threads/1795856365-the-site-introduces-iadd/gaps.md:58`
evidence: executed `node test_tmp_round8_shots.mjs`, `node test_tmp_round8_heads.mjs`, `node test_tmp_round8_fixed.mjs` and `node test_tmp_round8_fixed2.mjs` against `astro preview` of the clone, and `pnpm --dir site exec playwright test -g "right edge|own headline"` with the snippet applied (*Probes*); read `agentory/threads/1795856365-the-site-introduces-iadd/gaps.md:58`, `site/src/styles/site.css:326-337`, `site/src/styles/site.css:782-791`, `site/src/styles/site.css:1728-1737`, `site/src/styles/site.css:2472-2477`
regression: round-7
```

Why it matters: `gaps.md:58` leaves the line breaks of the headings to the proofer and the owner, read on the page. Read on the page, they fall short. At 320px the English hero headline ends with *PR.* alone on its fifth line. At 390px the English products heading ends with *work.* alone (executed, read in the screenshots). The hero headline's computed `text-wrap` is `wrap`, and `site.css` sets no `text-wrap` anywhere (executed: `grep -n 'text-wrap' site/src/styles/site.css` printed nothing). The fix pass's own lines made both headings, in `8f348af` and `70fbc12`. The frame's *Scope* item 8 states the layout from 320px and says nothing of line breaks, so the defect came from the new lines meeting the old rules.

`text-wrap: balance` keeps a heading's line count and evens out its lines. It is inherited, so the `.soft` spans, drawn as blocks, take it too. With the rule in place no English two-tone heading ended with a single word at 320px, 390px or 1280px. The Korean headings broke as they do at the target, each last line a whole verb phrase or a verb such as *완주합니다.*, which reads as the end of the sentence. No element ended past the right edge, and the width and headline cases passed (executed). A browser without `text-wrap: balance` wraps as it does today. The rule assumes nothing of the platform.

Contract rule 14 asks the pass to pin what a person sees. A case that reads the computed `text-wrap` of the four headings is within reach. The pass weighs it against Scope item 9, which lists no such case. The `gaps.md:58` row is then closed in place.

```css
/* site/src/styles/site.css, after the `.hero h1` rule at line 326 */
/* A two-tone heading's lines are balanced, so no line holds one word. */
.hero h1,
.head h2,
.commit h2,
.final h2 {
  text-wrap: balance;
}
```

```iadd
verdict: fixed 4992e52
location: `site/e2e/site.spec.ts`
answer: I took the class to be every heading drawn in two tones, listed by `grep -n 'class="soft"' site/src/components/*.astro site/src/components/*.tsx` (executed): the hero's h1, the h2s under `.head`, One commit's h2, the final call's h2, and the principles' h3 under `.plist-h`, which the snippet leaves out; principle 1's quotation is a blockquote and no heading. 4992e52 writes the snippet's rule in site/src/styles/site.css with `.plist-h h3` added, and adds the end-to-end case `every two-tone heading on <path> balances its lines`, which reads the computed `text-wrap-style` of every `:is(h1, h2, h3):has(> .soft)` (site/e2e/site.spec.ts, which this block's `location:` names). I saw the case red before the rule, listing nine heading ids on each page (executed: `pnpm --dir site exec playwright test -g "balances its lines"`, output in `fix-8/e2e-red-balance.txt`), then green. `agentic mutate site/src/styles/site.css` with two mutants, `text-wrap: wrap` and the rule without `.plist-h h3`, turned both red (executed). After the last fix commit `grep -n 'text-wrap' site/src/styles/site.css` prints the rule's one line (executed). On the build of a2b2aa5, at 320px, 390px, 480px, 1000px and 1280px, no English two-tone heading ends on one word, and the Korean headings end on a verb or a verb phrase such as *완주합니다.* (executed: `test_tmp_fix8_shots.mjs`, the words of each heading's last line). cc59aee closes gaps.md's *Not done* item that stood at :58, naming this finding. Scope item 9 lists no such case; I added it under contract rule 14, and the hand-back names the departure.
```

### 5. `gaps.md` gives the Korean headline five lines at 320px and four at 390px, where the page draws four and three

```iadd
severity: should
location: `agentory/threads/1795856365-the-site-introduces-iadd/gaps.md:48`
evidence: executed `node test_tmp_round8_heads.mjs` (*Probes*); read the fix pass's screenshot `fix-7/shots/hero-320-ko.png` and this round's `round-8/shots/hero-ko-320.png` and `hero-ko-390.png`; executed `git diff --stat 70fbc12 eb48cc9 -- site`, which printed nothing; executed `git grep -n -F 'the Korean one to five and four' eb48cc9 -- .`
regression: round-7
```

Why it matters: the open row on the rewritten copy says *the English headline runs to five lines at 320px and four at 390px, and the Korean one to five and four* (`gaps.md:48`). No commit after `70fbc12` changes `site/`, so the build the row names is the target's. The Korean headline takes four lines at 320px (*이슈를 맡기면, / 서로 독립된 AI가 / PR까지 / 완주합니다.*) and three at 390px (executed). The fix pass's own screenshot at 320px shows the same four lines (read). The English counts hold. The inspector and the owner read this row to decide whether the page fits a phone. `git grep` on the phrase prints `gaps.md:48` alone. Where finding 2's fix lands, the English counts change too, and the pass restates the row from its own measurement.

```markdown
gaps.md:48: "and the Korean one to five and four" becomes "and the Korean one to four and three".
```

```iadd
verdict: fixed cc59aee
answer: Finding 2's fix changed the English counts, so I restated the row from my own measurement and not from the snippet, as this finding asks. cc59aee rewrites the row in place on the build of a2b2aa5, at 320px, 390px, 480px, 1000px and 1280px: the English headline takes four lines at 320px and four at 390px, the Korean four and three, and no element ends past the right edge on `/` or `/ko/` (executed: `test_tmp_fix8_shots.mjs` against `astro preview --port 4417 --ignore-lock`, its output `fix-8/shots3.json`). The same commit closes the row on round 7's copy, naming this round, and adds this pass's rows; 14a38dc names 871b493 as the pass's last commit that changes `site/`. After the last fix commit `git grep -n -F 'the Korean one to five and four' HEAD -- .` prints nothing (executed). The same pass built *Your part* (frame/design.md Scope item 4, *Data & interfaces*, the FAQ row of *Removes*; frame/plan.md *Judgments of the run*, the row on the person's part), which no finding names: at a2b2aa5 `page.ts#asksPart`, `ui.ts` `yourPart` in both languages, `YourPart.astro`, `Home.astro` placing it after Why and listing it between `why` and `commit`, the FAQ's shortened answer linking `#your-part`, site/README.md's row on own copy, and changelog.md. I saw the new unit case red (`asksPart is not a function`) and the new end-to-end case red (`Expected: "your-part"`, `Received: "commit"`) before the build, then green (executed). `agentic mutate` turned every mutant red: page.ts reading the reasons' heading; Home.astro with the section after One commit and with its navigation entry dropped; Faq.astro linking `#why`; YourPart.astro drawing each part's title as its text, the section without `class="section"`, the link to `#why`, and the closing line without its text (executed). A probe copy of dist with `id="your-part"` renamed made `linkinator` exit 1 naming `#your-part` (executed). The seventh navigation label broke the English labels mid-word from 901px to about 1040px, so at 1080px and below the links draw closer and the repository's link gives way, with a case at 901px, 1000px and 1080px seen red without those rules (executed). The narrow set at 871b493 passed (executed): `pnpm --dir site exec vitest run` 119 passed, the 115 and four new; `pnpm --dir site run build && pnpm --dir site run linkcheck` scanned 106 links; `pnpm --dir site exec playwright test` 64 passed, the 54 and ten new. Before each commit that changed `.ts` files, `tsc --noEmit -p tsconfig.json` exited 0 (executed). `astro check` and the broad command are the orchestrator's, and gaps.md *Not verified* holds them open at 871b493.
```

## Confirmations

```iadd
confirms: round-7#1
```
What holds: the *How IADD differs* heading reads *An AI has the last word. Just not the one that wrote the code.* (`ui.ts:710`) and *최종 판정도 AI가 합니다. 단, 코드를 쓴 그 AI는 아닙니다.* (`ui.ts:1155`) (read). The English first tone shares no content word with §3's cell *The final verdict* (`spec/iadd.md:49`). The Korean shares 판정 alone with *마지막 판정* (`spec/iadd.ko.md:49`), under the floor of two (read). The finding's evidence grep, run again at `eb48cc9`, prints `copy.md:201`, `copy.md:241` and `ui.ts:753` (executed). `copy.md:201` and `:241` hold the deck's column of the text as it stood. `ui.ts:753` is the FAQ question round 7 found standing by three differences. The round's probe no longer prints either heading (executed). `gaps.md:33` ends with the sentence the record asked for, naming `bf4d9a0`, which changes `ui.ts` alone (read; executed `git show --stat bf4d9a0`). The fix pass took the deck's Korean wording over the record's snippet, and the deck's English second tone. Both pass the test, and the row on round 7's finding 1 (`frame/plan.md:170`) names that wording.

What matched: the removal *Removes* asks for, in its last row (read). `tones.line`, `LinePart.claim`, the two components' drawing of the split, the three cases that split or reworded the claim, and the rule that raised the claim's first letter are gone at the target. `git grep -n -e 'tones\.line' -e 'claim' eb48cc9 -- site` prints `lineOf`'s own `claim`, which the pill's `name` still comes from, and its cases (executed). `site/README.md:44` and `:56` follow. `spec.test.ts` passed, 104 cases (executed). The line case now pins the paragraph, the lead and the name. Why's two-tone cases stand at `spec.test.ts:544-567`.

What matched: the new end-to-end case `the hero and the final call to action on <path> draw the own headline in its two tones` passed on both pages (executed). Its red run is in the fix pass's scratch: *Expected "Hand it over. Independent AI sessions take it to the PR."*, *Received "no AI approves its own work."*, and the Korean twin (read: `fix-7/e2e-red.txt`). Both mutants failed it at `e2e/site.spec.ts:294` (read: `fix-7/mutate-hero.txt`, `fix-7/mutate-final.txt`). No other case pins the headline since the three `spec.test.ts` cases went, so the case covers what its group does not.

What matched: the fix pass's claim that seven deck lines are near copies by the test, and its own lines in their place (read against `spec/iadd.md` and `spec/iadd.ko.md`). *Issue in. PR out.*, *Two products put it to work.*, *도구가 아니라 방법입니다.*, *IADD 위에서 이미 돌아가는 제품 두 가지*, *그 밖의 선택은 모두 제품에 달려 있습니다.* and *Does "independent" mean no one is watching?* each stand by the test (`ui.ts:384`, `:729`, `:1174`, `:826`, `:1163`, `:741`). Over every own sentence the probe printed 32 candidates, all labels the test does not reach but one (executed). The one is the Korean card's *머지는 사람이 합니다.* (`ui.ts:801`), whose shared words 머지 and 사람 stand in the other order from *사람은 그것을 보고 머지합니다.* It stands, as the close block says. The same words close the Korean lede (`ui.ts:791`) and stand the same way. The probe guesses content words from a stop list, so it is a sample. Finding 1's line is the one the reading adds, on the Korean names and not on the test.

What matched, the copy as copy (read, and seen at 320px, 390px and 1280px). The page now leads with what the reader gets, as the owner asked. The headings land: *An AI has the last word. Just not the one that wrote the code.*, *Seven things no IADD workflow gets to skip.*, *Cleared at one commit. Push code past it, and the verdict lapses.* and *Undoing a wrong call is cheaper than waiting for the right one.* each say one thing the specification holds, in a line a first-time reader keeps. The lede says once what the reader answers, who does the rest and where it ends. The claims hold against the specification, with finding 2's word the one exception. The Korean object reads as Korean is written: *틀리면 되돌리면 됩니다. 기다리는 쪽이 더 비쌉니다.*, *IADD라고 부르려면 이 일곱 가지는 지켜야 합니다.* and *에이전트는 여기까지입니다. 이 버튼은 사람이 누릅니다.* read as native lines, not as translations. *명세 전문은 GitHub에 열려 있습니다* (`ui.ts:827`) is the line nearest a calque of *open on GitHub*. *누구에게나 열려 있다* is ordinary Korean, so it stands. Finding 1 is the Korean line that fails the frame's names. Neither page ends an element past the right edge at 320px, 390px or 1280px (executed). Findings 2 and 4 answer the line breaks.

What matched: the records against the target (read whole). `changelog.md:1` says the headline is in the site's own words and that the closing call repeats it. Scope items 4 and 5 and the rows on `copy.md` and on round 7's finding 1 (`frame/plan.md:170`, `:171`) agree with `ui.ts`, except for the sentences finding 2 names. `frame/questions.md:17` points at `copy.md` and the headline rows. The `gaps.md` diff replaces one row in place, adds four rows and one *Not done* item, and removes none (read: `git diff b4abff2..eb48cc9 -- gaps.md`). `gaps.md:45` and `:46` hold `astro check` and the broad command at `70fbc12` for the orchestrator. `70fbc12` is the last commit of the pass to change `site/` (executed: `git diff --stat 70fbc12 eb48cc9 -- site` printed nothing). `gaps.md:47` is the row this round answers. By the test no line the pass changed is a near copy. Finding 2 is the one claim that departs from the specification, and finding 1 the one Korean line that departs from the frame. The pass closes the row naming this round. `pr.md` is unchanged, and its five quotes still stand at their coordinates (read). `inspection.md` and `trail/gate.md` still stand at the commits round 5 named, and the inspector and the broad run rewrite them.

What matched: the owner's rules over the range (executed). No commit touches `spec/`. No line the range adds under `site/` writes *AIs* or 당신 (`git diff b4abff2..eb48cc9 -U0 -- site`). The added lines that write *AIs* are `frame/plan.md:71`, quoting §1's sentence, and round 7's record. No added line names a product, a company's product or a site as a reference for the look.

## Not judged

| What | Location | Who answers |
|---|---|---|
| The unit suite whole, the end-to-end suite, the link check, `astro check` and the broad command at `eb48cc9`. The orchestrator reports vitest 115 passed at `eb48cc9`, and the fix pass reports 54 end-to-end cases and 106 links at `767ff09` (read, not run here). This round ran single modules and single cases, so the suite stays `unverified` | `agentory/config.json` `Broad gate`; `gaps.md:45`, `gaps.md:46` | the orchestrator, in the broad run |
| `b51af2d` and `fb0ecff`, which follow the target and fold *Your part* into the frame and `copy.md` | `frame/design.md`, `frame/plan.md`, `frame/questions.md`, `copy.md` at `fb0ecff` | the next round |
| Which wording finding 2 takes: the snippet, *Hand over the issue.* at the cost of a line, or *Independent* kept with *of one another* said | `copy.md:5`, `frame/plan.md:71`, `frame/plan.md:171` | the orchestrator, through the framer |
| The headings with `text-wrap: balance` in a browser other than Chrome | `site/src/styles/site.css` | the owner, on the deployed page after the merge |
| The first run of `.github/workflows/site.yml` | `gaps.md` *Not verified* | the orchestrator, from the pull request's run |
| The Cloudflare Pages build and the deployment at `iadd.akmaios.com` | `frame/questions.md` Q1 | the owner, from the first Pages build log |

## Probes

| Command | Result |
|---|---|
| `pnpm --dir site install --frozen-lockfile`, then `pnpm --dir site run build`, in the clone at `eb48cc9` | both exit 0 |
| `pnpm --dir site exec node round-8/test_tmp_round8_dump.mjs <clone>`, then `python3 -I round-8/test_tmp_round8_near.py <clone> strings.jsonl`, written again from round 7's *Probes* rows, at `eb48cc9` | exit 0; 1098 own sentences against 522 specification sentences; 32 candidates. Neither *How IADD differs* heading. Of the sentences the test reaches, the Korean card's *머지는 사람이 합니다.*, whose shared words stand in the other order; the rest are labels |
| `pnpm --dir site exec vitest run test/no-copied-sentence.test.ts`, then `test/spec.test.ts`, at `eb48cc9` | exit 0; 7 passed; exit 0; 104 passed |
| `pnpm --dir site exec playwright test -g "own headline"` at `eb48cc9` | exit 0; 2 passed |
| `node test_tmp_round8_shots.mjs 4398 <shots>` against `astro preview --port 4398 --ignore-lock` of the clone, at 320px, 390px and 1280px | exit 0; no horizontal overflow on `/` or `/ko/`; screenshots of the hero and the final call. Its line counts, taken from a range's rectangles, count a block span's box as a line and are replaced by the next row's |
| `node test_tmp_round8_heads.mjs 4398 <shots>`, each heading's height over its line height at 320px and 390px | exit 0. `/` at 320px: hero 5, how 3, products 3, final 4; at 390px: hero 4, products 3. `/ko/` at 320px: hero 4, how 5; at 390px: hero 3, how 4. Computed `text-wrap` is `wrap`. The screenshots show *PR.* alone on the English hero's last line at 320px and *work.* alone on the English products heading at 390px |
| In the clone, with findings 1, 3 and 4's snippets and the headline *Hand over the issue. / Separate AI sessions take it to a PR.*: build, then `node test_tmp_round8_fixed.mjs 4398 <shots>` | exit 0; no overflow; the English hero takes 5 lines at 320px, 390px and 1280px; the Korean *How it works* heading 4 at each; no English two-tone heading ends with one word |
| The same with finding 2's snippet in place of that headline: build, then `node test_tmp_round8_fixed2.mjs 4398 <shots2>` | exit 0; no overflow; the English hero and final call take 4 lines at 320px, 390px and 1280px, the last *it to a PR.*; the products heading ends *put it to work.* at 390px |
| With those edits: `pnpm --dir site exec vitest run test/no-copied-sentence.test.ts`; `pnpm --dir site exec playwright test -g "right edge\|own headline"`; the dump and the near-copy probe again, over the edited tree | exit 0, 7 passed; exit 0, 8 passed; 32 candidates, the same rows as at `eb48cc9` (`diff` printed nothing). The edits were then taken out with `git checkout --` in the clone, which `git status --short` shows clean |
