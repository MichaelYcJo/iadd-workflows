# IADD — one method, many workflows

*English · [한국어](./README.ko.md)*

**IADD, Independent AI-Driven Development.** *Zero Self-Approval: no AI approves its own work.* Independent AIs frame, build, review and inspect a piece of work, each judging work it did not do and talking through the records they leave. No question holds the work: the AI asks the person once at the outset, and after that decides, records and goes on, while the person may watch and step in at any point. An AI that built none of the work decides the final verdict, bound to one commit and shown as a pull request check, and a person merges on it.

This repository holds the method's source document and links each workflow that runs it. It holds no product.

## Pick your workflow

| Workflow | Harness | Product |
|---|---|---|
| the chain, reference implementation | Claude Code plugin | [`agentic`](https://github.com/MichaelYcJo/AgenticSeal) |
| the Owl Chain | desktop app's daemon | [Owlery](https://github.com/MichaelYcJo/owlery) |

## Documents

| Document | Read it when |
|---|---|
| [The specification](spec/iadd.md) | you want to know what IADD is, its principles, its names and its record forms |
| [명세 (한국어)](spec/iadd.ko.md) | the same, in Korean |

## Repository layout

- `spec/`: the source document, in English and Korean
- `site/`: the site at `iadd.akmaios.com`, built once the specification is settled

## Versions

The specification is versioned `MAJOR.MINOR.PATCH`, and each version is a tag of this repository ([Versions](spec/iadd.md#10-versions)). Each product names the version it follows.

## License

[MIT](LICENSE), for the specification, the site and any code in this repository.
