# Design: the site at iadd.akmaios.com introduces IADD from the specification

## Grounding

The tree as read at `73742f8`.

The repository holds no policy root: `git ls-files` at `73742f8` lists no `docs/` and no `agentory/follow-up.md` (executed). `spec/` is the IADD specification. It is the source the site shows, and it is not this repository's policy. The clauses this work is held to are the owner's answers in `routing.md` and the ticket, issue #3, read with `gh issue view 3 --json body,comments` on 2026-11-28 (0 comments).

| Policy clause | What it fixes for this work |
|---|---|
| `routing.md` *Why this way*, the stack bullet | Astro with pnpm, a mostly static page. A section that needs interaction carries it as a React island. |
| `routing.md` *Why this way*, the `Broad gate` bullet | `frame/plan.md` states the broad command: the site's build joined to a link check. The orchestrator writes it into `agentory/config.json`. |
| `routing.md` *Why this way*, the rules that bind every party | No party moves or edits `spec/`. A needed change there goes to the owner through the hand-back. |
| `routing.md` *Why this way*, the Cloudflare bullet | The Cloudflare account, the Pages project's link and DNS are the owner's. The owner checks the deployment after the merge. |
| issue #3 *Decided* | The site stands under `site/`, is served at `iadd.akmaios.com` from one Cloudflare Pages project, and keeps its colours and type as tokens a later sibling site can share. |
| issue #3 *What it shows* | The parts of `spec/iadd.md` the site shows: §1, §2, §3, §4 (principle 1 and the list), and the §9 table. Each section links to the specification, in English and Korean. |
| issue #3 *Done when* | The site's text is read from `spec/` or links to it, and copies no sentence of it. `site/README.md` states the Pages build settings. English and Korean. Works at phone width. Makes no claim the specification does not make. |
| `spec/iadd.md` *Names in Korean* | The site's own Korean labels name the inspector 검수자, the inspection 검수, and its states 합격, 효력을 잃음 and 합격 아님. |
| `README.md:26`, `README.ko.md:26` | Each names `site/` as a site "built once the specification is settled". |

What the tree and the probes settled. The probes ran in a `git clone --no-local` of `73742f8` under the framer's scratch directory, with a throwaway `site/` that imports both specification files.

