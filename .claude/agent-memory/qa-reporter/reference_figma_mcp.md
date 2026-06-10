---
name: reference-figma-mcp
description: Figma MCP read tools were advertised but not callable in session — get_design_context/get_screenshot/get_variable_defs all returned "No such tool available"
metadata:
  type: reference
---

Figma MCP의 읽기 도구(`get_design_context`, `get_screenshot`, `get_variable_defs`)는
서버 instruction에는 기술돼 있으나, 실제 호출 시 `mcp__figma__*` 이름으로 모두
`No such tool available` 오류가 났다(3개 도구 확인, 2026-06-10 세션).

**How to apply:** Figma 라이브 비교(토큰 diff·스크린샷)를 요구받으면, 먼저 도구가
실제 호출 가능한지 확인하라. 불가하면 추측으로 Figma 데이터를 지어내지 말 것.
대신 리포에 있는 Figma 파생 신뢰 소스로 대체 비교하라:
`docs/design-tokens.md`(get_variable_defs 추출본, 토큰 기준),
`figma-code-connect.json`(Code Connect 매핑, 노드 `40057217:*`),
그리고 페이지 `.tsx`의 인라인 주석(원본 Figma 노드 구조 기록).
Figma 파일: `4KU6pBQi5NMtAsciEC6xCp`. Home 노드: `40057217-80990`.
관련: [[project-test-infra]]
