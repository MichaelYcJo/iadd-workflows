# IADD — one method, many products

*English · [한국어](./README.ko.md)*

**IADD, Independent AI-Driven Development.** *Zero Self-Approval: no AI approves its own work.* Independent AI sessions frame, build, review and inspect a piece of work. Each session judges work it did not do, and they talk through the records they leave. No question holds up the work: the AI asks the person once at the outset, then decides, records and moves on. The person may watch and step in at any point. An AI that built none of the work decides the final verdict. The verdict is bound to one commit and shown as a pull request check. A person merges on it, or hands over in advance the merge into a branch that gathers work, such as a release branch.

This repository holds the method's source document: the principles that every product built on IADD follows. It contains no product itself, but links to each one.

**The site:** [iadd-workflows.pages.dev](https://iadd-workflows.pages.dev) shows the method on one page, in English and [Korean](https://iadd-workflows.pages.dev/ko/).

## Products built on IADD

| Product | Harness |
|---|---|
| [`agentic`](https://github.com/MichaelYcJo/AgenticSeal) | a Claude Code plugin |
| [Owlery](https://github.com/MichaelYcJo/owlery) | a desktop app's daemon |

Each product takes what serves it from the specification and defines its own workflow and records.

## Documents

| Document | Read it when |
|---|---|
| [The specification](spec/iadd.md) | you want to know what IADD is, and its principles, invariants and names |
| [명세 (한국어)](spec/iadd.ko.md) | the same, in Korean |

## Repository layout

- `spec/`: the source document, in English and Korean
- `site/`: the site at `iadd.akmaios.com`, served at `iadd-workflows.pages.dev` until that domain is live, built from `spec/` ([how it is built and deployed](site/README.md))

## License

[MIT](LICENSE), for the specification, the site and any code in this repository.
