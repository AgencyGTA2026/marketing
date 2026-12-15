import { AppDocPage } from "@/components/app-legal";
import { TILE_AND_THRONE } from "@/lib/data/apps";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Tile & Throne Support | Bayline Digital",
  description: "Help with Tile & Throne: how to play, rivals and leagues, playing with friends, Game Center, purchases, restoring Remove Ads, getting your progress back, ads, usage data and privacy choices, and how to contact Bayline Digital.",
  path: "/tile-and-throne/support",
});

export default function TileAndThroneSupportPage() {
  return (
    <AppDocPage app={TILE_AND_THRONE} eyebrow="TILE & THRONE" title="Support">
      <p className="app-doc-lead">We’re happy to help. Email <a href="mailto:contact@baylinedigital.com?subject=Tile%20%26%20Throne%20support">contact@baylinedigital.com</a> with your device model, iOS version, the app’s version, what happened, and a screenshot if you can. We usually reply within one business day.</p>

      <h2>How to play</h2>
      <p>Drag across touching tiles to spell a word of three letters or more, then lift your finger. Rare letters are worth more, and colored squares double or triple a letter or the whole word. A word through the crown tile scores double and earns a brick; the crown moves every 20 seconds. In a duel, outscore your rival in 90 seconds to win trophies. Rotate the board for free whenever it helps you see new words.</p>

      <h2>Rivals, leagues and the leaderboard</h2>
      <p>Most rivals are computer players. When you’re signed in to Game Center, the leagues and the world leaderboard also show other players, and you duel one when someone in your league wants a duel at the same moment. Paid power-ups and overtime are off in a duel against another player. A league week runs from Monday 00:00 UTC to the next Monday; the top 7 of 30 move up a league and the bottom 5 move down.</p>

      <h2>Playing with friends</h2>
      <p>From version 1.0.3, tap <strong>Play with Friends</strong> and invite up to 9 of your Game Center friends; everyone plays the same board at once, and you see each other’s words at the end. (Earlier versions have Duel a Friend, for one friend.) Everyone needs to be signed in to Game Center and on the latest version of Tile &amp; Throne, so update from the App Store if the game says a friend or you need to. Games with friends don’t change trophies or league points.</p>

      <h2>Game Center</h2>
      <p>Game Center is optional. To use it, sign in under iOS Settings → Game Center. To stop sending scores and meeting other players, sign out there; the game keeps working with computer players. The name other players see is your Game Center name, which you can change in the same place.</p>

      <h2>A purchase didn’t arrive</h2>
      <p>Coins and power-ups are added once the App Store confirms the payment. If a purchase is pending (for example, waiting for Ask to Buy approval), it’s added after approval. Reopen the app with an internet connection to finish any interrupted delivery.</p>

      <h2>Restore Remove Ads</h2>
      <p>Open the Shop or Settings and tap <strong>Restore purchases</strong>, signed in with the Apple Account that made the purchase. Restoring brings back Remove Ads. Coin packs and the Starter Pack are delivered once and aren’t restored.</p>

      <h2>Prices</h2>
      <p>The app shows prices from the App Store in your own currency. They can differ between countries because Apple sets local prices.</p>

      <h2>Refunds</h2>
      <p>Apple handles payments and refunds. Request a refund at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.</p>

      <h2>Getting your progress back after reinstalling or on a new device</h2>
      <p><strong>Update before you delete the app.</strong> On versions before 1.0.3, progress is saved on your device only: deleting the app deletes it, including coins you bought, and it can’t be recovered. So first update to the latest version from the App Store, then open the game once and let it sit on the Home screen for a moment; the backup is made by the new version. In the app’s Settings, the line under Purchases should then read &ldquo;Progress is backed up to iCloud&rdquo;, with the date and time of the last backup. If it says the backup isn’t confirmed, sign in to iCloud in your device’s Settings and open the game again.</p>
      <p>From version 1.0.3, if you’re signed in to iCloud, the game backs up everything (trophies, coins, your kingdom, settings and purchases) to your own iCloud. Reinstall the app, or open it on a new iPhone or iPad with the same Apple Account, and your progress comes back automatically. You can also tap <strong>Restore from iCloud</strong> in the app’s Settings.</p>
      <p>From version 1.0.3, without iCloud, signing in to the same Game Center account brings back your trophies, level, league and this week’s points, but not coins or your kingdom. With neither, your progress is saved on your device only, and deleting the app deletes it.</p>

      <h2>Ads and tracking</h2>
      <p>Optional videos give rewards, and from your fifth duel ads may appear between some rounds unless you buy Remove Ads. You can change ad privacy choices in Settings when they apply to your region, and change tracking permission in iOS Settings → Privacy &amp; Security → Tracking. See the <a href="/tile-and-throne/privacy">privacy policy</a> for details.</p>

      <h2>Usage data</h2>
      <p>From version 1.0.3, the game sends anonymous usage data, such as scores and which features you use, to help us improve it (earlier versions send none). To switch it off, turn off <strong>Share anonymous usage data</strong> in the app’s Settings; the game then stops sending it. The <a href="/tile-and-throne/privacy">privacy policy</a> lists what’s sent.</p>

      <h2>Sound</h2>
      <p>Turn sound effects, music and haptics on or off in the app’s Settings. The game’s music stays quiet while other audio, such as your own music or a podcast, is playing.</p>

      <h2>Contact</h2>
      <p>Bayline Digital Inc. · Toronto, Ontario, Canada · <a href="mailto:contact@baylinedigital.com">contact@baylinedigital.com</a> · +1 (613) 818-8550</p>
    </AppDocPage>
  );
}
