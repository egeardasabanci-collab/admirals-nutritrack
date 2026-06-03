# 🥗 NutriTrack — Sporcu Beslenme Takip Sistemi

Sporcuların günlük beslenme girdilerini yaptığı ve antrenörlerin bunları **anlık (realtime)** izleyebildiği tam kapsamlı web uygulaması.

## 🏗️ Tech Stack

| Katman | Teknoloji |
|--------|-----------|
| Frontend | React 18 + Vite |
| Routing | React Router v6 |
| Backend / DB | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Realtime | Supabase Realtime (WebSocket) |
| Fotoğraf | Supabase Storage |
| Stil | Custom CSS (utility classes) |
| İkonlar | Lucide React |

---

## ⚡ Kurulum (5 Adım)

### 1. Supabase Projesi Oluştur

1. [supabase.com](https://supabase.com) → New Project
2. Proje oluşturulduktan sonra **Project Settings → API** bölümünden:
   - `Project URL`
   - `anon / public` key

### 2. Veritabanı Şemasını Kur

Supabase Dashboard → **SQL Editor** açın ve `supabase-schema.sql` dosyasının tüm içeriğini yapıştırıp çalıştırın.

### 3. Environment Variables

```bash
cp .env.example .env
```

`.env` dosyasını açın ve değerleri doldurun:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

### 4. Bağımlılıkları Yükle

```bash
npm install
```

### 5. Çalıştır

```bash
npm run dev
```

Tarayıcıda → `http://localhost:5173`

---

## 👤 Kullanım

### Sporcu Akışı
1. `/login` → Kayıt Ol → **Sporcu** rolü seç
2. Dashboard'da günlük öğünleri gir (Sabah / Öğle / Akşam)
3. İsteğe bağlı fotoğraf yükle
4. Geçmiş günlere gidip öğün görüntüle / düzenle

### Antrenör Akışı
1. `/login` → Kayıt Ol → **Antrenör** rolü seç
2. Sporcu Ekle → Sporcu'nun Supabase User ID'sini gir
3. Tüm sporcuların öğünlerini tarih bazlı filtrele ve anlık izle

---

## 🔄 Realtime Nasıl Çalışır?

Supabase Realtime WebSocket bağlantısı ile `meals` tablosundaki her INSERT / UPDATE / DELETE işlemi anında antrenör ekranına yansır — sayfa yenilemeye gerek yok.

```
Sporcu öğün girer → Supabase DB → WebSocket event → Antrenör ekranı güncellenir
```

---

## 📁 Proje Yapısı

```
src/
├── components/
│   ├── athlete/
│   │   └── MealCard.jsx        # Öğün giriş/düzenleme kartı
│   ├── coach/
│   │   └── AthleteMealRow.jsx  # Sporcu öğün satırı (expandable)
│   └── shared/
│       └── Navbar.jsx          # Ortak navigasyon
├── hooks/
│   ├── useAuth.jsx             # Auth context + hook
│   ├── useMeals.js             # Öğün CRUD + realtime
│   └── useCoachAthletes.js     # Antrenör-sporcu ilişkisi
├── lib/
│   └── supabase.js             # Supabase client
├── pages/
│   ├── AuthPage.jsx            # Login / Register
│   ├── AthleteDashboard.jsx    # Sporcu ana sayfası
│   └── CoachDashboard.jsx      # Antrenör paneli
├── App.jsx                     # Router + auth guard
└── index.css                   # Global stiller
```

---

## 🚀 Production Build

```bash
npm run build
```

`dist/` klasörünü Vercel / Netlify / Cloudflare Pages'e deploy edin.
Supabase URL ve Anon Key'i deploy platformunun environment variables bölümüne ekleyin.

---

## 🔒 Güvenlik

- **RLS (Row Level Security)**: Her kullanıcı yalnızca kendi verisine erişebilir
- **Antrenör kısıtlaması**: Antrenör sadece `coach_athletes` tablosundaki sporcuları görebilir
- **Storage politikaları**: Fotoğraflar yalnızca sahibi tarafından yüklenip silinebilir
