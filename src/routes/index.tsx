import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { AccessCodeCard } from "@/components/site/AccessCodeCard";
import { TvCodeCard } from "@/components/site/TvCodeCard";
import { ServerStatusCard } from "@/components/site/ServerStatusCard";
import { UpdatesList } from "@/components/site/UpdatesList";
import { useSiteSettings, useAnnouncements } from "@/hooks/use-site-data";
import { Download, MessageCircle, Phone, Megaphone, Instagram, Trophy, Tv, Film, Sparkles, ChevronLeft } from "lucide-react";
import phoneMockup from "@/assets/phone-mockup.png";

export const Route = createFileRoute("/")({ component: Index });

const team = [
  { name: "MOUH DEV", role: "صاحب التطبيق", instagram: "https://instagram.com/" },
  { name: "MEDX DEV", role: "مصمم واجهة المستخدم", instagram: "https://instagram.com/" },
  { name: "Abdennacer Chakir", role: "مبرمج التطبيق", instagram: "https://instagram.com/" },
  { name: "Med amin", role: "النشر والتواصل", instagram: "https://instagram.com/" },
];

function Index() {
  const { data } = useSiteSettings();
  const announcements = useAnnouncements();

  return (
    <SiteLayout>
      {/* Announcements banner */}
      {announcements.length > 0 && (
        <div className="container mx-auto px-6 pt-8">
          {announcements.slice(0, 1).map((a) => (
            <div key={a.id} className="bg-white/5 border border-[#4fd1c5]/30 p-4 rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4">
              <div className="w-10 h-10 rounded-full bg-[#4fd1c5]/20 flex items-center justify-center text-[#4fd1c5] shrink-0">
                <Megaphone size={20}/>
              </div>
              <div className="flex-1">
                <div className="font-bold text-white text-sm md:text-base">{a.title}</div>
                <div className="text-xs md:text-sm text-slate-400 line-clamp-1">{a.content}</div>
              </div>
              <ChevronLeft className="text-slate-500" size={20}/>
            </div>
          ))}
        </div>
      )}

      {/* Hero Section */}
      <section className="container mx-auto px-6 pt-12 pb-24 grid lg:grid-cols-2 gap-16 items-center">
        <div className="text-center lg:text-right order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4fd1c5]/10 border border-[#4fd1c5]/20 text-xs font-bold text-[#4fd1c5] mb-8">
            <Sparkles size={14}/> الإصدار v{data?.app_version || "1.2"} متاح الآن
          </div>
          <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-8 text-white">
            {data?.hero_title || "شاهد واستمتع مع BeOut"}
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl lg:ml-0 lg:mr-0 mx-auto">
            {data?.hero_description || "أفضل تجربة بث عربية لمتابعة المباريات، القنوات، الأفلام والأنمي بجودة عالية وبدون تقطيع."}
          </p>
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <Link to="/download" className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#4fd1c5] text-white font-black shadow-lg shadow-teal-500/20 hover:scale-105 transition-all text-lg">
              <Download size={22}/> تحميل التطبيق
            </Link>
            <a href={data?.official_channel || "#"} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-black hover:bg-white/10 transition-all text-lg">
              <MessageCircle size={22}/> القنوات الرسمية
            </a>
          </div>
        </div>
        
        <div className="relative flex justify-center order-1 lg:order-2 animate-float">
          <div className="absolute inset-0 bg-[#4fd1c5] blur-[120px] opacity-20 rounded-full"/>
          <img 
            src={phoneMockup} 
            alt="BeOut app" 
            className="relative w-full max-w-[320px] md:max-w-[400px] drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]" 
          />
        </div>
      </section>

      {/* Features Strip */}
      <section className="container mx-auto px-6 -mt-12 mb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Trophy, label: "المباريات", color: "bg-orange-500" },
            { icon: Tv, label: "القنوات", color: "bg-blue-500" },
            { icon: Film, label: "الأفلام", color: "bg-purple-500" },
            { icon: Sparkles, label: "الأنمي", color: "bg-pink-500" },
          ].map((f) => (
            <div key={f.label} className="bg-white/5 border border-white/10 p-6 rounded-[2rem] flex flex-col items-center gap-4 hover:border-[#4fd1c5]/50 transition-all group">
              <div className={`w-14 h-14 rounded-2xl ${f.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                <f.icon size={28}/>
              </div>
              <div className="font-black text-white text-lg">{f.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Codes & Status Section */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-[#0f172a] mb-4">بيانات <span className="text-[#4fd1c5]">التشغيل</span></h2>
            <p className="text-slate-500 font-medium">كل ما تحتاجه لتفعيل التطبيق والمتابعة</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <AccessCodeCard />
            <TvCodeCard />
            <ServerStatusCard />
          </div>
        </div>
      </section>

      {/* Updates Section */}
      <section className="container mx-auto px-6 py-24">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-2">آخر <span className="text-[#4fd1c5]">التحديثات</span></h2>
            <p className="text-slate-400">تابع جديد التطبيق والمميزات المضافة</p>
          </div>
          <Link to="/updates" className="hidden md:flex items-center gap-2 text-[#4fd1c5] font-bold hover:underline">
            عرض الكل <ChevronLeft size={20}/>
          </Link>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12">
          <UpdatesList limit={3}/>
          <div className="mt-8 md:hidden text-center">
            <Link to="/updates" className="inline-flex items-center gap-2 text-[#4fd1c5] font-bold">
              عرض جميع التحديثات <ChevronLeft size={20}/>
            </Link>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-6 py-24 border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">فريق <span className="text-[#4fd1c5]">العمل</span></h2>
          <p className="text-slate-400">المبدعون خلف منصة BeOut</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m) => (
            <a key={m.name} href={m.instagram} target="_blank" rel="noreferrer" className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] text-center hover:border-[#4fd1c5]/50 transition-all group">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-[#4fd1c5] to-[#38b2ac] flex items-center justify-center text-white text-3xl font-black mb-6 shadow-xl shadow-teal-500/20 group-hover:scale-110 transition-transform">
                {m.name.charAt(0)}
              </div>
              <div className="font-black text-xl text-white mb-2">{m.name}</div>
              <div className="text-sm text-[#4fd1c5] font-bold mb-4 uppercase tracking-wider">{m.role}</div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-xs text-slate-400 group-hover:text-white transition-colors">
                <Instagram size={14}/> Instagram
              </div>
            </a>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
