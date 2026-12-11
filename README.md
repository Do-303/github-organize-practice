# GitHub 정리 실습

4명이 2주 동안 **이슈 → 브랜치 → PR → 리뷰 → 머지** 흐름을 연습하는 레포예요.
앱은 Next.js(App Router) + React + Storybook + shadcn/ui로 만들어요.

> 이 레포의 README는 이 파일 하나뿐이에요. 문서 목록은 [docs/INDEX.md](docs/INDEX.md), 참고 자료 목록은 [references/SOURCES.md](references/SOURCES.md)에 있어요.

## 시작하기

Node.js 22 이상이 필요해요.

```bash
npm install
npm run dev          # http://localhost:3000
npm run storybook    # http://localhost:6006
```

| 명령 | 하는 일 |
| --- | --- |
| `npm run lint` | ESLint 검사 |
| `npm run typecheck` | 타입 검사 |
| `npm test` | 단위 테스트 (`tests/unit`) |
| `npm run build` | 프로덕션 빌드 |
| `npm run test:stories` | 스토리를 브라우저에서 렌더링해 확인 (로컬, 처음 한 번 `npx playwright install chromium` 필요) |

PR을 올리면 CI가 린트, 타입 검사, 단위 테스트, 빌드를 돌려요.

## 폴더 구조

```text
.
├── README.md            # 레포 소개와 협업 규칙 (유일한 README)
├── AGENTS.md            # AI 코딩 도구가 지킬 규칙
├── DESIGN.md            # 전체 디자인 시스템 (색, 글꼴, 간격, 컴포넌트 규칙)
├── src/
│   ├── app/             # 페이지와 라우팅 (Next.js App Router)
│   ├── components/
│   │   ├── ui/          # shadcn/ui로 추가한 기본 부품 (npx shadcn add ...)
│   │   ├── common/      # 우리가 만든, 여러 화면에서 같이 쓰는 컴포넌트
│   │   └── features/    # 특정 기능 하나에서만 쓰는 컴포넌트 (기능별 폴더)
│   ├── hooks/           # 커스텀 React 훅 (useXxx.ts)
│   ├── lib/             # 순수 함수, API 호출 같은 유틸
│   ├── styles/          # globals.css (디자인 토큰 값)
│   └── types/           # 공통 TypeScript 타입
├── .storybook/          # Storybook 설정 (스토리 파일은 컴포넌트 옆에 *.stories.tsx)
├── tests/
│   ├── unit/            # 단위 테스트 (Vitest)
│   ├── e2e/             # 사용자 흐름 테스트 (나중에 추가)
│   └── visual/          # 화면 스크린샷 비교 테스트 (나중에 추가)
├── docs/
│   ├── INDEX.md         # 문서 목차
│   ├── issues/          # 이슈별 작업 문서 (<이슈번호>-<슬러그>/)
│   ├── adr/             # 기술 결정 기록 (Architecture Decision Record)
│   ├── dev-log/         # 날짜별 개발 일지
│   └── qa-checklists/   # 사람이 손으로 확인하는 QA 체크리스트
├── references/
│   ├── SOURCES.md       # 참고 자료 목록과 출처
│   ├── articles/        # 참고 글 요약
│   ├── screenshots/     # 참고 화면 캡처
│   └── code-snippets/   # 참고용 외부 코드 조각 (앱에서 import 하지 않아요)
└── .github/
    ├── workflows/ci.yml
    └── PULL_REQUEST_TEMPLATE.md
```

## 팀 협업 규칙 (4명, 2주)

### 1. 일은 이슈에서 시작해요
- 할 일은 모두 GitHub 이슈로 만들고, 담당자(Assignee)를 한 명 정해요.
- 이슈 번호가 정해지면 `docs/issues/_template/`을 복사해 `docs/issues/<이슈번호>-<슬러그>/` 폴더를 만들어요. 예: `docs/issues/12-login-form/`
- 문서는 `intent.md`(왜) → `plan.md`(어떻게) → `ui-design.md`(화면) → `spec.md`(완료 기준) 순서로 채워요. 화면이 없는 이슈는 `ui-design.md`를 지워도 돼요.
- 각 문서 맨 위 `status`는 `draft` → `approved` → `done` 순서로 바꿔요.

### 2. 브랜치
- `main`에는 직접 푸시하지 않아요. 항상 브랜치를 만들어 PR로 합쳐요.
- 이름은 `<종류>/<이슈번호>-<슬러그>`. 예: `feat/12-login-form`, `fix/15-button-color`, `docs/3-readme`
- 종류: `feat`(기능) · `fix`(버그) · `docs`(문서) · `refactor`(구조 개선) · `chore`(설정, 의존성)

### 3. 커밋
- 형식: `<종류>: <무엇을 했는지>` 예: `feat: 로그인 폼 레이아웃 추가`
- 한 커밋에는 한 가지 변경만 담아요.

### 4. PR과 리뷰
- PR 본문에 `Closes #<이슈번호>`를 적으면 머지할 때 이슈가 자동으로 닫혀요.
- 다른 팀원 **1명 이상 승인**과 **CI 통과** 후에 머지해요.
- 머지는 **Squash and merge**로 하고, 머지한 브랜치는 지워요.
- PR은 작게, 하루 안에 리뷰할 수 있는 크기로 올려요.

### 5. 2주 일정 예시
| 시기 | 할 일 |
| --- | --- |
| 1주차 초 | 역할 나누기, 이슈 만들기, `DESIGN.md` 기본 토큰 정하기 |
| 1주차 | 이슈별 문서 작성, 공통 컴포넌트와 스토리 만들기 |
| 2주차 | 기능 화면 개발, 서로 리뷰, QA 체크리스트 확인 |
| 2주차 끝 | 회고를 `docs/dev-log/`에 남기기 |
