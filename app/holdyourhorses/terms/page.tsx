import type { Metadata } from "next";
import { H1, H2, P, HyhNav } from "@/components/HyhParts";

const description =
  "Terms of use for Hold Your Horses, the multitouch horse-holding game by Friend Who Codes.";

export const metadata: Metadata = {
  title: "Hold Your Horses: Terms of Use",
  description,
  alternates: { canonical: "/holdyourhorses/terms" },
  openGraph: {
    title: "Hold Your Horses: Terms of Use | Friend Who Codes",
    description,
    url: "/holdyourhorses/terms",
  },
};

export default function HoldYourHorsesTermsPage() {
  return (
    <article className="max-w-3xl mx-auto px-6 py-10">
      <HyhNav current="/terms" />
      <H1>Hold Your Horses: Terms of Use</H1>
      <P>Last updated: 12 December 2026</P>
      <P>
        These terms cover your use of Hold Your Horses (&ldquo;the game&rdquo;), offered by Friend Who Codes
        (&ldquo;we&rdquo;) on Google Play and the App Store. By installing or playing the game you agree to them. If you
        don&rsquo;t agree, please don&rsquo;t use the game.
      </P>

      <H2>Licence to play</H2>
      <P>
        We give you a personal, non-exclusive, non-transferable licence to install and play the game on your own
        devices, for your own non-commercial use. The game is licensed, not sold. We keep all rights in it, including
        the code, art, sounds and the Hold Your Horses name.
      </P>
      <P>
        For the iPhone app, Apple&rsquo;s standard Licensed Application End User License Agreement also applies.
      </P>

      <H2>Purchases</H2>
      <P>
        The game is free to play with ads. Carrot packs, &ldquo;No Ads&rdquo; and &ldquo;Pro&rdquo; are optional in-app
        purchases, not subscriptions. Carrots are a consumable in-game currency; &ldquo;No Ads&rdquo; and
        &ldquo;Pro&rdquo; are one-time purchases. They are made through Google Play or the App
        Store, under that store&rsquo;s own rules, and refunds are handled under the store&rsquo;s refund policy, not by
        us. If you get a new device, use &ldquo;Restore purchases&rdquo; in the game&rsquo;s Shop, signed in to the same
        store account, to get your &ldquo;No Ads&rdquo; and &ldquo;Pro&rdquo; purchases back.
      </P>

      <H2>Ads</H2>
      <P>
        The free version shows ads from Google AdMob. How ad data is handled is described in our{" "}
        <a className="underline" href="/holdyourhorses/privacy">
          privacy policy
        </a>
        . &ldquo;No Ads&rdquo; removes them.
      </P>

      <H2>Fair use</H2>
      <P>
        Please play fair. Don&rsquo;t copy, modify, reverse engineer or resell the game, don&rsquo;t cheat or tamper
        with leaderboards, achievements or purchases, and don&rsquo;t use the game for anything unlawful.
      </P>

      <H2>No warranty</H2>
      <P>
        The game is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties of any kind, to the
        extent the law allows. We don&rsquo;t promise it will always work, be free of bugs, or be available on every
        device.
      </P>

      <H2>Limitation of liability</H2>
      <P>
        To the extent the law allows, we are not liable for any indirect or consequential loss, or for lost progress or
        data, arising from your use of the game. Nothing in these terms limits any right you have under the law that
        cannot be limited.
      </P>

      <H2>Changes to these terms</H2>
      <P>
        We may update these terms from time to time. The date at the top shows when they last changed. If you keep
        playing after a change, you accept the updated terms.
      </P>

      <H2>Governing law</H2>
      <P>These terms are governed by the laws of India.</P>

      <H2>Contact</H2>
      <P>
        Questions about these terms:{" "}
        <a className="underline" href="mailto:support@friendwhocodes.com">
          support@friendwhocodes.com
        </a>
      </P>
    </article>
  );
}
