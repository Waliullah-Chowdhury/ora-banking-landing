import { AnimatePresence, motion, useScroll } from "motion/react";
import { useRef, useState } from "react";
import PixelText, { LIME } from "./PixelText";
import { Arrow, Counter, Eyebrow, Magnetic, Reveal, ease } from "./ui";

export const steps = [
  { t: "Create your account", d: "Sign up with your email in about two minutes. No paperwork, no queues." },
  { t: "Verify and fund", d: "Confirm your identity securely, then top up by bank transfer or card." },
  { t: "Spend and grow", d: "Use your virtual card instantly, set goals and watch your balance work." },
];

export function Steps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  return (
    <section id="how" className="px-6 py-28">
      <Eyebrow>How Ora works</Eyebrow>
      <h2><PixelText text="THREE STEPS." cap="clamp(28px,6vw,80px)" /></h2>
      <div ref={ref} className="relative mx-auto mt-20 max-w-3xl">
        <div className="absolute bottom-0 left-7 top-0 w-px bg-white/10" />
        <motion.div className="absolute bottom-0 left-7 top-0 w-px origin-top bg-lime" style={{ scaleY: scrollYProgress }} />
        {steps.map((s, i) => (
          <Reveal key={s.t} className="relative flex gap-8 pb-16 last:pb-0">
            <span className="font-pixel z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/15 bg-ink text-2xl font-900 text-lime">{i + 1}</span>
            <div className="pt-2">
              <h3 className="text-2xl font-semibold sm:text-3xl">{s.t}</h3>
              <p className="mt-3 max-w-md text-white/55">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mx-auto mt-28 grid max-w-6xl grid-cols-2 border-y border-white/15 lg:grid-cols-4">
        {[
          { v: <Counter to={2.4} decimals={1} suffix="M" />, l: "Members" },
          { v: <Counter to={140} suffix="+" />, l: "Countries" },
          { v: <Counter prefix="$" to={18} suffix="B" />, l: "Moved yearly" },
          { v: <Counter to={99.99} decimals={2} suffix="%" />, l: "Uptime" },
        ].map((m) => (
          <div key={m.l} className="py-10 text-center">
            <p className="font-pixel text-4xl font-900 text-lime sm:text-6xl">{m.v}</p>
            <p className="mt-2 text-sm text-white/50">{m.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const quotes = [
  { img: "p1", n: "Amara Obi", r: "Design director", q: "It's the first banking app I actually enjoy opening. Everything feels considered." },
  { img: "p2", n: "Marcus Reid", r: "Founder", q: "Paying my team across four countries used to take days. Now it takes a coffee." },
  { img: "p3", n: "Linh Tran", r: "Consultant", q: "The card gets compliments, and the spending insights quietly changed my habits." },
];

export function Testimonials() {
  return (
    <section className="px-6 py-20">
      <Eyebrow>Members</Eyebrow>
      <h2><PixelText text="LOVED WORLDWIDE." cap="clamp(24px,5vw,64px)" /></h2>
      <div className="mx-auto mt-14 grid max-w-6xl gap-5 md:grid-cols-3">
        {quotes.map((q, i) => (
          <Reveal key={q.n} delay={i * 0.15}>
            <motion.figure whileHover={{ y: -10 }} className="flex h-full flex-col justify-between gap-10 rounded-3xl border border-white/10 bg-[#161919] p-8">
              <blockquote className="text-lg leading-relaxed text-white/85">“{q.q}”</blockquote>
              <figcaption className="flex items-center gap-4">
                <img src={`images/${q.img}.jpg`} alt="" loading="lazy" className="h-12 w-12 rounded-full object-cover grayscale" />
                <span><span className="block font-medium">{q.n}</span><span className="text-sm text-white/45">{q.r}</span></span>
              </figcaption>
            </motion.figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const plans = [
  { n: "Core", m: 0, f: ["Virtual card", "Free local transfers", "Spending insights"] },
  { n: "Plus", m: 12, hot: true, f: ["Physical Volt card", "Fee-free FX up to $10k", "Savings vaults", "Priority support"] },
  { n: "Black", m: 29, f: ["Obsidian card", "Unlimited fee-free FX", "Airport lounges", "Dedicated concierge"] },
];

export function Pricing({ onRegister }: { onRegister: (plan: string) => void }) {
  const [yearly, setYearly] = useState(true);
  return (
    <section id="pricing" className="px-6 py-28">
      <Eyebrow>Pricing</Eyebrow>
      <h2><PixelText text="SIMPLE PLANS." cap="clamp(28px,6vw,80px)" /></h2>
      <div className="mx-auto mt-10 flex w-max rounded-full border border-white/15 p-1">
        {[false, true].map((y) => (
          <button key={String(y)} onClick={() => setYearly(y)} aria-pressed={yearly === y} className={`relative rounded-full px-6 py-2 text-sm ${yearly === y ? "text-ink" : "text-white/60"}`}>
            {yearly === y && <motion.span layoutId="bill" className="absolute inset-0 rounded-full bg-lime" />}
            <span className="relative">{y ? "Yearly −20%" : "Monthly"}</span>
          </button>
        ))}
      </div>
      <div className="mx-auto mt-14 grid max-w-5xl items-stretch gap-5 md:grid-cols-3">
        {plans.map((p, i) => {
          const price = yearly ? p.m * 0.8 : p.m;
          return (
            <Reveal key={p.n} delay={i * 0.12}>
              <div className={`flex h-full flex-col rounded-3xl border p-8 transition duration-500 hover:-translate-y-2 ${p.hot ? "border-lime bg-lime text-ink shadow-[0_30px_90px_-30px_rgba(228,249,90,.5)]" : "border-white/10 bg-[#161919]"}`}>
                <p className="font-semibold">{p.n}</p>
                <p className="font-pixel mt-4 text-5xl font-900">${price % 1 ? price.toFixed(2) : price}</p>
                <p className="text-sm opacity-50">per month{yearly && p.m ? ", billed yearly" : ""}</p>
                <ul className="my-8 flex-1 space-y-3 text-sm">
                  {p.f.map((f) => <li key={f} className="flex gap-3"><span aria-hidden>✦</span>{f}</li>)}
                </ul>
                <button onClick={() => onRegister(p.n)} className={`flex items-center justify-center gap-2 rounded-full py-3 font-medium transition hover:gap-4 ${p.hot ? "bg-ink text-lime" : "border border-white/20 hover:border-lime hover:text-lime"}`}>
                  Choose {p.n} <Arrow />
                </button>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

const faqs = [
  ["Is Ora really free to open?", "Yes. The Core plan has no monthly fee. Paid plans are optional and can be cancelled any time."],
  ["How is my money protected?", "Funds are safeguarded in segregated accounts, sessions are encrypted and you can freeze your card instantly."],
  ["How quickly do transfers arrive?", "Most transfers land within seconds. Some international routes can take up to one business day."],
  ["Can I use Ora abroad?", "Your card works anywhere major cards are accepted, with transparent exchange rates."],
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="px-6 py-20">
      <Eyebrow>Questions</Eyebrow>
      <h2><PixelText text="FAQ." cap="clamp(40px,8vw,96px)" color={LIME} /></h2>
      <div className="mx-auto mt-14 max-w-3xl border-t border-white/10">
        {faqs.map(([q, a], i) => (
          <Reveal key={q} delay={i * 0.06}>
            <div className="border-b border-white/10">
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 py-6 text-left text-lg font-medium hover:text-lime">
                {q}
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-2xl text-lime">+</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
                    <p className="pb-6 pr-10 text-white/55">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Footer({ onRegister }: { onRegister: () => void }) {
  return (
    <footer className="px-6 pb-10 pt-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-[#1a201f] px-6 py-20 text-center">
        <motion.div className="pointer-events-none absolute -bottom-48 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-lime/25 blur-[100px]" animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 7, repeat: Infinity }} />
        <h2 className="relative space-y-3"><PixelText text="BANK LIKE" cap="clamp(28px,7vw,96px)" /><PixelText text="TOMORROW." cap="clamp(28px,7vw,96px)" color={LIME} delay={0.2} /></h2>
        <div className="relative mt-10">
          <Magnetic>
            <button onClick={onRegister} className="flex items-center gap-3 rounded-full bg-lime px-9 py-4 font-semibold text-ink">Open your account <Arrow /></button>
          </Magnetic>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-white/45 sm:flex-row">
        <span className="text-2xl font-bold text-lime">Ora.</span>
        <div className="flex gap-8">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
          <a href="#top" className="hover:text-white">Back to top ↑</a>
        </div>
        <span>© 2026 Ora. Concept design.</span>
      </div>
    </footer>
  );
}
