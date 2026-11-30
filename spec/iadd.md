# IADD: Independent AI-Driven Development

*English · [한국어](./iadd.ko.md)*

This document is the source definition of IADD. It defines the method itself, the parent of every product that runs it, and not what any one product needs. Two products run IADD today: the Claude Code plugin `agentic` (MichaelYcJo/AgenticSeal) and the Owlery app (MichaelYcJo/owlery). Each product is built on IADD and takes from it what serves that product. Each defines its own workflow and records in its own documents ([Products](#8-products)). The owner set this content on 2026-11-28, based on a comparison of the two products' own definitions (MichaelYcJo/owlery#353).

## 1. What IADD is

**IADD — Independent AI-Driven Development.** *Zero Self-Approval: no AI approves its own work.*

The AI sessions that frame, build, review and inspect a piece of work are independent of one another. None of them relies on another's judgment. When the work starts, the AI asks the person, in one batch, everything that only a person can answer. After that, no question holds up the work. The AI decides any question that comes up, records it and moves on, and the person reads and answers it whenever they choose. The person may watch the work at any point and step in to change it. What they say is recorded in the work's records and followed. Otherwise the AI carries the work through to the end. Every other judgment (the frame, each review round, the orchestrator's verification and the inspection) is made by an independent AI session on work it did not do. Each judgment is a record that the next party reads. The final verdict, the inspection, is decided by an AI that is independent of the builders. It is bound to one commit and shown to everyone as a pull request check. The person merges on it.

*Independent* has the sense it has in "independent audit": a party separate from the one that did the work. It does not mean that the AI acts on its own. IADD is always written in capitals.

An independent AI is a separate session that starts from the records. It is not one session taking each part in turn. It may run the same model, because the independence comes from a separate context, not a separate model. Where a workflow routes a step to a different model, the workflow gains independence of model as well as of context.

### The parts, in order

```
issue ─▶ routing ─▶ frame ─▶ build ─▶ review rounds ⇄ fixes ─▶ checks ─▶ inspection ─▶ pull request, or the branch ─▶ the person merges, or a party merges where the person delegated it
            ▲                                                                                              
            └─ the person answers once, here, and may step in at any later point
```

Every arrow passes through the thread's records ([Names](#7-names)). No part receives another part's context, only what the records hold. The parts a work item needs are decided at the routing, and the workflow says how each part runs ([Products](#8-products)). A run ends at a pull request, or at the branch if the person asked to have the branch back. Each product says which of these it offers.

## 2. Why

**An AI that writes the code and then reports it done has approved its own work.** If a person has to re-check every step, they pay the cost that the AI was meant to save. IADD exists to make development efficient through a process carried out by agents. Two things make that work: judgment where judgment is needed, and the source documents that a judgment is made against. Neither is enough on its own. An agent that judges everything spends more than the work is worth and drifts from what the source documents decided. An agent that only runs scripts adds nothing that a script would not. IADD's verification buys time and stability. Where two designs both break no rule below, this value decides between them. A wrong default costs rework. A question that waits costs the person, and the person costs the most. So IADD would rather undo a decision than wait.

### Why independent AI sessions, not one

1. **An AI's own context confirms its own judgment.** The session that built the work holds the reasons for each of its decisions in its context. When it rereads its result, it finds it right for those same reasons. A session without that context judges from the records and the tree alone, so what the builder missed does not slip through unread.
2. **A long context blurs and gets expensive.** A session that carries the whole work accumulates context at every step. Earlier decisions get buried in it, and every step pays for the whole history. An independent session opens only the records its step needs ([principle 10](#4-the-principles)).
3. **A judgment lasts only through the records.** Since only records pass between the parties, each judgment stands in the thread with its grounds. Anyone can later repeat it the same way.

### What IADD asks of the person

**IADD gives the AI the work it does better, so the person's work changes instead of shrinking.** To hand work over well, the developer has to keep learning. What the person provides sets the quality of every judgment the AI makes: the issue, the answers at the outset, and the source documents that every judgment stands on, including the policy and the rules. The developer's skill at writing better guidance, and at reading the records and the inspection well enough to decide a merge, grows as they learn.

## 3. How IADD differs

IADD was compared on 2026-11-28 with three definitions of Agent Driven Development (agentdriven.dev, Remo Jansen's Agent Driven Development, pilotspace's ADD) and with AWS's AI-Driven Development Life Cycle (AI-DLC: its method definition by Raja SP, and `awslabs/aidlc-workflows`).

| | ADD (the three definitions) | AI-DLC | IADD |
|---|---|---|---|
| When the person judges | on the result | at each stage's approval gate; an autonomous Construction run removes these gates for its Units | once at the outset; may step in at any point, and no question waits on them; merges on the inspection, or delegates the merge into a branch that gathers work |
| Who judges the AI's work | the person, or the agent that built it | a separate reviewer agent, whose findings support the person's approval | at every step, an AI that did not do that step's work |
| The final verdict | the person's, or the builder's own | the person's | an AI's (one that built none of the work) |
| What the verdict is bound to | not compared | artifact hashes and AI-DLC's own audit trail | one commit, shown as a pull request check |

The three ADD definitions do not share a workflow. AI-DLC runs separate reviewer agents and binds review evidence to artifact hashes. But a person approves at its stage gates (except during an autonomous Construction run) and holds the final judgment. IADD gives the final judgment to an AI that did not build the work, and binds it to one commit that anyone can read on the pull request.

## 4. The principles

1. **A question never holds up the work.** Everything that only a person can answer is asked in one batch at the outset, while the person is handing the work over. It is asked then because a later question that waits makes the person the work's bottleneck. When a question comes up later, the AI decides it from the code and the policy, or takes its default. The decision is recorded with what was asked, what was chosen and why, and the work goes on. The person reads the record when they choose. If their answer differs, it reverses the decision, and the work follows it. No decision stops the work. A decision that would be costly to undo is still made: the AI takes the option that is easiest to undo and marks it where the person reads before the merge. What waits is an action that leaves the machine: a deployment, a publication, a write to an outside service, a message sent, or a push to a branch the person merges. A repository's policy may name more actions that wait, but it cannot make a decision stop the work. The AI prepares the action and leaves it to the person, and the work goes on to its pull request. A change that stays on the machine, such as a file outside the repository or a local file that holds a secret, leaves nothing behind and waits for no one, though a secret is never committed or sent. The person may watch the work at any point and step in. What they say is recorded in the thread as grounds for the next judgment, and the work follows it. Otherwise the AI sessions carry the work to its end, talking through the records. Each product decides exactly when the batch is asked.
2. **Whoever made it does not clear it.** No party approves its own work. Where the workflow has a framer, the party that draws the frame does not build to it. The party that inspects built none of the work.
3. **Independent AI sessions judge at every step and talk through the thread's records.** Each party reaches its result on its own target. It reads the records the others hand it as claims, never as verdicts, and relies on no other party's context. That way, one party's mistake does not pass through the next party unread.
4. **An inspection belongs to one commit.** Its verdict names the commit it read. It lapses as soon as a later commit touches a file other than the closing records. Anyone can see its state on the pull request.
5. **A script answers what is exact, and judgment is spent where meaning is the question.** The suite, the lint and the merge check stay scripts, and a party waits on their exit code. Whether two things mean the same is the judgment that IADD delegates. Every claim is labelled `executed`, `read` or `unverified`, so a later reader repeats the action instead of trusting the prose.
6. **A judgment stands on a source document, and is written down with both.** Whoever judges writes into the thread the decision, its grounds and the document the judgment was made against. The next party reads it there, and nothing else has to remember it.
7. **A rule is guidance for a judgment, not a sequence to execute.** A party reads a rule to learn what to weigh, what each option costs and which signals show that a path is not converging. A rule written as "when X ends, do Y" can only be executed. A party that executes it relays one finding after another without asking whether the work is converging.
8. **Some links no party skips on its own judgment, and a mechanism holds each.** One of them: no pull request without a cleared inspection. The list that applies to every workflow is [The invariants](#5-the-invariants-of-every-workflow), and a workflow may hold more.
9. **A mechanism is kept only while what it has caught is worth more than its cost.** Gates, checks, hooks and rules are all mechanisms of this kind, and the fact that one exists is no reason to keep it. Each fact is stated in one place, and the other places link to it.
10. **A document is split by who opens it and at which step.** A party pays for every byte of every file it opens, so a document holds what one kind of reader needs at one step.
11. **Records are temporary; code and rules remain.** A thread's records stand until the settle that follows its release. The settle writes their decisions into the policy documents, and the rules change according to what each judgment cost and what it caught.

## 5. The invariants of every workflow

A workflow is IADD only where these hold, whatever else it holds.

1. **Whoever made it does not clear it.** The session that inspects built none of the work.
2. **One commit.** An inspection names one commit. It is cleared at a branch's head only if every commit that follows it on the branch touches nothing but the closing records. It lapses as soon as a following commit touches any other path. The answer is read only from the records committed at the head.
3. **The judging party does not change what it judges.** A party that reviews or inspects does not edit the tree it judges. Nothing is added on its behalf except its record.
4. **The links no party skips are held by a mechanism.** A rule that only asks a party to keep a link is guidance, not an invariant.
5. **The checks the workflow declares pass at the inspected commit.** Their passing runs stand in the thread's records.
6. **The inspection names what produced it.** Its record names the commit it read and its base. Each product states what else the record names about what produced the verdict (for example, the sessions that built the work, the session that inspected it and its model), and lists each line it adds ([Products](#8-products)).
7. **No pull request without a cleared inspection, and a person merges or hands the merge over in advance.** The verdict appears as a pull request check. At the outset, a person may delegate the merge into a branch that gathers work, such as a release branch. A party of the workflow then merges only a pull request whose inspection cleared at its head. The merge that makes a release stays the person's, and no party merges where the person delegated nothing.

### What a cleared inspection promises

A reader may take *cleared* to mean *correct*. It does not mean that. A cleared inspection promises three things about one commit:

- A session that built none of the work read every party's record at that commit against the issue and the tree. It found no claim the tree contradicts, and no two parties whose accounts disagree.
- The checks the workflow declares passed at that commit, and their passing runs stand in the thread's records.
- What the inspection checked is in its record, so a miss can be traced afterwards.

It does not promise:

- that the work has no defect. The declared checks catch what they cover, and nothing more.
- that every claim was checked. A false claim the inspection did not check gets through.
- that every disagreement was seen. Whether two accounts agree is a judgment, and a disagreement the inspection does not see is missed.
- that the design or the code's quality is right. The inspection does not judge them again. Where the workflow has a framer and reviewers, they judge those.
- that the issue asked for the right thing. The inspection judges the work against the issue, not the issue itself.

A cleared inspection holds for its commit alone. When it lapses is in [Names](#7-names).

## 6. The parties

| Party | Its part |
|---|---|
| the person | answers the routing and the questions at the outset; may watch and step in at any point; reads, whenever they choose, the questions the AI decided without waiting; merges, or delegates at the outset the merge into a branch that gathers work |
| the orchestrator | the session that runs the work: it asks the person at the outset, verifies what each agent hands back, and takes the work to its end (the pull request, or the branch the person asked for) |
| the framer | draws up what the work is and how it is phased, before anyone builds it |
| the crafter | builds each phase against the frame, and fixes what a round finds |
| the proofer | reviews the diff in rounds, compliance with the frame first and then quality |
| the tracer | in a migration, establishes what the original code does, as facts with no verdicts |
| the inspector | the final, independent party: reads every party's record against the issue and the tree at one commit, and decides the inspection |

The five agents are the framer, the crafter, the proofer, the tracer and the inspector. Each is named for its part in a single order. The orchestrator is a session, not an agent. A work item uses the parties its routing names. Each product decides who spawns each agent and keeps the order: the orchestrator or code ([Products](#8-products)).

## 7. Names

### The rule the names follow

**IADD is the method, and a product only expresses it.** No IADD name is chosen to match a product, and no product takes the method's name. Names fall into three layers: the method, the product and the place.

**A name has one reading wherever a reader meets it.** A plain word is not taken if it already means something where the reader meets it: on the pull request page, inside the coding tool or in the method's own documents. A directory and an agent each say what they are to whoever meets them first, so neither is named after a metaphor.

### The names

| Name | What it is |
|---|---|
| IADD | the method this document defines, with *Zero Self-Approval* as its tagline |
| the thread | one work item: one issue, one branch and one pull request |
| the thread's records | its design before the build, and what passed between the parties. A record is placed by what it is, never by which party wrote it. It stands until the settle that follows the thread's release. Each product names its records and where they stand |
| framer, crafter, proofer, tracer, inspector | the five agents ([The parties](#6-the-parties)) |
| the orchestrator | the session that runs the work |
| the inspection | the inspector's verdict on the work at one commit, and its record |
| clear, withhold, leave undecided | the three verdicts: the inspector clears the work, withholds it with a reason, or leaves it undecided with a question the records do not answer. An undecided question holds up no other work. Where it reaches the person, it waits for them at the end of its run |
| the closing records | the records written after the inspected commit to close the work, including the inspection's own. Each product names its own |
| cleared, lapsed, not cleared | the three states of a thread's inspection. *Cleared*: the newest verdict clears the work, and nothing but the closing records changed after the commit it names. *Lapsed*: such a verdict stood, but a later commit changed more. *Not cleared*: no verdict that clears the work stands |
| the settle | the step after a release that writes the released threads' decisions into the policy documents, decides every open row of their records, and removes the records |

### Names in Korean

A Korean document calls the inspector 검수자, and uses 최종 검수자 where the text introduces it as the final inspector. It calls the inspection 검수, and its three states 합격, 효력을 잃음 and 합격 아님. At first use, it writes the Korean name followed by the English identifier in parentheses, as in `검수자(inspector)`. The agent types, the file names, the verdict words in a `Verdict:` line and every word a script prints stay in English.

### Language

Each repository answers for itself which language its own records, commits and pull requests are written in. The answer is stated where the product keeps the repository's configuration.

### Names set aside

Each of these was considered and failed the rule above, so none is to be proposed again.

- **For a role or its word:** *planner* (Claude Code's Plan agent and plan mode), *builder* (the word for whichever party builds), *reviewer* (GitHub's requested reviewers, and the `code-review` skill), *verifier* (the `verify` skill), and *auditor*, *referee*, *arbiter* and *guarantor* for the last role.
- **For the last role's record or its states:** *approval* and *approved* (GitHub's review approvals, and Claude Approvals), *passed* and *not passed* ("All checks have passed" on the same page), *judgment* (the word for what an agent spends where meaning is the question), and *verdict*, *clearance* and *guarantee*.
- **For the method:** spec-driven (the code and the policy are the truth, not a spec), Evidence-Driven, Trust Engineering, ACE (Agentic Context Engineering, ICLR 2026, and an agentic coding tool's `.ace/`), AIDD (O'Reilly's AI-Driven Development, and drug discovery), ACODE (the Acode editor), AAD (Azure Active Directory), AADD, Merge on Seal, Delegated Judgment, AI-Judged, ABIC, ACOD, ACRD and AI Turnkey.
- **For the settle:** resolve-threads, which reads as GitHub's review threads (`resolveReviewThread`) on the pull request page.
- **For the records root:** the method's own name (a method is not a place, and a newcomer would find its acronym hard to read as a folder), and, each because of a collision, `agentics` (githubnext/agentics), `agency` (agency-agents and Agency Swarm), `agents`, `agentworks`, `agentarium`, `ai-trail`, `inspections` and `iagentics`.

On 2026-11-28, a search for IADD on the web, GitHub, npm, PyPI and arXiv found no method or AI tool that used the name. Lowercase `iadd` is Python's in-place add, and the name of two small plugins for git and hledger.

## 8. Products

**A product is built on IADD.** It chooses its own harness, workflow and records. No product is defined by another, and this document defines none of them.

| Product | Harness | Its own definition |
|---|---|---|
| [`agentic`](https://github.com/MichaelYcJo/AgenticSeal) | a Claude Code plugin | `docs/method/iadd.md`, and the record forms stated in its `docs/forms/` |
| [Owlery](https://github.com/MichaelYcJo/owlery) | a desktop app's daemon, and the panes of its window | `docs/iadd.md` |

**A product takes from this document what serves it.** This document is a source to consult, not a checklist that a product is checked against. A workflow is IADD where it holds [the invariants](#5-the-invariants-of-every-workflow). Beyond them, each product judges for itself which principles it takes and how, and it states its own workflow and records in its own documents. A change to this document does not ask any product to change. A product weighs the change as it would weigh any other source.

Where a sample more basic than a product is needed, it is made in this repository as one more product built on IADD.

## References

- MichaelYcJo/owlery#353: the comparison, and the owner's decisions of 2026-11-28.
- MichaelYcJo/AgenticSeal `docs/method/iadd.md` at `v0.41.0`, and MichaelYcJo/owlery `docs/iadd.md` at `e472b841`: the two definitions this document merges.
- agentdriven.dev, Remo Jansen's Agent Driven Development, and pilotspace's ADD, read on 2026-11-28.
- AWS, *AI-Driven Development Life Cycle (AI-DLC) Method Definition*, Raja SP, 2025; and [awslabs/aidlc-workflows](https://github.com/awslabs/aidlc-workflows), read on 2026-11-28.
