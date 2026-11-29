"use client";

import { Check, Link2, Share2 } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { FacebookIcon, LinkedinIcon, WhatsappIcon } from "./BrandIcons";

export function ShareButtons({ title, tone = "light" }: { title: string; tone?: "light" | "dark" }) {
  const [copied, setCopied] = useState(false);
  const none = () => () => {};
  const url = useSyncExternalStore(none, () => window.location.href, () => "");
  const canNative = useSyncExternalStore(none, () => "share" in navigator, () => false);

  const enc = encodeURIComponent;
  const cls =
    tone === "dark"
      ? "border-gold/40 text-gold-soft hover:bg-gold hover:text-burgundy"
      : "border-maroon/25 text-maroon hover:bg-maroon hover:text-ivory";
  const btn = `grid size-11 place-items-center rounded-full border transition ${cls}`;

  return (
    <div className="flex flex-wrap items-center gap-3" role="group" aria-label="Share this page">
      <span className="eyebrow mr-1 flex items-center gap-2 opacity-80"><Share2 className="size-4" /> Share</span>
      <a className={btn} aria-label="Share on WhatsApp" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${enc(`${title} ${url}`)}`}><WhatsappIcon className="size-5" /></a>
      <a className={btn} aria-label="Share on Facebook" target="_blank" rel="noopener noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`}><FacebookIcon className="size-5" /></a>
      <a className={btn} aria-label="Share on LinkedIn" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}><LinkedinIcon className="size-5" /></a>
      <button
        type="button"
        className={btn}
        aria-label={copied ? "Link copied" : "Copy link"}
        onClick={async () => {
          try {
            if (canNative) await navigator.share({ title, url });
            else {
              await navigator.clipboard.writeText(url);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }
          } catch {
            /* user cancelled */
          }
        }}
      >
        {copied ? <Check className="size-5" /> : <Link2 className="size-5" />}
      </button>
      <span role="status" className="sr-only">{copied ? "Link copied to clipboard" : ""}</span>
    </div>
  );
}
