# Implementation Plan: the site at iadd.akmaios.com introduces IADD from the specification

## Technical context

The tree as read at `73742f8`.

The repository holds the specification (`spec/iadd.md`, `spec/iadd.ko.md`, 252 lines each), the two READMEs, the plugin's `.github/workflows/hygiene.yml` and the records root. It holds no code, no `package.json` and no site. The site is new code under `site/`, and it reads the specification at build time through Vite's `?raw` import (`frame/design.md` Scope item 3). The probes behind every version and flag named here are in `frame/design.md` *Grounding*.

The constraints the probes found, which the build has to keep:

- Astro 7.4.13 needs Node `>=22.23.4`, and the machine runs `v22.14.0`. The `devEngines.runtime` field makes pnpm run every script under Node 24.21.0. Run every command through `pnpm`, and run it from outside `site/` with `--dir site` or from inside `site/`. Inside `site/`, `npm` and `npx` refuse with `EBADDEVENGINES`.
- Under an AI agent, `astro preview` backgrounds itself unless it gets `--ignore-lock`. Playwright's `webServer` command needs that flag.
- `astro check` needs `typescript` 6 (not 7), `@types/react` and `@types/react-dom`. Vitest needs `include: ['test/**/*.test.ts']`, or it collects the Playwright files and fails.
- The link checker's skip pattern has to spare `localhost`. A plain `^https?://` skips the local pages too and passes on 0 links. A green link check therefore counts only when its last line reports a number of links above 0, and phase 1 shows it red on a broken fragment before relying on it.
- Headings with the section number removed are not unique (`이름` twice in `spec/iadd.ko.md`). The reader requires exactly one match.

The failure scenario of the chosen approach, six months on. A specification pull request renames a heading a band reads, and merges without the `site.yml` run being read. Cloudflare's production build then fails. Pages keeps serving the last deployment, which shows the text of the specification before the rename. The site says what the specification no longer says until someone edits `bands.ts`. The `site.yml` run on that pull request is what shows it before the merge. A second way it breaks: an Astro release raises its Node floor above the `devEngines` version, and the next `pnpm install` after the lockfile moves fails until `package.json` moves the version.

## Alternatives considered

