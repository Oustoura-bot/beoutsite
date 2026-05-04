import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { UpdatesList } from "@/components/site/UpdatesList";
import { useSiteSettings } from "@/hooks/use-site-data";

export const Route = createFileRoute("/updates")({
  head: () => ({ meta: [{ title: "التحديثات — BeOut" }, { name: "description", content: "آخر تحديثات تطبيق BeOut وتفاصيل الإصدارات." }] }),
  component: Updates,
});

function Updates() {
  const { data } = useSiteSettings();
  return (
    <SiteLayout>
      <section className="container mx-auto px-6 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-black text-center mb-3"><span className="neon-text">التحديثات</span></h1>
        <p className="text-center text-muted-foreground mb-10">الإصدار الحالي: <span className="neon-text font-black">v{data?.app_version || "1.2"}</span></p>
        <UpdatesList />
      </section>
    </SiteLayout>
  );
}
