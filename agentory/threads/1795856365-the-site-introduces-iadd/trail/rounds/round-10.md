# Review round 10: 1795856365-the-site-introduces-iadd

```iadd
target: 1618682, fixes f01b4f1..1618682
```

This round reviews the range `f01b4f1..1618682`: the frame's fold of the hero's name at `53c8ee4`, the records restated at `6e3e010` and `24cbe7e`, and the build in `5a8bdd8` and `1618682`. The scope is the orchestrator's: a finding opens only for a claim the specification does not make or contradicts (*independent* must not read as an AI acting on its own), broken behaviour, overflow or an accessibility failure, a near copy by *Scope* item 5's test as it stands, a record statement HEAD contradicts, or an item of issue #3 *What it shows* the page fails to carry. Wording the round would merely prefer goes to `## Not judged`.

The round worked in a `git clone --no-local` of the worktree at `1618682`, under `<scratchpad>/1795856365-the-site-introduces-iadd/round-10/clone`. It read `git diff f01b4f1..1618682` over `site/` and over the work item's records, `changelog.md`, `gaps.md`, `frame/plan.md`, `frame/design.md` and `pr.md` at the target, and `round-9.md` whole.

Carried from earlier rounds and not re-established: the islands, the tokens, the reveal script, *Your part*'s text and the width rules the range does not touch; round 9's reading of *Your part* against the specification and of issue #3 *What it shows*. Re-established here: the new hero heading, the new lede in both languages, the final call's heading, the section order and the navigation, and the records against the target.

The owner's rules hold over the range (executed): `git diff f01b4f1..1618682 -U0 -- site spec` adds no line that writes *AIs* or 당신, and the range touches nothing under `spec/`. No added line names a product as a reference for the look.

## Findings

No finding opens this round.

## Confirmations

What matched: the claims of the new lede against the specification (read, `spec/iadd.md:11`, `:56`, `:47`). English: *You answer what only you can, once, at the start* states the batch at the outset; *Every stage, from framing to inspection, is checked by someone who didn't do it* states that each judgment is made by an independent AI on work it did not do, with the frame and the inspection named there; *nothing stalls on a question* is invariant 1's *No decision stops the work*; *The merge is yours* is the person's merge. The opening *Hand it over. Separate AI sessions take it to a PR.* uses *separate*, the word the specification defines independence by, and the lede nowhere says an AI acts on its own: the stages are checked by someone else, and the merge stays with the person. Korean: *처음에 한 번, 사람만 답할 수 있는 질문에 답하면 됩니다*, *설계부터 검수까지 모든 단계는 그 일을 하지 않은 쪽이 확인하고*, *질문 때문에 작업이 멈추지 않습니다* and *머지는 사람의 몫입니다* make the same four statements and no other. The Korean keeps *서로 독립된 AI가* in the opening, as the owner's pick has it. No line states anything the specification contradicts.

What matched: *Scope* item 5's test over the new lede (read and executed). The unit suite, including `no-copied-sentence.test.ts` over every own string, passes at the target. By the test's second limb, a clause of five words or more repeated unchanged: no clause of the five lede sentences, in either language, repeats a clause of that length from the specification (`grep -n -F` over `spec/iadd.md` and `spec/iadd.ko.md` for *only a person can answer*, *work it did not do*, *사람만 답할 수 있는*, *하지 않은* and *머지는*). By its first limb, a sentence kept in clause order with at most two content words differing: the specification asks in one batch what only a person can answer, and the lede has the person answering once; the specification's sentence on judgments made on work not done by the judge is restructured into *checked by someone who didn't do it*; the Korean *단계마다, 그 단계의 작업을 하지 않은 AI* is a table cell and no sentence, and the lede's *설계부터 검수까지 모든 단계는 그 일을 하지 않은 쪽이 확인하고* differs from it in subject, scope and verb. No line is a near copy. This closes the `gaps.md` row that asks the next round to judge it.

What matched: the hero's `h1` (executed, *Probes*). There is one `h1` on `/` and on `/ko/`. On `/ko/` it carries `lang="en"` and on `/` no `lang` attribute, so the page's language stands there. Its text content reads *Independent AI-Driven Development* with its spaces and hyphen, because the tone spans are inline and add no space, so assistive technology reads it as one name. The title is read from the specification's file of the page's language, and its initials spell the acronym or the build fails (`site/src/lib/spec.ts#titleOf`, with the four failure cases pinned in `spec.test.ts`). The initials compute to `rgb(239, 239, 241)` and the rest to `rgb(141, 141, 151)`, the page's `--color-text` and `--color-dim`, a pair the token test holds at 4.5:1 on the hero's background; at the heading's size and weight 700 the large-text threshold of 3:1 holds a fortiori. The heading is the largest and boldest text of the page (font-size 46px at 320px, 90px at 1440px).

