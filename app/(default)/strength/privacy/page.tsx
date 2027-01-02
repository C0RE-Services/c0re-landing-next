import type { Metadata } from "next";
import Link from "next/link";

import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How c0re strength handles your data. Workouts are stored on your iPhone, no account is required, there is no cloud workout sync, and analytics, Apple Health, motion and camera access are optional.",
  alternates: { canonical: "/strength/privacy" },
};

const mail =
  "mailto:support@c0re.com?subject=c0re%20strength%20Privacy";

export default function StrengthPrivacyPage() {
  return (
    <LegalPage
      eyebrow="c0re strength"
      title="Privacy Policy"
      intro="Last updated January 1, 2027."
    >
      <p>
        c0re strength saves training data on your iPhone. No account is
        required. The app does not sync workouts to our servers.
      </p>

      <h2 id="on-device">1. What the app stores on your iPhone</h2>
      <p>The app saves the following on your device so it can work:</p>
      <ul>
        <li>
          <strong>Your workout log.</strong> Exercises, sets, reps, weights,
          times, durations, ratings and notes.
        </li>
        <li>
          <strong>Your plan and settings.</strong> Your goal, experience,
          schedule, training split, gym profiles, equipment and preferences.
        </li>
        <li>
          <strong>Details you choose to enter.</strong> Best lifts, body
          measurements, health profile details such as date of birth, and any
          injury or limitation you record.
        </li>
        <li>
          <strong>Exercises and workouts you create or import.</strong>
        </li>
      </ul>
      <p>
        This data stays in the app's storage on your iPhone. If you back up
        your iPhone with iCloud or a computer, the app's data may be included
        in that backup. Apple handles iCloud backups under its own privacy
        policy.
      </p>

      <h2 id="not-collected">2. What we don't collect</h2>
      <ul>
        <li>
          Your workouts, plan, body measurements and Health data are not sent
          to us.
        </li>
        <li>We don't sell personal data or track you across other companies' apps or websites for advertising.</li>
        <li>The app doesn't ask for your location.</li>
      </ul>

      <h2 id="permissions">3. Optional access you control</h2>
      <p>
        Each of these is off until you turn it on. The app works without them,
        and you can change your choice at any time in iOS Settings or the
        Health app.
      </p>

      <h3 id="health">Apple Health</h3>
      <p>If you connect Apple Health, the app can:</p>
      <ul>
        <li>
          <strong>Read</strong> workouts, heart rate, active energy, walking
          and running distance, height, weight, body mass index, lean body
          mass, body fat percentage, waist circumference, date of birth and
          sex. It uses these to show live workout metrics, estimate muscle
          recovery and calories, and fill in your health profile.
        </li>
        <li>
          <strong>Save</strong> your finished workouts, with their duration,
          active energy, heart rate and distance, and the body measurements
          you record in the app.
        </li>
      </ul>
      <p>
        You choose each category separately. Health data the app reads stays
        on your iPhone. It is not sent to us, and it is not used for
        advertising or shared with anyone.
      </p>

      <h3 id="motion">Motion</h3>
      <p>
        If you turn on AirPods set logging, the app uses head motion from
        compatible AirPods to recognize the gesture you chose. Motion is
        processed on your iPhone as it happens. It is not kept or sent
        anywhere.
      </p>

      <h3 id="camera">Camera and photos</h3>
      <p>
        You can take or choose a photo of a workout to turn it into a routine.
        The app reads the text in the image on your device and does not upload
        the image. If you choose Save Image when sharing a workout, the app
        adds that image to your photo library. The app can only see the
        photos you pick.
      </p>

      <h3 id="notifications">Notifications</h3>
      <p>
        Rest timer alerts, workout previews and goal reminders are scheduled
        on your iPhone. No notification service of ours is involved.
      </p>

      <h2 id="network">4. When the app uses the internet</h2>
      <p>
        You can plan and log workouts offline. These optional features use
        the internet.
      </p>
      <ul>
        <li>
          <strong>Sign in with Apple.</strong> On builds that offer sign-in,
          Apple and Supabase process your app-specific identifier and session
          information to create and authenticate your c0re strength account.
          Supabase may record connection details such as your IP address for
          security. The app stores session credentials in the iPhone Keychain.
          Your training log stays on your device.
        </li>
        <li>
          <strong>Gym search during setup.</strong> If you search for your
          gym, the text you type is sent to Apple Maps to find matching
          places. Apple handles that search under its privacy policy. We don't
          receive it. You can skip this step.
        </li>
      </ul>

      <h3 id="analytics">Optional analytics and session replay</h3>
      <p>
        In builds with analytics, you can choose to share usage and performance
        data with us through PostHog in the United States. We use this data to
        see where people get stuck and to fix slow screens and crashes.
        You can use the app without sharing it.
      </p>
      <p>
        When enabled, the app sends screen visits, taps, time spent on setup
        steps, feature use and outcomes such as whether a workout was started
        or completed. Reports can include approximate counts of exercises and
        sets, app and device details, and Apple MetricKit summaries of resource
        use, hangs and crashes. Random installation and session identifiers let
        us connect events across visits. We do not attach your Apple account,
        exercise notes, individual lift values or Apple Health readings.
      </p>
      <p>
        Session replay is a separate choice. It records screen layouts and
        touches with text and images masked. We do not record microphone audio
        or camera video. A red indicator appears when replay is enabled.
      </p>
      <p>
        You can turn either option off under Analytics &amp; Privacy in the
        app's Settings. Turning analytics off stops future collection and
        also turns off replay. It does not erase reports already sent.
      </p>

      <h2 id="testflight">5. TestFlight beta</h2>
      <p>
        If you request beta access on our website, we store your email address
        and the request date with Supabase to manage requests and send beta
        invitations. We don’t use this list for marketing. To remove your
        request, email <a href={mail}>support@c0re.com</a>.
      </p>
      <p>
        c0re strength is distributed for testing through Apple's TestFlight.
        Apple collects crash reports and usage information from beta apps and
        makes them available to us. If you send beta feedback, we receive what
        you send, such as your comments and screenshots, along with device
        details that Apple attaches. If you were invited by email, we have the
        address the invitation was sent to. We use this only to fix problems
        and run the beta.
      </p>

      <h2 id="sharing">6. Exporting and sharing</h2>
      <p>
        You can export your workout data to a file and share a workout as an
        image. These only happen when you choose them, and the file or image
        goes where you send it.
      </p>

      <h2 id="support">7. Contacting support</h2>
      <p>
        If you email us, we receive your email address and whatever you
        include in the message. We use it to answer you and keep it only as
        long as needed for that.
      </p>

      <h2 id="deleting">8. Deleting your data</h2>
      <ul>
        <li>
          If you signed in, open Settings in the app, choose Manage account,
          then Delete account. Deleting your account leaves workouts on your
          iPhone. You can also disconnect the app in your Apple Account settings.
        </li>
        <li>You can delete individual workouts in the app's log.</li>
        <li>Deleting the app removes its data from your iPhone.</li>
        <li>
          Workouts the app saved to Apple Health stay there until you remove
          them in the Health app.
        </li>
        <li>
          To ask us to delete support emails or beta feedback, email{" "}
          <a href={mail}>support@c0re.com</a>.
        </li>
      </ul>

      <h2 id="children">9. Children</h2>
      <p>
        c0re strength is not directed to children under 13, and we do not
        knowingly collect personal information from them.
      </p>

      <h2 id="changes">10. Changes to this policy</h2>
      <p>
        If the app changes how it handles data, for example by adding an
        optional online feature, we will update this page and the date at the
        top before that change reaches you.
      </p>

      <h2 id="contact">11. Contact</h2>
      <p>
        Questions about this policy? Email <a href={mail}>support@c0re.com</a>
        . For help with the app, see{" "}
        <Link href="/strength/support">c0re strength Support</Link>.
      </p>
    </LegalPage>
  );
}
