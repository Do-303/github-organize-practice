import { defineMain } from '@storybook/nextjs-vite/node';

export default defineMain({
  // 스토리는 컴포넌트 옆에만 둬요: src/components/**/<이름>.stories.tsx
  "stories": ["../src/**/*.stories.@(ts|tsx)"],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/nextjs-vite",
  "staticDirs": [
    "../public"
  ]
});