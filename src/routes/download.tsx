import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { TvCodeCard } from "@/components/site/TvCodeCard";
import { ServerStatusCard } from "@/components/site/ServerStatusCard";
import { useSiteSettings } from "@/hooks/use-site-data";
import { Download, Smartphone, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/download")({
  head: () => ({ meta: [{ title: "تحميل BeOut" }, { name: "description", content: "حمّل تطبيق BeOut على هاتفك أو على Android TV." }] }),
  component: DownloadPage,
});

function DownloadPage() {
  const { data } = useSiteSettings();
  return (
    <SiteLayout>
      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black mb-3">تحميل <span className="neon-text">التطبيق</span></h1>
          <p className="text-muted-foreground">الإصدار الحالي v{data?.app_version || "1.2"}</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="glass-card p-10 text-center neon-border">
            <Smartphone className="mx-auto text-primary mb-4" size={48}/>
            <h3 className="text-2xl font-black mb-2">تحميل APK</h3>
            <p className="text-muted-foreground mb-6">حمّل ملف APK مباشرة على هاتفك Android.</p>
            <a href={data?.download_url || "#"} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold neon-glow hover:neon-glow-strong transition-all">
              <Download size={20}/> تحميل APK الآن
            </a>
          </div>
          <TvCodeCard />
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mt-6">
          <ServerStatusCard />
          <div className="glass-card p-8 text-center">
            <MessageCircle className="mx-auto text-primary mb-3" size={36}/>
            <h3 className="text-xl font-black mb-3">القنوات الرسمية</h3>
            <div className="flex flex-col gap-2">
              <a href={data?.official_channel || "#"} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-full bg-primary text-primary-foreground font-bold neon-glow hover:neon-glow-strong">القناة الرسمية</a>
              <a href={data?.backup_channel || "#"} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-full glass-card font-bold hover:neon-glow">القناة الاحتياطية</a>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
