import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";

export default function NotFound() {
  return (
    <PageHero eyebrow="Error 404" title="PAGE NOT FOUND">
      The page you are looking for may have moved. Let&apos;s get you back on track.
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/" className="btn btn-gold">Back to Home</Link><Link href="/events" className="btn btn-outline-light">Browse Events</Link></div>
    </PageHero>
  );
}
