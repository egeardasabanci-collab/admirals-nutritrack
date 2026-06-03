-- ============================================================
-- NutriTrack — Veritabanı Şeması
-- Supabase SQL Editor'da çalıştırın
-- ============================================================

-- Profiller tablosu (auth.users ile bağlantılı)
CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name   TEXT NOT NULL,
  role        TEXT NOT NULL CHECK (role IN ('athlete', 'coach')),
  avatar_url  TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Antrenör-Sporcu ilişki tablosu
CREATE TABLE IF NOT EXISTS public.coach_athletes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  coach_id    UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  athlete_id  UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(coach_id, athlete_id)
);

-- Öğün tablosu
CREATE TABLE IF NOT EXISTS public.meals (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  athlete_id   UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  meal_type    TEXT NOT NULL CHECK (meal_type IN ('breakfast', 'lunch', 'dinner')),
  description  TEXT NOT NULL,
  meal_date    DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- Öğün fotoğrafları tablosu
CREATE TABLE IF NOT EXISTS public.meal_photos (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meal_id       UUID NOT NULL REFERENCES public.meals(id) ON DELETE CASCADE,
  storage_path  TEXT NOT NULL,
  public_url    TEXT NOT NULL,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- Row Level Security (RLS) Politikaları
-- ============================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coach_athletes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meal_photos ENABLE ROW LEVEL SECURITY;

-- Profiles: herkes kendi profilini okuyabilir/güncelleyebilir
CREATE POLICY "Profiller herkese görünür" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Kullanıcı kendi profilini günceller" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Kullanıcı kendi profilini oluşturur" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Coach-Athlete: antrenör kendi ilişkilerini yönetir, sporcular kendi ilişkilerini görür
CREATE POLICY "Antrenör kendi ilişkilerini görür" ON public.coach_athletes
  FOR SELECT USING (
    auth.uid() = coach_id OR auth.uid() = athlete_id
  );

CREATE POLICY "Antrenör sporcu ekler" ON public.coach_athletes
  FOR INSERT WITH CHECK (auth.uid() = coach_id);

CREATE POLICY "Antrenör sporcu siler" ON public.coach_athletes
  FOR DELETE USING (auth.uid() = coach_id);

-- Meals: sporcu kendi öğünlerini yönetir, antrenör görebilir
CREATE POLICY "Sporcu kendi öğünlerini yönetir" ON public.meals
  FOR ALL USING (auth.uid() = athlete_id);

CREATE POLICY "Antrenör sporcuların öğünlerini görür" ON public.meals
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.coach_athletes
      WHERE coach_id = auth.uid() AND athlete_id = meals.athlete_id
    )
  );

-- Meal photos: meal ile aynı erişim kuralları
CREATE POLICY "Öğün sahibi fotoğrafları yönetir" ON public.meal_photos
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.meals
      WHERE meals.id = meal_photos.meal_id AND meals.athlete_id = auth.uid()
    )
  );

CREATE POLICY "Antrenör öğün fotoğraflarını görür" ON public.meal_photos
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.meals m
      JOIN public.coach_athletes ca ON ca.athlete_id = m.athlete_id
      WHERE m.id = meal_photos.meal_id AND ca.coach_id = auth.uid()
    )
  );

-- ============================================================
-- Storage bucket oluşturma (Supabase Dashboard > Storage'dan da yapabilirsiniz)
-- ============================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('meal-photos', 'meal-photos', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Kimliği doğrulanmış kullanıcılar fotoğraf yükler"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'meal-photos' AND auth.role() = 'authenticated');

CREATE POLICY "Fotoğraflar herkese açık"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'meal-photos');

CREATE POLICY "Fotoğraf sahibi silebilir"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'meal-photos' AND auth.uid()::text = (storage.foldername(name))[1]);

-- ============================================================
-- Trigger: Yeni kullanıcı kaydında profil otomatik oluştur
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'Kullanıcı'),
    COALESCE(NEW.raw_user_meta_data->>'role', 'athlete')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
