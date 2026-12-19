import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { H2, H3, P, HyhNav } from "@/components/HyhParts";

const title = "Hold Your Horses";
const tagline = "Out in seconds. Play for ages.";
const description =
  `${tagline} Hold one horse per finger, race through 100 levels or challenge a friend on one phone.`;
const playUrl = "https://play.google.com/store/apps/details?id=com.friendwhocodes.holdyourhorses";
const artwork = {
  url: "/hold-your-horses-play.jpg",
  width: 1200,
  height: 800,
  alt: "A fingertip holds a runaway chestnut horse on a sunny racetrack.",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/holdyourhorses" },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "FriendWhoCodes",
    url: "/holdyourhorses",
    images: [{ ...artwork, type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [artwork],
  },
};

export default function HoldYourHorsesPage() {
  return (
    <article className="max-w-3xl mx-auto px-5 sm:px-6 py-6 sm:py-10">
      <HyhNav current="" />
      <div className="my-6 overflow-hidden rounded-2xl bg-[#101937] text-white">
        <Image src={artwork.url} width={artwork.width} height={artwork.height}
          alt={artwork.alt} className="w-full aspect-[2/1] object-cover" unoptimized preload />
        <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-7">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">{title}</h1>
            <p className="mt-1 text-lg">{tagline}</p>
          </div>
          <a className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffda32] px-5 py-3 text-base font-bold text-[#101937] hover:bg-yellow-200 focus-visible:outline-2 focus-visible:outline-offset-4 max-sm:w-full"
            href={playUrl}>
            Get it on Google Play <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
      <P>
        Put a finger on each horse to stop it from bolting. More horses keep showing up.
        You only have so many fingers.
      </P>
      <P>
        Free on Android with ads and optional purchases. Recommended for ages <strong>13 and up</strong>.
        {" "}Read the <a className="underline underline-offset-4" href="/holdyourhorses/age">age guide</a> for
        details about the game, ads and purchases.
      </P>

      <H2>Modes</H2>
      <ul className="mb-6 space-y-3 list-disc pl-6 text-lg leading-relaxed">
        <li>
          <strong>Herd:</strong> hold on as long as you can while more horses keep arriving.
        </li>
        <li>
          <strong>Race:</strong> 100 levels. Get the horses to the finish without one breaking free.
        </li>
        <li>
          <strong>Duel:</strong> two players on one phone, laid flat between you.
        </li>
        <li>
          <strong>Daily:</strong> a new challenge each day.
        </li>
      </ul>

      <H2 id="support">Support</H2>
      <P>
        Questions, problems or feedback about the game:{" "}
        <a className="underline" href="mailto:support@friendwhocodes.com">
          support@friendwhocodes.com
        </a>
      </P>

      <H3>How do I restore my purchases on a new phone?</H3>
      <P>
        &ldquo;No Ads&rdquo; and &ldquo;Pro&rdquo; are one-time purchases tied to your Google Play or Apple account, so
        you don&rsquo;t pay again. On the new phone, sign in with the same Google Play or Apple account, open the
        game&rsquo;s Shop and tap &ldquo;Restore purchases&rdquo;. If something is still missing, email us.
      </P>

      <H3>Can I restore Carrots?</H3>
      <P>
        Restore purchases brings back No Ads and Pro on the same store account. It cannot recover completed Carrot
        packs or your previous balance. If a purchase did not arrive, contact support before buying again.
      </P>

      <H3>How do I turn off personalised ads?</H3>
      <P>
        Open &ldquo;Privacy choices&rdquo; on the game&rsquo;s main menu to change your ad consent where the game asks
        for it. You can also turn off personalised ads in your phone&rsquo;s settings: on iPhone, go to Settings &gt;
        Privacy &amp; Security &gt; Tracking; on Android, reset or delete your advertising ID in your phone&rsquo;s
        settings. The game still shows ads, but they are not personalised. &ldquo;No Ads&rdquo; removes them. See the{" "}
        <a className="underline" href="/holdyourhorses/privacy">
          privacy policy
        </a>{" "}
        for details.
      </P>

      <H3>How do I report a bug?</H3>
      <P>
        Email us at the address above. Tell us what you were doing, which phone and system version you have, and what
        went wrong. A screenshot helps if you can.
      </P>
    </article>
  );
}
