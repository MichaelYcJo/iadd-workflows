# The IADD site

The site served at `iadd.akmaios.com`. It is an Astro project with static output, and it shows parts of the specification in `../spec/`. The build reads `spec/iadd.md` and `spec/iadd.ko.md` and renders the parts each page shows, so the site holds no copy of the specification's sentences. The only text of the specification in the site's source is the headings `src/content/bands.ts` reads.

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
| colours, fonts, type sizes, spaces, radii and motion durations | `src/styles/tokens.css`. No other file sets a colour or a font family, so another site can import this file whole |
| the layout | `src/styles/site.css` |
| the words the site writes itself: navigation, labels, language names, the footer and the 404 page | `src/i18n/ui.ts`, one object per language |
| which parts of the specification the page shows, in which order, and which heading each reads | `src/content/bands.ts` |
| how the specification is read: finding a heading, its anchor, the links | `src/lib/spec.ts` |
| the markup | `src/components/`, and the pages in `src/pages/` |

## When the specification changes

The next build shows the new text. Nothing in this directory needs to change for an edited sentence, a moved section or a renumbered heading, because a band finds its section by the heading's text with the section number removed.

A heading that a band reads and that is renamed fails the build. The error names the file and the heading, as `spec/iadd.md: the heading "<text>" matched 0 headings, and exactly one must match`. The build fails the same way where two headings read the same text. Change the heading's text in `src/content/bands.ts` to the new one.

The build also fails, naming the file, where a part the page draws loses its shape: an item of the principles that no longer opens with a bold lead, or a first line of the diagram under *The parts, in order* that splits at its `─▶` arrows into fewer than two steps, or a caption under that diagram whose `▲` marker stands under no step. The scene ties the caption to the step the marker stands under, counting a Hangul syllable as two columns, as a monospace font lays the diagram out. `src/lib/spec.ts` reads these shapes.

A band that would show nothing fails the build too, naming the file, the heading and the band, as `spec/iadd.md: the band "workflows" keeps no node of the section "Products"`: a *Products* section that no longer holds its table, a section a band shows whole left empty, or a concept band with no paragraph after the line or nothing after the diagram. `src/content/bands.ts` says what each band takes from its section.

## Fonts

The site serves Pretendard (the `pretendard` package) and JetBrains Mono (the `@fontsource-variable/jetbrains-mono` package) from its own build, so a page sends no request to a font service. Both are licensed under the SIL Open Font License 1.1.
