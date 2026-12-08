"use client";
import { motion } from "framer-motion";

const BIO =
  "I'm an Information Systems student passionate about UI/UX Design and IT Management, focused on creating intuitive, user-centered digital experiences. I'm seeking entry-level opportunities where I can turn user needs into thoughtful solutions and keep growing professionally";

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: "easeOut" as const },
};

/* Hotspot tooltip di atas gambar jendela "Skill" (A_Skill.png) */
const tools = [
  { name: "Figma", x: 17.9 },
  { name: "Procreate", x: 33.9 },
  { name: "Canva", x: 49.9 },
  { name: "VS Code", x: 65.9 },
  { name: "Xcode", x: 81.9 },
];
function SkillWindow({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* Aset: A_Skill.png */}
      <img src="/assets/A_Skill.png" alt="Tools: Figma, Procreate, Canva, VS Code, Xcode" className="w-full" draggable={false} />
      {tools.map((t) => (
        <button
          key={t.name}
          aria-label={t.name}
          className="group absolute top-[28%] h-[40%] w-[11%] -translate-x-1/2 rounded-2xl transition-transform duration-200 hover:-translate-y-1.5"
          style={{ left: `${t.x}%` }}
        >
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black/75 px-2 py-1 text-[11px] text-white opacity-0 transition-opacity group-hover:opacity-100">
            {t.name}
          </span>
        </button>
      ))}
    </div>
  );
}

function Team({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* Aset: A_Tst.png dan A_pap.png (foto kegiatan tim: team-1 / team-2) */}
      <motion.img
        src="/assets/A_Tst.png" alt="Team Project 1" draggable={false}
        whileHover={{ y: -6, rotate: -1.5 }}
        className="absolute bottom-0 left-0 w-[56%]"
      />
      <motion.img
        src="/assets/A_pap.png" alt="Team Project 2" draggable={false}
        whileHover={{ y: -6, rotate: 1.5 }}
        className="absolute right-0 top-0 w-[64%]"
      />
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="px-4 pb-28 pt-16 sm:px-6">
      {/* DESKTOP: kanvas melayang */}
      <div className="relative mx-auto hidden w-full max-w-[1000px] md:block" style={{ paddingBottom: `${(405 / 925) * 100}%` }}>
      <motion.div {...reveal} className="absolute inset-0">
        <img src="/assets/A_Photo.png" alt="Nay di Photo Booth" className="absolute left-[7%] top-[4.9%] w-[34.5%]" draggable={false} />
        <motion.img
          src="/assets/A_Option.png" alt="" draggable={false}
          initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="absolute left-[30.5%] top-[46.7%] z-20 w-[15%]"
        />
        <motion.img
          src="/assets/A_Name.png" alt="Hi ! I'm Nay !!!!!" draggable={false}
          initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.3 }}
          style={{ originX: 0.1, originY: 1 }}
          className="absolute left-[38.5%] top-[-4.3%] z-10 w-[26%]"
        />
        <p className="absolute left-[45%] top-[15.8%] w-[46%] text-[clamp(13px,1.9vw,19px)] leading-[1.55]">{BIO}.</p>
        <SkillWindow className="absolute left-[10.5%] top-[60.5%] w-[49%]" />
        <Team className="absolute left-[62.5%] top-[49.6%] h-[43.5%] w-[34%]" />
      </motion.div>
      </div>

      {/* MOBILE: tersusun vertikal */}
      <div className="mx-auto flex max-w-md flex-col items-center gap-6 md:hidden">
        <motion.div {...reveal} className="relative w-full">
          <img src="/assets/A_Photo.png" alt="Nay di Photo Booth" className="w-full" draggable={false} />
          <img src="/assets/A_Name.png" alt="Hi ! I'm Nay !!!!!" className="absolute -top-6 right-0 w-[62%]" draggable={false} />
          <img src="/assets/A_Option.png" alt="" className="absolute -bottom-6 right-0 w-[34%]" draggable={false} />
        </motion.div>
        <motion.p {...reveal} className="mt-6 text-base leading-relaxed">{BIO}.</motion.p>
        <motion.div {...reveal} className="w-full"><SkillWindow /></motion.div>
        <motion.div {...reveal} className="relative h-[190px] w-full"><Team className="h-full w-full" /></motion.div>
      </div>
    </section>
  );
}
