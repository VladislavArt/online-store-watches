import Link from 'next/link'

export function PrivacyPage() {
  return (
    <div className="container py-12 max-w-4xl">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-secondary hover:text-accent transition-colors mb-6"
      >
        ← Back to Catalog
      </Link>

      <article className="space-y-6 text-primary">
        <header className="border-b border-secondary/30 pb-6">
          <h1 className="text-3xl font-bold font-headline">
            Privacy Policy & Terms of Service
          </h1>
          <p className="text-sm text-secondary mt-2">
            Last updated: November 2026
          </p>
        </header>

        <section className="space-y-3 text-sm leading-relaxed text-primary/90">
          <h2 className="text-lg font-semibold text-primary">
            1. General Provisions
          </h2>
          <p>
            This Privacy Policy governs the processing and protection of
            personal data of users of the WWWATCHER online watch store. This
            project is created for demonstration and portfolio purposes.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-primary/90">
          <h2 className="text-lg font-semibold text-primary">
            2. Information We Collect
          </h2>
          <p>
            When placing an order, the user voluntarily provides their full
            name, contact phone number, email address, and shipping address.
            Browser local storage (localStorage) is also used to persist
            shopping cart items.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-primary/90">
          <h2 className="text-lg font-semibold text-primary">
            3. How We Use Your Information
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Order processing, confirmation, and delivery;</li>
            <li>Customer support and order status updates;</li>
            <li>
              Improving interface performance and overall user experience.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-primary/90">
          <h2 className="text-lg font-semibold text-primary">
            4. Terms of Service & Disclaimer
          </h2>
          <p>
            All watch models displayed on this website are for demonstration
            purposes only. Placing an order on this site does not involve any
            real financial transactions or charges.
          </p>
        </section>
      </article>
    </div>
  )
}
