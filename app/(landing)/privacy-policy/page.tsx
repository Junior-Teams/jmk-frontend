import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Marketify handles personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl py-16 sm:py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Privacy Policy</h1>
      <p className="mt-4 text-muted-foreground">
        Last updated: December 26, 2026
      </p>

      <div className="mt-10 space-y-8 text-base leading-7 text-muted-foreground">
        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Information we collect
          </h2>
          <p className="mt-3">
            We collect information you provide when creating an account,
            contacting support, or using Marketify, including your name, email
            address, and workspace content.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            How we use information
          </h2>
          <p className="mt-3">
            We use this information to provide and improve the service,
            authenticate users, support your account, and communicate important
            service updates.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Data protection
          </h2>
          <p className="mt-3">
            We use reasonable technical and organizational safeguards to protect
            personal information and limit access to authorized personnel.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Your choices
          </h2>
          <p className="mt-3">
            You can request access, correction, or deletion of your personal
            information by contacting the account administrator or support team.
          </p>
        </section>
      </div>
    </div>
  );
}
