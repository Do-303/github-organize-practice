import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

describe("cn", () => {
  it("충돌하는 Tailwind 클래스는 뒤의 것을 남겨요", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });
});

describe("Button", () => {
  it("글자를 보여줘요", () => {
    render(<Button>저장</Button>);
    expect(screen.getByRole("button", { name: "저장" })).toBeTruthy();
  });
});
