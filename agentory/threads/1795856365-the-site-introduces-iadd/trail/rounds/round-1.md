# Review round 1: 1795856365-the-site-introduces-iadd

```iadd
target: cdf7c51 against origin/main
```

The range is `66178818830d1a6824854f505ef65a496d892339..cdf7c51`, the branch's own change against its merge base. The merge of `main` at `899031f` brought in the specification's principles-alone rewrite, and this round holds the site against the specification as merged. This is the first round, so no coordinate was carried and every fact below was established here. The review ran in a `git clone --no-local` of the branch under `<scratchpad>/1795856365-the-site-introduces-iadd/round-1/clone`, checked out at `cdf7c51`.

## Findings

### 1. The chain scene shows the caption's "here" with nothing to point at, while the timer highlights some other step

```iadd
severity: should
location: `site/src/lib/spec.ts:103-125`, `site/src/components/Chain.tsx:7-12`, `site/src/components/Chain.tsx:53-60`, `site/src/components/ConceptBand.astro:24`, `site/src/styles/site.css:311-315`, `agentory/threads/1795856365-the-site-introduces-iadd/frame/design.md:66`
evidence: read `spec/iadd.md:19-23`, `spec/iadd.ko.md:19-23`, `site/src/lib/spec.ts:122-124`, `site/src/components/Chain.tsx:53-60`; executed `pnpm --dir site run build` and read the `<figure class="chain">` element of `site/dist/index.html`; executed the probe `e2e/test_tmp_round1.spec.ts`, case `chain scene at 390px`, and opened its screenshot
```

Why it matters: issue #3 *Done when* asks that the site make no claim the specification does not make. In the specification's diagram, the caption "the person answers once, here, and may step in at any later point" hangs from a marker (U+25B2) that stands under the step `routing` (`spec/iadd.md:21-22`), and under `라우팅` in the Korean file (`spec/iadd.ko.md:21-22`). The marker is what gives "here" its meaning: the person answers at the routing. `stepsOf` keeps the text after U+2514 U+2500 and drops the marker line (`site/src/lib/spec.ts:122-124`). `Chain.tsx:60` then sets the caption under the whole list. The built page shows nine steps, then "the person answers once, here, ...", with no step marked. The screenshot at 390px shows the timer's highlight on `issue` while the caption says "here". A reader can take "here" to mean whichever step is lit, or the whole chain. Neither is what the specification says. The frame asked for this rendering (`frame/design.md:66`: the line that opens with U+2514 U+2500 serves "as its caption"), so the defect stands in the frame as well as in the code. The issue ranks above the frame.

The fix reads which step the marker stands under and ties the caption to it. The marker is placed by display columns, so a Hangul syllable counts two columns. With that count the marker falls under `routing` in the English file (column 12, inside the span 8 to 17) and under `라우팅` in the Korean file (column 10, inside the span 7 to 15). The precondition is that the diagram is laid out for a monospace font in which U+2500 and U+25B6 take one column each and a Hangul syllable takes two. The fixture of the case `splits the diagram's first line at each arrow` at `site/test/spec.test.ts:264` puts its marker under the arrow (column 2), so the fix pass moves it under `b c` (column 5) and expects `at: 1`. The fix pass also owes a case for the marker that stands under no step, and the sentence of `frame/design.md:66`, which is the framer's to fold.

```ts
// site/src/lib/spec.ts
export interface Steps {
  steps: string[];
  caption?: string;
  // The step the caption's marker (U+25B2) stands under, where a caption stands.
  at?: number;
}

// Columns as a monospace font lays the diagram out: a Hangul syllable or
// jamo, or a CJK ideograph, takes two.
function columns(text: string): number {
  return [...text].reduce((n, ch) => n + (/[\p{Script=Hangul}\p{Script=Han}]/u.test(ch) ? 2 : 1), 0);
}

// The steps of the first diagram among the nodes: its first line split at
// each arrow, the text after the corner on a later line as the caption, and
// the step the caption's marker stands under.
export function stepsOf(nodes: readonly RootContent[], file: string): Steps {
  const diagram = nodes.find((n): n is Code => n.type === 'code');
  if (!diagram) throw new Error(`${file}: the section holds no diagram`);
  const [first, ...rest] = diagram.value.split('\n');
  const arrow = String.fromCodePoint(0x2500, 0x25b6);
  const spans: { step: string; from: number; to: number }[] = [];
  let column = 0;
  for (const part of first.split(arrow)) {
    const width = columns(part);
    if (part.trim()) spans.push({ step: part.trim(), from: column, to: column + width });
    column += width + columns(arrow);
  }
  const steps = spans.map((s) => s.step);
  if (steps.length < 2) {
    const count = `${steps.length} step${steps.length === 1 ? '' : 's'}`;
    throw new Error(`${file}: the diagram’s first line yields ${count}, and at least two are needed`);
  }
  const corner = String.fromCodePoint(0x2514, 0x2500);
  const below = rest.find((line) => line.includes(corner));
  const caption = below?.slice(below.indexOf(corner) + corner.length).trim();
  if (!caption) return { steps };
  const triangle = String.fromCodePoint(0x25b2);
  const marker = rest.find((line) => line.includes(triangle));
  const markerAt = marker === undefined ? -1 : columns(marker.slice(0, marker.indexOf(triangle)));
  const at = spans.findIndex((s) => markerAt >= s.from && markerAt < s.to);
  if (at < 0) throw new Error(`${file}: the diagram’s caption marker stands under no step`);
  return { steps, caption, at };
}
```

