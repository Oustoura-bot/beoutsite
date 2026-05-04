import { useSiteSettings } from "@/hooks/use-site-data";
import { Facebook, Instagram, MessageCircle, Mail, Tv } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Footer() {
  const { data } = useSiteSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0f1d] border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#4fd1c5] to-[#38b2ac] flex items-center justify-center font-black text-white">
                <Tv size={22} />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Be<span className="text-[#4fd1c5]">Out</span>
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed mb-8">
              منصة BeOut هي وجهتك الأولى لمتابعة أقوى المباريات والبطولات العالمية، بالإضافة إلى مكتبة ضخمة من الأفلام والمسلسلات والأنمي بجودة عالية.
            </p>
            <div className="flex items-center gap-4">
              {data?.facebook_url && (
                <a href={data.facebook_url} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#4fd1c5] hover:text-white transition-all">
                  <Facebook size={18} />
                </a>
              )}
              {data?.instagram_url && (
                <a href={data.instagram_url} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#4fd1c5] hover:text-white transition-all">
                  <Instagram size={18} />
                </a>
              )}
              {data?.whatsapp_url && (
                <a href={data.whatsapp_url} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#4fd1c5] hover:text-white transition-all">
                  <MessageCircle size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-black text-lg mb-6">روابط سريعة</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-400 hover:text-[#4fd1c5] transition-colors">الرئيسية</Link></li>
              <li><Link to="/gallery" className="text-slate-400 hover:text-[#4fd1c5] transition-colors">صور التطبيق</Link></li>
              <li><Link to="/updates" className="text-slate-400 hover:text-[#4fd1c5] transition-colors">آخر التحديثات</Link></li>
              <li><Link to="/download" className="text-slate-400 hover:text-[#4fd1c5] transition-colors">تحميل التطبيق</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-black text-lg mb-6">الدعم الفني</h4>
            <ul className="space-y-4">
              <li><Link to="/contact" className="text-slate-400 hover:text-[#4fd1c5] transition-colors">تواصل معنا</Link></li>
              <li><a href={data?.official_channel || "#"} className="text-slate-400 hover:text-[#4fd1c5] transition-colors">قناة التليجرام</a></li>
              <li><a href="#" className="text-slate-400 hover:text-[#4fd1c5] transition-colors">الأسئلة الشائعة</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-black text-lg mb-6">معلومات التواصل</h4>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#4fd1c5]/10 flex items-center justify-center text-[#4fd1c5] shrink-0">
                <Mail size={18} />
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1 uppercase font-bold tracking-wider">البريد الإلكتروني</div>
                <a href={`mailto:${data?.contact_email || "beout.support@gmail.com"}`} className="text-white font-bold hover:text-[#4fd1c5] transition-colors">
                  {data?.contact_email || "beout.support@gmail.com"}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-500 text-sm font-medium">
            جميع الحقوق محفوظة © {year} <span className="text-white font-bold">BeOut TV</span>
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-white transition-colors">شروط الاستخدام</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
