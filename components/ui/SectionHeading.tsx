import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "left",
  tone = "light",
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && (
        <p className={cn("eyebrow mb-4", dark ? "text-gold" : "text-maroon")}>{eyebrow}</p>
      )}
      <Tag className={cn("display-lg", dark ? "text-ivory" : "text-burgundy")}>{title}</Tag>
      <span className={cn("gold-rule mt-6", align === "center" && "gold-rule-center")} />
      {children && (
        <div className={cn("lead mt-6", dark ? "text-ivory/80" : "text-ink/80")}>{children}</div>
      )}
    </Reveal>
  );
}
