# Review round 4: 1795856365-the-site-introduces-iadd

```iadd
target: 683cca4 against origin/main
```

This round reviews the landing page that phases 4 to 7 built after the owner rejected the site's look on 2026-11-29. The range that carries the new work is `fa28b40..683cca4`. The site was largely rewritten, so the round reviewed `site/` whole against the frame as it stands at `683cca4`, not only the delta. The base is `origin/main` at `5ca6dc1`, which `git ls-remote origin refs/heads/main` still printed (executed). The range holds one merge of the base, `bfc8110`. Its combined diff is empty (`git show --format= --cc bfc8110`, executed), so the merge resolved nothing by hand. What it brought in is PR #14's rewrite of principle 1, which this round holds the page against. The branch's own commits change no file of `spec/` (`git log --no-merges fa28b40..683cca4 ^origin/main -- spec` printed nothing, executed).

The round worked in the worktree the prompt names, read only. It built `site/` there, served `dist/` with `astro preview` on port 4396, and stopped that server by its recorded PID. Its probes stand under the round's scratch directory, `<scratchpad>/1795856365-the-site-introduces-iadd/round-4/`. It read `routing.md`, `frame/design.md`, `frame/plan.md`, `frame/questions.md`, `gaps.md`, `changelog.md` and `pr.md` whole at `683cca4`. It then read `trail/phases/phase-4.md` to `phase-7.md` whole, `round-3.md` whole, and the headings and coordinates of `round-1.md` and `round-2.md`. `Commit and pull request language` is English, so no `pr.<lang>.md` stands. No `agentory/parity.json` stands, so no parity comparison is owed. Round 3 opened no finding and closed none `fixed` or `rejected`, so no earlier finding is owed a `confirms:`, `regression:` or `reopens:` line.

Carried from earlier rounds and not re-established: round 3's reading of `site.yml` and of the link check's configuration. Neither changed in the range, apart from a comment in `site.yml`. Re-established here: the build, the copy against both specification files, the invented hashes, the tokens, and the layout at widths the phases did not test.

## Findings

### 1. Own copy restates sentences of the specification nearly word for word, in both languages

```iadd
severity: must
location: `site/src/i18n/ui.ts:370`, `site/src/i18n/ui.ts:701`, `site/src/i18n/ui.ts:720`, `site/src/i18n/ui.ts:733`, `site/src/i18n/ui.ts:749`, `site/src/i18n/ui.ts:1145`, `site/src/i18n/ui.ts:1177`, `site/src/i18n/ui.ts:1181`, `site/src/i18n/ui.ts:1193`
evidence: executed `pnpm --dir site exec node test_tmp_round4_dump.mjs <worktree>` (every string of `ui.ts`, 1091 of them) and `python3 -I test_tmp_round4_copies.py <worktree> strings.jsonl` (longest shared run of words with any specification sentence, case and punctuation folded); read `spec/iadd.md:5`, `spec/iadd.md:11`, `spec/iadd.md:15`, `spec/iadd.md:49`, `spec/iadd.md:112`, `spec/iadd.ko.md:15`, `spec/iadd.ko.md:49`, `spec/iadd.ko.md:56`, `spec/iadd.ko.md:112`
```

Why it matters: Scope item 5 of `frame/design.md` says that the site's own copy restates the specification and copies no sentence of it. It also says that a line which would restate a sentence nearly word for word is read from the specification in its place. Issue #3 *Done when* asks the same. The copied-sentence test only catches a whole sentence with the same case, and `gaps.md` hands the rest to this review.

The probe listed each own string that shares a long run of words with a sentence of either file. The round then read each pair. These pairs restate a sentence nearly word for word:

