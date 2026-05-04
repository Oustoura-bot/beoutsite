import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type SiteSettings = {
  id: number;
  access_code: string;
  tv_code: string;
  app_version: string;
  download_url: string;
  server_status: string;
  official_channel: string;
  backup_channel: string;
  hero_title: string;
  hero_description: string;
  contact_email: string;
  facebook_url: string | null;
  instagram_url: string | null;
  whatsapp_url: string | null;
};

export function useSiteSettings() {
  const [data, setData] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    supabase.from("site_settings").select("*").eq("id", 1).maybeSingle().then(({ data }) => {
      if (active) { setData(data as SiteSettings); setLoading(false); }
    });
    const ch = supabase.channel("site_settings_rt")
      .on("postgres_changes", { event: "*", schema: "public", table: "site_settings" }, (payload) => {
        if (payload.new) setData(payload.new as SiteSettings);
      }).subscribe();
    return () => { active = false; supabase.removeChannel(ch); };
  }, []);
  return { data, loading };
}

export type AppUpdate = { id: string; version: string; details: string; published_at: string };
export function useAppUpdates() {
  const [updates, setUpdates] = useState<AppUpdate[]>([]);
  useEffect(() => {
    const load = () => supabase.from("app_updates").select("*").order("published_at", { ascending: false }).limit(20).then(({ data }) => setUpdates((data || []) as AppUpdate[]));
    load();
    const ch = supabase.channel("app_updates_rt").on("postgres_changes", { event: "*", schema: "public", table: "app_updates" }, load).subscribe();
    return () => { supabase.removeChannel(ch); };
  }, []);
  return updates;
}

export type Screenshot = { id: string; title: string; category: string; image_url: string; sort_order: number };
export function useScreenshots() {
  const [items, setItems] = useState<Screenshot[]>([]);
  useEffect(() => {
    const load = () => supabase.from("screenshots").select("*").order("sort_order").then(({ data }) => setItems((data || []) as Screenshot[]));
    load();
    const ch = supabase.channel("screenshots_rt").on("postgres_changes", { event: "*", schema: "public", table: "screenshots" }, load).subscribe();
    return () => { supabase.removeChannel(ch); };
  }, []);
  return items;
}

export type Announcement = { id: string; title: string; content: string; is_active: boolean; created_at: string };
export function useAnnouncements() {
  const [items, setItems] = useState<Announcement[]>([]);
  useEffect(() => {
    const load = () => supabase.from("announcements").select("*").eq("is_active", true).order("created_at", { ascending: false }).then(({ data }) => setItems((data || []) as Announcement[]));
    load();
    const ch = supabase.channel("announcements_rt").on("postgres_changes", { event: "*", schema: "public", table: "announcements" }, load).subscribe();
    return () => { supabase.removeChannel(ch); };
  }, []);
  return items;
}
