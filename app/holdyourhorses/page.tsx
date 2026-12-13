import type { Metadata } from "next";
import { H1, H2, H3, P, HyhNav } from "@/components/HyhParts";

const description =
  "Hold Your Horses is a multitouch party game: horses try to bolt and you hold them down with your fingers. Game info and support.";

export const metadata: Metadata = {
  title: "Hold Your Horses: Game and Support",
  description,
  alternates: { canonical: "/holdyourhorses" },
  openGraph: {
    title: "Hold Your Horses: Game and Support | Friend Who Codes",
    description,
    url: "/holdyourhorses",
  },
};

export default function HoldYourHorsesPage() {
  return (
    <article className="max-w-3xl mx-auto px-6 py-10">
      <HyhNav current="" />
      <H1>Hold Your Horses</H1>
      <P>
        Hold Your Horses is a multitouch party game. The horses are all trying to bolt, and you hold them down with
        your fingers. Put a finger on every horse and don&rsquo;t let one get away. You only have so many fingers.
      </P>
      <P>
        Coming soon to Google Play and the App Store. Recommended for ages <strong>13 and up</strong>.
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