- `ui.ts:370`, the English strip's lead, renders as *Two products run IADD today*. That is the opening clause of `spec/iadd.md:5`, *Two products run IADD today: the Claude Code plugin ...*, word for word and in the same case. Phase 4 rewrote the Korean lead for this very reason (`trail/phases/phase-4.md`, *The Korean copy*) and left the English as it was. `ui.ts:720`, the products heading's second tone, *Two products run it today.*, is the same clause with one word changed.
- `ui.ts:733`, the first FAQ answer, ends *You can watch at any point and step in, and what you say is recorded and followed.* The `spec/iadd.md:11` sentence reads *The person may watch the work at any point and step in to change it, and their word is recorded in the work's records and followed.* The Korean answer at `ui.ts:1177`, *언제든 지켜보다 끼어들 수 있고, 당신이 한 말은 기록되어 그대로 반영됩니다.*, follows principle 1's *사람은 언제든 작업을 지켜보다 끼어들 수 있고, 그 말은 thread에 기록되어 ...* (`spec/iadd.ko.md:56`).
- `ui.ts:749`, the FAQ answer on the inspector, ends *The inspector clears the work, withholds it and says why, or leaves it undecided and names the question the records leave open.* §7's verdicts cell at `spec/iadd.md:112` reads *the inspector clears the work, withholds it with a reason, or leaves it undecided with a question the records do not answer*. The Korean answer at `ui.ts:1193`, *검수자는 작업을 합격시키거나, 까닭을 밝혀 보류하거나, 기록으로는 답이 나오지 않는 질문을 남기고 정하지 못한 채로 둡니다.*, keeps the cell's frame at `spec/iadd.ko.md:112` and changes two verbs.
- `ui.ts:1181`, the Korean answer on models, ends *어느 단계를 다른 모델에 맡기면 그 모델의 독립이 하나 더 붙습니다.* `spec/iadd.ko.md:15` reads *workflow가 어느 단계를 다른 모델에 맡기면, 맥락에 더해 모델의 독립도 얻습니다.* The English answer at `ui.ts:737` rewords its sentence, and the Korean does not.
- `ui.ts:701` and `ui.ts:1145`, the second tone of *How IADD differs*, *One that built none of the work.* and *그 작업을 만들지 않은 AI가 내립니다.* The cell of §3's table that the same section renders directly under the heading reads *an AI's that built none of the work* and *작업을 하나도 만들지 않은 AI의 것* (`spec/iadd.md:49`, `spec/iadd.ko.md:49`).

The probe compares runs of words, so it is a sample under contract rule 12. A restatement that keeps the meaning in other words escapes it, and it read no file other than `ui.ts`. The other pairs it printed share a phrase and not a sentence's frame, such as *from the code and the policy*, and this round judged them restatements. With the fix, `site/README.md:5`, which says the site holds no copy of the specification's sentences, holds as written.

```ts
// site/src/i18n/ui.ts, English object
    stripLead: (n) => `Built on IADD today: ${count('en', n)} ${n === 1 ? 'product' : 'products'}`,
// ...
      heading: ['An AI gives the final verdict. ', 'Not the one that wrote the code.'],
// ...
      heading: (n) => ['A method first. ', `${sentenceStart(count('en', n))} ${n === 1 ? 'product builds' : 'products build'} on it today.`],
// ...
          a: 'No. Think of an independent audit: the party that judges is not the party that did the work. You can look in on the run whenever you like and redirect it. Your word goes into the records, and the run follows it.',
// ...
          a: 'No. Whoever reviews or inspects leaves the tree as it found it and adds only its record. What the inspector hands back is a verdict: the work cleared, or a reason or an open question that keeps it from being cleared.',

// site/src/i18n/ui.ts, Korean object
      heading: ['마지막 판정은 AI가 내립니다. ', '코드를 쓴 AI는 아닙니다.'],
// ...
          a: '아닙니다. 독립 감사를 떠올리면 됩니다. 판단하는 쪽이 작업한 쪽과 다르다는 뜻입니다. 진행 중인 작업은 언제든 들여다보고 방향을 바꿀 수 있고, 그렇게 한 말은 기록에 남아 작업이 그대로 따릅니다.',
// ...
          a: '아닙니다. 세션마다 기록에서 새로 시작하므로, 독립을 만드는 것은 모델이 아니라 나누지 않는 맥락입니다. 한 단계를 다른 모델로 돌리면, 모델이 다르다는 점까지 독립에 보탭니다.',
// ...
          a: '아닙니다. 리뷰하거나 검수하는 쪽은 트리를 그대로 두고 자기 기록만 더합니다. 검수자가 내놓는 것은 판정 하나입니다. 합격이거나, 합격을 막는 까닭이나 아직 답이 없는 질문입니다.',
```

