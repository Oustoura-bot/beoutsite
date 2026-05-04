import { Link } from "@tanstack/react-router";
import { Menu, X, Tv } from "lucide-react";
import { useState } from "react";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/gallery", label: "صور التطبيق" },
  { to: "/updates", label: "التحديثات" },
  { to: "/download", label: "التحميل" },
  { to: "/contact", label: "التواصل" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#4fd1c5] to-[#38b2ac] flex items-center justify-center font-black text-white shadow-lg shadow-teal-500/20">
            <Tv size={22} />
          </div>
          <span className="text-2xl font-black tracking-tight text-white">
            Be<span className="text-[#4fd1c5]">Out</span>
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link 
              key={l.to} 
              to={l.to} 
              className="px-4 py-2 rounded-lg text-sm font-bold text-slate-300 hover:text-[#4fd1c5] hover:bg-white/5 transition-all" 
              activeProps={{ className: "text-[#4fd1c5] bg-white/5" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/download" className="hidden sm:flex items-center gap-2 px-5 py-2 rounded-full bg-[#4fd1c5] text-white text-sm font-bold hover:opacity-90 transition-all">
            تحميل الآن
          </Link>
          <button className="md:hidden p-2 rounded-lg bg-white/5 text-white" onClick={() => setOpen(!open)} aria-label="القائمة">
            {open ? <X size={24}/> : <Menu size={24}/>}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-white/10 px-6 py-6 flex flex-col gap-3 bg-[#0f172a] animate-in fade-in slide-in-from-top-5">
          {links.map((l) => (
            <Link 
              key={l.to} 
              to={l.to} 
              onClick={() => setOpen(false)} 
              className="px-4 py-3 rounded-xl text-base font-bold text-slate-300 hover:text-[#4fd1c5] hover:bg-white/5"
              activeProps={{ className: "text-[#4fd1c5] bg-white/5" }}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/download" onClick={() => setOpen(false)} className="mt-2 flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-[#4fd1c5] text-white font-bold">
            تحميل التطبيق
          </Link>
        </div>
      )}
    </header>
  );
}
