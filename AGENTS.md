# AGENTS.md

AI 코딩 도구(Claude, Codex 등)가 이 레포에서 작업할 때 지키는 규칙이에요. 사람을 위한 안내는 README.md에 있어요.

## 작업 순서
1. 작업은 GitHub 이슈 하나에 연결돼요. `docs/issues/<이슈번호>-<슬러그>/`의 `intent.md`, `plan.md`, `ui-design.md`, `spec.md`를 먼저 읽어요.
2. `status: approved`가 아닌 문서를 근거로 코드를 크게 바꾸지 말고, 먼저 사람에게 확인해요.
3. 브랜치 이름은 `<종류>/<이슈번호>-<슬러그>`, 커밋은 `<종류>: <설명>` 형식이에요.
4. PR 전에 `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`가 모두 통과해야 해요.

## 파일을 어디에 둘까
- 폴더는 필요해질 때 만들어요. 빈 폴더를 미리 만들지 않아요.
- README는 루트에 하나만 둬요. 참고 자료 링크는 `references/SOURCES.md`에 추가해요.
- `src/components/ui/`: shadcn/ui 부품만 둬요. `npx shadcn@latest add <이름>`으로 추가해요.
- `src/components/features/<기능>/`: 기능별 컴포넌트를 둬요.
- 스토리는 컴포넌트 바로 옆 `<이름>.stories.tsx`에 둬요.
- 테스트 코드는 `tests/`에 둬요. `docs/qa-checklist.md`는 사람이 손으로 확인하는 목록이에요.
- 색, 글꼴, 간격 값은 `src/app/globals.css`의 토큰을 쓰고, 규칙은 루트 `DESIGN.md`를 따라요. 이슈별 화면 설계는 그 이슈 폴더의 `ui-design.md`에 써요.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
