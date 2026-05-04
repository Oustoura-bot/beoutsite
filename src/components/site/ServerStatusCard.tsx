import { useSiteSettings } from "@/hooks/use-site-data";
import { Activity, ShieldCheck, ShieldAlert } from "lucide-react";

export function ServerStatusCard() {
  const { data } = useSiteSettings();
  const online = data?.server_status === "online";
  
  return (
    <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-slate-200 flex flex-col h-full">
      <div className="p-8 text-center flex-1 flex flex-col justify-center">
        <div className="flex items-center justify-center gap-2 text-slate-500 mb-4">
          <Activity size={20} className="text-[#4fd1c5]"/>
          <span className="font-bold text-sm uppercase tracking-wider">حالة السيرفر</span>
        </div>
        
        <div className="flex flex-col items-center justify-center gap-4 my-4">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center ${online ? "bg-teal-50 text-[#4fd1c5]" : "bg-red-50 text-red-500"}`}>
            {online ? <ShieldCheck size={40} /> : <ShieldAlert size={40} />}
          </div>
          <div className="flex items-center gap-3">
            <span className={`relative inline-flex w-3 h-3 rounded-full ${online ? "bg-[#4fd1c5]" : "bg-red-500"}`}>
              <span className={`absolute inset-0 rounded-full animate-ping ${online ? "bg-[#4fd1c5]" : "bg-red-500"} opacity-75`}/>
            </span>
            <span className={`text-4xl font-black ${online ? "text-[#0f172a]" : "text-red-500"}`}>
              {online ? "متصل" : "متوقف"}
            </span>
          </div>
        </div>
        
        <p className="text-slate-500 text-sm">
          {online ? "جميع خدمات البث تعمل بكفاءة عالية الآن." : "السيرفر متوقف للصيانة، نعتذر عن الإزعاج."}
        </p>
      </div>
      
      <div className={`w-full py-5 text-white font-black text-center text-lg ${online ? "bg-[#4fd1c5]" : "bg-red-500"}`}>
        {online ? "الخدمة مستقرة" : "تحت الصيانة"}
      </div>
    </div>
  );
}