```tsx
// site/src/components/Chain.tsx
interface Props {
  steps: string[];
  caption?: string;
  // The step the caption speaks of, which the specification's diagram marks.
  at?: number;
  pause: string;
  resume: string;
}

export default function Chain({ steps, caption, at, pause, resume }: Props) {
  // ... the state and effects stay as they are ...
  return (
    <figure className="chain" data-state={state}>
      <ol className="chain-steps">
        {steps.map((step, i) => (
          <li
            key={i}
            className="chain-step"
            data-caption-at={caption && i === at ? '' : undefined}
            aria-describedby={caption && i === at ? 'chain-caption' : undefined}
            aria-current={i === current ? 'step' : undefined}
          >
            {step}
          </li>
        ))}
      </ol>
      {caption && (
        <figcaption id="chain-caption" className="chain-caption">
          {caption}
        </figcaption>
      )}
      {moving && (
        <button type="button" className="chain-toggle" onClick={() => setPaused((p) => !p)}>
          {paused ? resume : pause}
        </button>
      )}
    </figure>
  );
}
```

```astro
<!-- site/src/components/ConceptBand.astro, line 24 -->
<Chain client:visible steps={c.steps.steps} caption={c.steps.caption} at={c.steps.at} pause={t.chainPause} resume={t.chainResume} />
```

```css
/* site/src/styles/site.css, after `.chain-caption`: the step the caption
   speaks of and the caption carry the diagram's own marker. */
.chain-step[data-caption-at]::after,
.chain-caption::before {
  content: '\25B2';
  color: var(--color-accent);
}

.chain-step[data-caption-at]::after {
  margin-inline-start: var(--space-1);
}

.chain-caption::before {
  margin-inline-end: var(--space-2);
}
```

```iadd
verdict: fixed a231e40
answer: Built to Scope item 7 as the framer folded it at 6b54f46, with the paste-ready fix read against it and applied in substance. One departure: the column count is a local `columns` arrow inside the body of `stepsOf`, not a module-level function, so the fix adds no unit the frame does not hold (skills/implement/fix-pass.md, the stop on a unit the frame does not name); `Steps.at` is the frame's (Data & interfaces). `stepsOf` returns `at`, and throws `<file>: the diagram’s caption marker stands under no step` where a caption stands and its marker is under no step or absent. `Chain.tsx` marks that step with `data-caption-at` and `aria-describedby="chain-caption"`, the figcaption carries `id="chain-caption"`, `ConceptBand.astro` passes `at`, and `site.css` draws the marker on both. The fixture of `splits the diagram’s first line` puts its marker at column 5 and expects `at: 1`. New cases: the Hangul two-column case, with a second fixture at column 12 under the third step that pins each arrow's two columns (b4938c7); the marker-under-no-step case (under the arrow, and absent); `routing` and `라우팅` read from both real files; and the end-to-end case `the chain scene's caption is tied to the step <step> alone` on `/` and `/ko/`. Seen red, executed: at 6b54f46 the four unit cases failed (`expected { steps: [ 'a', 'b c', 'd' ], …(1) } to deeply equal …(2)`, `expected undefined to be 'routing'`). agentic mutate on spec.ts against `pnpm --dir site exec vitest run test/spec.test.ts --bail 1`: 6 mutants, 5 red, 1 SURVIVED (each arrow counted as three columns). After b4938c7 that mutant went red at `test/spec.test.ts:292`, the column-12 assertion. agentic mutate on Chain.tsx with `sh -c 'pnpm --dir site run build >/dev/null 2>&1 && pnpm --dir site exec playwright test -g "caption is tied" -x'`: 3 mutants, 3 red (aria-describedby on step 0, data-caption-at on every step, no id on the figcaption). The built `<figure class="chain">` of site/dist/index.html holds `data-caption-at="" aria-describedby="chain-caption"` on `routing` alone (executed: the build, then grep).
```

### 2. The concept band still builds where it would show only the chain scene, and the issue's part on context over model would leave the page

```iadd
severity: should
location: `site/src/content/bands.ts:163-176`, `agentory/threads/1795856365-the-site-introduces-iadd/gaps.md:22`, `agentory/threads/1795856365-the-site-introduces-iadd/frame/design.md:54`
evidence: read `site/src/content/bands.ts:136-147`, `site/src/content/bands.ts:163-176`, `site/test/spec.test.ts:62-77`, `agentory/threads/1795856365-the-site-introduces-iadd/frame/design.md:54`, `agentory/threads/1795856365-the-site-introduces-iadd/gaps.md:22`, issue #3 *What it shows* (`gh issue view 3 --json body`)
```

Why it matters: `gaps.md:22` hands this to the framer or the proofer. The frame states the empty-band rule for a band that shows nodes of one section, and gives its reason in the same item: "Issue #3 *What it shows* lists each of these parts, and an empty band would pass while the page leaves one out" (`frame/design.md:54`). That reason reaches the concept band unchanged. Issue #3 lists "§1 and §2: independence comes from separating the context, not the model". Only the concept band's intro shows it: the paragraph of *What IADD is* that opens "An independent AI is a separate session" stands between the line and the sub-heading, which is the slice `concept` takes (`bands.ts:166`). Where a specification edit leaves that slice or the text after the diagram empty, `concept` returns empty arrays and the build passes. The unit suite does catch it: `every band shows something` asserts `c.intro.length` and `c.after.length` above 0 against the real files (`site/test/spec.test.ts:67-70`). So `site.yml` fails on such a pull request. Cloudflare Pages runs `pnpm run build` alone, though, and deploys the band with the scene and no text around it. For the other bands the frame chose a build failure so that "nothing new deploys" (`frame/design.md:93`). The guard is within reach, as `gaps.md:22` says, and the band splits into a pure reader over a parsed `Spec` as `shownIn` and `principlesIn` do, so a case can run it on altered copies.

```ts
// site/src/content/bands.ts
// The concept band read from `spec`. Each of its two picks, the paragraphs
// after the line and what follows the diagram, fails the build where it
// keeps no node, naming the band and the heading it reads.
export function conceptIn(spec: Spec, lang: Lang, band: ConceptBand): ShownConcept {
  const keeps = (nodes: RootContent[], heading: string): RootContent[] => {
    if (nodes.length === 0) {
      throw new Error(`${spec.file}: the band "${band.id}" keeps no node of the section "${heading}"`);
    }
    return nodes;
  };
  const found = findSection(spec, band.heading[lang]);
  const [line] = firstParagraph(found.nodes);
  const intro = keeps(
    beforeSubheading(found.nodes).filter((n) => n.type === 'paragraph' && n !== line),
    band.heading[lang],
  );
  const parts = findSection(spec, band.parts[lang]);
  const steps = stepsOf(parts.nodes, spec.file);
  const after = keeps(parts.nodes.slice(parts.nodes.findIndex((n) => n.type === 'code') + 1), band.parts[lang]);
  return {
    section: { ...found, href: specHref(lang, found.anchor) },
    intro,
    parts: { ...parts, href: specHref(lang, parts.anchor) },
    steps,
    after,
  };
}

