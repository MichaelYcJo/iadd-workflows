# Closing memo: 1795856365-the-site-introduces-iadd

## Not verified

| Item | Who must answer |
|---|---|
| The typecheck, `pnpm --dir site run check` (`astro check`), over phase 1's files: no agent runs it (contract rule 2, `frame/plan.md` *Phases*) | the orchestrator, in the broad run |
| The broad command, `pnpm --dir site install --frozen-lockfile && pnpm --dir site run verify`, at the phase's commit | the orchestrator, in the broad run |
| The links of `404.html`: `linkinator dist` does not reach the page, because no page links to it (`trail/phases/phase-1.md`) | the proofer, by reading `site/src/pages/404.astro` against the links the crawl checks from the home pages |
| The Cloudflare Pages build with `site` as its root directory, `../spec/` present, pnpm 10.33.0 and Node 24.21.0, and the deployment at `iadd.akmaios.com` (`frame/questions.md` Q1) | the owner, from the first Pages build log after the merge |

## Not done

nothing
