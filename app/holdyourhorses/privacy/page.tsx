import type { Metadata } from "next";
import { HyhNav } from "@/components/HyhParts";

const description =
  "Privacy policy for Hold Your Horses, the multitouch horse-holding game by Friend Who Codes, on Android and iPhone.";

export const metadata: Metadata = {
  title: "Hold Your Horses: Privacy Policy",
  description,
  alternates: { canonical: "/holdyourhorses/privacy" },
  openGraph: {
    title: "Hold Your Horses: Privacy Policy | Friend Who Codes",
    description,
    url: "/holdyourhorses/privacy",
  },
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight mt-10 mb-4 border-b border-line pb-2">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-6 leading-relaxed text-lg">{children}</p>;
}

export default function HoldYourHorsesPrivacyPage() {
  return (
    <article className="max-w-3xl mx-auto px-6 py-10">
      <HyhNav current="/privacy" />
      <h1 className="font-display text-3xl md:text-4xl font-medium tracking-tight mt-10 mb-4">
        Hold Your Horses: Privacy Policy
      </h1>
      <P>Last updated: 20 December 2026</P>

      <P>
        Hold Your Horses is a game published by Friend Who Codes (&ldquo;we&rdquo;). This policy covers the Android and
        iPhone versions of the game and the Friend Who Codes website.
      </P>

      <H2>What stays on your phone</H2>
      <P>
        Your best times (overall and in each world), your Race stars, your play counts, the horses in your stable, your
        sound setting, your Carrots (the in-game currency), the helpers and Streak Freezes you own, and the record of
        what you have bought stay on your device. You can choose to share scores with Google Play Games or Apple
        Game Center as explained below. The game does not ask for your location or require a game account.
      </P>

      <H2>Optional game statistics</H2>
      <P>
        Version 1.7.0 has no game analytics of its own. In versions that offer play statistics, sharing starts
        only if you say yes. You can stop sharing in Settings and keep playing. We count sessions, time spent
        playing, screens visited or left, game modes, tutorial progress and level attempts, completions and exits.
        The game remembers days on your phone to count first visits and next-day returns. Turning sharing off
        clears this local measurement history. Your scores, purchase details and player names stay out of these reports.
      </P>
      <H2>Website statistics</H2>
      <P>
        We count page views, visible time and clicks to the game and stores, including automatic Play redirects.
        We respect Do Not Track and Global Privacy Control. If you allow return counting in the footer, your browser
        stores the first and latest visit days locally. You can turn it off there to remove those dates.
      </P>
      <P>
        Both reports use daily totals on our server, kept for up to 365 reporting days. The reports contain no IP
        addresses, cookies, device identifiers or individual histories. An IP address is necessary to deliver requests
        and may appear in separate hosting logs. We cannot identify or remove a single contribution from these totals.
      </P>

      <H2>Backups on Android</H2>
      <P>
        Android&apos;s automatic backup may save the game&apos;s data on your phone, including your progress and
        Carrots, to your own Google account backup, and restore it if you set up a new phone. This is done by Android,
        under your control, and not by us. We cannot see it. You can turn it off in your phone&apos;s backup settings.
      </P>

      <H2>Backups on iPhone</H2>
      <P>
        iCloud Backup, or a backup to your computer, may include the game&apos;s data on your iPhone, including your
        progress and Carrots. This is done by Apple, under your control, and not by us. We cannot see it. You can manage
        it in your iPhone&apos;s iCloud settings.
      </P>

      <H2>Ads</H2>
      <P>
        The free version shows ads from Google AdMob: an occasional full-screen ad between runs, and an optional ad you
        can choose to watch to try a Pro level for free. To show and measure ads, Google may collect your
        device&apos;s advertising ID, approximate location inferred from your IP address, device and app information,
        and how you interact with ads. Google&apos;s use of this data is described in{" "}
        <a className="underline" href="https://policies.google.com/technologies/partner-sites">
          How Google uses information from sites or apps that use its services
        </a>
        .
      </P>
      <P>
        If you are in the European Economic Area, the UK or Switzerland, the game asks for your consent before
        personalised ads are shown. You can change your choice at any time from &quot;Privacy choices&quot; on the main
        menu. You can also reset or delete your advertising ID in your phone&apos;s settings.
      </P>
      <P>
        <strong>On iPhone:</strong> the game asks permission through Apple&apos;s App Tracking Transparency prompt
        before it lets Google use your device&apos;s advertising identifier (IDFA) to personalise ads. If you tap
        &quot;Ask App Not to Track&quot;, or you have turned tracking off in Settings, the game still shows ads, but
        they are not personalised and the advertising identifier is not used. You can change this at any time in
        Settings &gt; Privacy &amp; Security &gt; Tracking.
      </P>

      <H2>Purchases</H2>
      <P>
        The game sells Carrot packs, &quot;No ads&quot; and &quot;Pro&quot; as in-app purchases. You spend Carrots in
        the game on helpers (power-ups) and Streak Freezes. Purchases go through Google Play Billing on Android and
        through the App Store on iPhone. Google or Apple processes the payment. The game receives a purchase
        confirmation (a purchase token on Android, a transaction ID on iPhone), which it uses to unlock or credit what
        you bought. We never see your payment details and we do not keep a list of buyers. On iPhone, &quot;Restore
        purchases&quot; asks the App Store for your past purchases.
      </P>
      <P>
        Your store account and family settings determine when a purchase needs verification or approval.
      </P>

      <H2>Leaderboards and achievements</H2>
      <P>
        If you are signed in to Google Play Games on Android, the game sends your best Herd survival time, your total
        Race stars and the achievements you unlock to Google Play Games, where they are shown with your Play Games
        gamer name on the leaderboards. Google handles this data under its own privacy policy; we don&apos;t receive or
        store it. Signing in is optional and the game works fully without it. You can manage your Play Games profile
        and its data in the Play Games app.
      </P>
      <P>
        <strong>On iPhone</strong>, the same kind of results go to Apple Game Center if you are signed in to it, and
        appear with your Game Center nickname on the leaderboards. Apple handles this data under its own privacy
        policy; we don&apos;t receive or store it. Game Center is optional and the game works fully without it. You can
        manage your Game Center profile in Settings &gt; Game Center.
      </P>

      <H2>Sharing your result</H2>
      <P>
        When you tap Share, the game creates an image of your result on your phone and hands it to the app you choose.
        Nothing is uploaded by us.
      </P>

      <H2>Children</H2>
      <P>
        The game is meant for players aged 13 and over and is not directed at children. We do not knowingly collect
        personal information from children. Our <a className="underline" href="/holdyourhorses/age">age guide</a> explains what
        players will see in the game.
      </P>

      <H2>Contact</H2>
      <P>
        Questions about this policy:{" "}
        <a className="underline" href="mailto:support@friendwhocodes.com">
          support@friendwhocodes.com
        </a>
      </P>
    </article>
  );
}
