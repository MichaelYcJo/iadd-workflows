# Review round 9: 1795856365-the-site-introduces-iadd

```iadd
target: 124f615, fixes eb48cc9..124f615
```

This round verifies the fix pass over round 8 and reviews what the range adds, chiefly *Your part*, the shortened FAQ answer and the navigation change. The scope is the orchestrator's: a finding opens only for a claim the specification does not make or contradicts, broken behaviour, overflow or an accessibility failure, a near copy by *Scope* item 5's test as it stands, a record statement HEAD contradicts, or an item of issue #3 *What it shows* the page fails to carry. This round runs on a different model from the builders.

The round worked in a `git clone --no-local` of the worktree at `124f615`, under `<scratchpad>/1795856365-the-site-introduces-iadd/round-9/clone`. It read `routing.md`, `frame/design.md`, `frame/plan.md`, `frame/questions.md`, `gaps.md`, `changelog.md`, `pr.md` and `copy.md` at the target, and `round-8.md` whole. It read `git diff eb48cc9..124f615` over `site/`.

Carried from earlier rounds and not re-established: the islands, the tokens, the reveal script and the width rules the range does not touch. Re-established here: round 8's five closes, the new section at 320px to 1440px in both languages, the navigation at 1000px to 1440px, the computed `text-wrap` of every heading, the unit suite, and the records against the target.

The owner's rules hold over the range (executed): `git diff eb48cc9..124f615 -U0 -- site` adds no line that writes *AIs* or 당신, and no commit of the range touches `spec/`. No added line names a product as a reference for the look.

## Findings

No finding opens this round.

## Confirmations

```iadd
confirms: round-8#1
```
What holds: the Korean *How it works* heading reads *이슈를 넣으면, 검수에 합격한 PR이 나옵니다.* in the first tone (`site/src/i18n/ui.ts`, the Korean `how.heading`), the space before the second tone is in the source, and the rendered heading shows both tones (executed: the built `/ko/` page, heading text read at 320px, 390px and 1280px). The inspection's state is 합격 there, as `spec/iadd.ko.md:119` and *Scope* item 5 name it.

```iadd
confirms: round-8#2
```
What holds: the English headline reads *Hand it over. Separate AI sessions take it to a PR.* in the hero and the final call, and the Korean keeps *서로 독립된 AI가* (read, `ui.ts`; the built `/` page lists it twice, executed). The added lines contain no *independent* in own copy. *Separate* is the word `spec/iadd.md:15` defines an independent AI by, so the headline does not read as an AI acting on its own (`spec/iadd.md:13`). `changelog.md`, `copy.md:5` and `frame/plan.md` say *separate AI sessions*, and `git grep -n -F 'Independent AI sessions take' 124f615 -- .` prints `round-7.md`, `round-8.md` and a deck row's old column in `copy.md`, which record what stood and stay.

```iadd
confirms: round-8#3
```
What holds: the first station's line ends *One sitting, and the work is under way.* (read, `ui.ts`). `git grep -n -F 'the work is off' 124f615 -- .` prints the deck's row `copy.md:121`, which `copy.md:8` names as overridden, and the round records. `gaps.md` names the departure from the deck.

```iadd
confirms: round-8#4
```
What holds: the five heading selectors carry `text-wrap: balance` (read, `site/src/styles/site.css`), and the computed value is `balance` on every English and Korean two-tone heading of both pages at 320px, 390px and 1280px (executed, *Probes*). No English heading's last line holds one word in any of those. The Korean hero's last line holds *완주합니다.* alone at 320px and 1280px, a whole verb that ends the sentence, as round 8 judged it. The `gaps.md` row on it is closed.

```iadd
confirms: round-8#5
```
What holds: `gaps.md` states four lines at 320px and four at 390px for the English headline and four and three for the Korean one. The probe's line counts for the hero headline are four at 320px, 390px and 1280px in English and four, three and four in Korean, so the row's counts hold (executed, *Probes*).

What matched: *Your part* against the specification. §2's sub-section says the AI is handed the work it does better and the person's work changes rather than shrinks, that what the person gives sets the quality of every judgment (the issue, the answers at the outset, the source documents with the policy and the rules), and that writing better guidance and reading the records and the inspection well enough to decide a merge grow with what the developer learns (`spec/iadd.md:37-39`, `spec/iadd.ko.md:37-39`) (read). The section's four parts, its closing line on growth, and the FAQ's *The merge, which no session makes for you* each state one of those, and none states more. The merge is the person's by invariant 7. The section nowhere says an AI acts on its own. The unit suite passed, 119 cases, including `no-copied-sentence.test.ts` over the new strings and the new `Your part` case in `spec.test.ts` (executed). The Korean strings read as Korean is written: *일을 맡긴다고 사람의 몫이 줄지는 않습니다*, *한자리에서 답합니다* and *머지가 남습니다. 어떤 세션도 대신해 주지 않습니다.* use no wrong term and no ungrammatical form (read).

