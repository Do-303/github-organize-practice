import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold tracking-tight">GitHub 정리 실습</h1>
      <p className="text-muted-foreground">
        4명이 2주 동안 이슈, 브랜치, PR로 협업하는 실습 레포예요. 시작 방법은
        README.md를 보세요.
      </p>
      <div>
        <Button>시작하기</Button>
      </div>
    </main>
  );
}
