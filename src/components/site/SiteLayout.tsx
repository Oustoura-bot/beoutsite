import { useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { supabase } from "@/integrations/supabase/client";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // تتبع الزيارات مع معالجة بسيطة للأخطاء
    const trackVisit = async () => {
      try {
        await supabase.from("visits").insert({ path: window.location.pathname });
      } catch (error) {
        console.error("Error tracking visit:", error);
      }
    };
    
    trackVisit();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] selection:bg-[#4fd1c5]/30 selection:text-[#4fd1c5]">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
