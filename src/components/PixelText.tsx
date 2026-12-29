import { motion } from "motion/react";

/** Custom display alphabet with stepped "pixel" corners. Cap height = 100 units. */
const G: Record<string, [number, string]> = {
  A: [88, "M30 0H58L88 100H65L60 80H28L23 100H0ZM33 61H55L46 25H42Z"],
  B: [82, "M0 0H68V10H80V42H72V50H82V90H70V100H0ZM22 20H52V25H58V35H52V40H22ZM22 60H54V65H60V75H54V80H22Z"],
  C: [78, "M12 0H66V10H78V32H56V28H50V22H28V28H22V72H28V78H50V72H56V68H78V90H66V100H12V90H0V10H12Z"],
  D: [80, "M0 0H68V10H80V90H68V100H0ZM22 20H50V28H58V72H50V80H22Z"],
  E: [76, "M12 0H76V20H28V26H22V40H64V60H22V74H28V80H76V100H12V90H0V10H12Z"],
  F: [72, "M0 0H72V20H22V41H62V61H22V100H0Z"],
  G: [82, "M12 0H70V10H82V30H60V28H54V22H28V28H22V72H28V78H54V72H60V60H42V42H82V90H70V100H12V90H0V10H12Z"],
  H: [80, "M0 0H22V39H58V0H80V100H58V61H22V100H0Z"],
  I: [52, "M0 0H52V20H37V80H52V100H0V80H15V20H0Z"],
  K: [82, "M0 0H22V38L54 0H82L44 45L82 100H55L29 61L22 69V100H0Z"],
  L: [70, "M0 0H22V80H70V100H0Z"],
  M: [100, "M0 0H28L50 52L72 0H100V100H78V38L60 82H40L22 38V100H0Z"],
  N: [82, "M0 0H24L60 58V0H82V100H58L22 42V100H0Z"],
  O: [84, "M12 0H72V10H84V90H72V100H12V90H0V10H12ZM28 22H56V28H62V72H56V78H28V72H22V28H28Z"],
  P: [80, "M0 0H68V10H80V54H68V64H22V100H0ZM22 20H52V26H58V38H52V44H22Z"],
  Q: [88, "M12 0H72V10H84V74H78V80H88V100H70V94H64V100H12V90H0V10H12ZM28 22H56V28H62V60H50V72H56V78H28V72H22V28H28Z"],
  R: [82, "M0 0H68V10H80V52H68V64H58V72H70V84H82V100H58V88H46V76H34V64H22V100H0ZM22 20H52V26H58V40H52V46H22Z"],
  S: [78, "M12 0H66V10H78V30H56V26H50V20H28V26H22V36H28V40H66V50H78V90H66V100H12V90H0V70H22V74H28V80H50V74H56V64H50V60H12V50H0V10H12Z"],
  T: [80, "M0 0H80V20H51V100H29V20H0Z"],
  U: [82, "M0 0H22V72H28V78H54V72H60V0H82V90H70V100H12V90H0Z"],
  V: [88, "M0 0H24L44 70L64 0H88L58 100H30Z"],
  W: [124, "M0 0H22L34 66L50 0H74L90 66L102 0H124L104 100H80L62 34L44 100H20Z"],
  X: [84, "M0 0H26L42 32L58 0H84L55 49L84 100H58L42 68L26 100H0L29 49Z"],
  Y: [86, "M0 0H25L43 36L61 0H86L54 58V100H32V58Z"],
  Z: [76, "M0 0H76V20L28 80H76V100H0V80L48 20H0Z"],
  ".": [26, "M6 74H20V80H26V94H20V100H6V94H0V80H6Z"],
  " ": [30, ""],
};

const GAP = 8;

type Props = {
  text: string;
  /** CSS length for the cap height */
  cap?: string;
  color?: string;
  delay?: number;
  className?: string;
};

export default function PixelText({ text, cap = "clamp(30px,8vw,112px)", color = "#f6f7f4", delay = 0, className = "" }: Props) {
  let x = 0;
  const glyphs = text.toUpperCase().split("").map((ch) => {
    const [w, d] = G[ch] ?? G[" "];
    const item = { x, d };
    x += w + GAP;
    return item;
  });
  const total = x - GAP;

  return (
    <motion.svg
      role="img"
      aria-label={text}
      viewBox={`0 0 ${total} 100`}
      className={`mx-auto block h-auto max-w-full overflow-hidden ${className}`}
      style={{ width: `calc(${cap} * ${total / 100})` }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.045, delayChildren: delay }}
    >
      {glyphs.map((g, i) => (
        <g key={i} transform={`translate(${g.x} 0)`}>
          <motion.path
            d={g.d}
            fill={color}
            fillRule="evenodd"
            variants={{ hidden: { y: 110 }, show: { y: 0 } }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />
        </g>
      ))}
    </motion.svg>
  );
}

export const LIME = "#e4f95a";
