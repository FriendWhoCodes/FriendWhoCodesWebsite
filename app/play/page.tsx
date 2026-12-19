import type { Metadata } from "next";
import Image from "next/image";
import { game } from "@/lib/holdYourHorses";

const { title, tagline, artwork, playUrl } = game;
const description = `${tagline} One horse per finger. Can you hold the whole herd?`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/play" },
  robots: { index: false, follow: true },
  openGraph: {
    title, description, type: "website", url: "/play", siteName: "FriendWhoCodes",
    images: [{ ...artwork, type: "image/jpeg" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [artwork] },
};

export default function Play() {
  return (
    <article className="mx-auto max-w-lg px-5 py-8 text-center">
      <Image src={artwork.url} width={artwork.width} height={artwork.height}
        alt={artwork.alt} className="w-full rounded-2xl" unoptimized preload />
      <h1 className="mt-5 font-display text-4xl font-bold">{title}</h1>
      <p className="mt-2 text-lg">{tagline}</p>
      <a id="open-play" href={playUrl}
        className="my-5 inline-block rounded-full bg-[#ffda32] px-7 py-3 font-bold text-[#101937] hover:bg-yellow-200">
        Open in Google Play
      </a>
      <p><a className="underline underline-offset-4" href={game.path}>About the game</a></p>
      {/* Keep a working link when a browser blocks automatic navigation.
          Only use the fixed store destination. Never forward query parameters. */}
      <script dangerouslySetInnerHTML={{ __html:
        `try {
          if (!navigator.webdriver && navigator.doNotTrack !== '1' && !navigator.globalPrivacyControl)
            fetch('/api/metrics', {method:'POST',body:'web|redirect.play=1',credentials:'omit',
              referrerPolicy:'no-referrer',redirect:'error',keepalive:true}).catch(function(){});
        } catch (_) {}
        window.location.replace(document.getElementById('open-play').href);`
      }} />
    </article>
  );
}
