import Image from "next/image";
import { Camera } from "lucide-react";
import type { Img } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Renders a real photograph when supplied, otherwise a clearly labelled
 * on-brand placeholder. It never shows stock or invented imagery.
 */
export function Photo({
  image,
  label = "Photograph to be added",
  sizes = "(min-width:1024px) 40vw, 100vw",
  className,
  priority,
  zoom = true,
}: {
  image?: Img;
  label?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  zoom?: boolean;
}) {
  if (image) {
    return (
      <div className={cn("relative overflow-hidden bg-burgundy", className)}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized={image.src.endsWith(".svg")}
          className={cn("object-cover", zoom && "zoom-img")}
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={label}
      className={cn("relative grid place-items-center overflow-hidden bg-brand-deep", className)}
    >
      <div className="pattern-lines absolute inset-0" />
      <div className="drift absolute -left-1/4 -top-1/3 size-[70%] rounded-full bg-maroon/60 blur-3xl" />
      <div className="relative flex flex-col items-center gap-2 px-4 text-center text-gold-soft/80">
        <Camera className="size-6" strokeWidth={1.4} />
        <span className="eyebrow !text-[0.62rem] !tracking-[0.2em]">{label}</span>
      </div>
    </div>
  );
}
