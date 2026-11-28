# Review round 2: 1795856365-the-site-introduces-iadd

```iadd
target: 69b3d9b, fixes cdf7c51..69b3d9b
```

This is a verifying round over the fix pass of round 1. The code under review is `git diff cdf7c51..69b3d9b`: the fix commits `a231e40`, `b4938c7`, `9820222`, `928f5cd` and `b4e4848`, the memo commit `32962e3`, round 1's record with its close blocks (`eda6e1b`), and the orchestrator's record and frame commits `0dc04e9`, `c9c3559`, `6b54f46` and `69b3d9b`. The range holds no merge (`git log --merges cdf7c51..69b3d9b` printed nothing). The round ran in a `git clone --no-local` of the branch under the round's scratch directory, `round-2/clone`, checked out at `69b3d9b`. Beside the diff, it read `routing.md`, `frame/design.md`, `frame/plan.md`, `frame/questions.md`, `gaps.md`, `changelog.md` and `pr.md` whole at `69b3d9b`. `Commit and pull request language` is English, so no `pr.<lang>.md` stands.

Carried from round 1 and not re-established: the columns of the diagram's marker and steps in both specification files, which this round checked by reading `spec/iadd.md:19-23` and `spec/iadd.ko.md:19-23` against `frame/design.md:66` and did not probe; and the classification of the new failure paths that stood at `cdf7c51`. Re-run here: the build, the figure the build writes, the table widths of finding 3, and the searches on each finding's `evidence:` line.

## Findings

### 1. The marker the chain scene draws with CSS is read out by assistive technology, in the step's text, in its description and in the figure's name

```iadd
severity: should
location: `site/src/styles/site.css:317-331`, `site/e2e/site.spec.ts:89-101`
evidence: executed `pnpm --dir site run build` and the probe `e2e/test_tmp_round2.spec.ts`, case `probe chain a11y on <path>`, which printed the chain's ARIA snapshot and Chrome's accessibility tree through CDP `Accessibility.getFullAXTree` on `/` and `/ko/`; executed the probe `e2e/test_tmp_round2_alt.spec.ts` against a build whose `site.css:321` read `content: '\25B2' / ''`, which printed the ARIA snapshot again; read `site/src/styles/site.css:317-331`, `site/src/components/Chain.tsx:54-72`
regression: round-1#1
```

Why it matters: the unit is the rule `.chain-step[data-caption-at]::after, .chain-caption::before` at `site/src/styles/site.css:317-331`, which `a231e40` added. Scope item 7 (`frame/design.md:66`) asks that the scene mark the step the caption speaks of and tie the caption to it with `aria-describedby`, and the fix drew that mark as CSS generated content with no alternative text, as round 1's paste-ready fix wrote it, so the defect came from that snippet. Chrome puts generated content into the accessibility tree. On `/` the probe's ARIA snapshot reads `figure "U+25B2the person answers once, here, and may step in at any later point"`, `listitem: routingU+25B2`, and `text: U+25B2the person answers once, ...`. Chrome's tree gives the `routing` list item the description `U+25B2the person answers once, ...`. On `/ko/` it reads `listitem: 라우팅U+25B2` and the figure name and description open with U+25B2 the same way. A screen reader speaks the character's name at each of these places. So a reader who hears the page gets "routing, black up-pointing triangle", and a figure whose name and whose description of `routing` both open with a symbol name. The `aria-describedby` tie already carries the link for that reader, so the glyph adds noise and no meaning. The probe against a build with `content: '\25B2' / ''` printed `figure "the person answers once, here, and may step in at any later point"` and `listitem: routing`, and `라우팅` the same, while the computed `content` still held the glyph for the eye. No case reads the accessible text: the caption case at `site/e2e/site.spec.ts:89-101` reads `toHaveText`, which reads `textContent` and leaves pseudo-elements out, so it stays green either way.

The CSS alternative-text form `content: <string> / <alt>` is not read by older browsers, which drop the whole declaration. So the fix keeps the plain declaration first, and a browser that does not read the second keeps the glyph and speaks it, as it does now. Precondition: none beyond that.

