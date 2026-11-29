import { Logo } from "@/components/ui/Logo";

/** Elegant logo loading screen. Pure CSS, so it always dismisses itself. */
export function Loader() {
  return (
    <div className="site-loader" aria-hidden="true">
      <div className="flex flex-col items-center gap-8">
        <div className="loader-badge">
          <Logo size={132} priority />
        </div>
        <div className="h-[2px] w-44 overflow-hidden rounded-full bg-gold/20 loader-bar" />
        <p className="text-[0.66rem] font-bold uppercase tracking-[0.34em] text-gold">Serve · Support · Succeed</p>
      </div>
    </div>
  );
}