| Approach | Failure scenario | Verdict |
|---|---|---|
| Read `spec/` through Vite's `?raw` import, relative to the module | The build fails where the repository is not whole beside `site/`. The probe showed it fails loudly, with `UNRESOLVED_IMPORT` naming the path. | **chosen**: the path is relative to the source file, not to the working directory, and the dev server reloads on a specification edit |
| Read `spec/` with `fs.readFileSync` from `process.cwd()` | Any run whose working directory is not `site/`, such as vitest's root or a build started with another `--root`, reads the wrong path. | rejected |
| A prebuild script copies `spec/` into `site/` | It is a second copy of the specification on disk. A run that skips the script builds from a stale copy. | rejected |
| An Astro content collection over `../spec` | It renders each file whole. Choosing sections still needs the syntax tree, so it adds a schema and gains nothing. | rejected |
| Find a section by its heading text with the number removed, one match or the build fails | A renamed heading fails the build until `bands.ts` changes, and the live site lags during that time (*Technical context*). | **chosen**: it survives a renumbering, such as the one #10 brought, and it never shows the wrong section |
| Find a section by its number | #10 moved *Products* from §9 to §8 (`grep -n '^## ' spec/iadd.md` at `899031f`). A band keyed by number would then show another section, or none, without failing. | rejected |
| Find a section by its position in the file | Any inserted section or paragraph shifts it silently. | rejected |
| Give the specification's headings explicit anchors to read | It needs an edit of `spec/`, which the owner's rule forbids. | rejected |
| Match headings loosely (case-folded, closest match) | A rename to a near spelling picks a different heading and passes. | rejected |
| Link check with `linkinator@8.1.0`, internal links only, fragments and CSS on | External links go unchecked. The links to the specification are built from one base URL. `spec.test.ts` checks that every in-file link of the specification names an anchor the reader computes, so the reader computes anchors as GitHub does. The crawl reaches only the pages the home pages link to, so `404.html` is read by the review. | **chosen**: it installs through the lockfile, crawls `dist/` through its own server, and was seen to fail on a broken fragment and a missing font |
| A link checker that ships as a separate binary | Every machine and the CI runner need an install outside pnpm, so the broad command fails on a machine that has only Node and pnpm. | rejected |
| Check external links too | The run depends on the network and on GitHub's rate limits. GitHub draws its heading anchors in the browser, so a crawler cannot check the fragments anyway. | rejected |
| The chain scene as a React island | It costs about 66 KB gzipped of React runtime on a page whose HTML and CSS weigh about 23 KB (Grounding). | **chosen**: a looping scene needs a pause control (WCAG 2.2.2), and the owner's stack routes interaction to a React island. The weight is recorded so the owner can overturn it. |
| The chain scene as a plain `<script>` in an Astro component | No failure in function. It departs from the owner's stack decision. | rejected, on the owner's decision |
| A static diagram with no motion | It needs no JavaScript. It drops the animated scene the owner asked for. | rejected |
| The phone-width check as a Playwright suite at 320px and 390px | Playwright needs Google Chrome on the machine. The suite fails with a clear launch error where Chrome is missing. | **chosen**: the inspector can repeat it, and the probe saw it catch a wide element |
| The phone-width check as a named manual check | Nobody can repeat it at the inspected commit, so the inspection reads a claim. | rejected |
| The Node version in `devEngines.runtime` | A pnpm older than 10.14 ignores the field. The probe showed pnpm 10.11.1, Pages' default, switching itself to the `packageManager` version first. | **chosen**: one source, honoured locally, in CI and at Pages |
| The Node version in `site/.node-version` | Local runs on the machine's Node 22.14 fail Astro's engine check unless the person switches Node by hand. | rejected |
| Both the field and the file | The version is stated twice, and the two drift. | rejected |
| A `site.yml` workflow on pull requests that touch `spec/**` or `site/**` | It costs a CI run of about a minute on those pull requests. | **chosen**: a specification pull request that breaks the site fails before the merge. This is the scenario of the issue's first *Done when* item. |
| Rely on Cloudflare's preview builds for pull requests | Whether previews are on is the owner's setting, unread here. A preview runs the build only, with no tests and no link check. | rejected |
| Add the site's job to `.github/workflows/hygiene.yml` instead of a new file | `agentic pr-checks remove` takes that file out whole, and the site's check would leave with it. The file's header says the plugin writes it (read: `hygiene.yml:1-26`). | rejected. The premise that keeps `hygiene.yml` separate, that the plugin owns the file, was checked in that header. |
| Tokens as CSS custom properties in one file | A sibling site built on another stack reads the CSS and not a JSON source. | **chosen**: the sibling site is not designed yet, and a token generator would be a build step that serves no second reader today |
| Tokens as JSON with a generator to CSS | A build step and a dependency for one reader. | rejected |
| Self-hosted fonts from npm packages (`pretendard` dynamic subset, `@fontsource-variable/jetbrains-mono`) | Pretendard's subset CSS weighs about 17 KB gzipped. | **chosen**: one family covers Korean and Latin alike, the fonts are pinned in the lockfile, and the page sends no request to a third party |
| Fonts from a web-font service | Every visit sends a request to a third party, and the build no longer pins the font. | rejected |
| The system font stack | The Korean and English pages render in different families on each platform. | rejected |
| Link each band to the specification file on GitHub at `blob/main` | A reader following a link sees the specification at `main`. That is what the site was built from, because Pages builds on each push to `main`. | **chosen** |
| Link to the version's tag | The remote holds only the tag `v0.1.0` (`git ls-remote --tags origin`, 2026-11-28), so a link to the current version's tag can 404. | rejected |

## Phases

The commands run from the repository's top level. The typecheck, `pnpm --dir site run check`, belongs to the broad command and is the orchestrator's (contract rule 2).

