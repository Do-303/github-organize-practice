import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Tailwind 클래스를 합칠 때 충돌하는 클래스는 뒤의 것으로 정리해요. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
