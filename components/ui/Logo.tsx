import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The original SLSA emblem, never altered. On dark backgrounds it sits on an
 * ivory disc so the maroon details stay legible and the artwork is untouched.
 */
export function Logo({ size = 56, badge = true, priority = false, className }: { size?: number; badge?: boolean; priority?: boolean; className?: string }) {
  const img = (
    <Image
      src="/logo/slsa-logo.png"
      alt="Sri Lankan Students Association (SLSA) emblem"
      width={800}
      height={776}
      priority={priority}
      sizes={`${size * 2}px`}
      style={{ width: badge ? size * 0.82 : size, height: "auto" }}
      className="object-contain"
    />
  );
  if (!badge) return <span className={className}>{img}</span>;
  return (
    <span
      className={cn("inline-grid place-items-center rounded-full bg-ivory ring-1 ring-gold/70 shadow-[0_6px_20px_-6px_rgb(0_0_0/0.5)]", className)}
      style={{ width: size, height: size }}
    >
      {img}
    </span>
  );
}
