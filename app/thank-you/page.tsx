import Link from "next/link";
import Script from "next/script";

export const metadata = {
  title: "Thanks — pick a time or we'll call you | MGarden",
  description: "Your quote request was received. Book a time below or we'll call within 24 hours.",
};

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fafdfb] to-white text-[#1a1a1a]">
      <main className="mx-auto flex w-full max-w-[860px] flex-col items-center px-6 py-16 text-center md:py-24">
        {/* Brand mark */}
        <Link href="/v2/" className="text-3xl font-bold tracking-tight">
          <span className="text-[#1e8a3e]">M</span>
          <span className="text-[#1a1a1a]">Garden</span>
        </Link>

        {/* Success icon */}
        <div className="mt-12 flex h-20 w-20 items-center justify-center rounded-full bg-[#dcfce7] ring-8 ring-[#dcfce7]/40">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1e8a3e"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-10 w-10"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#1e8a3e]">
          Quote request received
        </p>

        <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Pick a time that works for you
          <br />
          <span className="text-[#1e8a3e]">below.</span>
        </h1>

        <p className="mt-5 max-w-lg text-base leading-relaxed text-[#1a1a1a]/65">
          Choose a slot in the calendar — your spot is held the moment you book. Or just wait for our
          call: we'll phone you within 24 hours.
        </p>

        {/* Booking calendar */}
        <section className="mt-12 w-full overflow-hidden rounded-2xl border border-black/5 bg-white shadow-xl ring-1 ring-black/5">
          <div className="flex items-center justify-between gap-3 border-b border-black/5 bg-[#fafdfb] px-5 py-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1e8a3e]">
              Book your call
            </p>
            <p className="text-xs font-medium text-[#1a1a1a]/55">
              Held instantly · 30 min · Free
            </p>
          </div>
          <iframe
            src="https://link.jonocatliff.com/widget/booking/iwiGKPDPCL3uJWlBwEbS"
            id="iwiGKPDPCL3uJWlBwEbS_1777576631844"
            title="Book a call"
            scrolling="no"
            style={{
              width: "100%",
              border: "none",
              overflow: "hidden",
              minHeight: "720px",
              display: "block",
            }}
          />
        </section>

        {/* What happens next */}
        <div className="mt-12 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-3">
          <Step num="1" title="You pick a time" body="Or we call you within 24 hrs." />
          <Step num="2" title="On-site quote" body="Free. Fixed-price. Written." />
          <Step num="3" title="Crew on-site" body="Often within the same week." />
        </div>

        {/* Soft CTAs back into the site */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <a
            href="tel:+11234567890"
            className="rounded-md bg-[#1e8a3e] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#176d31]"
            data-cta="phone"
            data-source="thank-you"
          >
            📞 Call now: (123) 456-7890
          </a>
          <Link
            href="/v2/"
            className="rounded-md border-2 border-[#1e8a3e] px-7 py-3 text-sm font-bold text-[#1e8a3e] transition-colors hover:bg-[#1e8a3e] hover:text-white"
          >
            Back to home
          </Link>
        </div>
      </main>

      {/* Resizes the booking iframe to its content */}
      <Script
        src="https://link.jonocatliff.com/js/form_embed.js"
        strategy="afterInteractive"
      />
    </div>
  );
}

function Step({ num, title, body }: { num: string; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1e8a3e] text-sm font-extrabold text-white">
        {num}
      </div>
      <div className="mt-3 text-base font-extrabold text-[#1a1a1a]">{title}</div>
      <div className="mt-1 text-sm text-[#1a1a1a]/60">{body}</div>
    </div>
  );
}
