---
name: project-test-infra
description: Test suite cannot run — no jsdom env and no npm test/typecheck scripts despite CLAUDE.md claiming them
metadata:
  type: project
---

전체 `.test.tsx` 스위트가 실행 불가 상태다. `npx vitest run` 시 9개 파일 전부
`ReferenceError: document is not defined`로 실패한다.

**Why:** `vite.config.ts`에 `test.environment` 설정이 없어 Vitest가 기본 `node`
환경으로 돌고, `jsdom`/`happy-dom`도 미설치인데, 모든 테스트가 `document.createElement`

- `createRoot`로 DOM 렌더를 한다. 또 `package.json`에 `test`/`typecheck`/`lint`
  스크립트가 없다(CLAUDE.md는 `npm test`/`npm run typecheck`/`npm run lint`를 명시하나 실제 부재).

**How to apply:** QA 시 `npm test`/`npm run typecheck` 대신 `npx vitest run` /
`npx tsc --noEmit`로 우회 실행. 테스트 실패가 보고되면 개별 컴포넌트 결함과
이 환경 결함을 반드시 구분할 것 — 전 파일 동일 `document is not defined`면 환경 문제다.
빌드는 `npx vite build`(또는 `npm run build` = `tsc && vite build`)로 정상 통과한다.
관련: [[reference-figma-mcp]]
