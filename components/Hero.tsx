"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Dock from "./Dock";
import MacWindow from "./MacWindow";

/**
 * Posisi folder dalam persen terhadap kanvas hero (925 x 390).
 * Gambar folder sudah memuat label teksnya (F_*.png dari Assets.zip).
 * GANTI path gambar di sini jika file aset diganti.
 */
type Folder = {
  id: string; src: string; label?: string; title: string; desc: string;
  left: number; top: number; w: number; target?: string;
};
const W = 925;
const folders: Folder[] = [
  { id: "uiux", src: "/assets/F_IX.png", title: "UI / UX Design", left: 647, top: 77, w: 74,
    desc: "Rancangan antarmuka dan prototipe: dari riset pengguna sampai prototipe interaktif di Figma.", target: "#projects" },
  { id: "pixel", src: "/assets/F_PA.png", title: "Pixel Art", left: 728, top: 140, w: 74,
    desc: "Koleksi ilustrasi digital dan pixel art. Karya akan ditambahkan di sini." },
  { id: "college", src: "/assets/F_CA.png", title: "College Assignment", left: 72, top: 208, w: 92,
    desc: "Proyek kuliah Sistem Informasi, termasuk manajemen proyek TI dan studi kasus." },
  { id: "ada", src: "/assets/F_ADA.png", title: "Apple Developer Academy", left: 168, top: 275, w: 76,
    desc: "Perjalanan belajar di Apple Developer Academy: challenge, tim, dan aplikasi Swift.", target: "#projects" },
  { id: "sandwich", src: "/assets/A_Swich.png", label: "Sandwich.png", title: "Seputar Nay", left: 686, top: 245, w: 80,
    desc: "Fun fact: Nay suka sandwich, kopi, dan merancang hal-hal kecil yang bikin orang senyum." },
];

export default function Hero() {
  const [open, setOpen] = useState<Folder | null>(null);

  const click = (f: Folder) => {
    setOpen(f);
  };

  return (
    <section className="relative px-3 pb-6 pt-14 sm:px-6">
      <div className="relative mx-auto w-full max-w-[1000px]" style={{ paddingBottom: `${(390 / W) * 100}%` }}>
        <div className="absolute inset-0" style={{ containerType: "inline-size" }}>
        {/* Judul Porto + folio */}
        <div className="absolute left-[15.5%] top-[15%] z-20 select-none">
          <h1 className="text-[9.6cqw] font-extrabold leading-[.9] tracking-tight">Porto</h1>
          <div className="relative -mt-[2%] ml-[6%] inline-block border border-[#3b82f6] bg-[#cfe3ff]/70 px-[3%] pt-[2%]">
            <span className="font-serif text-[10.4cqw] italic leading-[.95]">folio</span>
            {[["-left-1 -top-1"], ["-right-1 -top-1"], ["-left-1 -bottom-1"], ["-right-1 -bottom-1"]].map(([c], i) => (
              <span key={i} className={`absolute ${c} h-[7px] w-[7px] rounded-full bg-[#3b82f6] ring-2 ring-white`} />
            ))}
          </div>
        </div>

        {/* Apel (aset: A_Apple.png → ganti dengan apple-hero.png jika perlu) */}
        <motion.img
          src="/assets/A_Apple.png" alt="Apel merah teriris"
          initial={{ opacity: 0, scale: 0.92, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          whileHover={{ rotate: 3, scale: 1.03 }}
          className="absolute left-[34%] top-[2%] z-10 w-[27%] mix-blend-multiply"
          draggable={false}
        />

        {/* Folder desktop */}
        {folders.map((f, i) => (
          <motion.button
            key={f.id}
            onClick={() => click(f)}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }}
            whileHover={{ scale: 1.1, y: -4 }} whileTap={{ scale: 0.95 }}
            className="group absolute z-30 flex flex-col items-center focus:outline-none"
            style={{ left: `${(f.left / W) * 100}%`, top: `${(f.top / 390) * 100}%`, width: `${(f.w / W) * 100}%` }}
            aria-label={f.title}
          >
            <img src={f.src} alt={f.title} className="w-full drop-shadow-sm group-focus-visible:rounded group-focus-visible:ring-2 group-focus-visible:ring-blue-400" draggable={false} />
            {f.label && <span className="mt-1 text-[clamp(6px,1.1vw,11px)] text-black/80">{f.label}</span>}
          </motion.button>
        ))}
        </div>
      </div>

      <div className="relative z-20 mt-2 max-sm:[zoom:0.66] max-md:[zoom:0.8]"><Dock /></div>

      {/* Popup preview folder */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/20 p-4 backdrop-blur-[2px]"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.85, y: 20, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              onClick={(e) => e.stopPropagation()} className="w-full max-w-sm"
            >
              <MacWindow title={open.title} onClose={() => setOpen(null)}>
                <div className="flex flex-col items-center gap-3 p-6 text-center">
                  <img src={open.src} alt="" className="h-16 w-auto" />
                  <h3 className="text-lg font-semibold">{open.title}</h3>
                  <p className="text-sm leading-relaxed text-black/70">{open.desc}</p>
                  {open.target && (
                    <a
                      href={open.target}
                      onClick={() => setOpen(null)}
                      className="mt-1 rounded-full bg-macblue px-5 py-2 text-sm font-medium text-white transition hover:brightness-110"
                    >
                      Lihat proyek
                    </a>
                  )}
                </div>
              </MacWindow>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