The new English strip lead ends without a verb, as the Korean lead `IADD를 바탕으로 만든 제품 두 가지` does. The Korean FAQ answer at `ui.ts:1177` is replaced whole here, and finding 2's snippet leaves that line to this one.

```iadd
verdict: fixed d90ccdb
answer: Each line the finding names is rewritten at d90ccdb. The English strip lead, the comparison's second tone in both languages, the English products heading, the two English FAQ answers and the Korean inspector answer take the round's lines as written. I wrote the Korean answers on independence (ui.ts:1177) and on models (ui.ts:1181) in my own words, because the round's lines read awkwardly. In the first, 작업이 그대로 따릅니다 hangs off 기록에 남아, and the second's 보탭니다 has no subject. They now read 진행 중인 작업은 언제든 들여다보고 방향을 바꿀 수 있습니다. 그때 한 말은 기록에 남고, 작업은 그 말을 따릅니다. and 한 단계를 다른 모델로 돌리면, 모델이 다르다는 점이 독립에 더해집니다. I read the lines against the frame and the code (read). They state no count. Strip.astro still passes the products' count to stripLead. The products heading still contains count(lang, n), so spec.test.ts 'writes each en count as the length of the list it counts' and its ko twin pass (executed). After the fix commit I ran the evidence again, with the round's two probes copied into <scratchpad>/1795856365-the-site-introduces-iadd/fix-4/ (executed): `pnpm --dir site exec node test_tmp_round4_dump.mjs <worktree>` (1091 strings), then `python3 -I test_tmp_round4_copies.py <worktree> strings.jsonl`. At 683cca4 the second printed 29 pairs and the heading containment. At d90ccdb it printed 22 pairs and the same containment, and none of this finding's pairs. Every pair it still prints shares a phrase, not a sentence's frame, as the round judged them. Two of them changed. The Korean inspector answer now shares 리뷰하거나 검수하는 쪽은, its opening clause, which the round's own line keeps. The undo paragraph's shared run grew by one word, because finding 2 turned its 당신이 into 사람이. That paragraph names the actions that leave the machine in forms of its own, such as 배포하기 and 공개하기, inside a sentence of its own, so it stands. No case pins this finding. no-copied-sentence.test.ts caught none of these lines: each holds a clause of a sentence or a sentence with words changed, and the English strip lead is a template whose words stand whole in no source file. A case that counts shared words would have to guess where a restatement ends and a near copy begins. skills/core/SKILL.md *The rule a mechanism is kept against* has such a reading reported and never used to block. So near copies stay the review's, as frame/design.md *User scenarios*, the row on claims, gives them, and gaps.md *Not done* records why the case was not taken.
```

### 2. The Korean page addresses the reader as 당신 throughout, which reads as a translation of the English "you"

```iadd
severity: must
location: `site/src/i18n/ui.ts:791`, `site/src/i18n/ui.ts:814`, `site/src/i18n/ui.ts:821`, `site/src/i18n/ui.ts:834`, `site/src/i18n/ui.ts:876`, `site/src/i18n/ui.ts:896`, `site/src/i18n/ui.ts:1020`, `site/src/i18n/ui.ts:1038`, `site/src/i18n/ui.ts:1146`, `site/src/i18n/ui.ts:1164`, `site/src/i18n/ui.ts:1177`, `site/src/i18n/ui.ts:1185`, `site/src/i18n/ui.ts:1189`
evidence: executed `grep -o '당신' site/src/i18n/ui.ts | wc -l` (13) and `grep -n '당신' site/src/i18n/ui.ts` (11 lines); executed `grep -n "'사람'" site/src/i18n/ui.ts` (7 lines); read the Korean object `site/src/i18n/ui.ts:766-1209` whole, and `spec/iadd.ko.md` whole
```

