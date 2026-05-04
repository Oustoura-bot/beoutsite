
-- Roles
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL DEFAULT 'user',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "users see own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "admins manage roles" ON public.user_roles FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Site settings (singleton)
CREATE TABLE public.site_settings (
  id INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  access_code TEXT NOT NULL DEFAULT '1212',
  tv_code TEXT NOT NULL DEFAULT '3295701',
  app_version TEXT NOT NULL DEFAULT '1.2',
  download_url TEXT NOT NULL DEFAULT 'https://www.mediafire.com/file/cfpaghqg7ahjqag/BeOut-1%252C2.apk/file',
  server_status TEXT NOT NULL DEFAULT 'online',
  official_channel TEXT NOT NULL DEFAULT 'https://whatsapp.com/channel/0029VaT5sGX2ZjCiRZYRAP3M',
  backup_channel TEXT NOT NULL DEFAULT 'https://whatsapp.com/channel/0029Vb7bYPkGufIq2lT66z1z',
  hero_title TEXT NOT NULL DEFAULT 'شاهد واستمتع مع BeOut',
  hero_description TEXT NOT NULL DEFAULT 'أفضل تجربة لمشاهدة المباريات والقنوات والأفلام والأنمي مجاناً.',
  contact_email TEXT NOT NULL DEFAULT 'beout.support@gmail.com',
  facebook_url TEXT DEFAULT '',
  instagram_url TEXT DEFAULT '',
  whatsapp_url TEXT DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "admin update settings" ON public.site_settings FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin insert settings" ON public.site_settings FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
INSERT INTO public.site_settings (id) VALUES (1);

-- Updates / changelog
CREATE TABLE public.app_updates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  version TEXT NOT NULL,
  details TEXT NOT NULL,
  published_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.app_updates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read updates" ON public.app_updates FOR SELECT USING (true);
CREATE POLICY "admin manage updates" ON public.app_updates FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Screenshots
CREATE TABLE public.screenshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  image_url TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.screenshots ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read screenshots" ON public.screenshots FOR SELECT USING (true);
CREATE POLICY "admin manage screenshots" ON public.screenshots FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Announcements
CREATE TABLE public.announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read announcements" ON public.announcements FOR SELECT USING (is_active = true OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin manage announcements" ON public.announcements FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Visits analytics
CREATE TABLE public.visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  visited_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  path TEXT
);
ALTER TABLE public.visits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public insert visits" ON public.visits FOR INSERT WITH CHECK (true);
CREATE POLICY "admin read visits" ON public.visits FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Storage bucket for screenshots
INSERT INTO storage.buckets (id, name, public) VALUES ('screenshots', 'screenshots', true);
CREATE POLICY "public read screenshot files" ON storage.objects FOR SELECT USING (bucket_id = 'screenshots');
CREATE POLICY "admin upload screenshot files" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'screenshots' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin update screenshot files" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'screenshots' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin delete screenshot files" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'screenshots' AND public.has_role(auth.uid(), 'admin'));

-- Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.site_settings;
ALTER PUBLICATION supabase_realtime ADD TABLE public.app_updates;
ALTER PUBLICATION supabase_realtime ADD TABLE public.announcements;
