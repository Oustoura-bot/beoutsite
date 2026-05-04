import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Lock, User, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "تسجيل دخول الأدمن — BeOut" }] }),
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin" });
    });
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
        if (data.user) {
          // Try assign admin if no admin yet
          await supabase.from("user_roles").insert({ user_id: data.user.id, role: "admin" });
        }
        toast.success("تم إنشاء الحساب. جاري الدخول...");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
      navigate({ to: "/admin" });
    } catch (err: any) {
      toast.error(err.message || "حدث خطأ");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="absolute inset-0 bg-[var(--gradient-hero)] -z-10"/>
      <div className="glass-card neon-border p-10 w-full max-w-md animate-pulse-neon">
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-[var(--gradient-neon)] flex items-center justify-center neon-glow mb-3">
            <ShieldCheck className="text-primary-foreground" size={28}/>
          </div>
          <h1 className="text-2xl font-black neon-text">لوحة تحكم الأدمن</h1>
          <p className="text-sm text-muted-foreground mt-1">{mode === "login" ? "سجّل الدخول للمتابعة" : "إنشاء حساب أدمن جديد"}</p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <label className="flex items-center gap-3 glass-card px-4 py-3">
            <User className="text-primary" size={18}/>
            <input type="email" placeholder="البريد الإلكتروني" required value={email} onChange={(e) => setEmail(e.target.value)} className="bg-transparent w-full outline-none"/>
          </label>
          <label className="flex items-center gap-3 glass-card px-4 py-3">
            <Lock className="text-primary" size={18}/>
            <input type="password" placeholder="كلمة المرور" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="bg-transparent w-full outline-none"/>
          </label>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-full bg-primary text-primary-foreground font-bold neon-glow hover:neon-glow-strong transition-all disabled:opacity-60">
            {loading ? "..." : mode === "login" ? "دخول" : "إنشاء الحساب"}
          </button>
        </form>

        <button onClick={() => setMode(mode === "login" ? "signup" : "login")} className="w-full mt-4 text-sm text-muted-foreground hover:text-primary">
          {mode === "login" ? "ليس لديك حساب؟ إنشاء حساب أدمن" : "لديك حساب؟ تسجيل الدخول"}
        </button>
      </div>
    </div>
  );
}
