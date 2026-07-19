export const metadata = { title: "Terms — The Essay Guide" };

export default function TermsPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-16 text-ink-700 sm:px-6 sm:py-24">
      <h1 className="text-3xl text-ink-900">Terms</h1>
      <p className="text-sm text-ink-400">Last updated {new Date().toLocaleDateString()}</p>

      <div className="flex flex-col gap-4">
        <h2 className="text-xl text-ink-900">Access</h2>
        <p>
          Purchasing any product grants access to the course, community, and
          any add-ons included with that purchase (essay feedback credits,
          mock exam entries). Access is tied to your account and isn&apos;t
          transferable to another person.
        </p>

        <h2 className="text-xl text-ink-900">Payments</h2>
        <p>
          Payments are processed securely by Stripe. We don&apos;t store your
          card details. Refund requests are considered on a case-by-case
          basis &mdash; contact us at the email below.
        </p>

        <h2 className="text-xl text-ink-900">Your content</h2>
        <p>
          Essays you submit for feedback remain yours. We use them only to
          provide the feedback you requested and don&apos;t share them
          outside that purpose.
        </p>

        <h2 className="text-xl text-ink-900">Acceptable use</h2>
        <p>
          Please don&apos;t share your account, or redistribute course
          content, without our permission. We may suspend or revoke access
          for accounts found to be in breach of these terms.
        </p>

        <h2 className="text-xl text-ink-900">Community</h2>
        <p>
          Community posts should stay respectful and on-topic. We may
          moderate or remove content, and may restrict access to the
          community for repeated misuse.
        </p>

        <h2 className="text-xl text-ink-900">Contact</h2>
        <p>
          Questions about these terms? Email{" "}
          <a href="mailto:thegamsatguide@gmail.com" className="text-brand-700 underline">
            thegamsatguide@gmail.com
          </a>
          .
        </p>
      </div>
    </section>
  );
}