| Phase | Delivers | Verified by | Status |
|---|---|---|---|
| 1 | A thin site that reads the specification end to end, in both languages: Scope items 1, 2, 3, 5, 6, 10 and 11. Of Scope item 4 it delivers the line band and the read band. Of Scope item 9 it delivers `spec.test.ts`, `no-copied-sentence.test.ts`, and the end-to-end width, `lang` and switch cases. | `pnpm --dir site install --frozen-lockfile`; `pnpm --dir site exec vitest run`; `pnpm --dir site run build && pnpm --dir site run linkcheck`; `pnpm --dir site exec playwright test` | 2b60c64 |
| 2 | Every band the issue lists: Scope items 4, 7 and 8. It adds the reduced-motion case and the 390px case to Scope item 9, and the steps, principles and changed-principle cases to `spec.test.ts`. | `pnpm --dir site exec vitest run`; `pnpm --dir site run build && pnpm --dir site run linkcheck`; `pnpm --dir site exec playwright test` | 3e2cb79 |
| 3 | The site stays in step with the specification: Scope items 12 and 13. It also delivers what the folds of 2026-11-28 changed in Scope items 3, 4, 9 and 11, against the specification merged at `899031f`. That covers four changes. The reader reads no version, and no page shows one, with the version rows of `frame/design.md` *Removes* taken out. A band whose pick keeps no node fails the build, naming the band. The moved-number case reads the *Products* heading as the specification holds it. `site/README.md` names no section number and no version. | `git grep -n -e 'built once the specification is settled' -e '명세가 확정된 뒤 만든다' -- . ':!agentory/threads/1795856365-the-site-introduces-iadd'` prints nothing; `git grep -n -P 'specificationVersion\|\bversion\(\|MAJOR\.MINOR\.PATCH' -- . ':!agentory/threads/1795856365-the-site-introduces-iadd'` prints nothing; `pnpm --dir site exec vitest run`; `pnpm --dir site run build && pnpm --dir site run linkcheck`; `pnpm --dir site exec playwright test`. The workflow's first run is the pull request's, so it is unverified at the phase's close, and the orchestrator answers it from that run. | d91eb0a |

**The broad command** for `agentory/config.json`'s `Broad gate` key, one line, run from the repository's top level:

```
pnpm --dir site install --frozen-lockfile && pnpm --dir site run verify
```

`verify` is Scope item 1's script, which runs `check`, `test`, `build`, `linkcheck` and `test:e2e` in that order. The probe ran this line at the clone of `73742f8` and it exited 0 in 12 seconds (`frame/design.md` *Grounding*). It needs Node 18 or later to start pnpm, pnpm 10.14 or later (an older pnpm switches itself to the `packageManager` version), and Google Chrome for the end-to-end suite.

## Overlap with the release

Issues #6, #7, #8 and #9 were first read with `gh issue view <N> --json body` on 2026-11-28, when none had a branch on the remote (`git ls-remote --heads origin`). #6, #8 and #9 were read again on 2026-11-28 for the fold, against the specification this branch merged at `899031f`, which carries PR #10's principles-alone rewrite. Each open item changes `spec/iadd.md` and `spec/iadd.ko.md`. This work changes no file of `spec/`. It meets each of them because its build, its unit suite and its `site.yml` read the specification files they change.

| Work item | Where both change | Merges first | Grounds |
|---|---|---|---|
| #6, a sub-section `### What a cleared inspection promises` under §5 | The site shows no part of §5. The sub-section moves no section's number, as #6's body states. `site.yml` reads it with the rest of `spec/`. | #6, by #6's own *Done when*: it lands before the site's first release (#3). Cloudflare Pages builds on each push to `main`, so this work's merge is that release. The owner merges both and so orders them, and `pr.md` states the order. | Neither waits in the chain, as the paragraph below states. If #6 merges first, this branch merges the base, and a round reads the result. If this work merges first, the site's first release goes out without the sub-section #6's *Done when* asks to precede it. |
| #7, an *Evidence* section | Its *Done when* names a section and not its place. A place before *Products* renumbers *Products*. | whichever is cleared first; #7 preferred | The reader finds headings with the number removed, so the workflows band survives the renumbering. If #7 merges first, its file reaches this work's rounds, where `spec.test.ts` reads it. |
| #8, examples for the two kinds of decision that may stop the work, in principle 1 | The first-principle band and the principles band render principle 1 whole. | whichever is cleared first; #8 preferred | The bands render whatever principle 1 says, so nothing in `site/` changes with it. If #8 merges first, this work's rounds read the rewritten text on the page. |
| #9, §10 *Versions* | none: #9 was closed when read for the fold on 2026-11-28 (`gh issue view 9 --json state`), and the specification at `899031f` holds no *Versions* section | no order: a closed item merges nothing | The site reads and shows no version (`frame/design.md` Scope item 3), so no later version change meets it. |

The order is a preference, and no item waits for another. Principle 1 of the specification (`spec/iadd.md` §4 item 1) lets a work item stop only its own work, never another's. So this work's pull request does not wait for #6, #7 or #8, and none of them waits for this one. For #6 the order is the owner's, as its row states. For #7 and #8 the preference rests on two facts. Each is a documentation change smaller than this one and likelier to be cleared first. Integrating its change into this work also costs nothing beyond rounds this work spends anyway. Whichever merges first, the other side carries the integration:

