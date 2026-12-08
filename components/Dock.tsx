"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, MotionValue } from "framer-motion";
import { Compass, Grid3x3, MessageCircle, Mail, Map, Flower2, StickyNote, Music, Smile, Folder, Trash2 } from "lucide-react";

type Item = { name: string; icon: React.ReactNode; bg: string };
const I = (C: React.ElementType) => <C size="58%" strokeWidth={2} color="white" />;

const items: Item[] = [
  { name: "Finder", icon: I(Smile), bg: "linear-gradient(160deg,#6ec6ff,#1a73ff)" },
  { name: "Launchpad", icon: I(Grid3x3), bg: "linear-gradient(160deg,#f3f3f5,#b9bcc4)" },
  { name: "Safari", icon: I(Compass), bg: "linear-gradient(160deg,#5ac8fa,#0a84ff)" },
  { name: "Messages", icon: I(MessageCircle), bg: "linear-gradient(160deg,#6ee27c,#1fb83a)" },
  { name: "Mail", icon: I(Mail), bg: "linear-gradient(160deg,#5ac8fa,#1a6dff)" },
  { name: "Maps", icon: I(Map), bg: "linear-gradient(160deg,#7fdc8a,#2fa84f)" },
  { name: "Photos", icon: I(Flower2), bg: "linear-gradient(160deg,#ffd86b,#ff6b8a)" },
  { name: "Notes", icon: I(StickyNote), bg: "linear-gradient(160deg,#ffe46b,#f5b800)" },
  { name: "Music", icon: I(Music), bg: "linear-gradient(160deg,#ff6b81,#e0213f)" },
];

function DockIcon({ item, mouseX }: { item: Item; mouseX: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const distance = useTransform(mouseX, (x) => {
    const b = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return x - b.x - b.width / 2;
  });
  const size = useSpring(useTransform(distance, [-130, 0, 130], [40, 70, 40]), { mass: 0.1, stiffness: 180, damping: 14 });
  return (
    <motion.div ref={ref} style={{ width: size, height: size }} className="group relative aspect-square shrink-0">
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black/70 px-2 py-1 text-[11px] text-white opacity-0 transition-opacity group-hover:opacity-100">
        {item.name}
      </span>
      <motion.div whileTap={{ y: -10 }} className="flex h-full w-full items-center justify-center rounded-[22%] shadow-md" style={{ background: item.bg }}>
        {item.icon}
      </motion.div>
    </motion.div>
  );
}

export default function Dock() {
  const mouseX = useMotionValue(Infinity);
  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="mx-auto flex h-[58px] w-fit max-w-full items-end gap-[6px] overflow-visible rounded-[20px] border border-white/60 bg-gradient-to-b from-[#d8d8dc]/90 to-[#b4b4ba]/90 px-2 pb-[7px] shadow-[0_8px_24px_rgba(0,0,0,.25)] backdrop-blur-xl"
    >
      {items.map((it) => (
        <DockIcon key={it.name} item={it} mouseX={mouseX} />
      ))}
      <div className="mx-1 mb-1 h-9 w-px bg-black/20" />
      <DockIcon item={{ name: "Projects", icon: I(Folder), bg: "linear-gradient(160deg,#9bd4ff,#4ea6f0)" }} mouseX={mouseX} />
      <DockIcon item={{ name: "Trash", icon: I(Trash2), bg: "linear-gradient(160deg,#cfd0d4,#8f9097)" }} mouseX={mouseX} />
    </motion.div>
  );
}