| Fact | Label | How it was shown |
|---|---|---|
| Nothing in the tree builds, serves or tests a site. No `package.json`, workflow or script besides `.github/workflows/hygiene.yml` stands in the tree. | executed | `git ls-files` at `73742f8` |
| `astro@7.4.13` requires Node `>=22.23.4`; the machine's Node is `v22.14.0`. | executed | `pnpm view astro@7.4.13 engines`; `node --version` |
| With `"devEngines": {"runtime": {"name": "node", "version": "24.21.0", "onFail": "download"}}` in `package.json`, pnpm 10.33.0 runs every script, and every `pnpm --dir site exec` command, under Node `v24.21.0` while the machine's Node stays `v22.14.0`. | executed | `pnpm run nodever` (a script printing `node --version`); `pnpm --dir site exec node --version` |
| pnpm 10.11.1 installs from the same lockfile by switching itself to the `packageManager` version, 10.33.0, and its scripts run under Node `v24.21.0`. | executed | `npx pnpm@10.11.1 --dir <copy> install --frozen-lockfile`, then `run nodever` |
| `npm` and `npx` refuse to run with `EBADDEVENGINES` when their working directory is a package whose `devEngines.runtime` the running Node does not match. | executed | `npx pnpm@10.11.1 install` run inside the copy |
| Cloudflare Pages' v3 build image defaults to Node 22.23.4 and pnpm 10.11.1, and reads `NODE_VERSION` and `PNPM_VERSION`. | read | developers.cloudflare.com/pages/configuration/build-image/, read 2026-11-28 |
| Without a top-level `404.html`, Cloudflare Pages falls back to the root `index.html` for every path that matches no file. With one, it serves the nearest `404.html`. | read | developers.cloudflare.com/pages/configuration/serving-pages/, read 2026-11-28 |
| `import en from '../../../spec/iadd.md?raw'` in a module under `site/src/lib/` builds both pages with `site/` as Astro's root. With the specification absent, the build fails with `UNRESOLVED_IMPORT` naming the path. | executed | `pnpm run build` in the clone; the same build in a copy that has no `../spec` |
| A heading found by its text with the leading section number removed survives a renumbering (`## 9. Products` changed to `## 10. Products`). A renamed heading (`The principles` changed to `Principles`) throws and names the missing heading. | executed | vitest probe against both specification files |
| `github-slugger@2.0.0`, run over every heading in order, produces the anchor of each of the 15 `](#…)` links in `spec/iadd.md` and each of the 15 in `spec/iadd.ko.md`. The specification's own links are GitHub's anchors, so the slugger agrees with GitHub. | executed | vitest probe |
| Headings with the number removed are not unique. In `spec/iadd.ko.md`, `## 7. 이름` and `### 이름` both read `이름`. | executed | the same probe, whose first map lost `7-이름` |
| The specification's principles parse as one ordered list of 11 items in each language. The first line of the §1 diagram splits on `─▶` into 9 steps, and its `└─` line is the caption. The version parses as `0.2.0` from the line under the title. | executed | vitest probe |
| The specifications hold sentences of three words and fewer, such as principle 1's lead `질문은 작업을 붙잡지 않는다.` and `One commit.` | executed | vitest probe that lists the shortest sentences |
| `linkinator@8.1.0` crawls `dist/` through its own local server. With `--skip '^https?://'` it skips the local pages too and scans 0 links. With `^https?://(?!localhost\|127\.0\.0\.1)`, read from `linkinator.config.json`, it scans 100 links and exits 0. On a copy with a broken `#fragment` and a deleted font file that the CSS references, it exits 1 and names both. | executed | `pnpm exec linkinator dist`, three runs |
| Under an AI agent, Astro 7 starts `astro preview` in the background and the command returns, so Playwright's `webServer` reports "exited early". `--ignore-lock` keeps it in the foreground. | executed and read | the Playwright run; `node_modules/astro/dist/cli/preview/index.js:42-45` |
| A Playwright suite at 320px finds no horizontal overflow on `/` and `/ko/` with every `<details>` open. The same suite catches an injected 600px element. | executed | `pnpm run test:e2e` with `channel: 'chrome'` |
| The composite `astro check && vitest run && astro build && linkinator dist && playwright test` exits 0 in 12 seconds. `astro check` needs `typescript` 6, `@types/react` and `@types/react-dom`. Vitest collects `e2e/*.spec.ts` unless its `include` is limited to `test/`. | executed | `pnpm --dir site install --frozen-lockfile && pnpm --dir site run verify` from the clone's top level |
| The gzipped weight of the probe build: each HTML page 6 KB, the CSS 17 KB (mostly Pretendard's subset `@font-face` rules), the React runtime 66 KB, and the island 1 KB. Font files load per Unicode range. | executed | `gzip -9c <file> \| wc -c` over `dist/` |
| Each text token proposed below has a contrast ratio of at least 5.2 against every background token. | executed | `test_tmp_contrast.py` (WCAG 2 relative luminance) |
| The Ubuntu 24.04 runner image `20261122.23.1` ships Google Chrome 158. | read | `gh api repos/actions/runner-images/contents/images/ubuntu/Ubuntu2404-Readme.md`, read 2026-11-28 |
| The search `git grep -n -e 'built once the specification is settled' -e '명세가 확정된 뒤 만든다' -- . ':!agentory/threads/1795856365-the-site-introduces-iadd'` prints `README.ko.md:26` and `README.md:26`. Scope item 13 changes both. | executed | at `73742f8` |

## Scope

In:

1. **The `site/` package.** It is an Astro 7 project with static output. `package.json` declares `"packageManager": "pnpm@10.33.0"` and the `devEngines.runtime` above, and it is the one place the Node version is stated. Its scripts are `dev`, `build`, `preview`, `check` (`astro check`), `test` (`vitest run`), `linkcheck` (`linkinator dist`), `test:e2e` (`playwright test`) and `verify`, which runs `check`, `test`, `build`, `linkcheck` and `test:e2e` in that order and stops at the first failure. The project also holds `pnpm-lock.yaml`, a strict `tsconfig.json` with `"jsx": "react-jsx"`, and `astro.config.mjs`, which sets `site: 'https://iadd.akmaios.com'`, the React integration, and i18n with `en` unprefixed and `ko` under `/ko/`. Its `.gitignore` covers `node_modules/`, `dist/`, `.astro/`, `test-results/` and `playwright-report/`.
2. **The tokens, `site/src/styles/tokens.css`.** Every colour, font stack, type size, space, radius and motion duration the site uses is a custom property on `:root` there, named by its role. No other file sets a colour or a font family. The file holds no selector besides `:root` and a `prefers-reduced-motion: reduce` block that sets the motion durations to 0, so a sibling site can import the file whole. Starting values: `--color-bg #0a0b0d`, `--color-surface #111316`, `--color-raised #181a1e`, `--color-line #2b2f36`, `--color-text #eceef1`, `--color-muted #a2a8b1`, `--color-subtle #868d97`, `--color-accent #7ee0b8` (the one accent). The sans stack starts with `'Pretendard Variable'` (the `pretendard` package's dynamic-subset CSS), and the mono stack starts with `'JetBrains Mono Variable'` (`@fontsource-variable/jetbrains-mono`). Both fonts are self-hosted from `node_modules` through the build.
3. **The specification reader, `site/src/lib/spec.ts`.** It imports `../../../spec/iadd.md` and `../../../spec/iadd.ko.md` with `?raw`, and parses each with `remark-parse` and `remark-gfm`. It finds a section by its heading text with the leading number (`^\d+(\.\d+)*\.?\s+`) removed. Exactly one heading must match. Otherwise the reader throws, naming the file, the heading text and the number of matches. It computes each heading's GitHub anchor by running one `github-slugger` instance over every heading of the file in order. It rewrites each specification-relative link (`#…`, `./iadd.md…`, `./iadd.ko.md…`) to an absolute `https://github.com/MichaelYcJo/iadd-workflows/blob/main/spec/…` URL. It renders nodes to HTML with `remark-rehype` and `rehype-stringify`, which drop raw HTML. It reads no version of the specification, and no page shows one. At `899031f`, `spec/iadd.md` states no version under its title and holds no *Versions* section, so a version on the page would be a claim the specification does not make (`frame/plan.md` *Judgments of the run*, 2026-11-28).
4. **The bands, `site/src/content/bands.ts`.** One ordered table holds each band of the page, the heading it reads in each language, and which nodes it takes. Heading texts appear in the site's source there and nowhere else. Each band links to its section of the specification in the page's language, at the anchor the reader computes, under a label from Scope item 5. A band's title is the specification's heading or the item's own bold lead, rendered from the specification. The site writes no band title of its own, except the read band's heading, which is a label of Scope item 5. A band that shows nodes of one section fails the build where its pick keeps no node, and the error names the file, the heading and the band, as the reader's other shape checks name theirs. So the workflows band fails where *Products* / *제품* holds no table, and a band that shows its section whole fails where the section holds nothing. Issue #3 *What it shows* lists each of these parts, and an empty band would pass while the page leaves one out. The bands, in order:
   - the line: the first paragraph of *What IADD is* / *IADD란*;
   - the workflows: the table under *Products* / *제품*. It stands second, directly after the line, because issue #3 *Decided* names a structural reference whose order is a one-line pitch, the table to pick from, Why, and then a guide table. A first-time reader meets where to start before the explanation;
   - the concept: the remaining paragraphs of that section before its first sub-heading, then the chain scene of Scope item 7, then the paragraphs of *The parts, in order* / *순서대로 본 부분들* after its code block;
   - independent AIs: *Why independent AIs, not one* / *왜 하나의 AI가 아니라 독립된 AI들인가*, whole;
   - the person: *What IADD asks of the person* / *IADD가 사람에게 바라는 것*, whole;
   - the first principle: item 1 of the ordered list under *The principles* / *원칙*, whole;
   - how IADD differs: *How IADD differs* / *IADD는 무엇이 다른가*, its paragraphs and its table;
   - the principles: every item of that list. Each item is a `<details>` element whose summary is the item's bold lead and whose body is the rest of the item, with `id="principle-<n>"`;
   - read the specification: a two-row table of links to `spec/iadd.md` and `spec/iadd.ko.md`, standing where the reference's guide table stands.
5. **The site's own strings, `site/src/i18n/ui.ts`.** One object per language holds every string the site writes itself: navigation, link and button labels, language names, the footer and the 404 page. Each string is a label. None states what IADD is or does, a count of anything in the specification, or a version. The Korean strings use the specification's Korean names (Grounding, *Names in Korean*).
6. **The pages.** `/` is English, `/ko/` is Korean, and `404.html` carries both languages. Without it, Pages would answer every unknown path with the English home page (Grounding). Each page sets `<html lang>`. Each of `/` and `/ko/` also sets a canonical URL, `hreflang` alternates for `en` and `ko`, and a language switch to the other page. The `<title>` and the meta description come from the specification's first paragraph of §1, as plain text. The site serves no redirect by the browser's language.
7. **The chain scene, `site/src/components/Chain.tsx`, a React island hydrated `client:visible`.** It shows the steps parsed from the first line of the §1 diagram, with the `└─` line as its caption. A timer moves the current step, and a button pauses and resumes the timer. Under `prefers-reduced-motion: reduce` no timer runs, and every step is shown at rest. The button is reachable by keyboard, and the current step carries `aria-current="step"`. The reader throws where the diagram yields fewer than two steps.
8. **Phone width.** The layout holds from 320px. A table rendered from the specification becomes labelled rows below one breakpoint in `site/src/styles/site.css`: the renderer adds each column header as a `data-label` attribute on its cells. Long words wrap. A `pre` element scrolls inside itself.
9. **The tests.** The unit suite lives in `site/test/` and runs under vitest, with `include` limited to `test/**/*.test.ts`.
   - `spec.test.ts` checks that every band's heading resolves exactly once in both files, and that a renamed or duplicated heading throws, naming it. It checks that a heading whose number moved still resolves. That case reads the *Products* heading as the specification holds it and gives it a different number, so its fixture names no number the specification may move. It checks that every `](#…)` link in both specification files is one of the reader's anchors, that the link rewrite works, and that the steps parse. It checks that a band whose pick keeps no node throws, naming the band. It also checks that rendering a specification string with principle 1 changed shows the changed text.
   - `no-copied-sentence.test.ts` walks every text file under `site/`, leaving out `node_modules/`, `dist/`, `.astro/`, `test-results/`, `playwright-report/` and `pnpm-lock.yaml`. It fails, naming the file and the sentence, where any sentence of either specification file of three words or more appears in one of them, compared with whitespace collapsed. A sentence is a run of a paragraph's, list item's or table cell's text up to `.`, `!` or `?`. The test builds its own red case at run time, from a sentence it reads out of the specification, so that its source holds none.
   - The end-to-end suite lives in `site/e2e/` and runs under Playwright with `channel: 'chrome'` against `astro preview --port <port> --ignore-lock`. At 320px and 390px wide, on `/` and `/ko/`, with every `<details>` open, no element outside a `pre` ends past the viewport's right edge. Under `reducedMotion: 'reduce'`, the chain scene's current step does not move. Each page's `lang` is its language, and its language switch leads to the other page.
10. **The link check, `site/linkinator.config.json`.** It sets `recurse`, `checkFragments` and `checkCss`, and skips `^https?://(?!localhost|127\.0\.0\.1)`, so it checks every page, anchor, stylesheet and font file the build emits, and no external URL.
11. **`site/README.md`.** It states the Cloudflare Pages build settings: root directory `site`, build command `pnpm run build`, build output directory `dist`. It says that the build reads `../spec/` and so needs the whole repository, which Pages clones. It names the Node version's one source, `devEngines` in `package.json`, and what to set (`PNPM_VERSION`, `NODE_VERSION`) where a Pages build log shows a different pnpm or Node. It lists the commands. It says where to change what, for a first-time Astro reader: colours and type in `tokens.css`, layout in `site.css`, the site's own words in `ui.ts`, which sections are shown and which headings they read in `bands.ts`, and the markup in `src/components/`. It says what happens when the specification changes: the next build shows the new text, and a renamed heading fails the build, naming the heading, until `bands.ts` is changed. A band that would show nothing fails it too. It names a part of the specification by its heading, never by its section number, and states no version of the specification. It names the fonts' licence, the SIL Open Font License.
12. **`.github/workflows/site.yml`.** On a pull request that touches `spec/**`, `site/**`, `agentory/config.json` or the workflow itself, it runs, on `ubuntu-24.04`, the command `agentory/config.json`'s `Broad gate` key holds, which is the broad command of `frame/plan.md`. It installs pnpm with `pnpm/action-setup`, which reads the version from `site/package.json`, and sets `permissions: contents: read`.
13. **The root READMEs.** `README.md:26` and `README.ko.md:26` say that the site is built from `spec/`, link `site/README.md`, and drop the phrase that waited for the specification.

Out, each with its reason:

- Rendering the whole specification on the site. The issue asks for the parts it lists and for links to the specification, and the links go to the files on GitHub.
- The sub-section #6 adds under §5 and the *Evidence* section #7 adds. Neither had merged when read on 2026-11-28. The site shows no part of §5, and showing either is a band in `bands.ts` for a later issue.
- The sibling site, and any package that publishes the tokens. The issue puts that site out of scope. `tokens.css` is the shareable unit.
- The Cloudflare project, its link to this repository, and DNS. These are the owner's by hand (`routing.md`).
- Any edit of `spec/`. The owner's rule in `routing.md` forbids it.
- Making `site.yml` a required check. That is a repository setting of the owner's.
- Analytics, a sitemap, social preview images, search, and a redirect by browser language. The issue asks for none of them.

## User scenarios & acceptance *(mandatory)*

| Scenario | Given / When / Then | Verifiable how |
|---|---|---|
| The site copies no sentence | Given the built site. When any source file under `site/` is read. Then no sentence of three words or more from either specification file stands in it. | `pnpm --dir site exec vitest run test/no-copied-sentence.test.ts` passes. It fails on the sentence it injects at run time. |
| A specification edit follows into the site | Given principle 1 rewritten, or *Products* moved to another number. When the site builds. Then the page shows the new text, and every band and link still finds its section. | `pnpm --dir site exec vitest run test/spec.test.ts` (the changed-principle and renumbering cases) |
| A renamed heading cannot leave the site stale | Given a heading a band reads is renamed. When the site builds, on the pull request or at Pages. Then the build fails, naming the heading, and nothing new deploys. | `spec.test.ts` (the throwing case); `site.yml` runs the build on every pull request that touches `spec/**` |
| A band that would show nothing cannot pass | Given *Products* without its table, or a section a band shows whole left empty. When the site builds. Then the build fails, naming the file, the heading and the band. | `pnpm --dir site exec vitest run test/spec.test.ts` (the empty-band case) |
| The site shows no specification version | Given the built site. When any page or source file is read. Then no specification version is shown, read or tested. | `git grep -n -P 'specificationVersion\|\bversion\(\|MAJOR\.MINOR\.PATCH' -- . ':!agentory/threads/1795856365-the-site-introduces-iadd'` prints nothing. At `467d9a2` it prints 14 lines, in `site/src/components/Footer.astro`, `site/src/i18n/ui.ts`, `site/src/lib/spec.ts` and `site/test/spec.test.ts`. The *Removes* version rows take all of them out, so the search can fail. |
| English and Korean | Given `/` and `/ko/`. When each is opened. Then each has its `lang`, shows the specification in its language, links the other, and links the specification file of its language. The Korean labels use 검수자, 검수, 합격, 효력을 잃음 and 합격 아님 where they name these. | the end-to-end suite (the `lang` and switch cases); the review reads `ui.ts` for the Korean names |
| Phone width | Given a 320px or 390px viewport. When `/` or `/ko/` is opened with every principle expanded. Then no element outside a `pre` extends past the right edge. | `pnpm --dir site run build && pnpm --dir site exec playwright test` |
| Reduced motion | Given `prefers-reduced-motion: reduce`. When the page is open. Then the chain scene does not advance, and every step is visible. | the end-to-end suite's reduced-motion case |
| No broken link | Given the build. When every page is crawled. Then every internal link, anchor, stylesheet and font resolves, and each link to the specification names an anchor the specification's own links use. | `pnpm --dir site run linkcheck`; `spec.test.ts` (the anchor case) |
| No claim the specification does not make | Given `ui.ts` and every component. When read against `spec/`. Then the site's own text holds labels only, and every statement about IADD is rendered from `spec/`. | the review and the inspection read `ui.ts` and `src/components/`. This is a judgment of meaning, and no script answers it. |
| Pages build settings stated | Given `site/README.md`. When the owner creates the Pages project. Then the root directory, the build command and the output directory are stated there. | the review reads `site/README.md`. The deployment at `iadd.akmaios.com` is unverified, and the owner answers it after the merge (`frame/questions.md` Q1). |
| The root READMEs no longer wait for the site | Given the work merged. When the READMEs are read. Then neither says the site waits for the specification. | `git grep -n -e 'built once the specification is settled' -e '명세가 확정된 뒤 만든다' -- . ':!agentory/threads/1795856365-the-site-introduces-iadd'` prints nothing. At `73742f8` it prints the two lines Scope item 13 changes, so it can fail. |

## Data & interfaces

The reader of Scope item 3 exports these shapes, which the components and the tests use. The crafter may rename them, and the phase record states a rename.

- `section(lang, key)` returns `{ title, number, anchor, href, nodes }`. `key` is a band's heading text for that language, from `bands.ts`. `number` is the stripped section number, or `null` for a sub-heading.
- `render(lang, nodes)` returns an HTML string with the links rewritten and `data-label` added to the table's body cells.
- `stepsOf(nodes, file)` and `itemsOf(nodes, file)` parse the §1 diagram's steps and caption, and an ordered list's items, from nodes a band hands them. The calls that name a heading, `concept(lang, band)`, `shownPrinciples(lang, band)` and `shownIn(spec, lang, band)`, stand in `bands.ts`, which keeps heading texts in one file (`trail/phases/phase-2.md`).
- `specHref(lang, anchor?)` returns `https://github.com/MichaelYcJo/iadd-workflows/blob/main/spec/iadd(.ko).md#<anchor>`.

The output is `site/dist/`: `index.html`, `ko/index.html`, `404.html` and `_astro/` (CSS, the island's JS and the font files).

## Rule changes

- nothing
  why: The repository keeps no policy root, and `spec/` is the specification this work reads, not a policy it changes.

## Removes

| Removes | Coordinate | Where it lands, or why it can go |
|---|---|---|
| the phrase "built once the specification is settled" | `README.md` *Repository layout* | The site is built. The line now says it is built from `spec/` and links `site/README.md` (Scope item 13). |
| the phrase "명세가 확정된 뒤 만든다" | `README.ko.md` *저장소 구조* | The same, in Korean (Scope item 13). |
| the version reader: `Spec.version`, its `semver` pattern and the exported `version(lang)` | `site/src/lib/spec.ts#version` | The specification states no version at `899031f`, so nothing reads one (Scope item 3). |
| the footer's version | `site/src/components/Footer.astro`, the `specificationVersion` span | The footer keeps its link to the repository and shows no version (Scope item 3). |
| the label `specificationVersion` | `site/src/i18n/ui.ts`, the type and both languages | No string names a version (Scope item 5). |
| the version cases | `site/test/spec.test.ts` *version* | They pin a reader that goes. The search in *User scenarios* holds the absence. |
| "the version" in the row on how the specification is read | `site/README.md`, the where-to-change-what table | The reader reads no version (Scope item 11). |
| the renumbering case's fixture `## 9. Products` | `site/test/spec.test.ts`, the moved-number case | The case reads the heading as the specification holds it (Scope item 9). |
| the empty design skeleton that reached `main` in `d5fcd82`, naming `dd4781a` | `agentory/threads/1795856365-the-site-introduces-iadd/frame/design.md` | This design replaces it whole. It held no decision. |

This work adds mechanisms: the `site.yml` workflow, the unit suite, the end-to-end suite and the link check. Nothing goes in return, because no mechanism in the tree checks a site. `.github/workflows/hygiene.yml` checks the review chain's records and stays as it is.

Framed 2026-11-28 by framer, before the build.
