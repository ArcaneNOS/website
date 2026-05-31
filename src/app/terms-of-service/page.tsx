import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service | Arcane",
  description: "Terms of Service for the Arcane website, game services, and digital purchases.",
};

const sections: LegalSection[] = [
  {
    title: "Acceptance of these terms",
    body: [
      "By creating an account, logging in, playing on Arcane, buying coins, claiming rewards, or using any Arcane website or game service, you agree to these Terms of Service. If you do not agree, do not use the services.",
      "Arcane may update these terms when the service changes, when rules need clarification, or when legal or security requirements change. Continued use after an update means you accept the updated terms.",
    ],
  },
  {
    title: "Accounts and security",
    body: [
      "You are responsible for the activity on your account and for keeping your username, password, email account, and any linked accounts secure. Do not share, sell, lend, or transfer your account unless Arcane gives written permission.",
    ],
  },
  {
    title: "Game rules and fair play",
    body: [
      "You agree not to cheat, automate gameplay, exploit bugs, duplicate items, abuse payment systems, harass other players, impersonate staff, attack the infrastructure, or use the service in a way that harms Arcane or its community.",
      "Arcane may investigate suspicious activity and may remove items, coins, rewards, rankings, characters, or accounts when needed to protect the game economy, security, or fair play.",
    ],
  },
  {
    title: "Coins, rewards, and digital items",
    body: [
      "Arcane coins, wheel rewards, daily rewards, shop items, characters, and other digital content are limited licenses for use inside Arcane services. They are not real money, bank value, property, or a promise of future availability.",
      "Unless required by law or explicitly stated at checkout, digital purchases are final once delivered, activated, consumed, or made available on your account.",
    ],
  },
  {
    title: "Payments and chargebacks",
    body: [
      "Payments may be processed by third-party providers such as Stripe or other payment partners. Their terms and privacy notices also apply to the payment flow.",
      "Chargebacks, payment disputes, fraud indicators, or unauthorized payment activity may lead to temporary or permanent account restrictions while the issue is reviewed.",
    ],
  },
  {
    title: "Service availability",
    body: [
      "Arcane is provided as an online game and community service that may change over time. The website, API, game server, shop, wheel, rewards, downloads, and account systems may be unavailable during maintenance, updates, attacks, outages, or technical issues.",
      "Arcane does not guarantee uninterrupted access, permanent storage of game progress, permanent availability of any item, or compatibility with every device, browser, launcher, or network.",
    ],
  },
  {
    title: "User content and community behavior",
    body: [
      "Messages, names, profiles, guild or family content, support messages, and other user-submitted content must not be illegal, hateful, threatening, sexually exploitative, spam, malware, or content that violates another person's rights.",
      "Arcane may moderate, remove, restrict, or report user content when needed to operate the service, enforce rules, comply with law, or protect players and staff.",
    ],
  },
  {
    title: "Intellectual property",
    body: [
      "Arcane is a NosTale private server. Arcane is not affiliated with, endorsed by, or sponsored by Gameforge, Entwell, or any official NosTale rights holder.",
      "NosTale names, official game assets, and related intellectual property belong to their respective owners. Arcane only owns or licenses the custom parts created for Arcane, such as custom website code, server-specific features, custom text, custom logos, and original Arcane-made content.",
      "You may not copy, resell, scrape, or reuse Arcane's custom work without written permission. This does not claim ownership over third-party or official NosTale assets.",
    ],
  },
  {
    title: "Enforcement and termination",
    body: [
      "Arcane may warn, mute, suspend, ban, reset, delete, or restrict access to accounts, characters, items, coins, rewards, and services if you violate these terms, game rules, payment rules, security rules, or staff instructions.",
      "You may stop using Arcane at any time. Some account, transaction, security, and log records may be retained when necessary for legal, fraud-prevention, security, or operational reasons.",
    ],
  },
  {
    title: "Liability",
    body: [
      "To the maximum extent allowed by law, Arcane is provided as is and as available. Arcane is not liable for indirect losses, lost progress, lost profit, lost data, service interruption, game balance changes, or third-party service failures.",
      "Nothing in these terms limits rights that cannot legally be limited in your country or region.",
    ],
  },
  {
    title: "Contact",
    body: [
      "For account, payment, rule, privacy, or legal questions, contact Arcane support through the official support channels listed on the website or community pages.",
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of Service"
      subtitle="These terms explain the rules for using Arcane accounts, game services, digital rewards, coins, shop purchases, website features, and community systems."
      lastUpdated="May 31, 2026"
      sections={sections}
    />
  );
}
