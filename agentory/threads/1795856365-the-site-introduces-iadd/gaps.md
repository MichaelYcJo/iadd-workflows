# Closing memo: 1795856365-the-site-introduces-iadd

## Not verified

| Item | Who must answer |
|---|---|
| The typecheck, `pnpm --dir site run check` (`astro check`), over phase 1's files: no agent runs it (contract rule 2, `frame/plan.md` *Phases*) | the orchestrator, in the broad run |
| The broad command, `pnpm --dir site install --frozen-lockfile && pnpm --dir site run verify`, at phase 1's commit, `2b60c64` | the orchestrator, in the broad run |
| The links of `404.html`: `linkinator dist` does not reach the page, because no page links to it (`trail/phases/phase-1.md`) | the proofer, by reading `site/src/pages/404.astro` against the links the crawl checks from the home pages |
| The Cloudflare Pages build with `site` as its root directory, `../spec/` present, pnpm 10.33.0 and Node 24.21.0, and the deployment at `iadd.akmaios.com` (`frame/questions.md` Q1) | the owner, from the first Pages build log after the merge |
| The typecheck, `pnpm --dir site run check` (`astro check`), over phase 2's files, the `.astro` components among them. A `tsc --noEmit` over the phase's seven `.ts` and `.tsx` files passed at `0917c2d`, and it reads no `.astro` file (`trail/phases/phase-2.md`) | the orchestrator, in the broad run |
| The broad command at phase 2's commit, `3e2cb79` | the orchestrator, in the broad run |
| The chain scene when the reduced-motion preference changes while the page is open: `Chain.tsx` reads the token again on the media query's `change` event, and no case changes the preference mid-page | the proofer, by reading `site/src/components/Chain.tsx` |
| Whether the specification's tables read well at the widths where they do not stack, 375px up to the content width: the breakpoint keeps whole words there, and their columns are narrow near 375px (`trail/phases/phase-2.md`, Q3) | the proofer, by reading `site/src/styles/site.css` against Scope item 8, a judgment of layout that no case makes |

## Not done

- **The workflows band does not fail on a missing table.** Its `take` keeps the first table under *Products*. Where a specification edit removes that table, the band draws its heading and link with nothing under them, and the build passes. A throw naming the file, as `stepsOf` and `itemsOf` throw, is within reach. It was not taken because Scope item 4 asks only that a renamed heading fail the build, and a throw here is a rule the frame does not state. Whether the band should fail is the framer's to fold or the proofer's to raise.
