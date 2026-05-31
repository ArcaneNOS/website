import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | Arcane",
  description: "Privacy Policy for the Arcane website, game services, account features, and purchases.",
};

const sections: LegalSection[] = [
  {
    title: "What this policy covers",
    body: [
      "This Privacy Policy explains how Arcane collects, uses, stores, and protects information when you use the Arcane website, game services, launcher, account features, shop, wheel, rewards, support, and related systems.",
      "By using Arcane, you understand that your information may be processed as described here. If you do not agree, do not use the services.",
    ],
  },
  {
    title: "Information you provide",
    body: [
      "We may collect information you enter directly, including username, email address, password, support messages, account settings, purchase choices, selected characters, and communication with staff.",
      "Passwords should be stored in protected hashed form. Staff will never need your password, and you should not share it with anyone.",
    ],
  },
  {
    title: "Information collected automatically",
    body: [
      "When you use Arcane, we may collect technical and gameplay information such as IP address, browser type, device information, session data, login times, security events, API requests, game activity, character data, rewards, shop actions, wheel spins, coins balance changes, and error logs.",
      "This information is used to operate the service, keep accounts secure, prevent abuse, debug problems, protect the game economy, and improve performance.",
    ],
  },
  {
    title: "Cookies, sessions, and captcha",
    body: [
      "The website uses cookies or similar storage to keep you signed in and to protect your account. When you choose not to be logged out, the session may last longer than a normal browser session.",
      "Arcane uses Cloudflare Turnstile or similar anti-abuse tools to verify that login and registration attempts are legitimate. Those providers may process technical data according to their own privacy notices.",
    ],
  },
  {
    title: "Payments",
    body: [
      "When you buy coins or other paid digital content, payment details may be handled by payment providers such as Stripe. Arcane may receive limited payment metadata such as payment status, amount, currency, package, transaction identifiers, and fraud or dispute signals.",
      "Arcane does not need to store full card numbers. Payment providers process payment information under their own terms and privacy policies.",
    ],
  },
  {
    title: "How we use information",
    body: [
      "We use information to create and manage accounts, authenticate users, provide game services, deliver coins and rewards, process purchases, respond to support requests, enforce rules, prevent fraud, detect cheating, secure infrastructure, and comply with legal obligations.",
      "We may also use aggregated or non-identifying information to understand service health, balance systems, improve features, and monitor abuse trends.",
    ],
  },
  {
    title: "Sharing information",
    body: [
      "Arcane does not sell personal information. We may share limited information with service providers that help operate hosting, security, captcha, analytics, payment processing, email, support, logging, or infrastructure.",
      "We may disclose information if required by law, to protect players or staff, to investigate abuse or fraud, to enforce our Terms of Service, or to protect Arcane systems and rights.",
    ],
  },
  {
    title: "Data retention",
    body: [
      "We keep information for as long as needed to provide the service, maintain account history, support purchases, investigate abuse, enforce rules, comply with law, resolve disputes, and protect security.",
      "Some logs may be kept for a shorter period, while account, payment, ban, fraud, or security records may be kept longer when necessary.",
    ],
  },
  {
    title: "Your choices and rights",
    body: [
      "Depending on your location, you may have rights to access, correct, delete, restrict, or receive a copy of certain personal information. You may also request help with account data through official support channels.",
      "Some requests may be limited when information is needed for security, fraud prevention, payment records, legal compliance, active disputes, or rule enforcement.",
    ],
  },
  {
    title: "Security",
    body: [
      "Arcane uses reasonable technical and organizational measures to protect accounts and service data. No online service can guarantee perfect security, so you should use a strong unique password and keep your email account secure.",
      "If you believe your account or data has been compromised, contact support as soon as possible.",
    ],
  },
  {
    title: "Children",
    body: [
      "Arcane is not intended for children under the minimum age required by the laws of their country. If a parent or guardian believes a child provided personal information, they should contact support.",
    ],
  },
  {
    title: "Changes and contact",
    body: [
      "Arcane may update this Privacy Policy when the service, legal requirements, or security practices change. The last-updated date shows when the policy was most recently revised.",
      "For privacy questions or requests, contact Arcane support through the official support channels listed on the website or community pages.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="This policy explains what information Arcane collects, why it is used, how it may be shared, and what choices players have about their account data."
      lastUpdated="May 31, 2026"
      sections={sections}
    />
  );
}
