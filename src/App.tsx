import Lenis from "lenis";
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import Hero from "./components/Hero";
import { Cards, Growth, Logos } from "./components/Features";
import { Faq, Footer, Pricing, Steps, Testimonials, steps } from "./components/More";
import PixelText, { LIME } from "./components/PixelText";
import { ease } from "./components/ui";

const links = ["Features", "Pricing", "FAQ"];

function Logo() {
  return (
    <a href="#top" aria-label="Ora home" className="block w-16">
      <PixelText text="ORA." cap="22px" color={LIME} />
    </a>
  );
}

function Nav({ onRegister }: { onRegister: () => void }) {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40));

  return (
    <motion.header initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease }} className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid || menu ? "bg-ink/75 backdrop-blur-xl" : ""}`}>
      <motion.div className="h-0.5 origin-left bg-lime" style={{ scaleX: bar }} />
      <nav className="mx-auto grid h-20 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-6">
        <div>
          <div className="hidden gap-10 text-sm md:flex">
            {links.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="link text-white/75 hover:text-white">{l}</a>
            ))}
          </div>
          <button className="text-sm md:hidden" onClick={() => setMenu(!menu)} aria-expanded={menu}>{menu ? "Close" : "Menu"}</button>
        </div>
        <Logo />
        <button onClick={onRegister} className="justify-self-end rounded-full border border-white/20 px-4 py-2.5 text-sm transition hover:border-lime hover:bg-lime hover:text-ink sm:px-6">
          Register <span className="hidden text-xs opacity-60 sm:inline">- It's free</span>
        </button>
      </nav>
      {menu && (
        <div className="flex flex-col gap-4 px-6 pb-6 md:hidden">
          {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenu(false)} className="text-2xl">{l}</a>)}
        </div>
      )}
    </motion.header>
  );
}

function Modal({ children, onClose, label }: { children: ReactNode; onClose: () => void; label: string }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-5 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} data-lenis-prevent>
      <motion.div role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.stopPropagation()} initial={{ y: 50, scale: 0.94 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ duration: 0.5, ease }} className="relative max-h-[90vh] w-full max-w-md overflow-auto rounded-3xl border border-white/15 bg-[#161919] p-8">
        <button onClick={onClose} aria-label="Close" className="absolute right-5 top-4 text-2xl text-white/50 hover:text-lime">×</button>
        {children}
      </motion.div>
    </motion.div>
  );
}

function Register({ plan }: { plan: string }) {
  const [done, setDone] = useState(false);
  if (done)
    return (
      <div className="py-6 text-center">
        <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring" }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-lime text-3xl text-ink">✓</motion.div>
        <h3 className="mt-5 text-2xl font-semibold">Looks great</h3>
        <p className="mt-2 text-sm text-white/55">This is a preview, so your details weren't sent or saved.</p>
      </div>
    );
  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="space-y-4">
      <h3 className="text-2xl font-semibold">Join Ora <span className="text-lime">{plan}</span></h3>
      <input required autoFocus aria-label="Full name" placeholder="Full name" className="field" />
      <input required type="email" aria-label="Email" placeholder="Email address" className="field" />
      <button className="w-full rounded-full bg-lime py-3.5 font-semibold text-ink transition hover:brightness-110">Create account</button>
    </form>
  );
}

export default function App() {
  const [modal, setModal] = useState<null | { type: "register"; plan: string } | { type: "how" }>(null);
  const [loading, setLoading] = useState(true);
  const register = (plan = "Core") => setModal({ type: "register", plan });

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => clearTimeout(t);
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.09 });
    return () => {
      clearTimeout(t);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && (
          <motion.div key="load" className="fixed inset-0 z-[70] grid place-items-center bg-ink" exit={{ y: "-100%" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
            <div className="w-40">
              <PixelText text="ORA." cap="56px" color={LIME} />
              <motion.div className="mt-6 h-0.5 origin-left bg-lime" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1 }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <>
          <Nav onRegister={() => register()} />
          <main>
            <Hero onRegister={() => register()} onHow={() => setModal({ type: "how" })} />
            <Logos />
            <Growth />
            <Cards />
            <Steps />
            <Testimonials />
            <Pricing onRegister={register} />
            <Faq />
          </main>
          <Footer onRegister={() => register()} />
        </>
      )}

      <AnimatePresence>
        {modal && (
          <Modal key="m" label={modal.type === "how" ? "How Ora works" : "Register"} onClose={() => setModal(null)}>
            {modal.type === "register" ? (
              <Register plan={modal.plan} />
            ) : (
              <div>
                <h3 className="text-2xl font-semibold">Three simple steps</h3>
                {steps.map((s, i) => (
                  <motion.div key={s.t} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.15 }} className="mt-6 flex gap-4">
                    <span className="font-pixel text-3xl font-900 text-lime">{i + 1}</span>
                    <div><p className="font-medium">{s.t}</p><p className="text-sm text-white/55">{s.d}</p></div>
                  </motion.div>
                ))}
                <button onClick={() => register()} className="mt-8 w-full rounded-full bg-lime py-3.5 font-semibold text-ink">Get started</button>
              </div>
            )}
          </Modal>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
