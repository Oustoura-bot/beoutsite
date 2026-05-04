import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useSiteSettings } from "@/hooks/use-site-data";
import { Mail, Facebook, Instagram, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "تواصل معنا — BeOut" }, { name: "description", content: "تواصل مع فريق BeOut عبر البريد ووسائل التواصل." }] }),
  component: Contact,
});

function Contact() {
  const { data } = useSiteSettings();
  const items = [
    { icon: Mail, label: "البريد الإلكتروني", value: data?.contact_email || "beout.support@gmail.com", href: `mailto:${data?.contact_email || "beout.support@gmail.com"}` },
    { icon: Facebook, label: "Facebook", value: "Facebook", href: data?.facebook_url || "#" },
    { icon: Instagram, label: "Instagram", value: "Instagram", href: data?.instagram_url || "#" },
    { icon: MessageCircle, label: "WhatsApp", value: "WhatsApp", href: data?.whatsapp_url || data?.official_channel || "#" },
  ];
  return (
    <SiteLayout>
      <section className="container mx-auto px-6 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-black text-center mb-3">تواصل <span className="neon-text">معنا</span></h1>
        <p className="text-center text-muted-foreground mb-12">نحن هنا للإجابة على استفساراتك في أي وقت.</p>
        <div className="grid sm:grid-cols-2 gap-5">
          {items.map((it) => (
            <a key={it.label} href={it.href} target="_blank" rel="noreferrer" className="glass-card p-6 flex items-center gap-4 hover:neon-glow transition-all">
              <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center text-primary"><it.icon size={24}/></div>
              <div>
                <div className="text-xs text-muted-foreground">{it.label}</div>
                <div className="font-bold break-all">{it.value}</div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
