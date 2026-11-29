# The IADD site

The site served at `iadd.akmaios.com`. It is an Astro project with static output: one landing page in English at `/` and in Korean at `/ko/`. The build reads `spec/iadd.md` and `spec/iadd.ko.md` and renders the parts of them each page shows, so the site holds no copy of the specification's sentences. The only text of the specification in the site's source is what `src/content/page.ts` names to find it: the headings the parts read, the words where a two-tone line's second tone begins, the first cell of the row One commit reads, and the diagram's steps the stations of How it works stand for. Around those parts the site writes its own copy, in `src/i18n/ui.ts`.

## Commands

Run every command through `pnpm`, from this directory or from the repository's top level with `--dir site`. The Node version is stated once, in `devEngines.runtime` in `package.json`. pnpm runs every script under that version and downloads it where the machine has another, so the machine's own Node may be older. Inside this directory `npm` and `npx` refuse to run, with `EBADDEVENGINES`, when the machine's Node does not match.

| Command | What it does |
|---|---|
| `pnpm install` | installs the dependencies pinned in `pnpm-lock.yaml` |
| `pnpm run dev` | serves the site locally, and reloads it on an edit |
| `pnpm run build` | writes the site to `dist/` |
| `pnpm run preview` | serves `dist/` |
| `pnpm run check` | type-checks the project with `astro check` |
| `pnpm run test` | runs the unit suite in `test/` with vitest |
| `pnpm run linkcheck` | crawls `dist/` and fails on a broken page, anchor, stylesheet or font link; it does not request external URLs |
| `pnpm run test:e2e` | runs the end-to-end suite in `e2e/` with Playwright against `dist/`, in Google Chrome |
| `pnpm run verify` | runs `check`, `test`, `build`, `linkcheck` and `test:e2e` in that order, and stops at the first failure |

The end-to-end suite needs Google Chrome installed, because Playwright starts it through `channel: 'chrome'`. Run `pnpm run build` before `pnpm run test:e2e` or `pnpm run linkcheck`, which both read `dist/`.

## Cloudflare Pages

The Pages project's build settings:

| Setting | Value |
|---|---|
| Root directory | `site` |
| Build command | `pnpm run build` |
| Build output directory | `dist` |

No environment variable is required. The build reads `../spec/`, so it needs the whole repository, not this directory alone: Pages runs the build command inside the root directory, and `../spec/` is there only where Pages has checked out the whole repository. Where a Pages build fails with `UNRESOLVED_IMPORT` naming `spec/iadd.md`, the parent directory was not there: set the root directory to the repository's top level, the build command to `pnpm --dir site install --frozen-lockfile && pnpm --dir site run build`, and the build output directory to `site/dist`.

Pages starts the build with its own default pnpm and Node. pnpm switches itself to the version `packageManager` names in `package.json`, and then runs the build under the Node version `devEngines.runtime` names. Where a Pages build log shows another pnpm or another Node running the build, set the project's environment variables: `PNPM_VERSION` to the version in `packageManager`, and `NODE_VERSION` to the version in `devEngines.runtime`.

## Where to change what

| To change | Edit |
|---|---|
| colours, fonts, type sizes, spaces, radii, shadows and motion durations | `src/styles/tokens.css`. No other file sets a colour or a font family, so another site can import this file whole. Its header says how each colour token's name gives its kind, which `test/tokens.test.ts` reads to check the contrast of each pair |
| the layout and its breakpoints | `src/styles/site.css` |
| which parts of a section are revealed as they scroll into view | the class `rv` in `src/components/`; the script that reveals them stands in `src/layouts/Base.astro`, and their motion in `src/styles/site.css` |
| the words the site writes itself: the navigation, the outcome line, which heads the final call to action and opens the hero's lede, the rest of that lede, buttons, stat labels and illustrative pull request, the strip's lead, How it works' heading, stations, illustrative run and the paragraphs on principle 1, Why's sub-line and two panels, Your part's heading and body, One commit's heading, illustrative branch and verdict lines, each section's heading and sub-line, the FAQ, the footer's headings and the 404 page | `src/i18n/ui.ts`, one object per language |
| which heading each part of the page reads, where a two-tone line's second tone begins, the first cell of the names row whose states One commit shows, and which steps of the diagram under *The parts, in order* each station of How it works stands for | `src/content/page.ts` |
| how the specification is read: finding a heading, its anchor, the links, and each shape a part reads, such as the title's name with its initials, which the hero's heading draws, the line, a section's opening lead, a list's items with each one's first sentence, a table, a row found by its first cell, the three states, the diagram's steps or the products table | `src/lib/spec.ts` |
| the markup | `src/components/`, the React islands `HowItWorks.tsx` (How it works) and `OneCommit.tsx` (One commit) among them, and the pages in `src/pages/` |

## When the specification changes

The next build shows the new text of every part read from the specification. Nothing in this directory needs to change for an edited sentence, a moved section or a renumbered heading, because a part finds its section by the heading's text with the section number removed. A number the page states of the specification's items, such as the invariants' in the hero's stat row and their heading, the principles' in theirs, or the products' in the strip, is counted from the list at each build.

The build fails, naming what it missed, until `src/content/page.ts` is changed to match:

- A heading that a part reads is renamed, or two headings read the same text. The error names the file and the heading, as `spec/iadd.md: the heading "<text>" matched 0 headings, and exactly one must match`.
- The specification's title is not one depth-1 heading with a colon, or the initials of the words after the colon no longer spell the text before it. The hero's heading is that name with its initials in their own tone, so the error names the file and, for the initials, both spellings.
- The bold lead that opens *Why* no longer holds, exactly once, the words `page.ts` declares for its second tone. The error names the file, the part and the words.
- A step of the diagram under *The parts, in order* is renamed, added, dropped or moved, so the stations of How it works, joined in order, no longer name the diagram's steps. The error names the file and the first step that differs, as `spec/iadd.md: the diagram’s step 3 reads “<text>”, and the stations name “<text>” there`.
- The first cell of the names row whose states One commit shows changes, or a second row reads the same, so the row `page.ts` names matches no row or two. The error names the file and the row, as `spec/iadd.md: the row "<text>" matched 0 rows, and exactly one must match`.
- A shape a part reads no longer parses: the line's italic part loses its colon, *Why* no longer opens with a bold lead, an item of a list the page reads no longer opens with a bold lead, *How IADD differs* holds no table, the names row's cell no longer yields three states each opened by its name in italics and a colon, a row of the products table loses its link or its harness, or the diagram is gone or its first line yields fewer than two steps. The error names the file and what it missed.
- A part would show nothing, as `spec/iadd.md: the part "products" keeps no node of the section "Products"` where *Products* no longer holds its table. So does *How IADD differs* with no paragraph before its table, and an invariant or a principle with no sentence after its lead, which names the item.

The site's own copy restates the specification and does not follow it. A change to what a line of `src/i18n/ui.ts` restates, such as who merges, fails no build, so a person reads that file against the changed specification and rewrites the line.

## Fonts

The site serves Geist and Geist Mono (the `@fontsource-variable/geist` and `@fontsource-variable/geist-mono` packages), which draw the Latin, and Pretendard (the `pretendard` package), which draws the Hangul, from its own build, so a page sends no request to a font service or to any other origin. All three are licensed under the SIL Open Font License 1.1.