What matched: issue #3 *What it shows*. The item *what IADD asks of the person* is carried by the new section, a full section after *Why*, in the navigation, linking §2's sub-section in the file of the page's language (read `YourPart.astro`; executed, the anchor test in `spec.test.ts`). The other items of the list stand as earlier rounds read them, and the range removes none of their components.

What matched, the layout and accessibility of the range (executed, *Probes*). At 320px, 390px, 600px, 800px, 900px, 1000px, 1081px, 1100px, 1200px, 1280px and 1440px on `/` and `/ko/` the document's scroll width equals its client width, and no element of *Your part* ends past the right edge. The four parts stand in one column up to 560px, two columns from 561px to 900px and four from 901px; no part's text overflows its box. The navigation's seven links keep to one line each (height 18px) from 1000px to 1440px in both languages. At 1000px the repository link is hidden and the language switch and the button end inside the header. *Your part* is an `ol` of `li`, each with an `h3` under the section's `h2`, its numbers hidden from screen readers, and the FAQ's link is plain text in the answer with the focus outline the page gives every link. The amber of the numbers and of the closing line's lead is the page's amber on its dark background, a pair the token test already holds.

What matched: the records against the target (read whole). `changelog.md` says the navigation drops its link to the repository at 1080px and below, which `site.css` does; `frame/design.md` Scope items 4 and 5 and the FAQ row agree with `YourPart.astro`, `Faq.astro` and `ui.ts`; `gaps.md` names `871b493` as the last commit of the pass to change `site/`; and `site/README.md` lists *Your part's heading and body* among the words the site writes itself. `git grep -n -F -e 'Your part moves there' -e 'the Korean one to five and four' 124f615 -- .` prints the deck's old column `copy.md:243` and the round records, which stand as the history they are.

## Not judged

| What | Location | Who answers |
|---|---|---|
| The unit suite is the one narrow run executed here: 119 passed. The end-to-end suite, the link check, `astro check` and the broad command at `124f615` were not run by this round. The fix pass reports 64 end-to-end cases and 106 links at `871b493` (read, not run here), so those stay `unverified` | `agentory/config.json` `Broad gate`; `gaps.md` | the orchestrator, in the broad run |
| A preference, not a finding: the Korean hero's last line holds the single word *완주합니다.* at 320px and 1280px | `site/src/i18n/ui.ts`, Korean `headline` | the owner, on the deployed page after the merge |
| Whether the section reads at the weight of the other main sections to the eye, and the page in a browser other than Chrome | `site/src/components/YourPart.astro`, `site/src/styles/site.css` | the owner, on the deployed page after the merge |
| The first run of `.github/workflows/site.yml`, and the Cloudflare Pages build and the deployment at `iadd.akmaios.com` | `gaps.md` *Not verified*; `frame/questions.md` Q1 | the orchestrator, from the pull request's run; the owner, from the first Pages build log |
| Four `astro preview` processes this round started on ports 4510, 4511 and 4512 (PIDs 2159, 91872, 94421 and 98215, found with `lsof`) remain, because the permission classifier refused the kill; they serve the clone under this round's scratch directory. The server on port 4513 was stopped | the clone's `site/` | the orchestrator, who may stop them |

## Probes

| Command | Result |
|---|---|
| `pnpm --dir site install --frozen-lockfile`, then `pnpm --dir site exec astro build`, in the clone at `124f615` | both exit 0 |
| `pnpm --dir site exec vitest run`, in the worktree at `124f615` | exit 0; 3 files, 119 passed |
| `node test_tmp_round9.mjs` against `astro preview --port 4510 --host 127.0.0.1 --ignore-lock` of the clone, at the eleven widths above on `/` and `/ko/` | exit 0; no horizontal overflow at any width; no element of *Your part* past the right edge; four parts in a column, two columns and four columns at the breakpoints; navigation links one line each from 1000px; the gh link hidden at 1000px, shown at 1081px and above |
| `node test_tmp_round9b.mjs` against `astro preview --port 4513 --host 127.0.0.1 --ignore-lock`, each `h1` and `h2`'s computed `text-wrap` and words per line at 320px, 390px and 1280px | exit 0; `balance` on every two-tone heading, `wrap` on the one-word headings of the footer and the FAQ; no English heading ends with one word |