Why it matters: the owner asked that `/ko/` read as natural Korean, not as a translation (`frame/plan.md` *Judgments of the run*, the 2026-11-29 row on the Korean page). The frame's acceptance row *English and Korean* holds the Korean copy to that. `gaps.md` gives this read to the proofer.

The Korean object addresses the reader as 당신 13 times, on 11 lines. The English object's "you" is rendered pronoun for pronoun: *머지는 당신이 합니다*, *누르는 건 당신입니다*, *양 끝에는 당신이 있습니다*, *당신을 기다립니다*, *당신 손에 넘기고*, *당신의 일은 줄지 않고*. Korean product copy rarely addresses its reader as 당신. It drops the subject or names the role. The specification's Korean does this too: it says 사람 throughout. The page itself names the same reader 사람 in its labels, the card's tag, the lanes, the stations' roles, the legend and the sidebar (7 lines). So one line can name the reader both ways. `ui.ts:1146` reads *다른 방법은 마지막 판단을 사람에게 두거나 ... 머지는 당신에게 남깁니다.*

The grep lists every 당신, so that part of the list is whole. Three more lines read as translated, and the round found them by reading the object, which makes them a sample:

- `ui.ts:1164`, *먼저 방법이 있습니다.*, renders *A method first.* word by word.
- `ui.ts:1185`, *틀린 기본값을 다시 하는 편이*: a default is not something one *does again*. The specification says *기본값이 틀리면 다시 하는 비용이 들지만*.
- `ui.ts:896`, the sidebar's badge *새로*, is an adverb standing as a label.

The rest of the Korean object reads as Korean is written. That includes the panels' lines, *Why*'s boxes, One commit's verdict lines and the undo paragraphs outside line 1038.

```ts
// site/src/i18n/ui.ts, Korean object; line 1177 is finding 1's snippet
      alt: `IADD로 끝까지 간 PR입니다. 처음에 질문 세 개에 답했고, 서로 다른 네 세션이 변경을 설계하고, 만들고, 리뷰하고, 검수했습니다. 검수 검사는 커밋 ${hash}에서 합격입니다. 머지는 사람이 직접 합니다.`,
// ...
      mine: '실행에 참여한 에이전트는 머지하지 않습니다. 버튼은 직접 누릅니다.',
// ...
      heading: ['처음과 끝에는 사람이 있습니다. ', '그 사이는 AI가 맡습니다.'],
// ...
          line: '라우팅을 정하고, 직접 답해야 할 질문에 한자리에서 모두 답합니다.',
// ...
          line: '검수 결과가 PR에 검사로 뜨고, 머지 버튼은 사람이 직접 누릅니다.',
// ...
      sideNew: '신규',
// ...
            mine: '버튼은 직접 누릅니다.',
// ...
            text: ' 되돌리기 어려운 결정이라도 미루지 않습니다. 가장 쉽게 되돌릴 수 있는 쪽을 고르고, 머지 전에 눈에 띄게 표시해 둡니다. 배포하기, 공개하기, 외부 서비스에 쓰기, 메시지 보내기, 사람이 머지할 브랜치로 push하기처럼 머신 바깥에 닿는 행동만 사람을 기다립니다. AI는 이런 일을 준비해 두고 사람에게 맡기며, 작업은 그대로 PR까지 갑니다.',
// ...
      sub: '다른 방법은 마지막 판단을 사람에게 두거나, 코드를 쓴 에이전트에게 맡깁니다. IADD는 그 판단을 만드는 데 끼지 않은 세션에 맡기고, 머지는 사람에게 남깁니다.',
// ...
      heading: (n) => ['방법이 먼저입니다. ', `지금은 그 위에서 제품 ${count('ko', n)} 가지가 돌아갑니다.`],
// ...
          a: '질문과 고른 답, 그 이유가 기록에 남습니다. 다르게 답하면 그 결정은 되돌아가고, 작업은 새 답을 따릅니다. 틀린 기본값을 바로잡는 비용이 답을 기다리며 작업을 세워 두는 비용보다 적습니다.',
// ...
          a: '머지, 그리고 모든 판단이 기대는 것들입니다. 이슈, 처음에 한 답, 실행이 따르는 정책과 규칙이 실행 전체의 질을 정합니다. 사람의 일은 줄지 않고 그쪽으로 옮겨 갑니다.',
```

