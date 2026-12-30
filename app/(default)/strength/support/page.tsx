import type { Metadata } from "next";
import Link from "next/link";

import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Help for c0re strength on iPhone: contacting support, the TestFlight beta, Apple Health, AirPods gestures, notifications and your workout data.",
  alternates: { canonical: "/strength/support" },
};

const mail =
  "mailto:support@c0re.com?subject=c0re%20strength%20Support";

export default function StrengthSupportPage() {
  return (
    <LegalPage
      eyebrow="c0re strength"
      title="Support"
      intro="Help with c0re strength for iPhone."
    >
      <h2 id="contact">Contact us</h2>
      <p>
        Email <a href={mail}>support@c0re.com</a>. To help us find the problem,
        include:
      </p>
      <ul>
        <li>Your iPhone model and iOS version.</li>
        <li>
          The app version and build number. TestFlight shows both on the app's
          page.
        </li>
        <li>What you did, what you expected and what happened instead.</li>
      </ul>
      <p>
        Beta testers can also send feedback from TestFlight. Open TestFlight,
        choose c0re strength and tap Send Beta Feedback. You can also take a
        screenshot in the app and share it as beta feedback.
      </p>

      <h2 id="beta">The TestFlight beta</h2>
      <p>
        <Link href="/#beta">Request beta access</Link> with your email address.
        We’ll email you if there’s a spot for you. Submitting a request
        doesn’t guarantee an invitation.
      </p>
      <p>
        The app needs an iPhone with iOS 18 or later. Live heart rate needs
        iOS 26 or later.
      </p>
      <p>
        Beta builds expire. Install the newest build from TestFlight to keep
        using the app. Export your log before changing builds or devices.
      </p>

      <h2 id="data">Your workout data</h2>
      <p>
        Your workouts, plan and settings stay on your iPhone. We cannot
        recover your log from a server. If your build offers Sign in with
        Apple, you can skip it. Signing in does not back up your workouts.
      </p>
      <ul>
        <li>
          <strong>Deleting the app deletes your log.</strong> Export your
          workout data from the app's settings first if you want to keep a
          copy.
        </li>
        <li>
          <strong>Moving to a new iPhone.</strong> Your log may move with an
          iPhone backup or a direct transfer. You can also export your workout
          data and keep the file.
        </li>
        <li>
          <strong>Bringing in past workouts.</strong> Import Workout History
          in the app's settings reads a workout history file. If the import
          fails, check that the file is a readable CSV and try again.
        </li>
      </ul>

      <h2 id="health">Apple Health</h2>
      <p>
        Connecting Apple Health is optional. When it's connected, the app can
        save your finished workouts and body measurements to Health, and read
        workouts, heart rate and body measurements from it.
      </p>
      <p>
        To change what the app can read or save, open the Health app, tap your
        picture, then Apps, then c0re strength. If workouts aren't saving or
        body stats are missing, check that the matching categories are turned
        on there.
      </p>

      <h2 id="airpods">AirPods head gestures</h2>
      <p>
        With compatible AirPods you can log a set with a head gesture. This
        needs Motion &amp; Fitness access. If gestures don't respond:
      </p>
      <ul>
        <li>
          Open Settings, then Privacy &amp; Security, then Motion &amp;
          Fitness, and turn on c0re strength.
        </li>
        <li>Make sure your AirPods are connected and in your ears.</li>
        <li>
          Face forward when you make the gesture, and adjust the gesture
          sensitivity in the app's AirPods settings.
        </li>
      </ul>

      <h2 id="notifications">Notifications and the rest timer</h2>
      <p>
        Rest timer alerts, workout previews and weekly goal reminders need
        notifications. To turn them on, open Settings, then Notifications,
        then c0re strength, and turn on Allow Notifications.
      </p>

      <h2 id="photos">Workout photos and screenshots</h2>
      <p>
        When you build a workout from a photo or screenshot, the app reads the
        text on your device. If nothing is found, try a clearer, well-lit
        image where the exercise names, sets and reps are easy to read. You
        can edit the routine before saving it.
      </p>

      <h2 id="safety">Train safely</h2>
      <p>
        c0re strength gives general training guidance. It isn't medical
        advice. Talk to a doctor before starting a new training program,
        especially if you have an injury or a health condition. Stop if you
        feel pain, dizziness or shortness of breath.
      </p>

      <h2 id="more">More</h2>
      <ul>
        <li>
          <Link href="/strength/privacy">c0re strength Privacy Policy</Link>
        </li>
        <li>
          <Link href="/support">Support for other c0re apps</Link>
        </li>
      </ul>
    </LegalPage>
  );
}
