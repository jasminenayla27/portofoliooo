"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, ImageIcon } from "lucide-react";

/** Gambar dengan fallback placeholder. Letakkan file asli di /public/assets/ dengan nama `src` agar otomatis tampil. */
function Mockup({ src, label, ratio, className = "" }: { src: string; label: string; ratio: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // Tangani gambar yang gagal dimuat sebelum hydration
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);
  if (!failed)
    return <img ref={ref} src={src} alt={label} onError={() => setFailed(true)} className={className} draggable={false} />;
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-[#D5B4BD] bg-[#D5B4BD]/15 p-4 text-center text-[#8a5a68] ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <ImageIcon size={28} />
      <span className="text-sm font-semibold">{label}</span>
      <code className="rounded bg-[#D5B4BD]/40 px-2 py-0.5 text-[11px]">{src}</code>
    </div>
  );
}

export type Project = {
  id: string; tabLeft: string; tabRight: string; headline?: string; description: string;
  sections?: { title: string; body?: string; list?: string[] }[];
  link?: string; mockup: { src: string; label: string; ratio: string };
};

export default function ProjectCard({ p, flip }: { p: Project; flip?: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-[1000px] lg:pr-0"
    >
      {/* Tab folder */}
      <div className="relative z-10 flex items-end">
        <div className="relative z-10 flex h-[58px] min-w-[44%] items-center rounded-t-[30px] bg-[#D5B4BD] px-[8%] sm:h-[72px] lg:min-w-[30%]">
          <h3 className="text-xl font-bold text-white sm:text-3xl">{p.tabLeft}</h3>
        </div>
        <div
          className="-ml-6 flex h-[50px] items-center bg-charcoal pl-12 pr-16 text-white sm:h-[64px] sm:pr-24"
          style={{ clipPath: "polygon(0 0, 82% 0, 100% 100%, 0 100%)", borderTopLeftRadius: 28 }}
        >
          <span className="text-base font-bold sm:text-2xl">{p.tabRight}</span>
        </div>
      </div>

      {/* Badan kartu */}
      <div className="relative -mt-px rounded-b-sm bg-gradient-to-b from-[#D5B4BD] to-[#d7aebb] px-[6%] pb-10 pt-5 text-white lg:w-[69%]">
        <div className="mb-5 border-t border-dashed border-white/60" />
        {p.headline && <h4 className="mb-3 text-xl font-bold leading-snug sm:text-2xl">{p.headline}</h4>}
        <p className="text-base leading-relaxed sm:text-xl sm:leading-[1.45]">{p.description}</p>

        <div className="mt-6 space-y-5 text-base sm:text-xl sm:pl-0 lg:pl-[8%]">
          {p.sections?.map((s) => (
            <div key={s.title}>
              <h5 className="font-bold">{s.title}</h5>
              {s.body && <p className="leading-relaxed">{s.body}</p>}
              {s.list && (
                <ul className="mt-1 space-y-1">
                  {s.list.map((li) => (
                    <li key={li} className="flex gap-2 leading-snug"><span>•</span><span>{li}</span></li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {p.link && (
            <div>
              <h5 className="font-bold">Link:</h5>
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1 break-all underline underline-offset-2 hover:opacity-80">
                {p.link}<ExternalLink size={16} className="mt-1 shrink-0" />
              </a>
            </div>
          )}
        </div>

        {/* Visual: mobile di dalam kartu, desktop keluar dari batas kartu */}
        <motion.div
          whileHover={{ y: -6, rotate: flip ? 1 : -1 }}
          className="mt-8 flex justify-center lg:absolute lg:left-[92%] lg:top-[-8%] lg:mt-0 lg:w-[50%]"
        >
          <Mockup {...p.mockup} className="w-full max-w-sm lg:max-w-none" />
        </motion.div>
      </div>
    </motion.article>
  );
}
