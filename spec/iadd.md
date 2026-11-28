# IADD: Independent AI-Driven Development

*Specification 0.2.0 · English · [한국어](./iadd.ko.md)*

This document is the source definition of IADD. It defines the method itself, the parent of every product that runs it. It does not define what any one product needs. Two products run IADD today: the Claude Code plugin `agentic` (MichaelYcJo/AgenticSeal) and the app Owlery (MichaelYcJo/owlery). Each product states, in its own definition, the version of this document it follows and where it departs ([Products](#9-products)). The owner set its content on 2026-11-28, from a comparison of the two products' own definitions (MichaelYcJo/owlery#353).

## 1. What IADD is

**IADD — Independent AI-Driven Development.** *Zero Self-Approval: no AI approves its own work.*

The AIs that frame, build, review and inspect a piece of work are independent of one another, and none leans on another's judgment. At the outset of the work, the AI asks the person everything only a person can answer, in one batch. After that no question holds the work: the AI decides it, records it and goes on, and the person reads and answers it when they choose. The person may watch the work at any point and step in to change it, and their word is recorded in the work's records and followed. Otherwise the AIs carry the work to its end. Every other judgment, the frame, each review round, the orchestrator's verification and the inspection, is made by independent AIs, each on work it did not do, and each judgment is a record that the next party reads. The final verdict, the inspection, is decided by an AI independent of the builders, bound to one commit and shown to everyone as a pull request check. The person merges on it.

*Independent* is meant as in an independent audit: a party apart from the one that did the work. It does not mean that the AI acts on its own. IADD is always written in capitals.

An independent AI is a separate session that starts from the records, not one session that takes the parts in turn. It may run the same model: the independence comes from separating the context, not the model. Where a workflow routes a step to another model, it gains the model's independence as well as the context's.

### The parts, in order

```
issue ─▶ routing ─▶ frame ─▶ build ─▶ review rounds ⇄ fixes ─▶ checks ─▶ inspection ─▶ pull request, or the branch ─▶ the person merges
            ▲                                                                                              
            └─ the person answers once, here, and may step in at any later point
```

Every arrow passes through the thread's records ([Names](#7-names)). No part receives another part's context. It receives what the records hold. Which parts a work item needs is decided at the routing, and the workflow says how each part runs ([Products](#9-products)). A run ends at a pull request, or at the branch where the person asked for the branch back, and each product says which it offers.

## 2. Why

**An AI that writes the code and then reports it done has approved its own work.** A person who must re-check every step pays the cost that the AI was meant to save. IADD exists for efficient development through a process of agents, and two things make it: judgment where judgment is needed, and the source documents a judgment is made against. Neither does it alone. An agent that judges everything spends more than the work is worth and drifts from what the source documents decided. An agent that only runs scripts adds nothing a script would not. IADD's verification buys time and stability, and this value decides between two designs that break no rule below. A wrong default costs a rework, and a question that waits costs the person, who costs most, so IADD undoes rather than waits.

### Why independent AIs, not one

1. **An AI's own context confirms its own judgment.** The session that built the work holds the reasons for each of its decisions in its context, so when it reads its result again, it reads it as right for the same reasons. A session without that context judges from the records and the tree alone, so what the builder missed does not pass through unread.
2. **A long context blurs and costs.** A session that carries the whole work piles up context at every step. Earlier decisions sink into it, and every step pays for the whole history. An independent session opens only the records its step needs ([principle 10](#4-the-principles)).
3. **A judgment lasts only through the records.** Only records pass between the parties, so each judgment stands in the thread with its grounds, and anyone can later repeat it the same way.

### What IADD asks of the person

**IADD hands the AI the work it does better, so the person's work changes rather than shrinks.** To hand work over well, the developer has to keep learning. What the person gives sets the quality of every judgment the AIs make: the issue, the answers at the outset, and the source documents every judgment stands on, the policy and the rules among them. Writing better guidance, and reading the records and the inspection well enough to decide a merge, grow with what the developer learns.

## 3. How IADD differs

Compared on 2026-11-28 with three definitions of Agent Driven Development (agentdriven.dev, Remo Jansen's Agent Driven Development, pilotspace's ADD) and with AWS's AI-Driven Development Life Cycle (AI-DLC: its method definition by Raja SP, and `awslabs/aidlc-workflows`).

| | ADD (the three definitions) | AI-DLC | IADD |
|---|---|---|---|
| When the person judges | on the result | at the stages' approval gates, which an autonomous Construction run removes for its Units | once at the outset; may step in at any point, and no question waits on them; merges on the inspection |
| Who judges the AI's work | the person, or the agent that built it | a separate reviewer agent, whose findings support the person's approval | at every step, an AI that did not do that step's work |
| The final verdict | the person's, or the builder's own | the person's | an AI's that built none of the work |
| What the verdict is bound to | not compared | artifact hashes and AI-DLC's own audit trail | one commit, shown as a pull request check |

The three ADD definitions share no workflow. AI-DLC runs separate reviewer agents and binds review evidence to artifact hashes, but a person approves at its stage gates, outside an autonomous Construction run, and holds the final judgment. IADD gives the final judgment to an AI that did not build the work, and binds it to one commit that anyone can read on the pull request.

## 4. The principles

1. **A question never holds the work.** Everything only a person can answer is asked in one batch, at the outset of the work, while the person hands it over, because a later question that waits makes the person the work's bottleneck. A question that arises later is decided by the AI from the code and the policy, or by its default, and recorded with what was asked, what was chosen and why, and the work goes on. The person reads the record when they choose. An answer that differs reverses the decision, and the work follows it. Only a decision where proceeding on a default would be costly to undo, or would reach outside the repository, stops the work, with its reason written beside the question, and then only its own work item stops while the others go on. The person may watch the work at any point and step in, their word is recorded in the thread as ground for the next judgment, and the work follows it. Otherwise the AIs carry the work to its end, talking through the records. When exactly the batch is asked is each product's own.
2. **Whoever made it does not clear it.** No party approves its own work. The party that draws the frame does not build to it, where the workflow has a framer, and the party that inspects built none of the work.
3. **Independent AIs judge at every step, and talk through the thread's records.** Each party reaches its result on its own target. It reads the records the others hand it as claims, never as verdicts, and leans on no other party's context. So one party's mistake does not pass through the next unread.
4. **An inspection belongs to one commit.** Its verdict names the commit it read. It lapses once a commit that touches a file other than the closing records follows that commit. Anyone sees its state on the pull request.
5. **A script answers what is exact, and judgment is spent where meaning is the question.** The suite, the lint and the merge check stay scripts, and a party waits on their exit code. Whether two things mean the same is the judgment IADD delegates. Every claim is labelled `executed`, `read` or `unverified`, so a later reader repeats the act rather than trusting the prose.
6. **A judgment stands on a source document, and is written down with both.** Whoever judges writes the decision, its grounds and the document it judged against into the thread, where the next party reads it and nothing else has to remember it.
7. **A rule is guidance for a judgment, not a sequence to execute.** A party reads a rule for what to weigh, what each option costs, and which signals say a path is not converging. A rule written as "when X ends, do Y" can only be executed, and a party that executes it relays one finding after another without asking whether the work converges.
8. **Some links no party skips on its own judgment, and a mechanism holds each.** No pull request without a cleared inspection is one of them. The list for every workflow is [The invariants](#5-the-invariants-of-every-workflow), and a workflow may hold more.
9. **A mechanism is kept only while what it has caught is worth more than its cost.** A gate, a check, a hook and a rule are each such a mechanism, and existing is no reason to keep one. Each fact is stated in one place, which the others link to.
10. **A document is cut by who opens it and at which step.** A party pays for every byte of each file it opens, so a document holds what one kind of reader needs at one step.
11. **Records are temporary, and code and rules remain.** A thread's records stand until the settle after its release. The settle writes their decisions into the policy documents, and the rules change by what each judgment cost and caught.

## 5. The invariants of every workflow

A workflow is IADD only where these hold, whatever else it holds.

1. **Whoever made it does not clear it.** The session that inspects built none of the work.
2. **One commit.** An inspection names one commit. It is cleared at a branch's head only where each commit that follows it on the branch touches the closing records alone, and it lapses once a commit that touches any other path follows it. The answer is read from the head's committed records alone.
3. **The judging party does not change what it judges.** A party that reviews or inspects does not edit the tree it judges. Nothing is added for it but its record.
4. **The links no party skips are held by a mechanism.** A rule that only asks a party to keep a link is guidance, not an invariant.
5. **The checks the workflow declares pass at the inspected commit.** Their passing runs stand in the thread's records.
6. **The inspection names what produced it.** Its record names the commit it read and its base. Each product states what else its record names of what produced the verdict, such as the sessions that built the work, the session that inspected it and its model, and lists each line it adds ([Products](#9-products)).
7. **No pull request without a cleared inspection, and a person merges.** The verdict shows as a pull request check. No party of the workflow merges.

## 6. The parties

| Party | Its part |
|---|---|
| the person | answers the routing and the questions at the outset, may watch and step in at any point, reads when they choose the questions the AIs decided without waiting, and merges |
| the orchestrator | the session that runs the work: it asks the person at the outset, verifies what each agent hands back, and takes the work to its end, the pull request or the branch the person asked for |
| the framer | draws what the work is and how it is phased, before anybody builds it |
| the crafter | builds each phase against the frame, and fixes what a round finds |
| the proofer | reviews the diff in rounds, compliance with the frame first and then quality |
| the tracer | in a migration, establishes what the original code does, as facts with no verdicts |
| the inspector | the final, independent party: reads every party's record against the issue and the tree at one commit, and decides the inspection |

The five agents are the framer, the crafter, the proofer, the tracer and the inspector, each named for its part of one order. The orchestrator is a session, not an agent. A work item uses the parties its routing names. Who spawns each agent and keeps the order, the orchestrator or code, is each product's ([Products](#9-products)).

## 7. Names

### The rule the names follow

**IADD is the method, and a product only expresses it.** No IADD name is chosen to pair with a product, and no product takes the method's name. The names fall into three layers: the method, the product and the place.

**A name that a reader meets reads one way.** A plain word that already means something where the reader meets it, on the pull request page, inside the coding tool or in the method's own documents, is not taken. A directory and an agent say what each is to whoever meets it first, so neither is named for a metaphor.

### The names

| Name | What it is |
|---|---|
| IADD | the method this document defines, with *Zero Self-Approval* as its line |
| `agentory/` | the place: a repository's records root, formed like *directory* and *repository*, the place where the agents' work is kept |
| the thread | one work item: one issue, one branch and one pull request |
| `agentory/threads/<id>/` | a thread's directory, which holds its records until the settle after its release |
| `frame/` and `trail/` | a thread's design before the build, and what passed between the parties. A record is placed by what it is, never by which party wrote it |
| framer, crafter, proofer, tracer, inspector | the five agents ([The parties](#6-the-parties)) |
| the orchestrator | the session that runs the work |
| the inspection | the inspector's verdict on the work at one commit, and its record `inspection.md` |
| cleared, lapsed, not cleared | the three states of a thread's inspection ([The three states](#87-the-three-states)) |
| `cleared`, `withheld`, `undecided` | the three words of a verdict line |
| the settle | the step after a release that writes the released threads' decisions into the policy documents, decides every open row of their records, and removes their directories |
| the `iadd` block | a fenced block whose info string is `iadd`, the form of every block a script reads fields in |
| `IADD-Routing:` | the commit trailer that names the thread a session's commit belongs to, or reads `no work item` |
| `IADD-Built-By:` | the commit trailer that names the session that built a commit, written by a product that records it |

### Names in Korean

A Korean document names the inspector 검수자, and 최종 검수자 where a text introduces it as the final inspector. It names the inspection 검수, and its three states 합격, 효력을 잃음 and 합격 아님. It writes the Korean name with the English identifier in parentheses at its first use, as `검수자(inspector)`. The agent types, the file names, the verdict words of a `Verdict:` line and every word a script prints stay English.

### Language

The language a repository's own records, commits and pull requests are written in is that repository's answer, stated in `agentory/config.json` ([The root](#81-the-root)).

### Names set aside

Each of these was weighed and failed the rule above, so none is proposed again.

- **For a role or its word:** *planner* (Claude Code's Plan agent and plan mode), *builder* (the word for whichever party builds), *reviewer* (GitHub's requested reviewers, and the `code-review` skill), *verifier* (the `verify` skill), and *auditor*, *referee*, *arbiter* and *guarantor* for the last role.
- **For the last role's record or its states:** *approval* and *approved* (GitHub's review approvals, and Claude Approvals), *passed* and *not passed* ("All checks have passed" on the same page), *judgment* (the word for what an agent spends where meaning is the question), and *verdict*, *clearance* and *guarantee*.
- **For the method:** spec-driven (the code and the policy are the truth, not a spec), Evidence-Driven, Trust Engineering, ACE (Agentic Context Engineering, ICLR 2026, and an agentic coding tool's `.ace/`), AIDD (O'Reilly's AI-Driven Development, and drug discovery), ACODE (the Acode editor), AAD (Azure Active Directory), AADD, Merge on Seal, Delegated Judgment, AI-Judged, ABIC, ACOD, ACRD and AI Turnkey.
- **For the settle:** resolve-threads, which reads as GitHub's review threads (`resolveReviewThread`) on the pull request page.
- **For the records root:** the method's own name (a method is not a place, and its acronym is hard for a newcomer to read as a folder), and, each for a collision, `agentics` (githubnext/agentics), `agency` (agency-agents and Agency Swarm), `agents`, `agentworks`, `agentarium`, `ai-trail`, `inspections` and `iagentics`.

IADD was searched on the web, GitHub, npm, PyPI and arXiv on 2026-11-28, and no method or AI tool used it. Lowercase `iadd` is Python's in-place add, and the name of two small plugins of git and hledger.

## 8. The record forms

Every product writes and reads these forms exactly. A product may add files and lines, and lists each one it adds ([Products](#9-products)).

### 8.1 The root

**A repository's records stand under `agentory/`, and the first line of `agentory/README.md` is `# What IADD keeps in agentory/`.** That line is the marker: a reader takes a directory named `agentory/` as IADD's root only where its `README.md` opens with it.

**`agentory/config.json` holds what the repository says about itself, one key per item.** These are IADD's keys. A product that keeps one of these items keeps it under its key, spelt as here, and states which keys it reads and writes:

| Key | Its value |
|---|---|
| `Mode` | `shared`, where the root is committed beside `docs/`, or `local`, where it stands under the common git directory and is committed nowhere |
| `Commit and pull request language` | the language of the repository's commits and pull requests |
| `Record language` | the language of the thread's records |
| `Broad gate` | the command the chain runs once over the whole tree before the inspection |

A product says which modes it supports.

### 8.2 A thread's directory

| File | The question it answers |
|---|---|
| `routing.md` | who frames, builds and reviews this work, and where it ends, answered at the outset |
| `frame/design.md` | what is built, its scenarios, and the decisions with their grounds |
| `frame/plan.md` | in which phases it is built, which approach was chosen over which, and the judgments made in the run, each with its grounds and its source |
| `frame/questions.md` | which decisions only a person could make, and how each was answered |
| `trail/phases/phase-N.md` | what building one phase found, each departure from the frame among it |
| `trail/rounds/round-N.md` | what one review round read, found and closed |
| `trail/gate.md` | each passing run of the checks the workflow declares |
| `gaps.md` | what was not verified and who answers it |
| `changelog.md` | this thread's entry in the next release's notes |
| `pr.md` | what the pull request body opens with |
| `inspection.md` | whether the inspector cleared the work, against the issue and the tree |

The closing records are `trail/gate.md` and `inspection.md`: the records that may follow the inspected commit. A product may add a closing record, and lists each one it adds.

### 8.3 The `iadd` block

**A field that a script reads stands inside an `iadd` block and nowhere else.** An `iadd` block is a fenced block opened by a line of exactly three backticks and `iadd`, with nothing before or after them, outside every other fence, and closed by a line of three backticks. Every line inside it is a field its kind takes, written `name: value`, and the key of its first line names its kind.

### 8.4 The round record

A round is one file, `trail/rounds/round-N.md`, holding what the proofer found. Who writes it to the tree is each product's ([Products](#9-products)).

- **The round's block** stands outside every finding. It opens with `target:`: `<commit> against <base>`, each one word, for a round that read the branch, or `<commit>, fixes <a>..<b>` for a verifying round. It holds at most one `original:` line.
- **A finding** stands in its own `### <n>. <symptom>` section under the record's one `## Findings` heading, and no two findings share a number. It has one block opened by `severity:`, which is `must` (fix before merge) or `should` (fix, or say why not). The block holds `location:`, each place the defect shows, `evidence:`, each command run (`executed`) or each `path:line` opened (`read`) that the claim rests on, and at most one of `regression:` (a fix pass's own commit made the defect) and `reopens:` (an earlier close does not hold), each naming `round-<N>#<n>`.
- **A finding's close block** opens with `verdict:`, which is `fixed <commit>`, `rejected` or `deferred <home>`, and holds `answer:`, what was done, why the finding does not hold, or where it went. A finding with no close block is open.
- **A confirmation** is a block `confirms: round-<N>#<n>` outside every finding. Each finding of round N closed `fixed` or `rejected` is named by a `confirms:`, `reopens:` or `regression:` line of round N+1.

### 8.5 The inspection

**The inspection is `inspection.md`: one `iadd` block per run of the inspector, appended below the earlier runs' blocks and never edited after its run.** The newest block is the inspection. A block holds:

- `target: <commit> against <base>`, each one word;
- at most one `original:` line;
- one `Verdict:` line, written exactly as `cleared`, `withheld reason: <the claim, its party, its coordinate>` or `undecided question: <the question the records do not answer>`.

A product may add lines that name what else produced the verdict, and lists each one ([The invariants](#5-the-invariants-of-every-workflow), item 6). An undecided question holds no other work, and where it reaches the person, it waits for them at the end of its run ([The principles](#4-the-principles), item 1). Who answers it first, and where the answer is recorded, is each product's ([Products](#9-products)). The inspector then runs again at the new head and appends its block.

### 8.6 The gate record

`trail/gate.md` holds one `iadd` block per passing run, appended below the earlier runs' blocks: `run: <commit> against <base commit>`, each a commit's hash. The newest block is the run the inspection stands on.

### 8.7 The three states

A thread's inspection is in one of three states, read from the newest block of `inspection.md` at the branch's head.

| State | When |
|---|---|
| cleared | the newest block reads `cleared` and names the head, or a commit that only the closing records follow |
| lapsed | the newest block reads `cleared`, and a commit that touches any other path follows the commit it names |
| not cleared | every other case: no `inspection.md`, a newest block reading `withheld` or `undecided`, a block that does not parse, or a commit the head does not descend from |

Whether a merge of the base after the named commit, with the base's commits it brings, is a commit that follows it is each product's, stated in its definition. A ready pull request passes its check only where the thread is cleared.

### 8.8 The trailers

- `IADD-Routing: <thread id>` or `IADD-Routing: no work item`, on a session's commit where the root is shared.
- `IADD-Built-By: <session id>`, optional, on a commit whose building session the product records.

### 8.9 The settle

After a release, the settle shows the rule changes each released thread's `frame/design.md` states, in merge order, and writes each section of the policy documents as its latest decision, checked against the code. It decides every open row of the threads' records, and then removes their directories. The records are then gone, and the code and the rules remain.

## 9. Products

IADD runs as one common workflow, the chain: the framer, the crafter, the proofer's rounds with their fixes, the broad gate, and the inspector. Each product runs the chain on its own harness and holds the invariants its own way.

| Workflow | Harness | Product |
|---|---|---|
| the chain, reference implementation | a Claude Code plugin: an orchestrator session spawns each agent, and a pull request check holds the links no party skips | [`agentic`](https://github.com/MichaelYcJo/AgenticSeal) |
| the Owl Chain | a desktop app's daemon: code keeps the order from the committed records and writes them, and each stage runs in its own sandbox | [Owlery](https://github.com/MichaelYcJo/owlery) |

Where a core more primitive than a product is needed, a sample or a harness-neutral core, it is made in this repository.

**A product that runs IADD states three things in its own definition:**

1. the version of this document it follows;
2. for each principle and each invariant, the rule files that hold it;
3. each place it departs from this document, and each file and line it adds to the record forms.

## 10. Versions

This document is versioned `MAJOR.MINOR.PATCH`. A major version changes a form or an invariant, so a product that followed the earlier version may not follow it. A minor version adds a name, or a principle or form that a product may hold and is not required to. A patch changes wording alone. Anything a product that followed the earlier version must newly hold is a major version. Each version is a tag of this repository.

## References

- MichaelYcJo/owlery#353, the comparison and the owner's decisions of 2026-11-28.
- MichaelYcJo/AgenticSeal `docs/method/iadd.md` at `v0.41.0`, and MichaelYcJo/owlery `docs/iadd.md` at `e472b841`: the two definitions this document merges.
- agentdriven.dev, Remo Jansen's Agent Driven Development, and pilotspace's ADD, read on 2026-11-28.
- AWS, *AI-Driven Development Life Cycle (AI-DLC) Method Definition*, Raja SP, 2025; and [awslabs/aidlc-workflows](https://github.com/awslabs/aidlc-workflows), read on 2026-11-28.
