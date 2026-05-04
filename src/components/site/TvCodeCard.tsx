import { useSiteSettings } from "@/hooks/use-site-data";
import { Copy, Check, Monitor } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function TvCodeCard() {
  const { data } = useSiteSettings();
  const [copied, setCopied] = useState(false);
  const code = data?.tv_code || "----";
  
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success("تم نسخ كود التلفاز");
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-slate-200 flex flex-col h-full">
      <div className="p-8 text-center flex-1 flex flex-col justify-center">
        <div className="flex items-center justify-center gap-2 text-slate-500 mb-4">
          <Monitor size={20} className="text-[#4fd1c5]"/>
          <span className="font-bold text-sm uppercase tracking-wider">كود التلفاز (Smart TV)</span>
        </div>
        <div className="text-6xl md:text-7xl font-black tracking-[0.2em] text-[#0f172a] my-4 font-mono">
          {code}
        </div>
        <p className="text-slate-400 text-sm mb-6">أدخل هذا الكود داخل تطبيق <span className="text-[#4fd1c5] font-bold">Downloader</span> على Android TV لتحميل التطبيق مباشرة.</p>
      </div>
      
      <button 
        onClick={copy} 
        className="w-full py-5 bg-[#4fd1c5] hover:bg-[#38b2ac] text-white font-black flex items-center justify-center gap-3 transition-colors text-lg"
      >
        {copied ? <Check size={22}/> : <Copy size={22}/>}
        {copied ? "تم النسخ بنجاح" : "نسخ كود التلفاز"}
      </button>
    </div>
  );
}
