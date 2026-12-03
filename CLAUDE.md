# moyurak-shared

moyurak 의 세 앱(middleware·front·admin)이 **같은 약속을 쓰게 하는** 작은 패키지(`@moyurak/shared`). 화면도 서버도 없다.
**다른 프로젝트의 이름·코드 출처를 코드·주석·문서에 인용하지 않는다.** 전체 그림은 moyurak-front 저장소의 CLAUDE.md.

## 들어 있는 것 (`src/`)

| 파일 | 내용 |
|---|---|
| `constants.ts` | 값 목록(`as const` 객체 + 타입): 게임·버전 상태, 컨트롤러 모양, 파일 종류, 업로드 제한, 속도 제한, 주소 조각 등 |
| `errors.ts` | API 오류 코드와 상태·문구 |
| `protocol.ts` | 폰 ↔ 서버 ↔ 호스트 ↔ 게임 메시지 규약, WebSocket 종료 코드 |
| `api.ts` | REST 주소(`API_PATH`)와 응답 타입 |
| `controller-spec.ts` | 컨트롤러 명세 타입, 기본 명세 만들기, 검증 |

## 명령 (Bun 1.1.42)

| 하는 일 | 명령 |
|---|---|
| 설치 | `bun install` |
| 테스트 | `bun run test` (22개) |
| 타입 검사 | `bun run typecheck` |

## 쓰는 법과 주의

- 값 목록을 바꾸거나 오류 코드를 추가하면 서버와 두 화면이 같이 영향을 받는다. **고쳐 push 한 뒤 각 앱(middleware·front)의 `package.json` 에서 `github:curry-cat/moyurak-shared#<짧은 SHA>` 의 SHA 를 새 커밋으로 바꾸고 `bun install`** 로 받는다(링크가 아니라 복사로 설치된다. `bun install --force`·`bun update` 는 락 파일에 고정된 옛 커밋을 다시 받는다, 2026-12-03 확인).
- 문자열·숫자를 앱 코드에 직접 쓰지 않고 여기 상수를 쓴다.
- 이 저장소는 **공개**여야 한다. private 이면 `bun install` 이 API 404 로 실패한다(2026-12-03 확인).

갱신일 2026-12-03 · 기준 커밋 9000cde
