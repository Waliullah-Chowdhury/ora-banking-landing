import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import PixelText, { LIME } from "./PixelText";
import Card, { type Finish } from "./Card";
import { Arrow, Magnetic, ease } from "./ui";

// Affine matrices give each card the same slant as the reference design.
const stack: { finish: Finish; m: string; w: number; h: number; x: number; y: number; z: number; depth: number }[] = [
  { finish: "lime", m: "matrix(.996,.08,-.26,.97,0,0)", w: 262, h: 350, x: 266, y: 378, z: 1, depth: 14 },
  { finish: "obsidian", m: "matrix(.97,-.24,-.27,.96,0,0)", w: 262, h: 346, x: 232, y: 302, z: 2, depth: 24 },
  { finish: "frost", m: "matrix(.93,-.36,-.32,.95,0,0)", w: 240, h: 362, x: 172, y: 215, z: 3, depth: 38 },
];

function StackCard({ c, i, mx, my }: { c: (typeof stack)[number]; i: number; mx: ReturnType<typeof useSpring>; my: ReturnType<typeof useSpring> }) {
  const x = useTransform(mx, (v) => v * c.depth);
  const y = useTransform(my, (v) => v * c.depth);
  return (
    <motion.div className="absolute" style={{ left: c.x - c.w / 2, top: c.y - c.h / 2, width: c.w, height: c.h, zIndex: c.z, x, y }}>
      <motion.div
        className="h-full w-full"
        initial={{ opacity: 0, y: 260, rotate: 30 - i * 12 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 1.4, delay: 0.5 + i * 0.15, ease }}
      >
        <motion.div
          className="h-full w-full"
          animate={{ y: [0, -12 - i * 3, 0] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="h-full w-full" style={{ transform: c.m }}>
            <Card finish={c.finish} number={c.finish === "frost"} />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

const stats = [
  { v: "10x", t: "Faster global transfers than a bank wire." },
  { v: "30%", t: "Average savings on foreign exchange fees." },
];

export default function Hero({ onRegister, onHow }: { onRegister: () => void; onHow: () => void }) {
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const [active, setActive] = useState(0);
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 800], [0, -90]);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % stats.length), 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 sm:pt-36"
      onPointerMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#4d6a62]/20 blur-[130px]" />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-lime/10 blur-[120px]"
        animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <h1 className="relative space-y-3 px-4 sm:space-y-5">
        <PixelText text="NEW ERA OF" cap="clamp(32px,9.6vw,128px)" delay={0.1} />
        <PixelText text="BANKING." cap="clamp(32px,9.6vw,128px)" color={LIME} delay={0.35} />
      </h1>

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-6 lg:grid-cols-[260px_1fr_220px]">
        <motion.div
          className="order-2 text-center lg:order-1 lg:text-left"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 1, ease }}
        >
          <div className="mb-5 flex justify-center gap-1 lg:justify-start">
            <span className="h-0.5 w-14 bg-lime" />
            <span className="h-0.5 w-3 bg-lime" />
          </div>
          <p className="mx-auto max-w-xs leading-relaxed text-white/65">
            One account for spending, saving and sending money across borders. Beautifully simple, and built to move as fast as you do.
          </p>
          <button onClick={onHow} className="group mt-8 inline-flex items-center gap-8 rounded-full bg-[#1b2120] py-2 pl-7 pr-2 text-left transition hover:bg-[#242c2a]">
            <span>
              <span className="block font-medium">How Ora works</span>
              <span className="block text-xs text-white/50">In 3 simple steps</span>
            </span>
            <span className="grid h-11 w-11 place-items-center rounded-full bg-lime text-ink transition duration-500 group-hover:rotate-180">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
                <ellipse cx="12" cy="12" rx="10" ry="5" />
                <ellipse cx="12" cy="12" rx="5" ry="10" />
                <rect x="10" y="10" width="4" height="4" />
              </svg>
            </span>
          </button>
        </motion.div>

        <motion.div style={{ y: lift }} className="stage relative order-1 -mt-3 mx-auto lg:order-2 lg:-mt-16">
          <div className="stage-inner absolute left-0 top-0 h-[570px] w-[440px] origin-top-left">
            {stack.map((c, i) => (
              <StackCard key={c.finish} c={c} i={i} mx={mx} my={my} />
            ))}
            <motion.div
              className="absolute left-[270px] top-[290px] z-10"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.6, type: "spring" }}
            >
              <Magnetic>
                <button onClick={onRegister} className="flex items-center gap-4 whitespace-nowrap rounded-full border border-white/10 bg-[#232618]/80 px-7 py-4 font-medium text-lime shadow-2xl backdrop-blur-md transition-colors hover:bg-lime hover:text-ink">
                  Get Started <Arrow />
                </button>
              </Magnetic>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="order-3 grid grid-cols-2 gap-4 lg:grid-cols-1"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 1, ease }}
        >
          {stats.map((s, i) => (
            <button
              key={s.v}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`relative rounded-xl border border-white/15 p-6 text-left transition-opacity duration-700 ${active === i ? "opacity-100" : "opacity-30"}`}
            >
              <AnimatePresence>
                {active === i && (
                  <motion.span layoutId="statGlow" className="absolute inset-0 rounded-xl border border-white/25 bg-white/[.03]" />
                )}
              </AnimatePresence>
              <span className="font-pixel block text-5xl font-800">{s.v}</span>
              <span className="mt-2 block text-sm leading-relaxed text-white/80">{s.t}</span>
            </button>
          ))}
        </motion.div>
      </div>
      <div className="pointer-events-none h-24 bg-gradient-to-b from-transparent to-[#1a201f]/40" />
    </section>
  );
}
