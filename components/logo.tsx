import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("brand-mark", className)}>
      <svg className="brand-slashes" viewBox="0 0 40 32" fill="currentColor" aria-hidden="true">
        <path d="M14 0h10L10 32H0zm16 0h10L26 32H16z" />
      </svg>
      <span>Bayline Digital</span>
    </span>
  );
}