The sidebar's badge stands beside each record's name in a narrow column. `신규` keeps the badge's two syllables. The end-to-end width cases, run after the fix, show whether it fits at 320px.

```iadd
verdict: fixed d90ccdb
location: `site/test/spec.test.ts`
answer: Every 당신 is gone at d90ccdb. The lines the round wrote take its rewrites as written, apart from ui.ts:1177, whose wording finding 1's close block gives. The three lines that read as translated take the round's rewrites: 방법이 먼저입니다., 틀린 기본값을 바로잡는 비용, and the badge 신규. I also read the Korean object whole (read) and changed one more line, found by that read, so it is a sample. The FAQ question 마지막 판정을 AI가 내린다면, 나는 무엇을 하나요? paired the pronoun 나 with the polite ending, and its answer names the reader 사람. It now reads 마지막 판정을 AI가 내린다면, 사람에게는 무엇이 남나요?. I ran the evidence again after the fix commit (executed). `grep -o '당신' site/src/i18n/ui.ts | wc -l` prints 0, and `grep -n '당신' site/src/i18n/ui.ts` prints nothing and exits 1. A new case, spec.test.ts 'the Korean copy > addresses the reader without 당신', walks every string of the Korean object. It was seen red against the copy before the rewrite (executed): it failed on its own assertion at spec.test.ts:734 and listed the 11 strings that held 당신, the 11 lines the round's grep printed. It is green at d90ccdb. cb42a44 adds the rule to ui.ts's header comment. The end-to-end width cases at 320px, 390px and 480px, with each station selected, passed at d90ccdb (executed: `pnpm --dir site exec playwright test`, 52 passed), so the badge 신규 fits.
```

### 3. The inspection panel states how many verdicts the specification names, which Scope item 5 forbids

```iadd
severity: must
location: `site/src/i18n/ui.ts:557`, `site/src/i18n/ui.ts:1003`
evidence: executed `grep -n -i -E "\b(two|three|four|five|six|seven|eight|nine|ten|eleven|twice|both)\b|둘|셋|넷|세 |두 |다섯|일곱|열한" site/src/i18n/ui.ts`; read `spec/iadd.md:112`, `agentory/threads/1795856365-the-site-introduces-iadd/frame/design.md:97`
```

Why it matters: Scope item 5 says that no string states a number of the specification's items, so a list the specification changes cannot leave a number on the page that is false while the build passes. The inspection panel reads *Two other verdicts exist: withhold, with the reason, and leave undecided, with the open question.* (`ui.ts:557`), and in Korean *판정은 둘 더 있습니다.* (`ui.ts:1003`). The number is the count of §7's three verdicts (`spec/iadd.md:112`) less the one the panel shows. Phase 6 took counts of this kind out of the FAQ and of One commit's label (`trail/phases/phase-6.md`, *Counts in own copy*). This line is phase 5's, and that pass did not reach it.

The grep's other hits count the illustrative run's own parts: three questions, four sessions, two rounds, and the second session. It found no other count of the specification's items. It is a sample, because a count written as a numeral in a sentence escapes its words.

```ts
// site/src/i18n/ui.ts:557, English object
            [dim('Clearing is not the only verdict: a withheld verdict carries its reason, and an undecided one its open question.')],
// site/src/i18n/ui.ts:1003, Korean object
            [dim('판정이 합격만 있는 것은 아닙니다. 보류에는 까닭이, 정하지 못함에는 열린 질문이 함께 적힙니다.')],
```

