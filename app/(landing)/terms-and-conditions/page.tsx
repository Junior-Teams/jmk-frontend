import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using Marketify.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsAndConditionsPage() {
  return (
    <div className="mx-auto max-w-3xl py-16 sm:py-24">
      <h1 className="text-4xl font-semibold tracking-tight">
        Terms &amp; Conditions
      </h1>
      <p className="mt-4 text-muted-foreground">
        Last updated: December 26, 2026
      </p>

      <div className="mt-10 space-y-8 text-base leading-7 text-muted-foreground">
        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Using Marketify
          </h2>
          <p className="mt-3">
            By creating an account or using Marketify, you agree to use the
            service lawfully and to keep your account information accurate and
            secure.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Your account
          </h2>
          <p className="mt-3">
            You are responsible for activity performed through your account.
            Notify us promptly if you believe your account has been compromised.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Acceptable use
          </h2>
          <p className="mt-3">
            Do not misuse the service, interfere with other users, attempt to
            gain unauthorized access, or upload content that violates applicable
            laws or third-party rights.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Changes to these terms
          </h2>
          <p className="mt-3">
            We may update these terms as the service evolves. Continued use of
            Marketify after changes take effect means you accept the updated
            terms.
          </p>
        </section>
      </div>
    </div>
  );
}
