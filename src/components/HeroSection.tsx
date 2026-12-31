import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { useId } from "react";
import heroImage from "@/assets/hero-lingerie.jpg";
import Logo from "./Logo";

function LingerieSticker({ set }: { set: boolean }) {
  const id = useId();
  return (
    <svg viewBox="0 0 180 220" fill="none" className="entrance-sticker-art" focusable="false">
      <defs>
        <linearGradient id={`${id}-satin`} x1="40" y1="30" x2="140" y2="195" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--sticker-light)" />
          <stop offset="0.45" stopColor="var(--sticker-color)" />
          <stop offset="1" stopColor="var(--sticker-shade)" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="30" y1="0" x2="150" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--sticker-light)" />
          <stop offset="1" stopColor="var(--sticker-shade)" />
        </linearGradient>
      </defs>
      <g transform={set ? undefined : "translate(0 -35)"}>
        {set && <g>
          <path d="M43 57 48 22 M137 57 132 22" stroke={`url(#${id}-edge)`} strokeWidth="9" strokeLinecap="round" />
          <path d="M29 77C30 47 50 40 67 47C81 53 85 71 88 84C80 110 35 112 29 77Z" fill={`url(#${id}-satin)`} />
          <path d="M151 77C150 47 130 40 113 47C99 53 95 71 92 84C100 110 145 112 151 77Z" fill={`url(#${id}-satin)`} />
          <path d="M31 82C46 101 72 103 86 88M149 82C134 101 108 103 94 88" stroke="var(--sticker-shade)" strokeWidth="5" strokeLinecap="round" opacity="0.4" />
          <path d="M42 62C47 52 58 51 66 55M114 55C122 51 133 52 138 62" stroke="var(--sticker-light)" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
          <path d="M88 83 81 78 81 90 90 86 99 90 99 78 92 83" fill="var(--sticker-light)" />
        </g>}
        <path d="M29 137C55 145 125 145 151 137C146 162 121 170 108 196C104 203 76 203 72 196C59 170 34 162 29 137Z" fill={`url(#${id}-satin)`} />
        <path d="M32 140C60 150 120 150 148 140" stroke={`url(#${id}-edge)`} strokeWidth="9" strokeLinecap="round" />
        <path d="M37 156C51 163 64 174 74 194M143 156C129 163 116 174 106 194" stroke="var(--sticker-light)" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
        <path d="M88 153 80 148 81 161 90 156 99 161 100 148 92 153" fill="var(--sticker-light)" />
        <path d="M66 160C72 163 77 164 80 164" stroke="var(--sticker-light)" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
      </g>
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Lencería de encaje sobre seda"
          width={1920}
          height={1080}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/55" />
      </div>

      <div aria-hidden="true" data-testid="entrance-stickers" className="entrance-stickers">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`entrance-sticker entrance-sticker-${i}`}>
            <LingerieSticker set={i % 2 === 0} />
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-background">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-[11px] tracking-wide-editorial uppercase text-primary"
        >
          Lencería
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-4 font-serif text-5xl leading-[1.05] md:text-7xl text-balance"
        >
          Fashion Intimate
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-background/80 tracking-editorial"
        >
          Diseño íntimo, calce perfecto.
        </motion.p>

        <motion.div
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mt-10"
        >
          <Link
            to="/"
            hash="catalogo"
            className="inline-block border border-background bg-background/10 backdrop-blur-sm px-10 py-3.5 text-[11px] tracking-wide-editorial uppercase text-background transition-all hover:bg-background hover:text-foreground"
          >
            Ver Colección
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="mt-10 flex justify-center"
        >
          <Logo className="h-20 w-20 md:h-24 md:w-24" />
        </motion.div>
      </div>
    </section>
  );
}
