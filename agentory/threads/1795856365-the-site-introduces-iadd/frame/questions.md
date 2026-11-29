# Questions for the planner: the site at iadd.akmaios.com introduces IADD from the specification

The ticket left these judgments open, and the tree or a probe answered each. Their grounds stand where each line points.

- Which sections need interaction, and so a React island: `frame/plan.md` *Alternatives considered*, the rows on *How it works* and *One commit* as islands, and the reveal-on-scroll rows.
- How the site finds each part of the specification across renumbering: `frame/plan.md` *Alternatives considered*, the heading rows, and `frame/design.md` *Grounding*, the renumbering probe.
- Which link checker the broad command runs, and how it is configured: `frame/plan.md` *Alternatives considered*, the link-check rows, and `frame/design.md` *Grounding*, the `linkinator` probe.
- The broad command itself: `frame/plan.md` *Phases*, **The broad command**.
- Whether the phone-width check is a command or a manual check: `frame/plan.md` *Alternatives considered*, the phone-width rows.
- Where the Node version is stated: `frame/plan.md` *Alternatives considered*, the Node-version rows.
- Whether the site's build runs in CI: `frame/plan.md` *Alternatives considered*, the `site.yml` rows.
- Whether CI has Google Chrome for the end-to-end suite: `frame/design.md` *Grounding*, the runner-image row.
- The colour values and their contrast: `frame/design.md` *Grounding*, the fold's contrast row, and *Scope* items 2 and 15; `frame/plan.md` *Alternatives considered*, the dim-text row.
- The fonts, Korean among them: `frame/plan.md` *Alternatives considered*, the font rows.
- Which text the page reads from the specification and which is the site's own: `frame/design.md` *Scope* items 4 and 5, and `frame/plan.md` *Alternatives considered*, the rows from *Keep the reader* through the product cards.
- How *Why*'s heading and principle 1's quotation sit with the copied-sentence test: `frame/plan.md` *Alternatives considered*, the rows on the two lines read from the specification, and on their two tones; `frame/design.md` *Grounding*, the two-tone row.
- The wording of the site's own copy, the outcome line among it: `copy.md`, and `frame/plan.md` *Alternatives considered*, the headline rows. The hero's `h1` and the lede around the outcome line: `frame/design.md` *Scope* items 4 and 5, and `frame/plan.md` *Alternatives considered*, the rows on the hero's `h1`. For *Your part* and the FAQ answer that links it: `frame/design.md` *Scope* item 5, and `frame/plan.md` *Alternatives considered*, the rows on *Your part*.
- Whether the method's names count as copied sentences: `frame/plan.md` *Alternatives considered*, the names rows.
- When a line of own copy is a near copy of a sentence of the specification: `frame/design.md` *Scope* item 5, and `frame/plan.md` *Alternatives considered*, the near-copy rows.
- Which record names and hashes the illustrative run uses: `frame/design.md` *Grounding*, the row on the mockup's record names, and *Scope* item 7.
- Which widths the layout changes at: `frame/design.md` *Scope* item 8, from `mockup.html`. Q3's 480px answer below held for the bands, which the fold of 2026-11-29 takes out.
- Whether the root READMEs change: `frame/design.md` *Scope* item 13.
- Whether `spec/` needs a change: it does not. The site reads the specification as it stands, and nothing in this frame plans an edit there.

| # | Question | Who can answer | Options & what each implies | Default until answered | Status |
|---|---|---|---|---|---|
| Q1 | Does the Cloudflare Pages build, with `site` as its root directory, run with `../spec/` present, pnpm switched to 10.33.0, and Node 24.21.0? No probe here can run Cloudflare's build. It runs on Cloudflare's side, in the owner's account, after the owner links the project. | a measurement: the build log of the first Pages build, which the owner reads after the merge | (a) The log shows the build passing: the settings in `site/README.md` stand. (b) It fails with `UNRESOLVED_IMPORT` on `../../../spec/iadd.md?raw`: Pages did not make the repository's parent directory available. Then set root directory `/`, build command `pnpm --dir site install --frozen-lockfile && pnpm --dir site run build`, output directory `site/dist`, and `site/README.md` changes to match. (c) It shows another pnpm or Node: set `PNPM_VERSION=10.33.0`, or `NODE_VERSION` to the `devEngines` version, as `site/README.md` says. | (a): the settings as `site/README.md` states them | open |
| Q2 | Which sentence length does `no-copied-sentence.test.ts` start from? The frame sets three words. A label the site needs, of three words or more, could match a sentence of the specification by accident. Which labels the site needs is known only once the build writes `ui.ts`. | the work: phase 1 decides it and records it in its phase record | (a) Three words: catches principle 1's lead (`질문은 작업을 붙잡지 않는다.`, three words). (b) Four or more: lets such short sentences through. | three words, raised only where a needed label collides, and the collision written in the phase record | answered 2026-11-28 by the work, phase 1: three words (`trail/phases/phase-1.md`) |
| Q3 | Which width is the one breakpoint below which tables stack (*Scope* item 8)? It depends on the widest table the layout renders, which is drawn only in phase 2. | the work: phase 2 decides it and records it in its phase record | Any width at which the §3 table's four columns no longer fit the content column. | the narrowest width at which the §3 table's columns fit the content column, written as one number in `site.css` | answered 2026-11-28 by the work, round 1's fix pass: 480px, below which the *How IADD differs* tables render as labelled rows (`trail/rounds/round-1.md` finding 3) |
