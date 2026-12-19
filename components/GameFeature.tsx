import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { game } from "@/lib/holdYourHorses";

export function GameFeature() {
  return (
    <article className="grid items-center gap-6 border-b border-line py-8 px-1 md:grid-cols-[4rem_1fr_34%] md:gap-8 md:py-10 md:px-4">
      <span aria-hidden className="hidden self-start font-mono text-sm text-muted md:block">01</span>
      <div>
        <p className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-live" /> Live on Android
        </p>
        <h3 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
          <Link className="hover:text-accent" href={game.path}>{game.title}</Link>
        </h3>
        <p className="mt-2 font-display text-xl italic text-accent">{game.tagline}</p>
        <p className="mt-3 max-w-lg leading-relaxed text-muted">
          Hold down one horse with each finger. How long can you keep the whole herd
          from bolting? Play solo or challenge a friend on the same phone.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={game.playUrl} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper hover:bg-accent hover:text-accent-ink">
            Get it on Google Play <ArrowUpRight aria-hidden size={16} />
          </a>
          <Link className="text-sm underline underline-offset-4 hover:text-accent" href={game.path}>
            Game &amp; support
          </Link>
        </div>
      </div>
      <Link href={game.path} aria-label="Explore Hold Your Horses" className="row-start-1 overflow-hidden rounded-2xl md:row-start-auto">
        <Image src={game.artwork.url} width={game.artwork.width} height={game.artwork.height}
          unoptimized alt={game.artwork.alt} className="w-full motion-safe:transition-transform motion-safe:hover:scale-105" />
      </Link>
    </article>
  );
}