```css
/* site/src/styles/site.css:317-323 */
/* The step the caption speaks of and the caption carry the diagram's own
   marker, so the caption's "here" points where the specification points.
   The marker is drawn for the eye: its alternative text is empty, so the
   step's text, its description and the figure's name carry no glyph, and
   `aria-describedby` ties the caption to the step for a screen reader. */
.chain-step[data-caption-at]::after,
.chain-caption::before {
  content: '\25B2';
  content: '\25B2' / '';
  color: var(--color-accent);
}
```

```ts
// site/e2e/site.spec.ts, at the end of the case `on ${p.path} the chain scene's caption is tied to the step ${p.captionAt} alone`
    // The marker is drawn for the eye, so no accessible text holds it.
    const text = (await caption.textContent()) ?? '';
    await expect(page.getByRole('figure', { name: text, exact: true })).toHaveCount(1);
    expect(await described.ariaSnapshot()).toBe(`- listitem: ${p.captionAt}`);
```

The two assertions were not run as written. What each reads was seen in the probes' ARIA snapshots: the figure's name and the list item's text held U+25B2 at `69b3d9b` and did not with the alternative text. The fix pass shows them red against `69b3d9b`'s `site.css` before it plants them (contract rule 15).

```iadd
verdict: fixed 8c77693
answer: Applied the CSS as the round wrote it, adding a sentence to its comment on the fallback order. The built stylesheet keeps both declarations, `content:"▲";content:"▲" / ""` (read: site/dist/_astro, after `pnpm --dir site run build`). The caption case now holds the round's two assertions and two more of mine. The first is `toHaveAccessibleDescription(text)` on the marked step, the third place the finding names. The second is a pair of `getComputedStyle` reads showing that `::after` on the step and `::before` on the caption still hold the glyph, so a fix that drops the marker cannot pass. Seen red against the CSS as it stood at 69b3d9b, which this pass had not changed until 8c77693 (executed). The case failed on `/` and `/ko/` at the figure-name assertion, `toHaveCount` Expected 1, Received 0. Run alone once in a probe, `test_tmp_r2_alone.spec.ts`, removed afterwards, the other two each failed on their own guard: the snapshot received `- listitem: routing▲` and `- listitem: 라우팅▲`, and the description received the caption opening with `▲`. After the fix the case passes on both pages. agentic mutate on site.css with `sh -c 'pnpm --dir site run build >/dev/null 2>&1 && pnpm --dir site exec playwright test -g "caption is tied" -x'` gave 3 mutants, 3 red: the alternative-text declaration removed; `content: none`; and the alternative text kept for the caption only. Run alone, the third failed on the snapshot line (Received `- listitem: routing▲`) and `content: none` failed on the computed-content line (Received `none`). The narrow set ran at 8c77693 (all executed): `pnpm --dir site exec vitest run` passed 60 tests in 2 files; `pnpm --dir site run build && pnpm --dir site run linkcheck` exited 0 and scanned 100 links; `pnpm --dir site exec playwright test` passed 22 tests. A `tsc --noEmit` over e2e/site.spec.ts exited 0. 3d6479d brings along changelog.md (the mark is for the eye, and the caption is the step's description) and gaps.md. gaps.md gains the broad command at 8c77693, for the orchestrator, and the marker in a browser other than Chrome, for the owner after the merge. The account of the range read ran at 3d6479d, the records commit after the fix commit. The command `agentic range agentory/threads/1795856365-the-site-introduces-iadd --from 69b3d9b --out <scratchpad>/1795856365-the-site-introduces-iadd/fix-2/range.txt` printed `agentic range: 69b3d9bdec910a16a21de122caaafb18df4223ca..3d6479dc85a046b8febaa5412a83753f10d8c0b0` and `wrote: …/fix-2/range.txt, 909 lines`, and I read the file to its last line. The read made no correction. Its record part equals routing.md, the frame files, gaps.md and changelog.md at HEAD (executed: diff -q, exit 0). In the sample, `git grep -n -e '25B2' -e '▲' -e 'marker' -- . ':!agentory/threads/1795856365-the-site-introduces-iadd/trail/rounds' ':!spec'` printed the following, and each stands. Scope item 7, the chain-caption scenario and Data & interfaces in frame/design.md speak of the marker's place and tie, not of how it is drawn. agentory/README.md is about the records root's own marker, an unrelated sense of the word. phase-2.md:30 is history. site/README.md:54, spec.ts, spec.test.ts and e2e/site.spec.ts state where the marker stands, or this rule. gaps.md:21 is the new row. Wordings of the rule that use none of these three spellings were not searched. No frame line is contradicted by HEAD.
```

## Confirmations

```iadd
confirms: round-1#1
```
What holds: the caption is tied to the step the specification's marker stands under. `site/src/lib/spec.ts:119-141` counts the columns with a local `columns` inside the body of `stepsOf`, returns `at`, and throws `<file>: the diagram’s caption marker stands under no step` where a caption stands and its marker is under no step or absent (read). The departure from the paste-ready fix, a local function where the round wrote a module-level one, changes no behaviour, and `skills/implement/fix-pass.md` *A fix that needs a unit the frame does not name waits for the fold* names a helper written into an existing body as no unit. The built `<figure class="chain">` of `site/dist/index.html` carries `data-caption-at="" aria-describedby="chain-caption"` on `routing` alone, and `site/dist/ko/index.html` on `라우팅` alone, with `id="chain-caption"` on the figcaption (executed: the build, then `grep`). The screenshots at 390px show the marker after `routing` and before the caption, while the timer lights `issue` (executed: the probe, case `probe chain a11y on <path>`). The cases at `site/test/spec.test.ts:288-306` fail without their guards: with a Hangul character counted as one column, the fixture of the steps `가나`, `다` and `라` puts column 8 past the span of `다` and throws, and with an arrow counted as three columns, column 12 falls under the second arrow and throws (read). `pnpm --dir site exec vitest run test/spec.test.ts` passed 55 cases (executed). Finding 1 above stands on the CSS the same fix added, and does not undo this close.

```iadd
confirms: round-1#2
```
What holds: the concept band fails the build where either of its two picks keeps no node. `site/src/content/bands.ts:167-190` wraps the intro and the text after the diagram in a local `keeps` that throws `<file>: the band "concept" keeps no node of the section "<heading>"`, and `ConceptBand.astro:16` calls `concept(lang, band)`, so the default `spec` is the language's own file and the build carries the guard where Cloudflare Pages runs it (read). The departure from the paste-ready `conceptIn` answers the finding: the guard sits in the body the build calls, an altered copy reaches it through the optional third parameter as `shownIn` takes one, and `69b3d9b` writes `concept(lang, band, spec?)` into `frame/design.md:111`. `concept` now builds `section` and `parts` as `shownIn` builds its section (`bands.ts:146`), and `spec.test.ts:69-70` asserts both equal `section(lang, heading)` (read). The fixtures at `spec.test.ts:159-168` each leave one pick empty, so removing either `keeps` leaves its `toThrow` with nothing thrown (read). `gaps.md:24` is closed in place with the word `closed` and what closed it, and no row of `gaps.md` left the file (read: `git diff cdf7c51..69b3d9b -- gaps.md`).

```iadd
confirms: round-1#3
```
What holds: the tables stack below 480px and keep their columns from 480px. The probe measured, on `/`, `block` at 390 and 479px and `table` at 480px, where the English *How IADD differs* table has columns 73, 105, 140 and 130px and stands 737px tall; on `/ko/`, `table` at 480px with columns 80, 85, 150 and 133px and 610px tall (executed: the probe, cases `probe tables on <path> at <width>`). These are the numbers the close block states. `site/e2e/site.spec.ts:50-64` pins the breakpoint at both sides, 479px as `block` and 480px as `table` (read). `frame/questions.md:22` Q3 now names 480px, and `changelog.md:1`, `gaps.md:14` and `site.css:231-235` agree with it (read).

```iadd
confirms: round-1#4
```
What holds: the records no longer say the link check reaches every page, and the row *No broken link* states the direction the anchor case proves. `frame/design.md:72`, `frame/design.md:100`, `frame/plan.md:32` and `changelog.md:2` say the pages the home pages link to (read). The finding's searches, run again at `69b3d9b`: `git grep -n -i -F 'every page' 69b3d9b -- agentory/threads/ site/` printed those lines, `frame/plan.md:105`, which quotes the finding, `trail/phases/phase-1.md:34` and `site/src/layouts/Base.astro:2`, both unrelated, and lines of round 1's record; `git grep -n -F 'anchor the specification' 69b3d9b -- agentory/threads/ site/` printed `frame/plan.md:105` and lines of round 1's record (executed).

```iadd
confirms: round-1#5
```
What holds: `site/README.md:33` no longer states that Pages clones the whole repository, and says that `../spec/` is there only where Pages has checked out the whole repository (read). `frame/design.md:73` leaves the question to Q1 (read). `git grep -n -F 'Pages clones' 69b3d9b -- .` printed `frame/plan.md:105` and lines of round 1's record (executed). The second half of the finding, `trail/phases/phase-1.md:40`, is answered in the close block without rewriting the phase record, and that holds. The line states what phase 1's read corrected at `2b60c64`, a named commit, so contract rule 19 keeps it as a claim about that commit. `skills/implement/fix-pass.md` *The close blocks, last* has a fix pass write no phase record. The close block of finding 5, which the inspector reads in the same trail, says the claim did not hold at `2b60c64` and that the sentence left at `b4e4848`.

```iadd
confirms: round-1#6
```
What holds: Scope item 13 (`frame/design.md:75`) names the `site/` line by its section, *Repository layout* and *저장소 구조*. `README.md:28` and `README.ko.md:28` stand under `README.md:25` and `README.ko.md:25`, those headings, and each says the site is built from `spec/` and links `site/README.md` (executed: `grep -n -E '^#|site/' README.md README.ko.md`). The search of the row *The root READMEs no longer wait for the site* exited 1 at `69b3d9b` (executed). `git grep -n -F '.md:26' 69b3d9b -- agentory/threads/` printed `frame/design.md:19` and `frame/design.md:45`, which stand in *Grounding* dated to `73742f8`, and lines of round 1's record (executed).

```iadd
confirms: round-1#7
```
What holds: `site/README.md:3` and `changelog.md:1` say the site holds no copy of the specification's sentences and name the headings (read). `git grep -n -i -e 'no copy of the specification' -e 'holds no copy' 69b3d9b -- .` printed those two lines and lines of round 1's record (executed). The round also searched the site's sources for the diagram's words (`git grep -n -e "'routing'" -e "'라우팅'" -e "'issue'" -e "'이슈'" 69b3d9b -- site`, executed). The tests hold four step names as single words, `site/test/spec.test.ts:333-337` and `site/e2e/site.spec.ts:7-8`, of which `issue` and `이슈` stood at `cdf7c51`. A single word of a step name is no sentence and no passage of the specification's text, so the README's sentence still holds for a reader who greps a heading or a sentence. The search is a sample.

What matched: the owner's rule that no file the work writes names another product, company's product or site as a reference for the site's look stands at `routing.md:29`, which `c9c3559` wrote, and that answers the first row of round 1's *Not judged*. The added lines of `git diff cdf7c51..69b3d9b` were searched for product, company and site names (`git diff cdf7c51..69b3d9b -U0 | grep '^+' | grep -i -E` over the names issue #3 *Decided* and round 1's search name, and over `reference`, `landing` and `look`, executed). The fixes' code names none. The record lines the search printed, among them `frame/design.md:54`, `frame/design.md:73` and `changelog.md:2`, name Cloudflare Pages or Google Chrome as tools the work runs on, and none as a reference for the look. The one added line that holds such names is the search pattern in round 1's *Confirmations* (`trail/rounds/round-1.md:330`). That line uses them as search terms in a check of this rule, and it states that the frame names no product, company or site. It names none as a reference for the look, so the rule holds for it by its words. This record names none either.

What matched: Data & interfaces (`frame/design.md:111`) names `stepsOf` returning `{ steps, caption?, at? }` and `concept(lang, band, spec?)`, and the code has both (`spec.ts:103-141`, `bands.ts:167`, read). Scope item 7's columns, 12 inside the span 8 to 17 of `routing` and 10 inside the span 7 to 15 of `라우팅`, agree with `spec/iadd.md:21-22` and `spec/iadd.ko.md:21-22` counted with a Hangul syllable as two columns, and the real-file assertions at `spec.test.ts:336-337` hold them (read; the suite above, executed).

What matched: the records against each other. Q3's 480px stands the same in `frame/questions.md:22`, `changelog.md:1`, `gaps.md:14` and `site.css:231-235`, and `git grep -n -e '390' -e '375' -e '480' 69b3d9b -- . ':!site/pnpm-lock.yaml' ':!agentory/threads/1795856365-the-site-introduces-iadd/trail/rounds'` printed no statement of 375px as the breakpoint outside `gaps.md:14`, the closed row's question as asked, and `trail/phases/phase-2.md:11`, history (executed). The row *Phone width* (`frame/design.md:98`) and the chosen row of `frame/plan.md:38` name the widths 320 and 390px. The suite still runs both, and neither sentence says it runs no other, so the target does not contradict them. The fix pass named the row to the orchestrator, and `69b3d9b` folded Scope item 9 alone. `pr.md` quotes four sentences, and each stands at its coordinate at `69b3d9b` (read).

The new tests were read against their groups in `site/test/spec.test.ts` and `site/e2e/site.spec.ts`. The test files declare no `TARGET`, and the repository names no duplicate check. The marker cases, the concept band's two empty picks, the caption case and the table-display cases each hold a fact Scope item 4, Scope item 7 or Q3 states and no earlier case holds. The width case at 480px holds a different fact from the table-display case at 480px: that nothing overflows with the table unstacked. `changelog.md:1` reads "below 480px, the width of phones held upright", where the apposition can be read as giving phones held upright a width of 480px; `site.css:231` says "which covers phones held upright". That clause reads less well than the CSS comment, and states nothing a reader acts on wrongly, so it is no finding.

The new failure path the fix diff introduces is the throw at `spec.ts:140`, classified against Scope item 7 as intended. The concept band's throw at `bands.ts:170` is the throw Scope item 4 states. Neither is a regression.

## Not judged

| What | Location | Who answers |
|---|---|---|
| The suite, the typecheck (`astro check`) over the fix pass's files, `ConceptBand.astro` among them, and the broad command at `69b3d9b`. This round ran `test/spec.test.ts`, the build and its two probe files, never the suite, which stays `unverified` | `agentory/config.json` `Broad gate`; `gaps.md:18-19` | the orchestrator, in the broad run |
| The first run of `.github/workflows/site.yml` | `.github/workflows/site.yml` | the orchestrator, from the pull request's run |
| The Cloudflare Pages build and the deployment at `iadd.akmaios.com` (`frame/questions.md` Q1) | `site/README.md:23-35` | the owner, from the first Pages build log |

Finding 1 is open, so a fix pass and the round that reads it come before the broad run and the inspector.

## Probes

| Command | Result |
|---|---|
| `pnpm --dir site install --frozen-lockfile` in the clone | exit 0 |
| `pnpm --dir site exec vitest run test/spec.test.ts` in the clone | 55 passed in 1 file |
| `pnpm --dir site run build` in the clone, at `69b3d9b` | exit 0; 3 pages built |
| `pnpm --dir site exec playwright test e2e/test_tmp_round2.spec.ts --workers=1`, run once against the build above | 8 passed. On `/` the ARIA snapshot gave `figure "U+25B2the person answers once, ..."`, `listitem: routingU+25B2` and `text: U+25B2the person answers once, ...`; the accessibility tree gave the `routing` list item the description `U+25B2the person answers once, ...`; `/ko/` gave the same with `라우팅`. One element bears `id="chain-caption"` on each page. Tables, as display, height and first-row column widths: on `/`, `block` at 390 and 479px, and at 480px `table` 279px tall with 84, 126, 239px and `table` 737px tall with 73, 105, 140, 130px; on `/ko/`, `block` at 390 and 479px, and at 480px `table` 228px tall with 84, 113, 251px and `table` 610px tall with 80, 85, 150, 133px. Screenshots `chain-en-390.png` and `chain-ko-390.png` stand under the round's scratch directory, in `shots/` |
| `site.css:321` edited in the clone to `content: '\25B2' / ''`, `pnpm --dir site run build`, then `pnpm --dir site exec playwright test e2e/test_tmp_round2_alt.spec.ts --workers=1`, run once; the edit then reverted | build exit 0. The ARIA snapshot gave `figure "the person answers once, here, and may step in at any later point"` and `listitem: routing` on `/`, and the Korean caption and `listitem: 라우팅` on `/ko/`; the computed `::after` content was `"U+25B2" / ""`. Both cases then failed on the probe's own assertion `toHaveAccessibleName` on the list item, which received `""`, because a list item takes no name from its content; that assertion tested nothing of the fix |
| `git log --merges cdf7c51..69b3d9b` | printed nothing |
