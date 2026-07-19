export const metadata = { title: "Privacy Policy — The Essay Guide" };

export default function PrivacyPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-16 text-ink-700 sm:px-6 sm:py-24">
      <h1 className="text-3xl text-ink-900">Privacy Policy</h1>
      <p className="text-sm text-ink-400">Last updated {new Date().toLocaleDateString()}</p>

      <div className="flex flex-col gap-4">
        <h2 className="text-xl text-ink-900">What we collect</h2>
        <p>
          When you purchase a product or are added to the course as a
          migrated student, we store your email address and name. If you
          submit an essay for feedback, we store the uploaded document until
          it has been reviewed.
        </p>

        <h2 className="text-xl text-ink-900">How we use it</h2>
        <p>
          Your email is used to send you a one-time login code, purchase
          confirmations, and (if you haven&apos;t opted out) community
          notifications. Essay uploads are used only to provide the feedback
          you requested.
        </p>

        <h2 className="text-xl text-ink-900">Third-party services</h2>
        <p>
          We use Stripe to process payments, Resend to send transactional
          email, Supabase to store account and course data, and Vercel Blob
          to store uploaded files. We don&apos;t sell your data to anyone.
        </p>

        <h2 className="text-xl text-ink-900">Cookies</h2>
        <p>
          We use a single session cookie to keep you signed in after you
          enter a login code. We don&apos;t use tracking or advertising
          cookies.
        </p>

        <h2 className="text-xl text-ink-900">Your choices</h2>
        <p>
          You can update your notification preferences at any time from your
          account settings, or unsubscribe directly from any notification
          email. To request deletion of your account or data, contact us
          below.
        </p>

        <h2 className="text-xl text-ink-900">Contact</h2>
        <p>
          Questions about this policy? Email{" "}
          <a href="mailto:thegamsatguide@gmail.com" className="text-brand-700 underline">
            thegamsatguide@gmail.com
          </a>
          .
        </p>
      </div>
    </section>
  );
}
