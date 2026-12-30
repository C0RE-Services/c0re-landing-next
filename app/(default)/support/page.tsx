import type { Metadata } from "next";
import Link from "next/link";

import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Support",
  description: "Support for c0re strength, Osca and C0RE Focus.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return (
    <LegalPage
      eyebrow="c0re apps"
      title="Support"
      intro="Help for c0re strength, Osca and C0RE Focus."
    >
      <section
        id="strength"
        className="mb-12 scroll-mt-32 border-b border-line pb-10"
      >
        <h2>c0re strength Support</h2>
        <p>
          Help with the TestFlight beta, Apple Health, AirPods gestures and
          your workout data is on the c0re strength support page. You can also
          email{" "}
          <a href="mailto:support@c0re.com?subject=c0re%20strength%20Support">
            support@c0re.com
          </a>
          .
        </p>
        <p>
          <Link href="/strength/support">c0re strength Support</Link>
          {" · "}
          <Link href="/strength/privacy">c0re strength Privacy Policy</Link>
        </p>
      </section>

      <section id="osca" className="mb-12 scroll-mt-32 border-b border-line pb-10">
        <h2>Osca Support</h2>
        <p>
          Email <a href="mailto:support@c0re.com?subject=Osca%20Support">support@c0re.com</a>{" "}
          for help with Osca. Include your iOS and Osca versions and a short
          description of what happened.
        </p>
        <p>
          To report or block someone, open their safety menu in Friends.
          Include the report reference if you follow up by email. To delete
          your account, open Account settings in Osca.
        </p>
        <p><a href="/privacy-policy#osca">Osca Privacy Policy</a></p>
      </section>

      <h2 id="c0re-focus" className="scroll-mt-32">C0RE Focus Support</h2>
      <p>
        For support requests, bug reports, billing questions, and
        account deletion requests, email{" "}
        <a href="mailto:support@c0re.com">support@c0re.com</a>.
      </p>
      <p>
        When possible, include your device model, iOS version, and the
        C0RE Focus app version, plus a short description of what you
        expected vs what happened.
      </p>

      <h2>Common help topics</h2>
      <h3>Account &amp; sign-in</h3>
      <ul>
        <li>
          <strong>Forgot password:</strong> Use “Reset password” on the
          sign-in screen.
        </li>
        <li>
          <strong>Account deletion:</strong> Email{" "}
          <a href="mailto:support@c0re.com">support@c0re.com</a> from the
          email address on your account.
        </li>
      </ul>

      <h3>AI chat</h3>
      <ul>
        <li>
          <strong>How it works:</strong> When AI features are enabled,
          your chat text is sent to a third-party provider (OpenAI)
          solely to generate responses.
        </li>
        <li>
          <strong>Important:</strong> AI responses may be inaccurate and
          aren’t medical, legal, or professional advice.
        </li>
      </ul>

      <h3>Safety</h3>
      <ul>
        <li>
          <strong>Report content/users:</strong> Use the in-app report
          and block tools when available, or email{" "}
          <a href="mailto:support@c0re.com">support@c0re.com</a>.
        </li>
      </ul>

      <h2>Legal</h2>
      <ul>
        <li>
          <a href="/privacy-policy">Privacy Policy</a>
        </li>
        <li>
          <a href="/terms-of-service">Terms of Service</a>
        </li>
      </ul>
    </LegalPage>
  );
}
