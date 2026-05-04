import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { LogOut, KeyRound, Tv, Package, Server, Image as ImageIcon, Megaphone, FileText, Users, Plus, Trash2, Save, ShieldCheck, Link2 } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "لوحة التحكم — BeOut Admin" }] }),
  component: AdminDashboard,
});

type Tab = "settings" | "updates" | "screenshots" | "announcements" | "stats";

function AdminDashboard() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>("settings");

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) { navigate({ to: "/admin/login" }); return; }
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", data.session.user.id);
      const isAdmin = (roles || []).some((r) => r.role === "admin");
      if (!isAdmin) { toast.error("لا تملك صلاحية الأدمن"); await supabase.auth.signOut(); navigate({ to: "/admin/login" }); return; }
      setReady(true);
    })();
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) navigate({ to: "/admin/login" });
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);

  if (!ready) return <div className="min-h-screen flex items-center justify-center text-muted-foreground">جاري التحميل...</div>;

  const tabs: { key: Tab; label: string; icon: any }[] = [
    { key: "settings", label: "الإعدادات", icon: ShieldCheck },
    { key: "updates", label: "التحديثات", icon: Package },
    { key: "screenshots", label: "الصور", icon: ImageIcon },
    { key: "announcements", label: "الإعلانات", icon: Megaphone },
    { key: "stats", label: "الإحصائيات", icon: Users },
  ];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-[var(--glass-border)]">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--gradient-neon)] flex items-center justify-center font-black text-primary-foreground neon-glow">B</div>
            <div>
              <div className="font-black text-lg neon-text">BeOut Admin</div>
              <div className="text-xs text-muted-foreground">لوحة التحكم</div>
            </div>
          </div>
          <button onClick={async () => { await supabase.auth.signOut(); navigate({ to: "/admin/login" }); }} className="flex items-center gap-2 px-4 py-2 rounded-full glass-card hover:neon-glow transition-all text-sm font-bold">
            <LogOut size={16}/> خروج
          </button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 grid lg:grid-cols-[260px_1fr] gap-6">
        <aside className="glass-card p-3 h-fit lg:sticky lg:top-24">
          <nav className="flex lg:flex-col gap-1 overflow-x-auto">
            {tabs.map((t) => (
              <button key={t.key} onClick={() => setTab(t.key)} className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${tab === t.key ? "bg-primary text-primary-foreground neon-glow" : "hover:bg-accent"}`}>
                <t.icon size={16}/> {t.label}
              </button>
            ))}
          </nav>
        </aside>
        <section>
          {tab === "settings" && <SettingsPanel/>}
          {tab === "updates" && <UpdatesPanel/>}
          {tab === "screenshots" && <ScreenshotsPanel/>}
          {tab === "announcements" && <AnnouncementsPanel/>}
          {tab === "stats" && <StatsPanel/>}
        </section>
      </div>
    </div>
  );
}

function SettingsPanel() {
  const [s, setS] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    supabase.from("site_settings").select("*").eq("id", 1).maybeSingle().then(({ data }) => setS(data));
  }, []);
  if (!s) return <div className="glass-card p-8">جاري التحميل...</div>;

  const save = async () => {
    setSaving(true);
    const { error } = await supabase.from("site_settings").update({ ...s, updated_at: new Date().toISOString() }).eq("id", 1);
    setSaving(false);
    if (error) toast.error(error.message); else toast.success("تم الحفظ");
  };
  const field = (label: string, key: string, icon?: any, type = "text") => (
    <label className="block">
      <div className="text-xs font-bold text-muted-foreground mb-1 flex items-center gap-1">{icon}{label}</div>
      <input type={type} value={s[key] || ""} onChange={(e) => setS({ ...s, [key]: e.target.value })} className="w-full glass-card px-4 py-3 outline-none focus:neon-glow"/>
    </label>
  );

  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-black">إعدادات الموقع</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {field("كود الدخول", "access_code", <KeyRound size={12}/>)}
        {field("كود التلفاز (Downloader)", "tv_code", <Tv size={12}/>)}
        {field("رقم الإصدار", "app_version", <Package size={12}/>)}
        <label className="block">
          <div className="text-xs font-bold text-muted-foreground mb-1 flex items-center gap-1"><Server size={12}/>حالة السيرفر</div>
          <select value={s.server_status} onChange={(e) => setS({ ...s, server_status: e.target.value })} className="w-full glass-card px-4 py-3 outline-none">
            <option value="online">Online</option>
            <option value="offline">Offline</option>
          </select>
        </label>
      </div>
      {field("رابط تحميل APK", "download_url", <Link2 size={12}/>)}
      <div className="grid md:grid-cols-2 gap-4">
        {field("القناة الرسمية (واتساب)", "official_channel")}
        {field("القناة الاحتياطية (واتساب)", "backup_channel")}
      </div>
      <h3 className="text-lg font-black mt-6 flex items-center gap-2"><FileText size={18}/>نصوص الموقع</h3>
      {field("عنوان الواجهة", "hero_title")}
      <label className="block">
        <div className="text-xs font-bold text-muted-foreground mb-1">وصف الواجهة</div>
        <textarea value={s.hero_description || ""} onChange={(e) => setS({ ...s, hero_description: e.target.value })} rows={3} className="w-full glass-card px-4 py-3 outline-none"/>
      </label>
      <h3 className="text-lg font-black mt-6">روابط التواصل</h3>
      <div className="grid md:grid-cols-2 gap-4">
        {field("البريد", "contact_email", null, "email")}
        {field("Facebook", "facebook_url")}
        {field("Instagram", "instagram_url")}
        {field("WhatsApp", "whatsapp_url")}
      </div>
      <button onClick={save} disabled={saving} className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-primary text-primary-foreground font-bold neon-glow hover:neon-glow-strong transition-all disabled:opacity-60">
        <Save size={16}/> {saving ? "جاري الحفظ..." : "حفظ التغييرات"}
      </button>
    </div>
  );
}

function UpdatesPanel() {
  const [list, setList] = useState<any[]>([]);
  const [version, setVersion] = useState(""); const [details, setDetails] = useState("");
  const load = () => supabase.from("app_updates").select("*").order("published_at", { ascending: false }).then(({ data }) => setList(data || []));
  useEffect(() => { load(); }, []);
  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("app_updates").insert({ version, details });
    if (error) return toast.error(error.message);
    toast.success("تمت إضافة التحديث");
    setVersion(""); setDetails(""); load();
    // also update site version
    await supabase.from("site_settings").update({ app_version: version }).eq("id", 1);
  };
  const del = async (id: string) => {
    await supabase.from("app_updates").delete().eq("id", id);
    toast.success("تم الحذف"); load();
  };
  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-black">إدارة التحديثات</h2>
      <form onSubmit={add} className="glass-card p-5 space-y-3">
        <input required placeholder="رقم الإصدار (مثال: 1.2.1)" value={version} onChange={(e) => setVersion(e.target.value)} className="w-full glass-card px-4 py-3 outline-none"/>
        <textarea required placeholder="تفاصيل التحديث" value={details} onChange={(e) => setDetails(e.target.value)} rows={3} className="w-full glass-card px-4 py-3 outline-none"/>
        <button className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary text-primary-foreground font-bold neon-glow"><Plus size={16}/> إضافة</button>
      </form>
      <div className="space-y-3">
        {list.map((u) => (
          <div key={u.id} className="glass-card p-5 flex items-start justify-between gap-3">
            <div>
              <div className="font-black neon-text">v{u.version}</div>
              <div className="text-xs text-muted-foreground mb-2">{new Date(u.published_at).toLocaleString("ar")}</div>
              <p className="text-sm whitespace-pre-line">{u.details}</p>
            </div>
            <button onClick={() => del(u.id)} className="p-2 rounded-full hover:bg-destructive/20 text-destructive"><Trash2 size={16}/></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenshotsPanel() {
  const [list, setList] = useState<any[]>([]);
  const [title, setTitle] = useState(""); const [category, setCategory] = useState("matches");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const load = () => supabase.from("screenshots").select("*").order("sort_order").then(({ data }) => setList(data || []));
  useEffect(() => { load(); }, []);
  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    try {
      const path = `${Date.now()}-${file.name}`;
      const { error: upErr } = await supabase.storage.from("screenshots").upload(path, file);
      if (upErr) throw upErr;
      const { data } = supabase.storage.from("screenshots").getPublicUrl(path);
      const { error } = await supabase.from("screenshots").insert({ title, category, image_url: data.publicUrl });
      if (error) throw error;
      toast.success("تم رفع الصورة");
      setTitle(""); setFile(null); load();
    } catch (err: any) { toast.error(err.message); }
    finally { setUploading(false); }
  };
  const del = async (id: string) => {
    await supabase.from("screenshots").delete().eq("id", id);
    toast.success("تم الحذف"); load();
  };
  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-black">إدارة الصور</h2>
      <form onSubmit={add} className="glass-card p-5 space-y-3">
        <input required placeholder="العنوان" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full glass-card px-4 py-3 outline-none"/>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full glass-card px-4 py-3 outline-none">
          <option value="matches">المباريات</option>
          <option value="channels">القنوات</option>
          <option value="movies">الأفلام</option>
          <option value="anime">الأنمي</option>
          <option value="player">واجهة المشاهدة</option>
        </select>
        <input type="file" accept="image/*" required onChange={(e) => setFile(e.target.files?.[0] || null)} className="w-full glass-card px-4 py-3 outline-none"/>
        <button disabled={uploading} className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary text-primary-foreground font-bold neon-glow disabled:opacity-60"><Plus size={16}/> {uploading ? "جاري الرفع..." : "رفع"}</button>
      </form>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {list.map((s) => (
          <div key={s.id} className="glass-card overflow-hidden">
            <img src={s.image_url} alt={s.title} className="w-full aspect-[3/5] object-cover"/>
            <div className="p-3 flex items-center justify-between">
              <div><div className="font-bold text-sm">{s.title}</div><div className="text-xs text-muted-foreground">{s.category}</div></div>
              <button onClick={() => del(s.id)} className="p-2 rounded-full hover:bg-destructive/20 text-destructive"><Trash2 size={14}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnnouncementsPanel() {
  const [list, setList] = useState<any[]>([]);
  const [title, setTitle] = useState(""); const [content, setContent] = useState("");
  const load = () => supabase.from("announcements").select("*").order("created_at", { ascending: false }).then(({ data }) => setList(data || []));
  useEffect(() => { load(); }, []);
  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("announcements").insert({ title, content });
    if (error) return toast.error(error.message);
    toast.success("تم النشر"); setTitle(""); setContent(""); load();
  };
  const toggle = async (id: string, active: boolean) => {
    await supabase.from("announcements").update({ is_active: !active }).eq("id", id); load();
  };
  const del = async (id: string) => { await supabase.from("announcements").delete().eq("id", id); load(); };
  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-black">الإعلانات والتنبيهات</h2>
      <form onSubmit={add} className="glass-card p-5 space-y-3">
        <input required placeholder="العنوان" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full glass-card px-4 py-3 outline-none"/>
        <textarea required placeholder="المحتوى" value={content} onChange={(e) => setContent(e.target.value)} rows={3} className="w-full glass-card px-4 py-3 outline-none"/>
        <button className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary text-primary-foreground font-bold neon-glow"><Plus size={16}/> نشر</button>
      </form>
      <div className="space-y-3">
        {list.map((a) => (
          <div key={a.id} className="glass-card p-5 flex items-start justify-between gap-3">
            <div>
              <div className="font-black">{a.title}</div>
              <p className="text-sm text-muted-foreground">{a.content}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => toggle(a.id, a.is_active)} className={`px-3 py-1 rounded-full text-xs font-bold ${a.is_active ? "bg-primary text-primary-foreground" : "glass-card"}`}>{a.is_active ? "نشط" : "متوقف"}</button>
              <button onClick={() => del(a.id)} className="p-2 rounded-full hover:bg-destructive/20 text-destructive"><Trash2 size={14}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatsPanel() {
  const [stats, setStats] = useState({ total: 0, today: 0, week: 0 });
  useEffect(() => {
    (async () => {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
      const week = new Date(Date.now() - 7 * 86400000).toISOString();
      const [a, b, c] = await Promise.all([
        supabase.from("visits").select("*", { count: "exact", head: true }),
        supabase.from("visits").select("*", { count: "exact", head: true }).gte("visited_at", today),
        supabase.from("visits").select("*", { count: "exact", head: true }).gte("visited_at", week),
      ]);
      setStats({ total: a.count || 0, today: b.count || 0, week: c.count || 0 });
    })();
  }, []);
  const cards = [
    { label: "إجمالي الزوار", value: stats.total },
    { label: "زوار اليوم", value: stats.today },
    { label: "آخر 7 أيام", value: stats.week },
  ];
  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-black">إحصائيات الزوار</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="glass-card p-8 text-center hover:neon-glow transition-all">
            <div className="text-5xl font-black neon-text mb-2">{c.value}</div>
            <div className="text-sm text-muted-foreground">{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