export function concept(lang: Lang, band: ConceptBand): ShownConcept {
  return conceptIn(specOf(lang), lang, band);
}
```

```ts
// site/test/spec.test.ts, inside `throws where a band’s pick keeps no node, naming the file, the heading and the band`
const lineOnly = parseSpec(
  `# T\n\n## 1. ${conceptBand.heading.en}\n\n**Line.**\n\n### ${conceptBand.parts.en}\n\n\`\`\`\na ${String.fromCodePoint(0x2500, 0x25b6)} b\n\`\`\`\n\nAfter.\n`,
  'spec/iadd.md',
);
expect(() => conceptIn(lineOnly, 'en', conceptBand)).toThrow(
  `spec/iadd.md: the band "concept" keeps no node of the section "${conceptBand.heading.en}"`,
);
```

The fix pass also owes the sentence of `frame/design.md:54` that limits the rule to one section, which is the framer's to widen, and the `gaps.md:22` row, which it closes in place.

```iadd
verdict: fixed a231e40
answer: Built to Scope item 4 as the framer widened it at 6b54f46. The paste-ready `conceptIn` is a new module-level name the frame holds nowhere, so the fix pass did not add it (skills/implement/fix-pass.md, the stop on a unit the frame does not name). It wrote the guard into the existing body of `concept`, which the frame holds (Data & interfaces), and gave `concept` an optional third parameter, `spec`, defaulting to the language's own file, so the call the frame names is unchanged and a case can hand it an altered copy, as `shownIn` and `principlesIn` take one. Each pick, the paragraphs after the line and what follows the diagram, throws `<file>: the band "concept" keeps no node of the section "<heading>"` where it keeps none, through a local `keeps` in the body. The case `throws where a band’s pick keeps no node, naming the file, the heading and the band` gains the round's line-only fixture in English and a nothing-after-the-diagram fixture in Korean. Seen red, executed: at 6b54f46 the case failed `expected [Function] to throw an error`, because `concept` ignored the third argument. agentic mutate on bands.ts with `pnpm --dir site exec vitest run test/spec.test.ts --bail 1`: 5 mutants, 3 red, 2 SURVIVED. The survivors were the two section links built without their anchor, since `concept` now builds them from `findSection` where it once took `section`. 9820222 added the assertions that `concept`'s `section` and `parts` equal `section(lang, heading)`, and both mutants then went red. gaps.md:22 is closed in place at 32962e3, with the word `closed` and what closed it.
```

### 3. Between 375px and about 480px, the widths of most phones held upright, the four-column table reads about one word to a line

```iadd
severity: should
location: `site/src/styles/site.css:231-235`, `site/e2e/site.spec.ts:41`, `agentory/threads/1795856365-the-site-introduces-iadd/frame/questions.md:22`
evidence: executed the probe `e2e/test_tmp_round1.spec.ts`, cases `tables on / at <width>px` and `tables on /ko/ at <width>px` for 375, 390, 430, 480 and 768, which logged each table's column widths and height, and opened the screenshots `en-differs-390.png` and `ko-differs-375.png`; read `site/src/styles/site.css:215-274`, `agentory/threads/1795856365-the-site-introduces-iadd/trail/phases/phase-2.md:11`
```

Why it matters: `gaps.md:14` asks the proofer whether the specification's tables read well where they do not stack. They do not, at the phone widths in common use. The breakpoint is the narrowest width at which the *How IADD differs* table keeps whole words (`frame/questions.md:22`, `trail/phases/phase-2.md:11`). That is a test of fit, not of reading. Measured at `cdf7c51`, the English table's four columns are 64, 95, 108 and 92px wide at 390px, and the table stands 967px tall for four rows. The screenshot shows the first column as one word to a line ("When / the / person / judges", "What / the / verdict / is / bound / to") and the last column at one or two words to a line. At 430px the columns are 68, 99, 122 and 109px and the table is 839px tall. At 480px they are 73, 105, 140 and 130px. The Korean table at 375px is 71, 72, 114 and 86px wide. Phones held upright are commonly 375, 390, 393, 412 and 430px wide. Those widths get the squeezed table. Only the narrowest phones, below 375px, get the labelled rows that Scope item 8 built for reading on a phone. Issue #3 asks that the site work at phone width. The stacked layout already exists and already passes the 320px case, so moving the breakpoint costs one number and a comment. The 390px end-to-end case then reads the stacked layout too. A 480px case keeps a check on the unstacked table at its narrowest.

```css
/* Below 480px, which covers phones held upright, each row becomes a block
   whose cells carry their column's header from `data-label`. Unstacked at
   390px on 2026-11-28, the English table of *How IADD differs* set its first
   column about one word to a line and stood 967px tall for four rows. */