```iadd
verdict: fixed d90ccdb
answer: The English line takes the round's rewrite as written. I wrote the Korean line's first sentence in my own words, 판정에는 합격만 있는 것이 아닙니다., because 판정이 합격만 있는 것은 puts the wrong particle on 판정. The second sentence is the round's. I ran the evidence grep again after the fix commit (executed). It no longer prints ui.ts:557 or ui.ts:1003. What it prints is the illustrative run's own parts that the round named, the number words of count's tables and the file's comments, and words that are not counts, such as 모두 and both ends. I also searched the string literals of ui.ts for digits (executed: `grep -n -E` over quoted strings holding a digit). Those print the stat row, which the copy row of frame/plan.md *Judgments of the run* keeps, and the run's own numbers. That search is a sample too. A count written in other words escapes both searches, such as the undo lead's One kind of action waits and its Korean 한 가지. I judged that lead a statement of the one kind of action principle 1 says waits, not a number of a list's items. The Korean inspector answer's 판정 하나 is the one verdict an inspector returns, not a count of the verdicts. No case pins this finding. Whether a phrase counts the specification's items is a reading of meaning that a word search can only guess at, on the same grounds as finding 1's close block.
```

### 4. The frame says principle 1's first sentence runs to 37 words, and it runs to 35 at the commit the frame names

```iadd
severity: should
location: `agentory/threads/1795856365-the-site-introduces-iadd/frame/design.md:70`, `agentory/threads/1795856365-the-site-introduces-iadd/frame/plan.md:71`
evidence: executed `git grep -n -F '37 words' -- agentory/threads/1795856365-the-site-introduces-iadd site` (the two lines above); executed a whitespace word count of the first sentence after principle 1's lead in `git show <c>:spec/iadd.md` for `73742f8` (36), `899031f`, `d2e67e4` and `683cca4` (35 each)
```

Why it matters: `frame/design.md:70` stands in the section *What the fold of 2026-11-29 read, at `d2e67e4`*, so it states that commit. At `d2e67e4` the sentence *Everything only a person can answer is asked in one batch, at the outset of the work, while the person hands it over, because a later question that waits makes the person the work's bottleneck.* holds 35 words. It held 36 at `73742f8`, and 37 at none of the four commits counted. `frame/plan.md:71` repeats the number without a date. The conclusion both lines draw, that principle 1's row is the longest, still holds. The grep on the words is a sample, and it printed these two lines alone.

```text
frame/design.md:70, the end of the first cell:
The first sentence after the lead of each invariant is short, as *An inspection names one commit.*; principle 1's runs to 35 words.

frame/plan.md:71, the second cell:
Principle 1's first sentence runs to 35 words, so its row is longer than the others.
```

```iadd
verdict: fixed 4172c8f
answer: The framer folded this finding into the frame at 4172c8f, before this fix pass, as the row on round 4 of frame/plan.md *Judgments of the run* routes it. This pass changed nothing for it. At HEAD frame/design.md:70 says principle 1's first sentence runs to 35 words, with the count named as executed on `git show d2e67e4:spec/iadd.md`. frame/plan.md:71 says the same, dated at d2e67e4, and cites that row of design.md (read). I ran the evidence again after this pass's last commit (executed). `git grep -n -F '37 words' -- agentory/threads/1795856365-the-site-introduces-iadd site` prints nothing and exits 1. The whitespace word count of that sentence in `git show d2e67e4:spec/iadd.md` prints 35.
```

## Confirmations

What matched: every factual line of the own copy holds against principle 1 as PR #14 rewrote it (`spec/iadd.md:56`, read). The lines are the hero's lede and card, the first station, the person's lane, the first panel and its chips, the two undo paragraphs at `ui.ts:585-597` and `ui.ts:1029-1041`, and the third FAQ answer. The page says, as the principle does, that no decision stops the work. A costly one is taken as the choice easiest to undo and marked before the merge. Only an action that leaves the machine waits, and the paragraphs list the specification's five such actions (read). The page says nothing the merged text no longer holds, such as a decision that waits for the person.

