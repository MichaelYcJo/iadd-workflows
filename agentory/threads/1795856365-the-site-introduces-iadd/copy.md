# Copy deck the site's own copy follows

The orchestrator's picks, which override the deck below where they differ (2026-11-29):

- The hero headline is own copy in both languages: English [Hand it over. | Separate AI sessions take it to a PR.]; Korean [이슈를 맡기면, | 서로 독립된 AI가 PR까지 완주합니다.]. The deck's English option A runs to 61 characters, about five lines at 390px, so it is shortened; *Separate AI sessions* uses §1's own word for what *independent* means, where *Independent AI* or *Independent AI sessions* read as an AI acting on its own, which §1 denies (round 8, finding 2). Where a row of section 2 or section 1 differs from these picks (the `headline` key's wording, the final call read from §1, `tones.line` kept), the picks govern.
- The final call to action repeats the hero headline in both languages, so the page makes one promise top and bottom; the specification's line stays read in the pill (*Zero Self-Approval*), the page title, the meta description and the footer.
- A section *Your part* / *사람의 몫* follows *Why* (`frame/plan.md` *Judgments of the run*, the row on the person's part): heading English [AI takes what it does better. | You get better at handing it over.], Korean [AI에게는 더 잘하는 일을, | 사람은 더 잘 맡기는 법을.]; its body is written by the build under Scope item 5's test; `faq.items[3].a` is shortened to the merge and a link to the section, in place of the deck's *keep*.
- After round 9 (2026-11-29, `frame/plan.md` *Judgments of the run*, the row on the hero's name): the hero's `h1` is the method's name read from the specification's title, *Independent AI-Driven Development*, in English on both pages; the outcome line below is no longer the hero's heading but opens the hero's lede as plain text, and the build rewrites the rest of the lede so that it does not say the same thing twice; the final call to action keeps the outcome line as its two-tone heading. *Your part* follows *How it works* and comes before *Why*. These override the two picks above and the pick on *Your part* where they differ.
- Every other row of section 2 is taken as written, and section 3's compromises stand. Round 8 changed three lines after the deck: `how.stations[0].line` ends *the work is under way.*, the Korean `how.heading` says 합격, and the English headline is the pick above.

---

# IADD landing page: copy deck

Source of the current strings: `site/src/i18n/ui.ts` at `0f936bd`, read whole, with `spec/iadd.md` and `spec/iadd.ko.md`. Nothing in the repository was edited.

Direction: lead with the outcome (hand the work over, independent AI sessions take it to a pull request, the person merges). Zero Self-Approval becomes the rule that explains the outcome, not the hook.

Notation: a two-tone heading is written `[first tone | second tone]`. "keep" means the current string stays. `{n}` is the number the page writes through `count`.

---

## 1. Headline options

### English

| | Headline | Note |
|---|---|---|
| **A (recommended)** | [Hand the work over. \| Independent AI carries it to a pull request.] | The outcome in two beats: what the reader does, then what happens. "Independent" is in the headline, and the lede defines it in the next line. 61 characters against 28 today: see the length flags. |
| B | [Hand over the issue. \| Merge the pull request.] | Shortest and most symmetrical: the reader's two actions. It leaves all of the AI's part to the lede, so "independent" is missing from the largest type. |
| C | [One AI session builds it. \| Another clears it. You merge.] | Rule first, in concrete form. Clearer than "No AI approves its own work", but still sells the rule, not the outcome. |

Why A: it is the only one that says who carries the work and how far, and that is the owner's hook.

### Korean

| | Headline | Note |
|---|---|---|
| **A (recommended)** | [이슈를 맡기면, \| 서로 독립된 AI가 PR까지 완주합니다.] | 맡기는 동작 하나와 결과 하나. "완주"가 "끝까지 가져간다"를 한 단어로 말합니다. 28자, 지금(25자)과 거의 같은 길이. |
| B | [이슈 하나가 PR이 될 때까지, \| 서로 독립된 AI가 이어 달립니다.] | 계주 비유. 세션이 여럿이고 기록을 넘겨받는다는 점이 살지만, 비유를 한 번 풀어야 읽힙니다. |
| C | [만든 AI와 검수한 AI는 \| 서로 다른 세션입니다.] | 규칙을 구체적으로 말하는 안. 지금 헤드라인보다 자연스럽지만 여전히 결과가 아니라 규칙을 팝니다. |

Why A: the two languages then make the same promise in the same order (hand over, independent AI, pull request).

### Should the English headline stay read from the specification?

Recommendation: **make the hero headline own copy in both languages**, and keep the specification's line where it reads as a rule.

- Hero: a new own key, `headline: [string, string]`, in `ui.ts` for `en` and `ko`. A read English headline beside an own Korean one would make the two pages promise different things.
- Final call to action: keep reading the specification's line there (*No AI approves its own work.* / *어떤 AI도 자기 작업을 스스로 승인하지 않는다.*). At the bottom of the page, after the reader has seen the run, it lands as the rule behind everything above. The Korean line is stiff as a hook but reads correctly as a stated rule. If the owner wants one headline top and bottom, reuse `headline` there instead.
- The pill (`Zero Self-Approval`), the page title, the meta description and the footer paragraph stay read, unchanged.
- This changes `frame/design.md` *Scope* item 4, which marks the hero headline *read*. `page.ts` keeps `tones.line` for the final call to action.

---

## 2. The deck

### 2.1 Labels and navigation

| Key | Current EN | New EN | Current KO | New KO |
|---|---|---|---|---|
| `languageName`, `languageShort`, `skipToContent`, `primaryNav`, `switchLanguage`, `github`, `issues` | (labels) | keep | (labels) | keep |
| `readSpecShort` | Read the spec | keep | 명세 읽기 | keep |
| `readSpec` | Read the specification | keep | 명세 읽기 | keep |
| `viewOnGithub` | View on GitHub | keep | GitHub에서 보기 | keep |

### 2.2 Hero

| Key | Current EN | New EN | Current KO | New KO |
|---|---|---|---|---|
| `headline` (NEW key; today read from the spec) | No AI approves \| its own work. | [Hand the work over. \| Independent AI carries it to a pull request.] | 어떤 AI도 \| 자기 작업을 스스로 승인하지 않는다. | [이슈를 맡기면, \| 서로 독립된 AI가 PR까지 완주합니다.] |
| `pillTag` | A method, not a tool | the one rule under all of it | 도구가 아니라 방법 | 이 모든 것을 받치는 규칙 하나 |
| `lede.before` | IADD is a way to build software with AI.  | With IADD, you answer what only you can, once. Then  | IADD는 AI와 함께 소프트웨어를 만드는 방법입니다. 변경마다  | IADD에서는 사람만 답할 수 있는 질문에 처음 한 번만 답합니다. 그 뒤로는  |
| `lede.strong` | Separate sessions frame, build, review and inspect | separate AI sessions frame, build, review and inspect the change | 서로 다른 세션이 설계하고, 만들고, 리뷰하고, 검수하며 | 서로 독립된 AI 세션이 설계, 구현, 리뷰, 검수를 이어 가며 |
| `lede.after` |  each change, and each judges only work it did not do. You answer once at the start, and you merge. | , each one checking work it didn’t do. The run never stalls on a question. It ends at a pull request, and the merge is yours. | , 세션마다 자기가 하지 않은 작업만 판단합니다. 질문에는 처음에 한 번 답하고, 머지는 직접 합니다. |  각자 자기가 하지 않은 작업만 검증합니다. 질문 때문에 멈추는 일 없이 PR까지 가고, 머지는 사람이 합니다. |
| `under.before` / `under.after` | Independent AI-Driven Development · runs today in … | keep | Independent AI-Driven Development · 지금 …에서 쓸 수 있습니다 | keep |
| `stats[0].label` | self-approvals | keep | 자기 승인 | 셀프 승인 |
| `stats[1].label` | batch of questions | keep | 질문 묶음 | 질문은 처음 한 번 |
| `stats[2].label` | commit per inspection | keep | 검수가 보는 커밋 | 검수가 묶이는 커밋 |
| `invariantsLabel` | invariants | keep | 불변식 | keep |

### 2.3 Hero card (the pull request)

| Key | Current EN | New EN | Current KO | New KO |
|---|---|---|---|---|
| `card.alt` | A pull request at the end of an IADD run. You answered three questions at the outset. Four separate sessions framed, built, reviewed and inspected the change. The inspection check is cleared at commit {hash}. The merge is yours. | keep | IADD로 끝까지 간 PR입니다. 처음에 질문 세 개에 답했고, 서로 다른 네 세션이 변경을 설계하고, 만들고, 리뷰하고, 검수했습니다. 검수 검사는 커밋 {hash}에서 합격입니다. 머지는 사람이 직접 합니다. | IADD로 PR까지 온 작업입니다. 처음에 질문 세 개에 답했고, 서로 독립된 네 세션이 설계, 구현, 리뷰, 검수를 나눠 맡았습니다. 검수 검사는 커밋 {hash}에서 합격입니다. 머지는 사람이 합니다. |
| `card.top`, `card.branch`, `card.title`, `card.number` | (illustration) | keep | (illustration) | keep |
| `card.sub` | Closes #42 · 3 phases · 2 review rounds | keep | Closes #42 · 단계 3개 · 리뷰 2라운드 | keep |
| `card.outsetHead` | At the outset | keep | 시작할 때 | keep |
| `card.you` | you | keep | 사람 | keep |
| `card.outset` | Answered 3 questions, in one batch | keep | 질문 3개에 한 번에 답함 | keep |
| `card.outsetAfter` | nothing waited on you after | no question waited after that | 그 뒤로 기다린 일 없음 | 그 뒤로 기다린 질문 없음 |
| `card.sessionsHead` | Four sessions, no shared context | keep | 세션 넷, 맥락은 나누지 않음 | 세션 넷, 맥락은 각자 |
| `card.sessions[0]` framer | Drew the frame / built none of it | keep | 설계를 그림 / 만들지는 않음 | 설계함 / 구현은 안 함 |
| `card.sessions[1]` crafter | Built to the frame / cleared none of it | keep | 설계대로 만듦 / 합격시키지는 않음 | 설계대로 구현 / 합격 판정은 안 함 |
| `card.sessions[2]` proofer | Reviewed the diff, 2 rounds / edited none of it | keep | diff를 두 라운드 리뷰함 / 고치지는 않음 | diff 리뷰 2라운드 / 코드는 안 고침 |
| `card.sessions[3]` inspector | Inspected one commit / built none of it | keep | 커밋 하나를 검수함 / 만든 것은 없음 | 커밋 하나를 검수 / 만든 코드 없음 |
| `card.sessions[].id` | session 1–4 | keep | 세션 1–4 | keep |
| `card.checksHead`, `card.checks`, `card.merge` | (illustration) | keep | (illustration) | keep |
| `card.mine` | The run's agents stop here. This one is yours. | The agents stop here. This button is yours. | 실행에 참여한 에이전트는 머지하지 않습니다. 버튼은 직접 누릅니다. | 에이전트는 여기까지입니다. 이 버튼은 사람이 누릅니다. |

### 2.4 Product strip

| Key | Current EN | New EN | Current KO | New KO |
|---|---|---|---|---|
| `stripLead(n)` | Built on IADD today: {n} products | keep | IADD를 바탕으로 만든 제품 {n} 가지 | 지금 IADD로 돌아가는 제품 {n} 가지 |
| `stripSpec` | The specification is open on GitHub | The full spec is open on GitHub | 명세는 GitHub에 공개되어 있습니다 | 명세 전문은 GitHub에 열려 있습니다 |

### 2.5 How it works

| Key | Current EN | New EN | Current KO | New KO |
|---|---|---|---|---|
| `how.nav`, `how.eyebrow` | How it works | keep | 진행 방식 | 작동 방식 |
| `how.heading` | [You stand at both ends. \| AI carries the middle.] | [Issue in. Pull request out. \| No session checks its own step.] | [처음과 끝에는 사람이 있습니다. \| 그 사이는 AI가 맡습니다.] | [이슈에서 PR까지, 한 번에. \| 단계마다 만든 세션과 보는 세션이 다릅니다.] |
| `how.sub` | No session hands its context to the next. Each one writes a record, and the next session starts from the records. Pick a step to see what it reads and what it leaves. | Sessions never share context. Each one leaves a record, and the next starts cold, from the records. Pick a step to see what it reads and what it writes. | 어떤 세션도 자기 맥락을 다음 세션에 넘기지 않습니다. 세션마다 기록을 남기고, 다음 세션은 그 기록에서 출발합니다. 단계를 하나 골라 무엇을 읽고 무엇을 남기는지 보세요. | 세션끼리는 맥락을 주고받지 않습니다. 각자 기록을 남기고, 다음 세션은 그 기록에서 새로 시작합니다. 단계를 눌러 무엇을 읽고 무엇을 남기는지 확인해 보세요. |
| `how.specLink`, `how.railLabel` | (labels) | keep | (labels) | keep |
| `how.youFirst` | You answer once | keep | 처음에 한 번 답함 | keep |
| `how.youLast` | You merge | keep | 직접 머지 | keep |
| `how.youLine` | watch whenever you like, and step in · what you say goes into the records, and the work follows it | watch any time, step in any time · what you say goes on record, and the work follows it | 보고 싶을 때 보고, 필요하면 끼어듦 · 한 말은 기록에 남고 작업은 그 말을 따라감 | keep |
| `how.orchName` | orchestrator session | keep | orchestrator 세션 | keep |
| `how.orchLine` | puts your questions to you first · checks each agent’s hand-back · takes the work to the pull request | keep | 처음에 질문을 모아 묻고 · 에이전트가 넘긴 것을 확인하고 · PR까지 작업을 끌고 감 | keep |
| `how.stations[0].line` (The outset) | You settle the routing and every open question that needs you, in one sitting. | Pick the route and answer what only you can. One sitting, and the work is off. | 라우팅을 정하고, 직접 답해야 할 질문에 한자리에서 모두 답합니다. | 라우팅을 정하고, 직접 답해야 하는 질문을 한자리에서 끝냅니다. 그러면 작업이 출발합니다. |
| `how.stations[1].line` (Frame) | Writes down what to build and in which phases. Leaves the building to others. | Decides what gets built, and in which phases. Builds none of it. | 무엇을 어떤 단계로 만들지 적습니다. 직접 짓지는 않습니다. | 무엇을 어떤 단계로 만들지 정합니다. 구현에는 손대지 않습니다. |
| `how.stations[2].line` (Build) | Turns the frame into commits, phase by phase, and makes the fixes a review asks for. | keep | 설계를 단계별로 커밋으로 옮기고, 리뷰가 요구한 수정을 합니다. | 설계를 단계별 커밋으로 옮기고, 리뷰에서 나온 지적을 고칩니다. |
| `how.stations[3].line` (Review ⇄ fixes) | Reads the diff round after round, the frame first and the craft second. Changes nothing. | Reads the diff in rounds: does it match the frame, then is it good. Changes nothing. | 라운드마다 diff를 읽되, 설계에 맞는지부터 보고 품질은 그 뒤에 봅니다. 아무것도 고치지 않습니다. | 라운드를 돌며 diff를 읽습니다. 설계대로인지가 먼저, 품질은 그다음입니다. 코드는 한 줄도 고치지 않습니다. |
| `how.stations[4].line` (Checks) | Tests, lint and the merge check, run as scripts. They answer with an exit code. | keep | 테스트, 린트, 머지 검사를 스크립트가 돌리고, 종료 코드로 답합니다. | 테스트, 린트, 머지 검사는 스크립트가 돌립니다. 답은 종료 코드입니다. |
| `how.stations[5].line` (Inspection) | Holds every record up to the issue and to the tree at a single commit. Built none of it. | The final call. Holds every record up to the issue and the tree at a single commit. Built none of it. | 커밋 하나를 두고 모든 기록을 이슈와 트리에 맞춰 봅니다. 만든 것은 하나도 없습니다. | 최종 판정입니다. 커밋 하나를 놓고 모든 기록을 이슈와 트리에 대조합니다. 만든 코드는 한 줄도 없습니다. |
| `how.stations[6].line` (Pull request) | A check on the pull request carries the inspection's verdict. You press merge. | A check on the pull request carries the inspection's verdict. The merge button is yours. | 검수 결과가 PR에 검사로 뜨고, 머지 버튼은 사람이 직접 누릅니다. | PR에 뜬 검사 하나가 검수 결과를 알려 줍니다. 머지 버튼은 사람 몫입니다. |
| `how.stations[].role`, `.title`, `.record` | (labels) | keep | (labels) | keep |
| `how.and`, `how.io.*`, `how.recordsName` | (labels) | keep | (labels) | keep |
| `how.recordsLine` |  · the issue, its branch and its pull request share them. Each step reads them and adds to them. | keep |  · 이슈와 브랜치, PR이 함께 쓰는 기록입니다. 단계마다 이것을 읽고 덧붙입니다. | keep |
| `how.legend.*` | you / an independent AI session / a script | keep | 사람 / 독립된 AI 세션 / 스크립트 | keep |
| `how.branch`, `how.side[]`, `how.sideNew`, `how.sideYou`, `how.ctxReads`, `how.ctxWrites` | (illustration labels) | keep | (illustration labels) | keep |
| `how.captionLead` + `how.caption` | An illustrative run. Its record names are generic: every product chooses its own, and where to keep them. | keep | 예시 실행입니다. 여기 쓴 기록 이름은 설명을 위한 것이고, 기록을 부르는 이름과 두는 곳은 제품마다 다릅니다. | keep |
| `how.pause`, `how.play` | Pause / Play | keep | 멈춤 / 재생 | keep |

#### The window's panels (`how.panels[]`)

Every `path`, `who`, `reads`, `writes`, question, finding, command and chip stays. Only these sentences change:

| Key | Current EN | New EN | Current KO | New KO |
|---|---|---|---|---|
| `panels[0].lines` last line | The work starts. From here no question waits for an answer. | The work starts. From here on, it doesn’t stop to ask. | 작업이 시작됩니다. 이제 어떤 질문도 답을 기다리지 않습니다. | 작업 시작. 여기서부터는 물어보려고 멈추지 않습니다. |
| `panels[1].lines` last line | The framer stops here. Another session builds to its frame. | keep | framer는 여기서 멈춥니다. 이 설계대로 짓는 것은 다른 세션입니다. | keep |
| `panels[2].lines` last line | The crafter reports it built. It does not report it right. | The crafter says “built”. Saying “right” is another session’s job. | crafter는 다 지었다고 보고합니다. 맞게 지었다고는 말하지 않습니다. | crafter가 하는 말은 “다 지었다”까지입니다. “맞게 지었다”는 다른 세션이 말합니다. |
| `panels[3].lines` first and last line | (comment and closing line) | keep | (comment and closing line) | keep |
| `panels[4].lines` first and last line | (comment and closing line) | keep | (comment and closing line) | keep |
| `panels[5].lines` | (all) | keep | (all) | keep |
| `panels[6].pr.mine` | Yours to press. | keep | 버튼은 직접 누릅니다. | 누르는 것은 사람입니다. |
| `panels[6].lines` | The pull request opens only once the inspection is cleared. One more code commit, and the inspection lapses. | keep | 검수가 합격이어야 PR이 열립니다. 코드 커밋을 하나 더 올리면 검수는 효력을 잃습니다. | keep |

#### The block on principle 1 (`how.undo`)

| Key | Current EN | New EN | Current KO | New KO |
|---|---|---|---|---|
| `how.undo.after` | Reversing a choice costs less than waiting on one. | Undoing a wrong call is cheaper than waiting for the right one. | 기다리는 것보다 되돌리는 쪽이 비용이 덜 듭니다. | 틀리면 되돌리면 됩니다. 기다리는 쪽이 더 비쌉니다. |
| `how.undo.paragraphs[0].lead` | A later question is decided, not parked. | keep | 나중에 생긴 질문은 미뤄 두지 않고 정합니다. | 나중에 생긴 질문은 쌓아 두지 않고 바로 정합니다. |
| `how.undo.paragraphs[0].text` |  The AI settles it from the code and the policy, writes down the question, its choice and the reason, and keeps going. Read it whenever you like; answer differently and the choice is reversed. | keep |  AI가 코드와 정책을 근거로 정하고, 질문과 고른 답과 그 이유를 적어 둔 뒤 하던 일을 이어 갑니다. 기록은 원할 때 읽으면 되고, 다르게 답하면 그 결정은 뒤집힙니다. | keep |
| `how.undo.paragraphs[1].lead` | Nothing stops. One kind of action waits. | keep | 멈추는 일은 없습니다. 기다리는 행동이 한 가지 있을 뿐입니다. | 작업은 멈추지 않습니다. 기다리는 것은 한 종류의 행동뿐입니다. |
| `how.undo.paragraphs[1].text` |  A choice that would be hard to undo is not put off either: the AI takes the option easiest to reverse and flags it for you to read before you merge. Only actions that leave your machine wait for you: deploying, publishing, writing to an outside service, sending a message, pushing to a branch you merge. Each is set up for you to carry out yourself, while the rest of the work goes ahead to its pull request. |  Even a call that’s hard to undo gets made: the AI picks the most reversible option and flags it for you to read before you merge. What waits for you is anything that leaves your machine: deploying, publishing, writing to an outside service, sending a message, pushing to a branch you merge. The AI gets each one ready and hands it to you, and the run keeps moving toward its pull request. |  되돌리기 어려운 결정이라도 미루지 않습니다. 가장 쉽게 되돌릴 수 있는 쪽을 고르고, 머지 전에 눈에 띄게 표시해 둡니다. 배포하기, 공개하기, 외부 서비스에 쓰기, 메시지 보내기, 사람이 머지할 브랜치로 push하기처럼 머신 바깥에 닿는 행동만 사람을 기다립니다. 이런 일은 사람이 직접 하도록 준비만 해 두고, 나머지 작업은 멈추지 않고 PR까지 이어집니다. | keep |

### 2.6 Why

The heading is read from the specification and stays.

| Key | Current EN | New EN | Current KO | New KO |
|---|---|---|---|---|
| `why.nav`, `why.eyebrow`, `why.specLink` | (labels) | keep | (labels) | keep |
| `why.sub` | Checking every step yourself spends the time the AI was supposed to save you. A smarter model does not fix that. A second session that never saw the first one’s reasons does. | If you have to re-check every step, the AI saved you nothing. The fix isn’t a smarter model. It’s a second session that never saw the first one’s reasoning. | 모든 단계를 직접 다시 살펴야 한다면, AI에게 맡겨 아끼려던 시간이 고스란히 사람에게 돌아옵니다. 해법은 더 똑똑한 모델이 아닙니다. 첫 세션의 이유를 한 번도 본 적 없는 두 번째 세션입니다. | 단계마다 직접 다시 들여다봐야 한다면 AI에게 맡긴 보람이 없습니다. 답은 더 똑똑한 모델이 아니라, 첫 세션의 이유를 본 적 없는 두 번째 세션입니다. |
| `why.one.title` | One session | keep | 세션 하나 | keep |
| `why.one.chip` | self-approved | keep | 스스로 승인함 | 셀프 승인 |
| `why.one.boxes[0].cap`, `.items` | (illustration) | keep | (illustration) | keep |
| `why.one.boxes[0].out` | “Looks right. Done.” | “Looks good to me. Done.” | “맞아 보입니다. 끝.” | “문제없어 보입니다. 완료.” |
| `why.one.footLead` | It checks the result against the reasons that produced it. | It grades the result with the same reasons that produced it. | 결과를 만든 그 이유로 결과를 다시 봅니다. | 결과를 만든 바로 그 이유로 결과를 채점합니다. |
| `why.one.foot` |  The limits never reset, and nobody was placed to notice. |  The limits never reset, and no one is in a position to notice. |  한도는 초기화되지 않는데, 그것을 알아챌 자리에 아무도 없습니다. |  한도가 초기화되지 않는데도, 알아챌 자리에 아무도 없습니다. |
| `why.many.title` | Independent sessions | keep | 독립된 세션들 | 서로 독립된 세션 |
| `why.many.chip` | judged by another | checked by another | 다른 쪽이 판단함 | 다른 세션이 검증 |
| `why.many.boxes[]` | (illustration) | keep | (illustration) | keep |
| `why.many.footLead` | The proofer has only the records and the tree to go on. | keep | proofer에게는 기록과 트리밖에 없습니다. | keep |
| `why.many.foot` |  So the reset the builder never questioned is the first thing it finds. | keep |  그래서 만든 쪽이 의심하지 않은 초기화 문제를 가장 먼저 찾아냅니다. | keep |
| `why.gap` | no shared context / records / the tree at a commit | keep | 맥락 공유 없음 / 기록 / 커밋 하나의 트리 | keep |

### 2.7 One commit

| Key | Current EN | New EN | Current KO | New KO |
|---|---|---|---|---|
| `commit.nav`, `commit.eyebrow` | One commit | keep | 커밋 하나 | keep |
| `commit.heading` | [Cleared means cleared at one commit. \| Push code past it, and it lapses.] | [Cleared at one commit. \| Push code past it, and the verdict lapses.] | [합격은 커밋 하나에 대한 합격입니다. \| 그 뒤에 코드를 올리면 효력을 잃습니다.] | [합격은 그 커밋까지만. \| 코드가 더 올라오면 효력을 잃습니다.] |
| `commit.sub` | An inspection is a record tied to the commit it read, and the pull request shows its state to everyone who opens it. | No “it passed last week”. Every inspection carries the hash of the commit it read, and whoever opens the pull request sees whether it still stands. | 검수는 자기가 읽은 커밋에 묶인 기록이고, 그 상태는 PR을 여는 누구에게나 보입니다. | “지난주엔 통과했는데”는 없습니다. 검수에는 읽은 커밋이 적혀 있고, 지금도 유효한지는 PR을 여는 누구나 확인할 수 있습니다. |
| `commit.specLink`, `commit.statesLabel`, `commit.branch`, `commit.note` | (labels) | keep | (labels) | keep |
| `commit.commits[]` (messages, paths, chips) | (illustration) | keep | (illustration) | keep |
| `commit.verdicts[0]` | inspection · cleared @ {hash} / The commit after it touched the closing records alone. / you may merge | keep | 검수 · 합격 @ {hash} / 그 뒤의 커밋은 마감 기록만 건드렸습니다. / 머지할 수 있음 | keep |
| `commit.verdicts[1]` | inspection · lapsed / {later} touched a path outside the closing records, so the work needs a new inspection. / check fails | keep | 검수 · 효력을 잃음 / {later}이 마감 기록 밖의 경로를 건드려서, 작업을 다시 검수해야 합니다. / 검사 실패 | keep |
| `commit.verdicts[2]` | inspection · not cleared / The inspector withheld it and gave its reason. The work opens no pull request until a new inspection clears it. / no pull request | keep | 검수 · 합격 아님 / 검수자가 까닭을 밝혀 보류했습니다. PR은 열리지 않습니다. / PR 없음 | keep |

### 2.8 How IADD differs

The table and the paragraph under it are read from the specification and stay.

| Key | Current EN | New EN | Current KO | New KO |
|---|---|---|---|---|
| `differs.eyebrow`, `differs.specLink` | (labels) | keep | (labels) | keep |
| `differs.heading` | [An AI gives the final verdict. \| Not the one that wrote the code.] | [The final verdict comes from an AI. \| Just not the one that wrote the code.] | [마지막 판정은 AI가 내립니다. \| 코드를 쓴 AI는 아닙니다.] | [최종 판정도 AI가 합니다. \| 단, 코드를 쓴 그 AI는 아닙니다.] |
| `differs.sub` | Other methods leave the last call to you, or to the agent that wrote the code. IADD hands it to a session that took no part in the build, and leaves the merge to you. | In the methods compared here, the last call lands on you, or on the agent that wrote the code. IADD gives it to a session that took no part in the build. You keep the merge. | 다른 방법은 마지막 판단을 사람에게 두거나, 코드를 쓴 에이전트에게 맡깁니다. IADD는 그 판단을 만드는 데 끼지 않은 세션에 맡기고, 머지는 사람에게 남깁니다. | 아래 비교한 방법들은 마지막 판단을 사람에게 넘기거나 코드를 쓴 에이전트에게 맡깁니다. IADD에서는 만드는 데 끼지 않은 세션이 판정하고, 머지는 사람이 쥡니다. |

### 2.9 Invariants and principles

Each item's title and first sentence are read from the specification and stay.

| Key | Current EN | New EN | Current KO | New KO |
|---|---|---|---|---|
| `invariants.nav`, `invariants.eyebrow`, `invariants.specLink` | (labels) | keep | (labels) | keep |
| `invariants.heading(n)` | [Every IADD workflow \| holds these {n}.] | [{N} things no IADD workflow \| gets to skip.] (`sentenceStart(count)` in the first tone) | [IADD workflow라면 \| 이 {n} 가지를 모두 지킵니다.] | [IADD라고 부르려면 \| 이 {n} 가지는 지켜야 합니다.] |
| `invariants.sub` | Everything beyond them is each product’s own choice. | Break one and it isn’t IADD. Everything else is the product’s call. | 그 밖의 것은 모두 제품마다 스스로 고릅니다. | 하나라도 빠지면 IADD가 아닙니다. 나머지는 제품이 정합니다. |
| `invariants.keyChip` | held by a mechanism | keep | 메커니즘이 지킴 | keep |
| `principles.heading(n)` | [{N} principles \| behind them] | keep | [원칙 {n} 가지가 \| 그 뒤를 받칩니다] | [그 밑에는 \| 원칙 {n} 가지가 있습니다] |
| `principles.specLink` | Read them in full | keep | 전문 읽기 | keep |

### 2.10 Products

Each card's tag, name and line are read from the specification and stay.

| Key | Current EN | New EN | Current KO | New KO |
|---|---|---|---|---|
| `products.nav`, `products.eyebrow`, `products.specLink` | (labels) | keep | (labels) | keep |
| `products.heading(n)` | [A method first. \| So far, {n} products have been made from it.] | [A method, not a tool. \| {N} products run it today.] (singular: "{N} product runs it today.") | [방법이 먼저입니다. \| 지금은 그 위에서 제품 {n} 가지가 돌아갑니다.] | [IADD는 도구가 아니라 방법입니다. \| 지금 쓸 수 있는 제품은 {n} 가지입니다.] |
| `products.sub` | Each picks its own harness, workflow and records, and writes them down in its own documents. | keep | 제품마다 harness와 workflow, 기록을 스스로 고르고, 자기 문서에 적어 둡니다. | keep |
| `products.note` | Beyond the invariants, each product decides for itself what to adopt, and an edit to the specification obliges none of them to follow. | keep | 불변식 말고는 무엇을 가져갈지 제품마다 스스로 정합니다. 명세가 바뀌어도 제품이 그에 맞춰 바뀌어야 하는 것은 아닙니다. | keep |

### 2.11 FAQ

| Key | Current EN | New EN | Current KO | New KO |
|---|---|---|---|---|
| `faq.nav`, `faq.eyebrow` | FAQ | keep | 자주 묻는 질문 | keep |
| `faq.heading` | Questions | Questions, answered | 질문 | 궁금할 만한 것들 |
| `faq.sub` | The specification is one document. Read it in full, in … or …. | keep | 명세는 문서 하나에 모두 담겨 있습니다. … 또는 …로 읽어 보세요. | keep |
| `faq.items[0].q` | Is “independent” another word for autonomous? | Does “independent” mean the AI runs on its own? | “독립”이라는 말은 AI가 혼자 움직인다는 뜻인가요? | keep |
| `faq.items[0].a` | No. Think of an independent audit: the party that judges is not the party that did the work. You can look in on the run whenever you like and redirect it. Your word goes into the records, and the run follows it. | keep | 아닙니다. 독립 감사를 떠올리면 됩니다. 판단하는 쪽이 작업한 쪽과 다르다는 뜻입니다. 진행 중인 작업은 언제든 들여다보고 방향을 바꿀 수 있습니다. 그때 한 말은 기록에 남고, 작업은 그 말을 따릅니다. | keep |
| `faq.items[1].q` | Do the sessions need different models? | keep | 세션마다 다른 모델을 써야 하나요? | keep |
| `faq.items[1].a` | No. Each session starts fresh from the records, so what keeps it independent is the context it does not share, not the model it runs. Sending a step to another model adds that model’s independence on top. | keep | 아닙니다. 세션마다 기록에서 새로 시작하므로, 독립을 만드는 것은 모델이 아니라 나누지 않는 맥락입니다. 한 단계를 다른 모델로 돌리면, 모델이 다르다는 점이 독립에 더해집니다. | keep |
| `faq.items[2].q` | What if the AI decides a later question wrong? | What if the AI makes the wrong call while I’m away? | AI가 나중에 생긴 질문을 잘못 정하면요? | 자리를 비운 사이 AI가 잘못 정하면 어떻게 되나요? |
| `faq.items[2].a` | The record holds the question, the choice and the reason. Answer differently and the choice is undone, and the work follows your answer. Redoing a wrong default costs less than holding the work until you reply. | Every call it makes is on record: the question, the choice, the reason. Answer differently and the choice is undone, and the work follows your answer. Redoing a wrong default costs less than stalling the work until you reply. | 질문과 고른 답, 그 이유가 기록에 남습니다. 다르게 답하면 그 결정은 되돌아가고, 작업은 새 답을 따릅니다. 틀린 기본값을 바로잡는 비용이 답을 기다리며 작업을 세워 두는 비용보다 적습니다. | keep |
| `faq.items[3].q` | If an AI gives the final verdict, what is left for me? | keep | 마지막 판정을 AI가 내린다면, 사람에게는 무엇이 남나요? | keep |
| `faq.items[3].a` | The merge, and what every judgment stands on: the issue, your answers at the outset, and the policy and rules the run is held to. Those set the quality of the whole run. Your part moves there; it does not get smaller. | keep | 머지, 그리고 모든 판단이 기대는 것들입니다. 이슈, 처음에 한 답, 실행이 따르는 정책과 규칙이 실행 전체의 질을 정합니다. 사람의 일은 줄지 않고 그쪽으로 옮겨 갑니다. | keep |
| `faq.items[4].q` | Can the inspector fix what it finds? | keep | 검수자가 찾은 것을 직접 고칠 수 있나요? | keep |
| `faq.items[4].a` | No. Whoever reviews or inspects leaves the tree as it found it and adds only its record. What the inspector hands back is a verdict: the work cleared, or a reason or an open question that keeps it from being cleared. | keep | 아닙니다. 리뷰하거나 검수하는 쪽은 트리를 그대로 두고 자기 기록만 더합니다. 검수자가 내놓는 것은 판정 하나입니다. 합격이거나, 합격을 막는 까닭이나 아직 답이 없는 질문입니다. | keep |
| `faq.items[5].q` | Is IADD a tool I install? | keep | IADD는 설치하는 도구인가요? | keep |
| `faq.items[5].a` | No, IADD is the method. What you install is a product built on it, and each product defines its own workflow and records. The ones running today are listed above. | keep | 아닙니다. IADD는 방법입니다. 설치하는 것은 그 위에 만든 제품이고, 제품마다 자기 workflow와 기록을 정합니다. 지금 쓸 수 있는 제품은 위에 있습니다. | keep |

### 2.12 Final call to action, footer, 404

| Key | Current EN | New EN | Current KO | New KO |
|---|---|---|---|---|
| final headline (read from the spec) | No AI approves \| its own work. | keep read (see section 1) | 어떤 AI도 \| 자기 작업을 스스로 승인하지 않는다. | keep read (see section 1) |
| `finalRead` | Read the method | keep | 방법 읽기 | keep |
| `finalReadNote` | one document | keep | 문서 하나 | keep |
| `footerSpec`, `footerProducts`, `footerRepository`, `domain` | (labels) | keep | (labels) | keep |
| `notFoundTitle`, `notFoundHome` | (labels) | keep | (labels) | keep |

---

## 3. Where truth or the near-copy guard forced a compromise

1. **Headline, "carries it to a pull request".** The specification's §1 says the AI sessions carry the work to its end. The headline shares *AI* and *carry* with it and differs by three content words (*independent* added, *work* dropped, *end* → *pull request*), so it passes, but by one word. "takes it" is the safer verb if a reviewer objects. The Korean (*PR까지 완주합니다*) shares no verb with the Korean sentence.
2. **The pill tag cannot state the rule in plain words.** "No AI signs off on its own work" or "만든 AI는 합격시키지 못합니다" would each be a near copy (the §1 line; principle 2's lead). The tag therefore points at the rule ("the one rule under all of it") and the pill's read name states it.
3. **"Nothing waited on you" narrowed to questions.** `card.outsetAfter` said *nothing waited on you after*. An action that leaves the machine does wait, so the new line claims only that no question waited. The lede says "never stalls on a question" for the same reason, and avoids the specification's own clause *no question holds the work*.
4. **`how.orchLine` kept.** The natural rewrite, "verifies what each agent hands back", is a clause of the specification's party table word for word.
5. **`how.stations[6].line` and `commit.sub`.** "The verdict shows up as a check on the pull request" and "the inspection names the commit it read" are each within two content words of a specification sentence. The station keeps its current first sentence; `commit.sub` says "carries the hash of the commit it read". The specification says the record *names the commit*; "hash" is the site's word for that and the illustration already shows one.
6. **`how.undo.paragraphs[1].text`.** The current English ends "the rest of the work goes ahead to its pull request", close to the specification's clause *the work goes on to its pull request*. The new text says "the run keeps moving toward its pull request".
7. **`faq.items[0].a` kept.** A crisper answer ("independent as in an independent audit") repeats the specification's clause.
8. **No speed or savings claim.** `why.sub` says "the AI saved you nothing" only as the condition the specification itself states (a person who must re-check every step pays the cost the AI was meant to save). Nothing in the deck says faster, cheaper or how much.
9. **"The fix isn't a smarter model"** (`why.sub`, already in the current copy) is the site's inference from *the independence comes from separating the context, not the model*. The specification does not say a better model fails. Kept because it lands; drop the middle sentence if the owner wants only what the specification holds.
10. **Korean "셀프 승인"** (`stats[0].label`, `why.one.chip`) departs from the specification's *스스로 승인*. It is how Korean developers say it, and both slots are labels the guard does not reach. Owner's call.
11. **`differs.sub`: "the methods compared here"** in place of "Other methods". The specification compared a named set, not every method.

## 4. Length flags (check at 390px)

| Key | Change |
|---|---|
| `headline` EN | 61 characters against 28. Three lines on desktop, about five on a phone at the current size. Option B (43 characters) is the fallback. |
| `lede` EN / KO | About 215 against 190 characters; about 130 against 115. |
| `how.heading` EN / KO | 58 against 46 characters; 37 against 30. |
| `how.stations[5].line` EN / KO | "The final call." / "최종 판정입니다." added in front. |
| `how.stations[0].line` KO | One short sentence added. |
| `commit.sub` EN / KO | About 150 against 115 characters; about 70 against 45. |
| `pillTag` EN / KO | 28 against 20 characters; 16 against 10. The pill sits on one line at 390px today with little room to spare. |
| `invariants.sub` EN / KO | A second short sentence added. |

## 5. Implementation notes

- `how.nav` in Korean changes to 작동 방식; the hero's second button and the navigation use the same key.
- `invariants.heading(n)` moves the number into the first tone; the signature does not change.
- `products.heading(n)` needs the singular verb ("runs") where `n === 1`.
- The hero headline as own copy needs the new `headline` key, a change to `Hero` to read it, and a change to `frame/design.md` *Scope* item 4.
