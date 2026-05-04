import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useScreenshots } from "@/hooks/use-site-data";
import { useState } from "react";
import { ImageOff, X } from "lucide-react";

export const Route = createFileRoute("/gallery")({
  head: () => ({ meta: [{ title: "صور التطبيق — BeOut" }, { name: "description", content: "لقطات شاشة من تطبيق BeOut: المباريات، القنوات، الأفلام، الأنمي." }] }),
  component: Gallery,
});

const categories = [
  { key: "all", label: "الكل" },
  { key: "matches", label: "المباريات" },
  { key: "channels", label: "القنوات" },
  { key: "movies", label: "الأفلام" },
  { key: "anime", label: "الأنمي" },
  { key: "player", label: "واجهة المشاهدة" },
];

function Gallery() {
  const screenshots = useScreenshots();
  const [active, setActive] = useState("all");
  const [zoom, setZoom] = useState<string | null>(null);
  const filtered = active === "all" ? screenshots : screenshots.filter((s) => s.category === active);

  return (
    <SiteLayout>
      <section className="container mx-auto px-6 py-16">
        <h1 className="text-4xl md:text-5xl font-black text-center mb-3">صور <span className="neon-text">التطبيق</span></h1>
        <p className="text-center text-muted-foreground mb-10">استكشف واجهات تطبيق BeOut</p>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((c) => (
            <button key={c.key} onClick={() => setActive(c.key)} className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${active === c.key ? "bg-primary text-primary-foreground neon-glow" : "glass-card hover:neon-glow"}`}>{c.label}</button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="glass-card p-12 text-center text-muted-foreground flex flex-col items-center gap-3">
            <ImageOff size={32}/> لا توجد صور بعد. سيقوم الأدمن بإضافتها قريباً.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((s) => (
              <button key={s.id} onClick={() => setZoom(s.image_url)} className="glass-card overflow-hidden group hover:neon-glow transition-all">
                <div className="aspect-[3/5] overflow-hidden">
                  <img src={s.image_url} alt={s.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
                </div>
                <div className="p-3 text-sm font-bold">{s.title}</div>
              </button>
            ))}
          </div>
        )}
      </section>

      {zoom && (
        <div className="fixed inset-0 bg-background/90 backdrop-blur-xl z-50 flex items-center justify-center p-6" onClick={() => setZoom(null)}>
          <button className="absolute top-6 right-6 p-3 rounded-full glass-card neon-glow"><X size={20}/></button>
          <img src={zoom} alt="" className="max-h-[90vh] max-w-full rounded-3xl neon-glow-strong"/>
        </div>
      )}
    </SiteLayout>
  );
}
