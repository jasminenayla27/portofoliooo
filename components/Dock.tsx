"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, MotionValue } from "framer-motion";

/** Ikon Dock: ganti file di /public/assets/dock/ dengan nama yang sama untuk mengubah ikon. */
type Item = { name: string; src: string };
const apps: Item[] = [
  { name: "Finder", src: "/assets/dock/finder.png" },
  { name: "Launchpad", src: "/assets/dock/launchpad.png" },
  { name: "Safari", src: "/assets/dock/safari.png" },
  { name: "Messages", src: "/assets/dock/messages.png" },
  { name: "Mail", src: "/assets/dock/mail.png" },
  { name: "Photos", src: "/assets/dock/photos.png" },
  { name: "Calendar", src: "/assets/dock/calendar.png" },
  { name: "Contacts", src: "/assets/dock/contacts.png" },
  { name: "Notes", src: "/assets/dock/notes.png" },
  { name: "Music", src: "/assets/dock/music.png" },
];
const rest: Item[] = [
  { name: "Projects", src: "/assets/dock/folder.png" },
  { name: "Trash", src: "/assets/dock/trash.png" },
];

function DockIcon({ item, mouseX }: { item: Item; mouseX: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const distance = useTransform(mouseX, (x) => {
    const b = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return x - b.x - b.width / 2;
  });
  const size = useSpring(useTransform(distance, [-130, 0, 130], [40, 72, 40]), { mass: 0.1, stiffness: 180, damping: 14 });
  return (
    <motion.div ref={ref} style={{ width: size, height: size }} className="group relative aspect-square shrink-0">
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black/70 px-2 py-1 text-[11px] text-white opacity-0 transition-opacity group-hover:opacity-100">
        {item.name}
      </span>
      <motion.img src={item.src} alt={item.name} draggable={false} whileTap={{ y: -10 }} className="h-full w-full select-none drop-shadow-md" />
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
      {apps.map((it) => <DockIcon key={it.name} item={it} mouseX={mouseX} />)}
      <div className="mx-1 mb-1 h-9 w-px bg-black/20" />
      {rest.map((it) => <DockIcon key={it.name} item={it} mouseX={mouseX} />)}
    </motion.div>
  );
}
