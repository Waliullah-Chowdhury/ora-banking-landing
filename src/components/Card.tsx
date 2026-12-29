export type Finish = "frost" | "obsidian" | "lime";

export const finishes: Record<Finish, string> = {
  frost:
    "bg-[linear-gradient(165deg,rgba(150,150,150,.55),rgba(80,80,80,.55)_45%,rgba(190,205,210,.75))] border-white/40 backdrop-blur-xl",
  obsidian:
    "bg-[linear-gradient(165deg,#1b2120,#1a1f1f_55%,#8ea3ac_115%)] border-white/45",
  lime: "bg-[linear-gradient(165deg,#e4f95a,#dff58c_50%,#bcd8d0)] border-lime/60",
};

export default function Card({ finish, number = false, className = "" }: { finish: Finish; number?: boolean; className?: string }) {
  return (
    <div className={`relative h-full w-full overflow-hidden rounded-[22px] border shadow-[0_40px_80px_-20px_rgba(0,0,0,.7)] ${finishes[finish]} ${className}`}>
      <div className="grain absolute inset-0 opacity-30 mix-blend-overlay" />
      <div className="shine absolute inset-y-0 -left-full w-2/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      {number && (
        <>
          <p className="absolute left-6 top-6 text-sm tracking-[0.25em] text-white">**** **** **** **</p>
          <div className="absolute right-8 top-28 h-10 w-24 rounded-full bg-white/30 blur-xl" />
        </>
      )}
      <p className={`absolute bottom-6 left-7 text-lg italic ${finish === "lime" ? "text-black/65" : "text-white"}`}>Trailor Swift</p>
    </div>
  );
}
