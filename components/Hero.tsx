import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { game } from "@/lib/holdYourHorses";
import { DotField } from "./DotField";
import { Magnetic } from "./fx/Magnetic";

const marqueeItems = [
  "Next.js",
  "TypeScript",
  "Android",
  "Kotlin",
  "AI agents",
  "Python",
  "Postgres",
  "Tailwind",
];

function MaskedWords({
  text,
  baseDelay = 0,
  className = "",
}: {
  text: string;
  baseDelay?: number;
  className?: string;
}) {
  return (
    <span className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span className="word-mask">
            <span style={{ animationDelay: `${baseDelay + i * 0.09}s` }}>
              {word}
            </span>
          </span>
          {i < text.split(" ").length - 1 && " "}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 md:pt-32 md:pb-24 relative">
        {/* Contribution-graph dot field, fading into the paper */}
        <div
          aria-hidden
          className="pointer-events-none select-none absolute -right-16 top-6 hidden lg:block [mask-image:radial-gradient(ellipse_75%_75%_at_70%_40%,black_30%,transparent_72%)]"
        >
          <DotField />
        </div>

        <p className="rise font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-6">
          Alok Sharma — senior software engineer, India
        </p>

        <h1 className="font-display font-medium tracking-tight text-[clamp(3rem,9vw,6.5rem)] leading-[0.98] mb-8">
          <MaskedWords text="Your friend" baseDelay={0.1} />
          <br />
          <MaskedWords
            text="who codes."
            baseDelay={0.32}
            className="text-accent italic"
          />
        </h1>

        <p className="rise rise-3 text-lg md:text-xl text-muted max-w-xl leading-relaxed mb-10">
          Ten-plus years building distributed systems and observability
          platforms at Atlan, Confluent and Sumo Logic — lately, AI agents
          that run incident response on their own.
        </p>

        <div className="rise rise-4 flex flex-wrap items-center gap-6">
          <Magnetic>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-ink font-mono text-sm uppercase tracking-[0.12em] rounded-full"
            >
              See the work
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </Magnetic>
          <Link
            href="/contact"
            className="link-slide font-mono text-sm uppercase tracking-[0.12em] text-ink pb-0.5"
          >
            Get in touch
          </Link>
        </div>

        <Link href={game.path} className="rise rise-5 group mt-10 inline-flex items-center gap-3">
          <Image src="/hold-your-horses-icon.png" alt="" unoptimized width={48} height={48} className="rounded-xl" />
          <span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Now on Google Play</span>
            <span className="font-display text-xl font-medium group-hover:text-accent">{game.title}</span>
          </span>
          <ArrowRight aria-hidden size={18} className="text-accent transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Tech marquee */}
      <div className="rise rise-5 marquee-hover border-y border-line py-3 overflow-hidden">
        <div className="marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex">
              {marqueeItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="font-mono text-xs uppercase tracking-[0.2em] text-muted px-8 flex items-center gap-8"
                >
                  {item}
                  <span className="text-accent">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
