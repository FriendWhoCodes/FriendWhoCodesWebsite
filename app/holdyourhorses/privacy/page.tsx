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
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-display text-3xl md:text-4xl font-medium tracking-tight mt-10 mb-4">
        Hold Your Horses: Privacy Policy
      </h1>
      <P>Last updated: 21 November 2026</P>
      <P>
        Hold Your Horses is a game published on Google Play and the App Store by Friend Who Codes (&ldquo;we&rdquo;). This policy explains
        what data the game handles.
      </P>

      <H2>What stays on your phone</H2>
      <P>
        Your best times (overall and in each world), your Race stars, your play counts, the horses and worlds you have
        unlocked, your sound setting and your purchases (&ldquo;No Ads&rdquo; or &ldquo;Pro&rdquo;) are stored only on
        your device. The game has no accounts and we run no servers for it, so we never receive this data. The
        exceptions are what you choose to send to Google Play Games (Android) or Apple Game Center (iPhone), described
        below.
      </P>

      <H2>Ads</H2>
      <P>
        The free version shows ads from Google AdMob: an occasional full-screen ad between runs, and an optional ad you
        can choose to watch to keep a run going. To show and measure ads, Google may collect your device&rsquo;s
        advertising ID, approximate location from your IP address, device and app information, and how you interact
        with ads. Google&rsquo;s use of this data is described in{" "}
        <a className="underline" href="https://policies.google.com/technologies/partner-sites">
          How Google uses information from sites or apps that use its services
        </a>
        .
      </P>
      <P>
        <strong>On iPhone,</strong> the game asks permission through Apple&rsquo;s App Tracking Transparency prompt
        before it lets Google use your device&rsquo;s advertising identifier (IDFA) to personalise ads. If you tap
        &ldquo;Ask App Not to Track&rdquo;, or you have turned tracking off in Settings, the game still shows ads, but
        they are not personalised and the advertising identifier is not used. You can change this at any time in
        Settings &gt; Privacy &amp; Security &gt; Tracking. The advertising data described above is used by Google to
        show and measure ads and may be used to track you across apps and websites of other companies, but only if you
        allow it.
      </P>
      <P>
        If you are in the European Economic Area, the UK or Switzerland, the game asks for your consent before
        personalised ads are shown. You can change your choice at any time from &ldquo;Privacy choices&rdquo; on the
        main menu. You can also reset or delete your advertising ID in your phone&rsquo;s settings.
      </P>

      <H2>Purchases</H2>
      <P>
        &ldquo;No Ads&rdquo; and &ldquo;Pro&rdquo; are one-time purchases sold through Google Play on Android and
        through the App Store on iPhone. Google or Apple processes the payment; we only receive confirmation that a
        purchase happened, never your payment details. On iPhone the game uses Apple&rsquo;s StoreKit to check what you
        own, and &ldquo;Restore purchases&rdquo; asks the App Store for your past purchases. We do not keep a list of
        buyers.
      </P>

      <H2>Leaderboards and achievements</H2>
      <P>
        If you are signed in to Google Play Games, the game sends your best Herd survival time, your total Race stars
        and the achievements you unlock to Google Play Games, where they are shown with your Play Games gamer name on
        the leaderboards. Google handles this data under its own privacy policy; we don&rsquo;t receive or store it.
        Signing in is optional and the game works fully without it. You can manage your Play Games profile and its
        data in the Play Games app.
      </P>
      <P>
        <strong>On iPhone,</strong> the same things (your best Herd and Daily times, your total Race stars and your
        unlocked achievements) go to Apple Game Center if you are signed in to it, and appear with your Game Center
        nickname on the leaderboards. Apple handles this data under its own privacy policy; we don&rsquo;t receive or
        store it. Game Center is optional and the game works fully without it. You can manage your Game Center profile
        and its data in Settings &gt; Game Center.
      </P>

      <H2>Data handled on your device</H2>
      <P>
        On iPhone, as on Android, the game itself keeps no account and runs no server of its own. Your progress and
        settings are saved in the game&rsquo;s own storage on your phone and are removed when you delete the app. Apple
        does not give us your name, email address or Apple ID.
      </P>

      <H2>Sharing and invites</H2>
      <P>
        When you tap Share or Invite friends, the game creates an image of your result on your phone and hands it to
        the app you choose, together with a link to the game in its store. Nothing is uploaded by us.
      </P>

      <H2>Children</H2>
      <P>
        The game is not directed at children under 13, and we do not knowingly collect personal information from them.
      </P>

      <H2>Contact</H2>
      <P>
        Questions about this policy:{" "}
        <a className="underline" href="mailto:hunkwhocodes@gmail.com">
          hunkwhocodes@gmail.com
        </a>
      </P>

      <HyhNav />
    </main>
  );
}