What matched: the remaining own lines, read against both files, restate a statement of the specification and claim nothing it does not, apart from finding 1's pairs (read). That covers the stations, the panels, *Why*'s panels and sub-line, One commit's graph and verdict lines, the comparison's sub-line, the invariants', principles' and products' headings and notes, and the FAQ. The run and the graph are captioned as illustrative (`ui.ts:581-582`, `ui.ts:653`). The run's records are named in the specification's words, with no product's directory. Its five hashes, `b81d07a`, `4d2a90c`, `3f9c2e1`, `e02a9c4` and `7d1f3b0`, name no object here (executed: `git cat-file -t` of each, `Not a valid object name`). The product cards draw the name, the harness, the definition and the definition's path from §8's row, and the picture shows nothing else (`site/src/components/Products.astro`, read).

What matched: the owner's rule on the plural. `git grep -n -w 'AIs' -- site ':!site/pnpm-lock.yaml'` prints only `site/src/content/page.ts:50`, the heading key the reader uses to find §2's sub-section, which the page does not draw (executed, then `Why.astro` read). In the built English page, the plural stands only in principle 3's lead, which is read from the specification and rendered as written (executed: tags stripped from `site/dist/index.html`, then searched).

What matched: the owner's rule on references. The lines the range adds outside the round records, the lockfile, the mockup and `spec/` were searched for look and reference words and for product and company names. Each hit is a CSS gradient, the word *preference*, or the frame's statement of the rule itself (executed: `git diff fa28b40..683cca4 -U0` piped to `grep -i -E 'inspired|reference|look of|style of|vercel|linear|stripe|apple|like [A-Z][a-z]+'`). `mockup.html` names no product as a reference either (executed: the same words over it). The search is a sample of the words a reference could use.

What matched: the layout at widths the phases neither tested nor screenshotted. The probe `test_tmp_round4_widths.mjs` checked 360, 414, 540, 561, 600, 768, 899, 901, 1024, 1079, 1081, 1440 and 1920px on `/` and `/ko/`, under reduced motion, with every `<details>` open. At each width it selected each station and each state of One commit in turn. No visible element unclipped by a scrolling ancestor ended past the right edge, and the document never scrolled sideways (executed, 26 runs of 10 selections). The probe also took screenshots of the hero, *How it works*, *Why*, *One commit*, *How IADD differs* and the products at 768px and 1440px, on both pages and on `mockup.html`. The round read these: the hero at 768px on `/` and the mockup, *How it works* at 768px on `/` and the mockup, *One commit* at 1440px on `/` and the mockup, *Why* at 768px on `/ko/` and the mockup, and the hero at 1440px on `/ko/`. Each lays out as the mockup does, with the departures `frame/plan.md` *Judgments of the run* records: the dropped sub-line, the rewritten second tone, and the caption *an illustrative branch*. The other screenshots were taken and not read.

What matched: Scope item 2's rule that no file but `tokens.css` sets a colour or a font family. `grep -n -E "#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|font-family|oklch|color-mix"` over `site/src/styles/site.css`, the components, the layout and the pages, with `var(--` lines left out, prints nothing. Every `font-family` in `site.css` names a token (executed).

What matched: the islands against Scope items 7 and 14 (read). `site/src/components/HowItWorks.tsx` keeps the tabs alone in the `tablist`, moves selection and focus by the arrow keys, Home and End, and gives each panel `tabIndex={0}`. It pauses on hover and focus in either part and while less than 30% of the window is in view, stops on a chosen station, and does not play under reduced motion. `site/src/components/OneCommit.tsx` presses exactly one button and makes the verdict line the one live region. The reveal script in `site/src/layouts/Base.astro` sets `js` before it hides anything, so a page without script shows every part.

