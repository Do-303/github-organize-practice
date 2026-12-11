# GitHub 정리 실습

4명이 2주 동안 **이슈 → 브랜치 → PR → 리뷰 → 머지** 흐름을 연습하는 레포예요.
앱은 Next.js(App Router) + React + Storybook + shadcn/ui로 만들어요.

## 시작하기

Node.js 22 이상이 필요해요.

```bash
npm install
npm run dev          # 앱: http://localhost:3000
npm run storybook    # 컴포넌트 미리보기: http://localhost:6006
```

PR을 올리면 CI가 린트, 타입 검사, 테스트, 빌드를 자동으로 돌려요. 올리기 전에 직접 확인하려면 `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`를 실행해요.

## 폴더 구조

```text
.
├── README.md        # 레포 소개와 협업 규칙
├── AGENTS.md        # AI 코딩 도구가 지킬 규칙
├── DESIGN.md        # 디자인 규칙 (색, 글꼴, 간격)
├── src/
│   ├── app/         # 페이지, 레이아웃, globals.css
│   ├── components/
│   │   ├── ui/        # shadcn/ui 기본 부품 (버튼, 입력칸 등)
│   │   └── features/  # 기능별 컴포넌트 (기능마다 폴더 하나)
│   └── lib/         # 유틸 함수
├── tests/           # 테스트 코드
├── docs/
│   ├── issues/      # 이슈별 작업 문서 (_template 복사해서 사용)
│   └── qa-checklist.md  # 손으로 확인할 목록
├── references/
│   └── SOURCES.md   # 참고 자료 링크 모음
└── .github/         # CI, PR 양식
```

컴포넌트의 Storybook 스토리는 컴포넌트 바로 옆에 `<이름>.stories.tsx`로 둬요. 다른 폴더가 필요해지면 그때 만들어요.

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
| 2주차 | 기능 화면 개발, 서로 리뷰, `docs/qa-checklist.md` 확인 |
| 2주차 끝 | 회고하기 |
