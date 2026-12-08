"use client";
import { motion } from "framer-motion";

export default function MacWindow({
  title, onClose, children, className = "",
}: { title: string; onClose?: () => void; children: React.ReactNode; className?: string }) {
  return (
    <div className={`mac-shadow overflow-hidden rounded-xl bg-white ${className}`}>
      <div className="flex items-center gap-2 border-b border-black/5 bg-[#f6f5f6] px-3 py-2">
        <button aria-label="Close" onClick={onClose} className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-xs font-semibold text-black/70">{title}</span>
      </div>
      {children}
    </div>
  );
}
export { motion };
