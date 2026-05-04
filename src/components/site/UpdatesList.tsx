import { useAppUpdates } from "@/hooks/use-site-data";
import { Calendar, ChevronLeft, Sparkles } from "lucide-react";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

export function UpdatesList({ limit }: { limit?: number }) {
  const updates = useAppUpdates();
  const displayUpdates = limit ? updates.slice(0, limit) : updates;

  if (displayUpdates.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500 font-medium">
        لا توجد تحديثات متاحة حالياً.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {displayUpdates.map((update) => (
        <div 
          key={update.id} 
          className="group relative bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl hover:border-[#4fd1c5]/30 transition-all"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#4fd1c5]/10 flex items-center justify-center text-[#4fd1c5]">
                <Sparkles size={24} />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">إصدار جديد v{update.version}</h3>
                <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                  <Calendar size={14} />
                  <span>{format(new Date(update.published_at), "d MMMM yyyy", { locale: ar })}</span>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <span className="px-4 py-1.5 rounded-full bg-[#4fd1c5] text-white text-xs font-black uppercase tracking-wider">
                مستقر
              </span>
            </div>
          </div>
          
          <div className="text-slate-300 leading-relaxed whitespace-pre-line border-r-2 border-[#4fd1c5]/30 pr-6">
            {update.details}
          </div>
          
          <div className="absolute left-8 bottom-8 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
            <ChevronLeft className="text-[#4fd1c5]" size={24} />
          </div>
        </div>
      ))}
    </div>
  );
}
