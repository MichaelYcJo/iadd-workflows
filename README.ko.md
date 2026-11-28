# IADD — 방법 하나, workflow 여럿

*[English](./README.md) · 한국어*

**IADD, Independent AI-Driven Development.** *Zero Self-Approval: 어떤 AI도 자기 작업을 스스로 승인하지 않는다.* 독립된 AI들이 작업을 설계하고, 만들고, 검토하고, 검수합니다. 각자 자기가 하지 않은 작업을 판단하고, 남긴 기록으로 소통합니다. 어떤 질문도 작업을 붙잡지 않습니다. AI는 최초에 한 번 사람에게 묻고, 그 뒤로는 정하고, 기록하고, 계속 갑니다. 사람은 언제든 지켜보다 끼어들 수 있습니다. 마지막 판정은 작업을 하나도 만들지 않은 AI가 결정하고, 그 판정은 커밋 하나에 묶여 PR 검사로 보입니다. 사람은 그것을 보고 머지합니다.

이 저장소에는 방법의 원천 문서가 있고, 그 방법을 실행하는 workflow를 하나하나 링크합니다. 제품은 두지 않습니다.

## Workflow 고르기

| Workflow | Harness | 제품 |
|---|---|---|
| 체인의 기준 구현 | Claude Code 플러그인 | [`agentic`](https://github.com/MichaelYcJo/AgenticSeal) |
| Owl Chain | 데스크톱 앱의 데몬 | [Owlery](https://github.com/MichaelYcJo/owlery) |

## 문서

| 문서 | 이럴 때 읽는다 |
|---|---|
| [Specification (English)](spec/iadd.md) | 같은 내용, 영어로 |
| [명세](spec/iadd.ko.md) | IADD가 무엇인지, 그 원칙, 이름, 기록 형식을 알고 싶을 때 |

## 저장소 구조

- `spec/`: 원천 문서. 영어와 한국어
- `site/`: `iadd.akmaios.com` 사이트. 명세가 확정된 뒤 만든다

## 버전

명세의 버전은 `MAJOR.MINOR.PATCH`이고, 버전마다 이 저장소의 태그가 하나씩 있습니다([버전](spec/iadd.ko.md#10-버전)). 각 제품은 자기가 따르는 버전을 밝힙니다.

## 라이선스

명세, 사이트, 이 저장소의 모든 코드에 [MIT](LICENSE)를 적용합니다.
