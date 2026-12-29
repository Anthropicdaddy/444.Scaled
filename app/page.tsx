import Image from "next/image";
import { SiteHeader } from "./components/site-header";

export default function Home() {
  return (
    <div id="top" className="min-h-full bg-paper text-ink">
      <SiteHeader />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
          <div className="pointer-events-none absolute inset-0 -z-0" aria-hidden="true">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-coral/5 blur-3xl" />
            <div className="absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-teal/5 blur-3xl" />
          </div>

          <div className="mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div className="relative z-10 mx-auto max-w-[760px] text-center lg:mx-0 lg:text-left">
              <p className="mb-6 inline-flex items-center gap-2 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral sm:text-[13px]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                Think it. Make it visible.
              </p>

              <h1 className="font-display text-[clamp(2.6rem,7.5vw,5.35rem)] font-800 leading-[0.95] tracking-[-0.055em] text-ink">
                Make growth work{" "}
                <span className="text-coral">beyond</span>{" "}
                the campaign.
              </h1>

              <p className="mx-auto mt-7 max-w-[640px] text-[17px] leading-[1.75] text-muted sm:text-[19px] lg:mx-0">
                Campaigns, creative and the systems that turn enquiries into sales — run by one
                accountable partner.
              </p>

              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
                <a
                  href="#contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[14px] font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2a2b31] sm:w-auto"
                >
                  Book a consultation
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="#routes"
                  className="inline-flex items-center gap-2 px-2 py-3 text-[14px] font-medium text-ink transition-colors hover:text-coral"
                >
                  Find your route
                  <span aria-hidden="true" className="translate-y-px">→</span>
                </a>
              </div>
            </div>

            {/* 3D visual composition (assets sourced from pixalane.com) */}
            <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
              <div className="relative mx-auto aspect-[4/4.5] w-full max-w-[520px]">
                <div className="absolute inset-[8%] rounded-[2rem] border border-line bg-white/70 shadow-[0_20px_80px_rgba(14,15,20,0.06)]" />
                <div className="absolute left-[7%] top-[10%] w-[42%] -rotate-6 overflow-hidden rounded-2xl border border-line bg-mist shadow-[0_10px_30px_rgba(14,15,20,0.08)]">
                  <Image
                    src="/assets/3d/char-0.jpg"
                    alt="3D character visual"
                    width={420}
                    height={420}
                    className="h-auto w-full object-cover"
                    priority
                  />
                </div>
                <div className="absolute right-[6%] top-[6%] w-[38%] rotate-[7deg] overflow-hidden rounded-2xl border border-line bg-mist shadow-[0_10px_30px_rgba(14,15,20,0.08)]">
                  <Image
                    src="/assets/3d/char-1.jpg"
                    alt="3D character visual"
                    width={420}
                    height={420}
                    className="h-auto w-full object-cover"
                    priority
                  />
                </div>
                <div className="absolute bottom-[10%] left-[10%] w-[36%] rotate-[4deg] overflow-hidden rounded-2xl border border-line bg-mist shadow-[0_10px_30px_rgba(14,15,20,0.08)]">
                  <Image
                    src="/assets/3d/char-4.jpg"
                    alt="3D character visual"
                    width={420}
                    height={420}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div className="absolute bottom-[6%] right-[8%] w-[40%] -rotate-[5deg] overflow-hidden rounded-2xl border border-line bg-mist shadow-[0_10px_30px_rgba(14,15,20,0.08)]">
                  <Image
                    src="/assets/3d/char-6.jpg"
                    alt="3D character visual"
                    width={420}
                    height={420}
                    className="h-auto w-full object-cover"
                  />
                </div>

                <div className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full border border-line bg-paper/95 px-5 py-3 shadow-[0_8px_24px_rgba(14,15,20,0.08)] backdrop-blur">
                  <span className="inline-block h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
                  <span className="font-display text-[13px] font-700 tracking-[-0.02em] text-ink">
                    444.Scaled
                  </span>
                  <span className="text-[12px] text-muted">creative system</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