- **A specification item merges first.** This branch merges the base, and the next round reads the result. A heading that item renamed fails `spec.test.ts` and the build there, and this work fixes `site/src/content/bands.ts`.
- **This work merges first.** The specification item's pull request runs `site.yml` once its branch carries the workflow from the base. A heading that item renames fails there, naming the heading, and its author edits `bands.ts` in the same pull request. That is a site file, so the owner's rule on `spec/` does not touch it.

## Operational impact

- New toolchain under `site/`: Node 24.21.0 through pnpm's `devEngines`, pnpm 10.33.0 through `packageManager`, and the dependencies in `site/pnpm-lock.yaml`. The repository's top level gets no `package.json`.
- The end-to-end suite needs Google Chrome where it runs: the owner's machine, the orchestrator's broad run, and `site.yml` on `ubuntu-24.04`, whose image ships it (`frame/design.md` *Grounding*).
- Cloudflare Pages: root directory `site`, build command `pnpm run build`, output directory `dist`. No environment variable is required. `site/README.md` names `PNPM_VERSION` and `NODE_VERSION` for a build log that shows the wrong versions. The owner sets these by hand. Whether Pages builds with `../spec` present is `frame/questions.md` Q1.
- `README.md` and `README.ko.md` change one line each.
- This work moves no specification version, and the site reads and shows none (`frame/design.md` Scope item 3). The site is no part of `spec/`.

## Judgments of the run

| Date | Judgment | Grounds | Judged against |
|---|---|---|---|
| 2026-11-28 | The site reads and shows no specification version. | Merged into this branch at `899031f`, `spec/iadd.md` no longer states a version under its title and holds no *Versions* section; `pnpm --dir site exec vitest run` at `899031f` fails `version > reads the same MAJOR.MINOR.PATCH from both files`, and the footer calls `version(lang)`. Issue #3 asks the site to make no claim the specification does not make. | issue #3 *Done when*; `spec/iadd.md` at `899031f` |
| 2026-11-28 | The renumbering case reads a heading the specification holds, whatever its number. | At `899031f` *Products* is `## 8.`, and the case that replaces `## 9. Products` fails on its own guard that the replacement changed the text. | `frame/design.md` *User scenarios*, the specification-edit row |
| 2026-11-28 | The overlap with #6, #8 and #9 is restated against the specification at `899031f`. | #9 is closed; #6 now adds a sub-section under §5, so no number moves, and its *Done when* asks that it land before the site's first release; Cloudflare Pages builds on each push to `main`, so this work's merge is that release. The chain does not wait (spec §4 item 1); the order of the two merges is the owner's, and `pr.md` states it. | issues #6, #8, #9 read with `gh issue view` on 2026-11-28; `frame/plan.md` *Overlap with the release* |
| 2026-11-28 | Whether the workflows band fails the build where *Products* holds no table is the framer's to decide. | Phase 2's `gaps.md` *Not done* names it: the band draws an empty body and the build passes. Issue #3 lists the table among what the site shows. | issue #3 *What it shows*; `gaps.md` |
| 2026-11-28 | The pull request's title takes `feat:`. | The work adds a site a reader meets and a workflow every pull request that touches `spec/` meets, which is something new to use or to meet; the issue's own title takes `feat:`. | `skills/commit-pr-convention/SKILL.md` *Commit messages*, the `feat:` row |
| 2026-11-28 | Round 1's findings 1, 2, 4, 5 and 6 each locate a sentence in `frame/design.md`, so the framer folds them before the fix pass; findings 3 and 7 locate none, and go to the fix pass alone. | Finding 1: Scope item 7 tells the scene to show the caption under the steps, and the specification's marker points the caption at one step. Finding 2: Scope item 4's empty-band rule leaves out the concept band, whose intro alone shows the part issue #3 lists on context over model. Finding 4: Scope item 10 and the link scenario say the check reaches every page and that each specification link uses an anchor the specification's own links use. Finding 5: Scope item 11 states as settled that Pages clones the whole repository, which Q1 holds open. Finding 6: Scope item 13 places the README lines at a line number the merge of `main` moved. | `trail/rounds/round-1.md` findings 1 to 7; `skills/implement/orchestration.md` *A decision made after the frame is committed is folded* |
