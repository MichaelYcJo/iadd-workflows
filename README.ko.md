# IADD — 방법 하나, 제품 여럿

*[English](./README.md) · 한국어*

**IADD, Independent AI-Driven Development.** *Zero Self-Approval: 어떤 AI도 자기 작업을 스스로 승인하지 않는다.* 서로 독립된 AI 세션이 작업을 설계하고, 만들고, 검토하고, 검수합니다. 각 세션은 자기가 하지 않은 작업을 판단하고, 남긴 기록으로 소통합니다. 어떤 질문도 작업을 붙잡지 않습니다. AI는 처음에 한 번 사람에게 묻고, 그 뒤로는 스스로 정하고 기록한 뒤 계속 진행합니다. 사람은 언제든 지켜보다가 끼어들 수 있습니다. 마지막 판정은 작업을 하나도 만들지 않은 AI가 결정합니다. 이 판정은 커밋 하나에 묶여 PR 검사로 보입니다. 사람은 그 판정을 보고 머지하거나, 릴리스 브랜치처럼 작업을 모으는 브랜치로의 머지를 미리 위임합니다.

이 저장소에는 방법의 원천 문서가 있습니다. IADD를 바탕으로 만든 모든 제품이 따르는 원칙을 담은 문서입니다. 제품은 이 저장소에 두지 않고, 제품마다 링크합니다.

**사이트:** [iadd-workflows.pages.dev](https://iadd-workflows.pages.dev/ko/)에서 방법을 한 페이지로 볼 수 있습니다. [영어](https://iadd-workflows.pages.dev)로도 있습니다.

## IADD를 바탕으로 만든 제품

| 제품 | Harness |
|---|---|
| [`agentic`](https://github.com/MichaelYcJo/AgenticSeal) | Claude Code 플러그인 |
| [Owlery](https://github.com/MichaelYcJo/owlery) | 데스크톱 앱의 데몬 |

각 제품은 명세에서 자기에게 도움이 되는 것을 가져가고, 자기 workflow와 기록은 스스로 정의합니다.

## 문서

| 문서 | 이럴 때 읽는다 |
|---|---|
| [Specification (English)](spec/iadd.md) | 같은 내용을 영어로 읽고 싶을 때 |
| [명세](spec/iadd.ko.md) | IADD가 무엇인지, 그리고 그 원칙, 불변식, 이름을 알고 싶을 때 |

## 저장소 구조

- `spec/`: 원천 문서(영어, 한국어)
- `site/`: `iadd.akmaios.com` 사이트. 그 도메인이 열리기 전까지는 `iadd-workflows.pages.dev`에서 볼 수 있다. `spec/`에서 읽어 만든다 ([빌드와 배포](site/README.md))

## 라이선스

명세, 사이트, 이 저장소의 모든 코드에 [MIT](LICENSE)를 적용합니다.
