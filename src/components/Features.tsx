import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import PixelText, { LIME } from "./PixelText";
import Card, { type Finish } from "./Card";
import { Counter, Eyebrow, Reveal, ease } from "./ui";

const logos = [
  { n: "Ohms", i: <><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" strokeWidth="3" /><circle cx="19" cy="5" r="4" /></> },
  { n: ".inc", i: <><circle cx="12" cy="12" r="11" opacity=".4" /><path d="M3 8 16 21M5 4l15 15M10 2l12 12" stroke="currentColor" strokeWidth="1.5" /></> },
  { n: "GREEN", i: <><rect x="8" y="2" width="14" height="14" rx="5" /><rect x="2" y="9" width="13" height="13" rx="5" opacity=".6" /></> },
  { n: "NROK", i: <><path d="M3 4a9 9 0 0 1 0 18zM14 2a8 8 0 0 1 0 12z" /></> },
  { n: "CWBANK", i: <><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M5 19 19 5A10 10 0 0 0 5 19Z" /></> },
];

export function Logos() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="marquee-mask overflow-hidden border-y border-white/15 py-10">
        <div className="marquee flex w-max">
          {[...logos, ...logos, ...logos, ...logos].map((l, i) => (
            <div key={i} className="flex items-center text-white/45 transition-colors hover:text-lime">
              <div className="flex w-48 items-center justify-center gap-2 text-xl font-bold">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">{l.i}</svg>
                {l.n}
              </div>
              <span className="h-4 w-px bg-white/25" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Panel({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <Reveal delay={delay} className={className}>
      <div
        className="spot group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#161919]"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
          e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
        }}
      >
        {children}
      </div>
    </Reveal>
  );
}

const rates: Record<string, number> = { EUR: 0.92, GBP: 0.79, JPY: 151.4, INR: 83.2 };

function Exchange() {
  const [amt, setAmt] = useState(2500);
  const [cur, setCur] = useState("EUR");
  const out = (amt * rates[cur]).toLocaleString("en-US", { maximumFractionDigits: 2 });
  return (
    <div className="flex h-full flex-col justify-between gap-6 p-7">
      <div>
        <h3 className="text-2xl font-semibold">Borderless exchange</h3>
        <p className="mt-2 text-sm text-white/55">Convert in a tap. Drag to try it (sample rates).</p>
      </div>
      <div className="space-y-3">
        <div className="rounded-2xl bg-black/30 p-4">
          <p className="text-xs text-white/40">You send · USD</p>
          <p className="font-pixel text-4xl font-800">${amt.toLocaleString("en-US")}</p>
          <input aria-label="Amount in US dollars" type="range" min={100} max={10000} step={100} value={amt} onChange={(e) => setAmt(+e.target.value)} className="mt-3 w-full accent-[#e4f95a]" />
        </div>
        <div className="rounded-2xl bg-lime p-4 text-ink">
          <p className="text-xs opacity-60">They get · {cur}</p>
          <motion.p key={out + cur} initial={{ opacity: 0.3, y: 6 }} animate={{ opacity: 1, y: 0 }} className="font-pixel text-4xl font-900">{out}</motion.p>
        </div>
        <div className="flex gap-2">
          {Object.keys(rates).map((c) => (
            <button key={c} onClick={() => setCur(c)} className={`flex-1 rounded-full border py-2 text-xs transition ${cur === c ? "border-lime text-lime" : "border-white/10 text-white/50"}`}>{c}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Growth() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const bars = [35, 52, 44, 68, 58, 80, 72, 96];

  return (
    <section id="features" className="px-6 py-28">
      <h2 className="space-y-3 sm:space-y-4">
        <PixelText text="FUELING" />
        <PixelText text="INNOVATION" color={LIME} delay={0.15} />
        <PixelText text="GROWTH" delay={0.3} />
      </h2>
      <Reveal className="mx-auto mt-8 max-w-md text-center text-white/55">
        Tools that once lived in private banking, now in your pocket. Clear, quick and quietly powerful.
      </Reveal>

      <div ref={ref} className="mx-auto mt-16 grid max-w-6xl gap-5 md:grid-cols-6">
        <Panel className="md:col-span-4">
          <div className="grid h-full sm:grid-cols-2">
            <div className="flex flex-col justify-between gap-8 p-7">
              <div>
                <h3 className="text-2xl font-semibold">Your money, live</h3>
                <p className="mt-2 text-sm text-white/55">Instant alerts and insights that make sense of every transaction.</p>
              </div>
              <div>
                <p className="font-pixel text-4xl font-800"><Counter prefix="$" to={48250} /></p>
                <div className="mt-4 flex h-28 items-end gap-2">
                  {bars.map((b, i) => (
                    <motion.div key={i} className={`flex-1 rounded-md ${i === bars.length - 1 ? "bg-lime" : "bg-white/12"}`} initial={{ height: 0 }} whileInView={{ height: `${b}%` }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.8, ease }} />
                  ))}
                </div>
              </div>
            </div>
            <div className="relative min-h-80 overflow-hidden">
              <motion.img src="images/phone.jpg" alt="Hand holding a smartphone in low light" loading="lazy" style={{ y, scale: 1.2 }} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#161919] via-transparent to-transparent max-sm:bg-gradient-to-b" />
            </div>
          </div>
        </Panel>
        <Panel className="md:col-span-2" delay={0.15}>
          <Exchange />
        </Panel>
        {[
          { img: "card", alt: "Black card tapped on a payment terminal", t: "Tap anywhere", d: "Contactless payments with real-time freeze and spending limits." },
          { img: "lifestyle", alt: "Person in a black hoodie holding a phone", t: "Guarded 24/7", d: "Biometric sign-in and smart fraud alerts keep you in control." },
        ].map((f, i) => (
          <Panel key={f.img} className="md:col-span-3" delay={i * 0.15}>
            <div className="relative h-96 overflow-hidden">
              <img src={`images/${f.img}.jpg`} alt={f.alt} loading="lazy" className={`h-full w-full object-cover grayscale-[.5] transition duration-1000 group-hover:scale-105 group-hover:grayscale-0 ${f.img === "lifestyle" ? "object-[50%_25%]" : "object-[50%_75%]"}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101213] via-[#101213]/30 to-transparent" />
              <div className="absolute bottom-0 p-7">
                <h3 className="text-2xl font-semibold">{f.t}</h3>
                <p className="mt-2 max-w-sm text-sm text-white/65">{f.d}</p>
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </section>
  );
}

const options: { f: Finish; name: string; note: string; dot: string }[] = [
  { f: "lime", name: "Volt", note: "Impossible to miss. Recycled composite with a soft-touch finish.", dot: "#e4f95a" },
  { f: "obsidian", name: "Obsidian", note: "Deep matte black with a brushed silver edge.", dot: "#1b2120" },
  { f: "frost", name: "Frost", note: "Translucent smoked glass effect that catches the light.", dot: "#9aa4a8" },
];

export function Cards() {
  const [sel, setSel] = useState(0);
  const o = options[sel];
  return (
    <section className="border-y border-white/10 bg-gradient-to-b from-[#161b1a] to-ink px-6 py-28">
      <Eyebrow>The Ora card</Eyebrow>
      <h2 className="space-y-3"><PixelText text="CHOOSE YOUR" cap="clamp(28px,6vw,80px)" /><PixelText text="SIGNATURE." cap="clamp(28px,6vw,80px)" color={LIME} delay={0.2} /></h2>
      <div className="mx-auto mt-16 flex h-[300px] items-center justify-center [perspective:1400px] sm:h-[380px]">
        <AnimatePresence mode="wait">
          <motion.div key={o.f} className="aspect-[1.58] w-full max-w-[520px]" initial={{ rotateY: -90, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} exit={{ rotateY: 90, opacity: 0 }} transition={{ duration: 0.45, ease }}>
            <motion.div className="h-full" animate={{ rotateY: [-14, 14, -14], rotateX: [6, -4, 6] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}>
              <Card finish={o.f} number />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-10 flex justify-center gap-3">
        {options.map((x, i) => (
          <button key={x.f} onClick={() => setSel(i)} aria-pressed={sel === i} className={`flex items-center gap-2 rounded-full border px-5 py-3 text-sm transition ${sel === i ? "border-lime bg-lime/10" : "border-white/15 hover:border-white/40"}`}>
            <span className="h-3 w-3 rounded-full ring-1 ring-white/30" style={{ background: x.dot }} />
            {x.name}
          </button>
        ))}
      </div>
      <p className="mx-auto mt-5 min-h-12 max-w-md text-center text-sm text-white/55">{o.note}</p>
    </section>
  );
}
