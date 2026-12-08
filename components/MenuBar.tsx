"use client";
import { useEffect, useState } from "react";
import { Search, Wifi, ToggleRight } from "lucide-react";

const menus = ["File", "Edit", "View", "Go", "Window", "Help"];

export default function MenuBar() {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const fmt = () => {
      const d = new Date();
      const date = d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
      const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
      setNow(`${date}  ${time}`);
    };
    fmt();
    const t = setInterval(fmt, 1000 * 15);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="glass fixed inset-x-0 top-0 z-50 flex h-7 items-center justify-between px-3 text-[12px] text-black/90 sm:px-5 sm:text-[13px]">
      <nav className="flex items-center gap-3 sm:gap-5">
        {/* Logo Apple dipotong dari A_Top.png */}
        <img src="/assets/apple-logo.png" alt="Apple" className="h-[15px] w-auto" />
        <span className="font-bold">Finder</span>
        <div className="hidden items-center gap-5 sm:flex">
          {menus.map((m) => (
            <span key={m} className="cursor-default hover:opacity-60">{m}</span>
          ))}
        </div>
      </nav>
      <div className="flex items-center gap-3 sm:gap-4">
        <Wifi size={15} strokeWidth={2.4} />
        <Search size={14} strokeWidth={2.4} />
        <ToggleRight size={16} strokeWidth={2.2} />
        <span className="tabular-nums">{now}</span>
      </div>
    </header>
  );
}
