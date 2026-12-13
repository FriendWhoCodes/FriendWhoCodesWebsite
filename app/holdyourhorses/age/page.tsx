import type { Metadata } from "next";
import { H1, H2, HyhNav, P } from "@/components/HyhParts";

const title = "Hold Your Horses age guide";
const description =
  "Why we recommend Hold Your Horses for ages 13 and up, with details about gameplay, leaderboards, ads and in-app purchases.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/holdyourhorses/age" },
  openGraph: { title, description, url: "/holdyourhorses/age" },
};

export default function AgeGuide() {
  return (
    <article className="max-w-3xl mx-auto px-6 py-10">
      <HyhNav current="/age" />
      <H1>Hold Your Horses age guide</H1>
      <P>
        We recommend Hold Your Horses for <strong>ages 13 and up</strong>. Your local App Store or Google Play
        listing may show a different rating.
      </P>

      <H2>What players see</H2>
      <P>
        Players hold cartoon horses in place with their fingers. Some levels feature ghosts, a skeleton horse
        or a chariot with blades. A demon horse can swallow another horse in a cartoon animation without blood.
        One horse, Tipsy Toby, comes with jokes about fermented apples and looking for a bar.
      </P>

      <H2>Playing with others</H2>
      <P>
        Two people can play Duel on one phone. The Daily challenge gives everyone the same herd to beat.
        Signing in to Game Center or Google Play Games is optional. Other players can see your player name
        and scores on leaderboards. The game has no in-game chat, betting or cash prizes.
      </P>

      <H2>Ads and purchases</H2>
      <P>
        The free game shows occasional ads between runs. Players can also choose to watch an ad to try a Pro
        level. Our <a className="underline" href="/holdyourhorses/privacy">privacy policy</a> explains ad choices
        and what information Google may collect.
      </P>
      <P>
        No Ads and Pro are one-time purchases. Each Carrot pack gives the exact amount shown in the Shop.
        Players can also earn Carrots by playing and spend them on helpers or Streak Freezes. There are no
        loot boxes or subscriptions.
      </P>
      <P>
        Tapping a price opens the store checkout. For a child&rsquo;s account, you can turn on purchase
        approval in your family&rsquo;s App Store or Google Play settings.
      </P>
      <P>
        Visit <a className="underline" href="/holdyourhorses#support">game support</a> for help with purchases
        or to tell us about an ad you saw.
      </P>
    </article>
  );
}