@media (width < 480px) {
```

```ts
// site/e2e/site.spec.ts:41
  for (const width of [320, 390, 480]) {
```

The `frame/questions.md:22` Q3 row's Status names 375px. The orchestrator writes that cell, and the fix pass names the new value for it.

```iadd
verdict: fixed a231e40
answer: Applied as the round wrote it: `site.css` stacks tables under `@media (width < 480px)` with the round's comment, and the end-to-end width case runs at 320, 390 and 480px. The new value for Q3's Status cell is 480px. It is measured, not the default: on 2026-11-28 at a231e40's tree, in Chrome, the tables of *How IADD differs* render as labelled rows at 390 and 479px on `/` and `/ko/`, and as tables from 480px, the English one with columns 73, 105, 140 and 130px and 737px tall, the Korean one with 80, 85, 150 and 133px and 610px tall (executed: a probe `test_tmp_q3.spec.ts`, run once and removed). That matches the round's own 480px measurement of the English table. Q3's default, the narrowest width at which the columns fit, was 375px and is replaced by the width of phones held upright, as finding 3 argues. The width case alone could not fail on the breakpoint: agentic mutate moving it back to 375px stayed SURVIVED against `-g "right edge at 390px"`, since the unstacked table fits at 390px. 928f5cd adds the case `the specification's tables on <page> show as <display> at <width>px` at 390, 479 (block) and 480px (table), beyond Scope item 9's list. With it, the mutants `width < 375px` and `width < 481px` each went red, run as `sh -c 'pnpm --dir site run build >/dev/null 2>&1 && pnpm --dir site exec playwright test -g "tables on" -x'` (executed). trail/phases/phase-2.md:11 records the 375px decision as it was made, and stays as history.
```

### 4. The records say the link check reaches every page and that each link to the specification uses an anchor the specification's own links use; neither holds

```iadd
severity: should
location: `agentory/threads/1795856365-the-site-introduces-iadd/frame/design.md:72`, `agentory/threads/1795856365-the-site-introduces-iadd/frame/design.md:99`, `agentory/threads/1795856365-the-site-introduces-iadd/changelog.md:2`
evidence: executed `pnpm --dir site run build` and `ls site/dist`, which lists `404.html`; executed `grep -o -E '\]\(#[^)]+\)' spec/iadd.md spec/iadd.ko.md | sort | uniq -c` and `grep -o -E '(href|src)="[^"]*"' site/dist/index.html`; executed `git grep -n -i -F 'every page' cdf7c51 -- agentory/threads/ site/` and `git grep -n -F 'anchor the specification' cdf7c51 -- agentory/threads/ site/`; read `site/package.json:19`, `site/linkinator.config.json:1-6`, `agentory/threads/1795856365-the-site-introduces-iadd/trail/phases/phase-1.md:25`, `site/test/spec.test.ts:192-200`
```

Why it matters: the inspector and the release notes' reader act on these sentences. Scope item 10 says the link check "checks every page, anchor, stylesheet and font file the build emits" (`frame/design.md:72`). The build emits `404.html`, and `linkinator dist` does not reach it, because no page links to it (`trail/phases/phase-1.md:25`, `gaps.md:9`). `changelog.md:2` repeats "a link check of every page". The acceptance row *No broken link* says "When every page is crawled" and "each link to the specification names an anchor the specification's own links use" (`frame/design.md:99`). The specification's own in-file links use five anchors in each file: `#4-the-principles`, `#5-the-invariants-of-every-workflow`, `#6-the-parties`, `#7-names` and `#8-products` in English. The page links four more that no link of the specification uses: `#1-what-iadd-is`, `#why-independent-ais-not-one`, `#what-iadd-asks-of-the-person` and `#3-how-iadd-differs`. The anchor case (`site/test/spec.test.ts:194-199`) proves the other direction: every in-file link of the specification is among the anchors the reader computes. That direction is what makes the band links trustworthy, and the row should say so. The `git grep` searches printed these three places and the unrelated `phase-1.md:34` and `Base.astro:2`. A search on the words is a sample, and a statement in other words may stand elsewhere. `site/README.md:17` says the check "crawls `dist/`", which is what `linkinator dist` does, so it stays. This round read the 404 page's links in its place (*Confirmations*).

```markdown
<!-- frame/design.md:72, Scope item 10 -->
10. **The link check, `site/linkinator.config.json`.** It sets `recurse`, `checkFragments` and `checkCss`, and skips `^https?://(?!localhost|127\.0\.0\.1)`, so it checks every page the home pages link to, with each anchor, stylesheet and font file those pages use, and no external URL. It does not reach `404.html`, which no page links to.

<!-- frame/design.md:99, the row *No broken link* -->
| No broken link | Given the build. When every page the home pages link to is crawled. Then every internal link, anchor, stylesheet and font resolves, and every in-file link of the specification names an anchor the reader computes, so the band links are computed as the specification's own links are. | `pnpm --dir site run linkcheck`; `spec.test.ts` (the anchor case) |

<!-- changelog.md:2, the clause on the workflow -->
`.github/workflows/site.yml` runs the type check, the unit suite, the build, a link check of every page the home pages link to with its anchors, stylesheets and fonts, and the end-to-end suite in Google Chrome on each pull request that touches `spec/`, `site/`, the workflow or `agentory/config.json`.
```

```iadd
verdict: fixed b4e4848
answer: The framer folded the two sentences of frame/design.md, Scope item 10 and the row *No broken link*, at 6b54f46, and the plan's link-check row with them. b4e4848 applies the changelog clause as the round wrote it. The finding's searches, run again at 32962e3 (executed): `git grep -n -i -F 'every page' -- agentory/threads/ site/` prints changelog.md:2, design.md:72 and :100, and plan.md:105, each now saying the pages the home pages link to or quoting the finding. It also prints phase-1.md:34 (a lang case on every page, unrelated), Base.astro:2 (a comment on the document around every page, unrelated) and lines of this record. `git grep -n -F 'anchor the specification' -- agentory/threads/ site/` prints plan.md:105, which quotes the finding, and this record alone.
```

### 5. `site/README.md` states as settled that Pages clones the whole repository, which `frame/questions.md` Q1 holds open, and phase 1 claims the sentence was taken out

```iadd
severity: should
location: `site/README.md:33`, `agentory/threads/1795856365-the-site-introduces-iadd/frame/design.md:73`
evidence: executed `git diff 6f924b6 2b60c64 -- site/README.md` and `git grep -n -F 'Pages clones' cdf7c51 -- .`; read `agentory/threads/1795856365-the-site-introduces-iadd/frame/questions.md:20`, `agentory/threads/1795856365-the-site-introduces-iadd/gaps.md:10`, `agentory/threads/1795856365-the-site-introduces-iadd/trail/phases/phase-1.md:40`
```

Why it matters: the owner reads `site/README.md` when creating the Pages project. `site/README.md:33` says "Pages clones the repository and runs the build command inside the root directory, so `../spec/` stands beside it." Nothing in the records establishes that. `frame/questions.md:20` (Q1) says no probe here can run Cloudflare's build, and its option (b) is exactly the case where Pages does not make the parent directory available. `gaps.md:10` names the owner as the answerer. The frame states it as settled too: Scope item 11 says "the whole repository, which Pages clones" (`frame/design.md:73`). `trail/phases/phase-1.md:40` claims the README no longer names "how Pages lays out its clone". The diff from `6f924b6` to `2b60c64` shows that sentence reworded and kept: "Pages clones the whole repository before it enters the root directory" became the sentence above. The search printed these two places. The fallback in the next sentence of the README is right and stays. The README should state what the build needs and leave the open question to the first build log.

```markdown
<!-- site/README.md:33 -->
No environment variable is required. The build reads `../spec/`, so it needs the whole repository, not this directory alone: Pages runs the build command inside the root directory, and `../spec/` is there only where Pages has checked out the whole repository. Where a Pages build fails with `UNRESOLVED_IMPORT` naming `spec/iadd.md`, the parent directory was not there: set the root directory to the repository's top level, the build command to `pnpm --dir site install --frozen-lockfile && pnpm --dir site run build`, and the build output directory to `site/dist`.

<!-- frame/design.md:73, the second sentence of Scope item 11 -->
It says that the build reads `../spec/` and so needs the whole repository, and what to set where a Pages build cannot see `../spec/` (`frame/questions.md` Q1).
```

```iadd
verdict: fixed b4e4848
answer: b4e4848 applies the README sentence as the round wrote it. The framer folded Scope item 11's sentence at 6b54f46. trail/phases/phase-1.md:40 is phase 1's record of what its range read corrected. A fix pass writes no phase record, and the build's phases keep theirs (skills/implement/fix-pass.md, the close blocks). So this block, not that line, carries the correction: the claim at phase-1.md:40 that site/README.md no longer names how Pages lays out its clone did not hold at 2b60c64, where the sentence was reworded and kept. It left the README at b4e4848. The finding's search, run again at 32962e3 (executed): `git grep -n -F 'Pages clones' -- .` prints plan.md:105, which quotes the finding, and lines of this record. It prints no line of site/ and no line of the frame's Scope.
```

### 6. Scope item 13 places the README lines at `:26`, and line 26 of each README is blank at the target

```iadd
severity: should
location: `agentory/threads/1795856365-the-site-introduces-iadd/frame/design.md:75`
evidence: executed `grep -n 'site/' README.md README.ko.md`, which prints `README.md:28` and `README.ko.md:28`; executed `sed -n 26p README.md` and `sed -n 26p README.ko.md`, which print blank lines; executed `git grep -n -F '.md:26' cdf7c51 -- agentory/threads/`; read `agentory/threads/1795856365-the-site-introduces-iadd/trail/phases/phase-3.md:29`
```

Why it matters: Scope item 13 states what the work does, so it is read against the target. The inspector opens `README.md:26` and `README.ko.md:26` and finds blank lines. The merge at `899031f` moved the lines to 28, as `trail/phases/phase-3.md:29` records, and Scope item 13 kept the old coordinate. The search printed three lines. `frame/design.md:19` and `frame/design.md:45` stand in *Grounding*, which is dated to `73742f8` (`frame/design.md:5`), so they stay. A heading does not move with a merge, so the fix names the section.

```markdown
13. **The root READMEs.** The `site/` line of `README.md` *Repository layout* and of `README.ko.md` *저장소 구조* says that the site is built from `spec/`, links `site/README.md`, and drops the phrase that waited for the specification.
```

```iadd
verdict: fixed 6b54f46
answer: The orchestrator's framer fold at 6b54f46 rewrote Scope item 13 as the round wrote it. The finding located only that frame line, so the fix pass changed nothing for it. The finding's search, run again at 32962e3 (executed): `git grep -n -F '.md:26' -- agentory/threads/` prints frame/design.md:19 and :45. Both stand in *Grounding*, dated to 73742f8, as the finding says. It also prints lines of this record.
```

### 7. The README and the changelog say the site holds no copy of the specification's text, and `bands.ts` holds its headings verbatim

```iadd
severity: should
location: `site/README.md:3`, `agentory/threads/1795856365-the-site-introduces-iadd/changelog.md:1`
evidence: executed `git grep -n -i -e 'no copy of the specification' -e 'holds no copy' cdf7c51 -- .`; read `site/src/content/bands.ts:76-129`, `site/test/copied.ts:20-31`, `agentory/threads/1795856365-the-site-introduces-iadd/frame/design.md:54`
```

Why it matters: issue #3 asks that the site copy no sentence of the specification, and the copy check enforces that for sentences, leaving headings out (`site/test/copied.ts:20-31`). The site's source holds the headings by design: `bands.ts` names "What IADD asks of the person", "Why independent AIs, not one", "왜 하나의 AI가 아니라 독립된 AI들인가" and the others, as Scope item 4 asks (`frame/design.md:54`). "The site holds no copy of the specification's text" (`changelog.md:1`) and "so the site holds no copy of the specification's text" (`site/README.md:3`) say more than holds. A reader who greps the site for a heading the README says is not there finds it in `bands.ts`. The search printed these two places.

```markdown
<!-- site/README.md:3, the last sentence -->
The build reads `spec/iadd.md` and `spec/iadd.ko.md` and renders the parts each page shows, so the site holds no copy of the specification's sentences. The only text of the specification in the site's source is the headings `src/content/bands.ts` reads.

<!-- changelog.md:1, the sentence on copies -->
The site holds no copy of the specification's sentences, only the headings it reads, and a test fails where a sentence of three words or more from either file stands in a file under `site/`.
```

```iadd
verdict: fixed b4e4848
answer: b4e4848 applies both sentences as the round wrote them. The finding's search, run again at 32962e3 (executed): `git grep -n -i -e 'no copy of the specification' -e 'holds no copy' -- .` prints changelog.md:1 and site/README.md:3, each now saying "no copy of the specification's sentences" and naming the headings, and lines of this record. The narrow set ran at b4e4848 from the repository's top level (all executed): `pnpm --dir site exec vitest run` passed 60 cases in 2 files; `pnpm --dir site run build && pnpm --dir site run linkcheck` exited 0 and scanned 100 links; `pnpm --dir site exec playwright test` passed 22 cases. Both searches of frame/plan.md *Phases* row 3 printed nothing. 32962e3 changed only gaps.md, which no test reads. The account of the read of the range ran at 32962e3, the closing memo's commit after the last fix commit b4e4848. The command `agentic range agentory/threads/1795856365-the-site-introduces-iadd --from cdf7c51 --out <scratchpad>/1795856365-the-site-introduces-iadd/fix-1/range.txt` printed `agentic range: cdf7c518ce2a9a5a6308cc0a49a481d8dba5d7c2..32962e301509135eb0445257891b8dc97624baf2` and `wrote: …/fix-1/range.txt, 1747 lines`, and the file was read to its last line. The read made no correction, so no command printed a correction's hunk. Its record part equals routing.md, the frame files, gaps.md and changelog.md at HEAD (executed: diff -q, exit 0). The sample, `git grep -n -e '375' -- . ':!site/pnpm-lock.yaml' ':!agentory/threads/1795856365-the-site-introduces-iadd/trail/rounds'` and `git grep -n -i -e 'as its caption' -e 'line as its caption' -- . ':!agentory/threads/1795856365-the-site-introduces-iadd/trail/rounds'`, printed the following, each left standing. frame/questions.md:22, Q3's Status of 375px, is the orchestrator's to rewrite to 480px (finding 3's block). gaps.md:14 is the closed row, which keeps its question as asked. trail/phases/phase-2.md:11 is history. tokens.css:24 is unrelated. spec.test.ts:279 still holds, because the caption is still the text of the └─ line. The comment in site.css above `.prose th`, that a table stacks below the breakpoint rather than overflow, still holds at 480px and stands. The sample reached the tree outside the round records. Spellings of the old breakpoint or caption rule in other words were not searched. Frame lines HEAD outgrows, for the orchestrator to fold: frame/design.md Scope item 9 and the row *Phone width* name the width cases at 320 and 390px, and the suite now also runs 480px, the table-display cases and the caption case. Data & interfaces names `concept(lang, band)`, which now takes an optional `spec` (finding 2's block).
```

## Confirmations

What matched: no file of `spec/` changes in the range. `git diff --stat 66178818830d1a6824854f505ef65a496d892339..cdf7c51 -- spec/` printed nothing (executed). The owner's rule at `routing.md:27` holds.

What matched: the spawn prompt says that `routing.md` *Why this way* holds a rule that no file names another product, company's product or site as a design reference. `routing.md:25-28` lists two rules, on `spec/` and on the owlery and AgenticSeal repositories, and not that one (read). The diff was checked against the rule anyway. `git grep -n -i -E 'ai-dlc|aidlc|ibm\.com|awslabs|explainer|structural reference|design reference' cdf7c51 -- . ':!spec' ':!site/pnpm-lock.yaml'` printed only `frame/design.md:56` (executed). That line, with `frame/design.md:63`, grounds the band order on "a structural reference" that issue #3 *Decided* names, and names no product, company or site. The issue itself names one, and the site renders the specification's own §3 comparison, which names AI-DLC as a method compared and not as a design reference. Whether the rule was given and belongs in `routing.md` is in *Not judged*.

What matched: the links of `404.html`, which `gaps.md:9` hands to the proofer. The built page carries four links: `/_astro/Base.LXWxu7IS.css`, `/`, `/ko/` and `https://github.com/MichaelYcJo/iadd-workflows` (executed: the build, then `grep` over `site/dist/404.html`). The stylesheet is the same file `site/dist/index.html` loads, so its font files are the ones the crawl checks through `checkCss`. `/` and `/ko/` are the two home pages. Every internal link is root-absolute, so the page resolves them at whatever unknown path Pages serves it. The repository URL is the footer link the home pages also carry, and the crawl skips external URLs on every page. `trail/phases/phase-1.md:25` lists the same four links, and that claim holds.

What matched: the chain scene when the reduced-motion preference changes while the page is open, which `gaps.md:13` hands to the proofer. `Chain.tsx:28-34` re-reads `--duration-step` on the media query's `change` event, and `tokens.css:61-67` sets it to `0s` under `reduce` (read). The probe settled whether the computed token has changed by the time the event fires (executed, `reduced motion turned on and off while the page is open`). With the scene playing, turning `reduce` on gave `data-state="rest"`, no current step and no button, and the step had not moved 2.5 seconds later. Turning it off gave `playing` from step 0, and the step moved. Paused, then `reduce` on, then off, left the button reading `Resume`, so the scene keeps the person's pause.

What matched: the site's own text holds labels and no claim about IADD. `site/src/i18n/ui.ts:23-54` holds navigation, link, table-header, button, footer and 404 labels in each language. `Header.astro`, `Footer.astro`, `ReadBand.astro` and `404.astro` write only those labels, the brand `IADD` and the file names `spec/iadd.md` and `spec/iadd.ko.md`. Every band title is the specification's heading or the item's bold lead, rendered from `spec/` (`ConceptBand.astro:21-23`, `SectionBand.astro:18`, `FirstPrincipleBand.astro:21`, `PrinciplesBand.astro:18`). The read band's heading is the one label the frame names as an exception (`frame/design.md:54`). The `<title>` and the description come from the line (`bands.ts:200-206`). `site/README.md` makes no statement about IADD beyond showing parts of the specification. No string names the inspector, the inspection or its states, so the Korean names of `spec/iadd.ko.md` *이름* are not exercised (all read). Finding 1 is the one place the rendering changes what a sentence of the specification says.

What matched: the frame's absence searches. The version search of `frame/design.md:95` and the README search of `frame/design.md:102` each exited 1 at `cdf7c51` (executed). `git grep -n '§' cdf7c51 -- site README.md README.ko.md .github` printed nothing outside the lockfile, as `trail/phases/phase-3.md:15` claims (executed).

What matched: Scope items 1, 2, 3, 5, 6, 9, 10 (its settings), 11 (apart from findings 5 and 7) and 12 against the code (read). `site/package.json:5-22` holds the pins and scripts in the order Scope item 1 states. `site/src/styles/tokens.css:7-67` holds the starting values and no other selector. `site.css` sets no colour literal and takes both font families from tokens (executed: `grep -n -E '#[0-9a-fA-F]{3,8}\b|rgb|hsl|font-family'`). `site/src/lib/spec.ts:24`, `:75-91` and `:183-199` find, slice and render as Scope item 3 states. `site.yml:19-50` triggers on the four paths, sets `contents: read`, and reads its command with `jq -er`. The phase records' renames hold at the code: `shownIn`, `principlesIn`, `specOf`, `inline` and `concept` stand where `frame/design.md:110` places them.

What matched, beyond the frame: `Base.astro:32` adds an `hreflang="x-default"` alternate that names `/`. No frame line asks for it and no phase record names it. It tells a search engine to send a reader of another language to the English page, which harms nothing, so it is no finding.

The new failure paths, each classified against the frame: a heading matched zero or two times (`spec.ts:77-81`), a pick that keeps no node (`bands.ts:143-145`), a diagram missing or of fewer than two steps (`spec.ts:112`, `:118-121`), a section with no ordered list or an item with no bold lead (`spec.ts:137`, `:143-145`), a band no component draws (`Home.astro:41-42`), and, in the browser, a step token that is not a duration (`Chain.tsx:18`). The frame asks for each build failure, and the last is unreachable with `tokens.css` as it stands. All are intended; none is a regression.

Security: `render` drops raw HTML (`spec.ts:179-199`, pinned by `spec.test.ts:230-236`). A `javascript:` URL in a link of the specification would pass `rewrite` unchanged (`spec.ts:168-177`). The specification changes only through a pull request in this repository, so that is no finding. `site.yml` runs the pull request's own command with a read-only token and no secrets, as any pull-request run executes the pull request's scripts.

The new tests were read against their groups (`site/test/spec.test.ts`, `site/test/no-copied-sentence.test.ts`, `site/e2e/site.spec.ts`). The test files declare no `TARGET`, and the repository names no duplicate check. No new case covers only what another case in its group already covers. `renders the nodes of the real file` (`spec.test.ts:238-241`) is the one case that asserts bold text is rendered, so it stays.

## Not judged

| What | Location | Who answers |
|---|---|---|
| Whether the owner gave, for this run, the rule that no file names another product, company's product or site as a design reference. The spawn prompt places it in `routing.md` *Why this way*, and `routing.md:25-28` does not hold it. If it was given, the list there lacks it | `agentory/threads/1795856365-the-site-introduces-iadd/routing.md:25-28` | the orchestrator |
| The suite, the typecheck (`astro check`) and the broad command at `cdf7c51`. This round ran the build and one probe file of its own, never the suite, and the suite stays `unverified` | `agentory/config.json` `Broad gate` | the orchestrator, in the broad run |
| The first run of `.github/workflows/site.yml` | `.github/workflows/site.yml` | the orchestrator, from the pull request's run |
| The Cloudflare Pages build and the deployment at `iadd.akmaios.com` (`frame/questions.md` Q1) | `site/README.md:23-35` | the owner, from the first Pages build log |

When the fixes land, the next round reads them, and the broad run and the inspector follow once a round leaves nothing open.

## Probes

| Command | Result |
|---|---|
| `pnpm --dir site install --frozen-lockfile` in the clone | exit 0 |
| `pnpm --dir site run build` in the clone | exit 0; 3 pages built; `site/dist` holds `404.html`, `index.html`, `ko/` and `_astro/` |
| `pnpm --dir site exec playwright test e2e/test_tmp_round1.spec.ts --workers=1` in the clone, run once against the build above | 12 passed. The motion case logged `after paused/reduce/back: rest Resume`, read before React re-rendered; the button text shows the pause kept. The table cases logged, for the English *How IADD differs* table, columns `63,93,103,85` and height 1018px at 375px, `64,95,108,92` and 967px at 390px, `68,99,122,109` and 839px at 430px, `73,105,140,130` and 737px at 480px, and `102,137,245,253` and 482px at 768px; for the Korean one, `71,72,114,86` and 763px at 375px and `72,74,119,93` and 737px at 390px. Screenshots stand under `<scratchpad>/1795856365-the-site-introduces-iadd/round-1/shots/` |
| `git diff --stat 66178818830d1a6824854f505ef65a496d892339..cdf7c51 -- spec/` | printed nothing |
