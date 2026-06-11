import type { ReactNode } from "react";

interface CheckPillProps {
  children: ReactNode;
  variant?: "white" | "navy";
  icon?: "check" | "gift";
}

export default function CheckPill({ children, variant = "white", icon = "check" }: CheckPillProps) {
  const base =
    variant === "navy"
      ? "bg-navy text-white"
      : "bg-white text-navy";
  return (
    <li className={`flex items-center gap-3 rounded-md px-4 py-2.5 shadow-sm ${base}`}>
      {icon === "check" ? (
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cta-green text-[11px] font-bold text-white">
          ✓
        </span>
      ) : (
        <span className="shrink-0">🎁</span>
      )}
      <span className="text-left">{children}</span>
    </li>
  );
}
