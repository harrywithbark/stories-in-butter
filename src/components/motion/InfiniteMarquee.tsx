import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/**
 * Pure-CSS infinite marquee. Children are duplicated once so the
 * translate(-50%) loop is seamless. Hover decelerates (not stops).
 */
export function InfiniteMarquee({ children, className = "" }: Props) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--cream)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--cream)] to-transparent" />

      <div className="marquee-track flex w-max gap-6 luxe-transition">
        <div className="flex shrink-0 gap-6">{children}</div>
        <div className="flex shrink-0 gap-6" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