What matched: the layout of the range (executed, *Probes*). At 320px, 390px, 600px, 900px, 1280px and 1440px on `/` and `/ko/` the document's scroll width equals its client width, the `h1` ends inside the viewport and its own scroll width does not exceed its client width. The heading takes three lines at 320px, 390px, 1280px and 1440px and two at 600px and 900px, none ending on a fragment of a word: the hyphen and the spaces are the break points and `text-wrap: balance` stands on the `h1`.

What matched: the section order and the final call (executed). The sections of both pages read `top, how, your-part, why, commit, differs, invariants, products, faq` in the document, which is the order *Your part* above *Why* and the navigation's links follow (read, `Home.astro`). The final call's `h2` reads *Hand it over. Separate AI sessions take it to a PR.* on `/` and *이슈를 맡기면, 서로 독립된 AI가 PR까지 완주합니다.* on `/ko/`, the outcome line, and the same line opens the hero's lede as plain text. The line under the buttons reads *Runs today in* and *지금 ... 에서 쓸 수 있습니다*, and names the products only (read, the built pages).

What matched: issue #3 *What it shows* (read). The range removes none of the parts earlier rounds read against the list; it moves *Your part* above *Why* and changes the hero's heading and lede. The specification's title reaches the page through `titleOf`, and the §1 line stays read in the pill, the description and the footer.

What matched: the records against the target (read, `grep -rn -E` over `changelog.md`, `gaps.md`, `frame/`, `pr.md` and `site/README.md`). `changelog.md` says the heading is the method's name read from the title, the lede opens with the outcome line, the final call carries it, *Your part* stands right after *How it works*, and the build fails where the title is not one heading with a colon or its initials do not spell the acronym; each of these is what the code does. `site/README.md` lists the title's name among the shapes `spec.ts` reads and the build's new failure. The `gaps.md` row on *Your part* names its place after *How it works* and before *Why*. `frame/plan.md` rows dated 2026-11-29 state the hero's name, the lede and the line under the buttons as the build has them. The sentences that still say the headline was the hero's own, in `frame/design.md` *Grounding* and in earlier rows of `frame/plan.md`, are dated to the commit the framer read or are rows the later rows mark superseded, and stand as that history. `pr.md` quotes the frame and the plan and states none of the changed copy.

## Not judged

| What | Location | Who answers |
|---|---|---|
| A preference, not a finding: the lede now opens with the outcome line as plain text, so a reader of the page sees *Hand it over. Separate AI sessions take it to a PR.* once under the name in the hero and again as the final call's heading. The frame decides this | `site/src/components/Hero.astro`, `site/src/i18n/ui.ts` | the owner, on the deployed page after the merge |
| A preference, not a finding: the Korean lede's third sentence joins *확인하고* to *질문 때문에 작업이 멈추지 않습니다* without a comma, which reads as one run of statements | `site/src/i18n/ui.ts`, Korean `lede.after` | the owner, on the deployed page after the merge |
| The page in a browser other than Chrome, and whether the hero's name reads as the boldest text to the eye at widths other than the six probed | `site/src/styles/site.css`, `.hero h1` | the owner, on the deployed page after the merge |
| The first run of `.github/workflows/site.yml`, and the Cloudflare Pages build and the deployment at `iadd.akmaios.com` | `gaps.md` *Not verified*; `frame/questions.md` Q1 | the orchestrator, from the pull request's run; the owner, from the first Pages build log |
| The broad command at the target. This round ran the narrow forms below, which passed, and ran no part of the repository's `Broad gate` as one command, so that label stays `unverified` | `agentory/config.json` `Broad gate` | the orchestrator, in the broad run |

## Probes

| Command | Result |
|---|---|
| `pnpm --dir site install --frozen-lockfile`, then `pnpm --dir site exec astro build`, in the clone at `1618682` | both exit 0 |
| `pnpm --dir site exec vitest run`, in the clone | exit 0; 3 files, 125 passed |
| `node test_tmp_round10.mjs` against `astro preview --port 4601 --host 127.0.0.1 --ignore-lock` of the clone, six widths on `/` and `/ko/`: the count of `h1`, its `lang`, its text, its line count, its right edge, its computed colours, the sections' order and the final call's text | exit 0; one `h1` on each page; `lang="en"` on `/ko/` only; no horizontal overflow at any width; the colours above; the section order above |
| `pnpm --dir site exec playwright test`, in the clone | exit 0; 64 passed |
| `pnpm --dir site exec linkinator dist`, in the clone | exit 0; 106 links scanned |
| `pnpm --dir site exec astro check`, in the clone | exit 0; 0 errors, 0 warnings, 0 hints |
