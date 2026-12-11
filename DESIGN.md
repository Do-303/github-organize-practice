# DESIGN.md

이 레포의 **전체 디자인 시스템** 문서예요. 디자인 문서는 이 파일 하나이고, 이슈별 화면 설계는 각 이슈 폴더의 `ui-design.md`에 써요.

- 토큰 값은 `src/styles/globals.css`에 있고, 여기에는 의미와 쓰는 규칙을 적어요.
- 토큰을 바꾸면 이 문서와 `globals.css`를 같은 PR에서 함께 고쳐요.
- 컴포넌트 모양은 Storybook(`npm run storybook`)에서 확인해요.

## 색 (Color)
shadcn/ui의 neutral 테마로 시작해요. 다크 모드는 `<html class="dark">`일 때 적용돼요.

| 토큰 | 쓰는 곳 |
| --- | --- |
| `background` / `foreground` | 페이지 배경과 기본 글자 |
| `primary` / `primary-foreground` | 주요 버튼, 강조 |
| `secondary` | 보조 버튼 |
| `muted` / `muted-foreground` | 흐린 배경, 설명 글자 |
| `accent` | 마우스를 올렸을 때 배경 |
| `destructive` | 삭제, 오류 |
| `border` / `input` / `ring` | 테두리, 입력칸, 포커스 링 |

Tailwind 클래스로 써요. 예: `bg-primary text-primary-foreground`. 색 코드를 직접 쓰지 않아요.

## 글꼴 (Typography)
- 본문: Geist Sans (`font-sans`), 코드: Geist Mono (`font-mono`)
- 크기는 Tailwind 기본 단계(`text-sm`, `text-base`, `text-xl`, `text-3xl` …)만 써요.

## 간격과 모서리 (Spacing, Radius)
- 간격은 Tailwind 4px 단위(`p-2` = 8px, `gap-4` = 16px)만 써요.
- 모서리: `rounded-sm` · `rounded-md` · `rounded-lg` · `rounded-xl` (기준값 `--radius: 0.625rem`)

## 컴포넌트 규칙
- 기본 부품은 shadcn/ui(`src/components/ui/`)를 먼저 찾아 써요.
- 새 컴포넌트에는 같은 폴더에 `<이름>.stories.tsx`를 함께 만들어요.

## 바뀐 내용
| 날짜 | 내용 | PR |
| --- | --- | --- |
| | 첫 설정 (shadcn neutral 테마) | |