What matched: the records read whole at `683cca4` hold no sentence the target contradicts, apart from finding 4. The two folds after phase 7, `8975169` and `683cca4`, bring Scope item 9, the reduced-motion acceptance row and `frame/plan.md` row 7 to what the build does. Each of the five quotes in `pr.md` stands at its coordinate in `frame/plan.md` *Overlap with the release* (the #6 row), *Judgments of the run* and `frame/questions.md` Q1 (read). The range removes one row from `gaps.md`, the chain's marker in other browsers. The same diff adds it back marked `closed`, with phase 4's removal of the marker as its answer (executed: `git diff fa28b40..683cca4 -- gaps.md`). Pull requests #13 and #15 and issues #6, #7 and #8 were still open (executed: `gh pr view`, `gh issue view`), so *Overlap with the release* needs nothing new.

Two gaps that `gaps.md` *Not done* names stand in cases that hold no fact the frame states, and the round opens no finding for them. One is the components' drawing of what they read, beside the six surviving mutants of `trail/phases/phase-6.md`. The other is which parts carry `rv`. Scope item 9 lists no such case, and the round read the components in their place, as the claims row of *User scenarios* gives them to the review.

`inspection.md` still holds the verdict on `a7f50dd`, the build before the owner's rejection, and `trail/gate.md` the broad run at `fa28b40`. Neither is among the records this round reads against the target. The orchestrator's broad run and the inspector's audit rewrite them.

## Not judged

| What | Location | Who answers |
|---|---|---|
| The unit suite, the end-to-end suite, the link check, `astro check` and the broad command at `683cca4`. This round ran the build and its own probes, never a suite, so the suite stays `unverified` | `agentory/config.json` `Broad gate`; `gaps.md` *Not verified* | the orchestrator, in the broad run |
| The page, the islands and the reveal on scroll in a browser other than Chrome | `gaps.md` *Not verified*, the rows of phases 5 and 7 | the owner, on the deployed page after the merge |
| The page beside the mockup at the screenshots this round took and did not read, and in the states and widths it did not screenshot | `<scratchpad>/1795856365-the-site-introduces-iadd/round-4/shots/` | the owner, on the deployed page after the merge |
| The first run of `.github/workflows/site.yml` | `gaps.md` *Not verified* | the orchestrator, from the pull request's run |
| The Cloudflare Pages build and the deployment at `iadd.akmaios.com` | `frame/questions.md` Q1 | the owner, from the first Pages build log |

## Probes

| Command | Result |
|---|---|
| `pnpm --dir site run build` in the worktree | exit 0; 3 pages built |
| `pnpm --dir site exec node test_tmp_round4_dump.mjs <worktree>`, run once | exit 0; 1091 strings of `ui.ts` written as JSON lines, functions called with 7, or 2 for the products |
| `python3 -I test_tmp_round4_copies.py <worktree>`, run twice over string literals cut out by a regular expression | the cut-out paired quotes across code, so both runs read the wrong text and printed one line each. The thresholds were 6 and 4 words on the first run and 5 and 3 on the second. The dump above replaced the regular expression |
| `python3 -I test_tmp_round4_copies.py <worktree> strings.jsonl`, run once | exit 0; 29 pairs at 5 or more shared English words or 3 or more shared Korean words, and one whole containment, the eyebrow *How IADD differs*, which is a heading. Finding 1 names the pairs this round judged near copies |
| `pnpm exec astro preview --port 4396 --ignore-lock` from `site/`, then `pnpm exec node test_tmp_round4_widths.mjs <shots dir>` from `site/`, run once | exit 0; 26 page and width pairs, each with 7 stations and 3 states selected, and none listed an element past the right edge or a sideways scroll. 36 screenshots written. The server was then stopped by its recorded PIDs, and port 4396 answered `000` |
| `git show --format= --cc bfc8110` | printed nothing |
| `git cat-file -t` of `b81d07a`, `4d2a90c`, `3f9c2e1`, `e02a9c4`, `7d1f3b0` | `Not a valid object name` for each |
