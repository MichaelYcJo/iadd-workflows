# IADD — one method, many products

*English · [한국어](./README.ko.md)*

**IADD, Independent AI-Driven Development.** *Zero Self-Approval: no AI approves its own work.* Independent AIs frame, build, review and inspect a piece of work, each judging work it did not do and talking through the records they leave. No question holds the work: the AI asks the person once at the outset, and after that decides, records and goes on, while the person may watch and step in at any point. An AI that built none of the work decides the final verdict, bound to one commit and shown as a pull request check, and a person merges on it, or hands over in advance the merge into a branch that gathers work, such as a release branch.

This repository holds the method's source document, the principles every product built on IADD follows. It holds no product, and links each one.

## Products built on IADD

| Product | Harness |
|---|---|
| [`agentic`](https://github.com/MichaelYcJo/AgenticSeal) | a Claude Code plugin |
| [Owlery](https://github.com/MichaelYcJo/owlery) | a desktop app's daemon |

Each product takes from the specification what serves it, and defines its own workflow and records.

## Documents

| Document | Read it when |
|---|---|
| [The specification](spec/iadd.md) | you want to know what IADD is, its principles, its invariants and its names |
| [명세 (한국어)](spec/iadd.ko.md) | the same, in Korean |

## Repository layout

- `spec/`: the source document, in English and Korean
- `site/`: the site at `iadd.akmaios.com`, built from `spec/` ([how it is built and deployed](site/README.md))

## License

[MIT](LICENSE), for the specification, the site and any code in this repository.
