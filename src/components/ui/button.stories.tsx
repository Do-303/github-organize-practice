import preview from "../../../.storybook/preview";

import { Button } from "./button";

// 스토리는 컴포넌트 바로 옆에 <이름>.stories.tsx 로 둬요.
const meta = preview.meta({
  title: "UI/Button",
  component: Button,
  args: { children: "버튼" },
});

export const Default = meta.story();

export const Outline = meta.story({ args: { variant: "outline" } });

export const Destructive = meta.story({
  args: { variant: "destructive", children: "삭제" },
});
