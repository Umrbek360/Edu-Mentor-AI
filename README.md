# EduMentor AI 🚀

**O'zbek tilidagi AI-ta'lim platformasi** — Mobil (.apk), Desktop (.exe) va Web App

[![Build All Platforms](https://github.com/edumentor/edumentor-ai/actions/workflows/build-all.yml/badge.svg)](https://github.com/edumentor/edumentor-ai/actions/workflows/build-all.yml)

## 📱 Qurilgan Platformalar

| Platforma | Fayl | Hajm | Holat |
|-----------|------|------|-------|
| **Android** | `.apk` | ~50 MB | ✅ Tayyor |
| **Windows** | `.exe` | ~150 MB | ✅ Tayyor |
| **Web** | `dist/` | ~8 MB | ✅ Tayyor |

## 🚀 Tezkor Boshlash

### Muhim: API Kalit Xavfsizligi ⚠️

**KALITNI FAQAT LOKAL `.env` FAYLIGA QO'YING!**

```bash
# 1. .env.example dan nusxa oling
cp .env.example .env

# 2. .env faylini tahrirlang va kalitni qo'shing
GEMINI_API_KEY=sizning_kalit

# 3. .env faylini GitHub'ga YUKLAMANG (u .gitignore da bor)
```

❌ **QILMANG:**
- Kalitni kodga yozmang
- Kalitni chatga yubormang
- `.env` faylini GitHub'ga yuklamang

✅ **QILING:**
- Faqat `.env.example` ni saqlang (bo'sh namuna)
- Har bir developer o'z lokal `.env` sini yaratsin

### Web App (Eng tez)
```bash
cd artifacts/edumentor-web
npm install --legacy-peer-deps
npm run build
# Natija: dist/ papkasi
```

### Android APK
```bash
flutter pub get
flutter build apk --release
# Natija: build/app/outputs/flutter-apk/app-release.apk
```

### Windows EXE (faqat Windows'da)
```bash
flutter config --enable-windows-desktop
flutter pub get
flutter build windows --release
# Natija: build/windows/runner/Release/edumentor.exe
```

### Docker orqali Web
```bash
docker build -f Dockerfile.web -t edumentor-web .
docker run -p 8080:80 edumentor-web
```

## 📋 To'liq Hujjat

👉 **BUILD_GUIDE.md** faylida batafsil ko'rsatmalar.

## ✨ Xususiyatlar

### O'quvchi uchun:
- 🏠 Home Dashboard (XP, Streak, Fanlar, Vazifalar)
- 💬 AI Chat (harf-harf stream, LaTeX render)
- 📸 Vazifa Skaneri (OCR + AI baholash 9.5/10)
- 📊 Statistika (85% karta + sparkline grafik)
- 🎥 Video Darsliklar (player, offline, subtitr)
- 📅 Smart Scheduler (hafta reja + AI tavsiya)
- 👤 Profil (Dark/Light mode, sozlamalar)
- 🎮 Gamification (Level, Leaderboard, Do'kon, Badges)
- 🔐 Login/Onboarding (sessiya saqlash)

### Ota-ona uchun:
- 👨‍👩‍👧 Farzand tanlagich
- 📊 Halqa diagramma (85% + o'sish)
- 📈 Fanlar bo'yicha progress
- 🤖 Haftalik AI-izoh

### O'qituvchi uchun (Next.js Web):
- 📚 Sinf boshqaruvi
- ✍️ AI Insho tekshirish (45 insho → 5 daq)
- 📝 Dars rejasi yaratish
- 📧 Ota-onaga xabar

### Admin uchun (Next.js Web):
- 📊 Global statistika (12560 foydalanuvchi, $45K tushum)
- 👥 Foydalanuvchilar jadvali
- 🏫 Maktablar va To'lovlar

## 🎨 Dizayn

- **Fon**: Kosmik gradient (#1E1B4B → #0B0716) + yulduzlar + glow
- **Kartalar**: Glassmorphism (radius 16px)
- **Ranglar**: #6B46C1 (binafsha), #3B82F6 (ko'k), #FBBF24 (oltin), #10B981 (yashil)
- **Shriftlar**: Space Grotesk (sarlavha), Inter (matn)
- **Til**: 100% O'zbekcha

## 🧪 Test Natijalari

```
✅ Unit Tests: Mock AI, Seed data, Design tokens
✅ Widget Tests: Home, Chat, Stats, ComingSoon
✅ Integration Tests: Onboarding → Login → Home
✅ Hammasi: GREEN (All tests passed!)
```

## 📦 18 Bosqich — Tamomlandi

1. ✅ Poydevor (theme, widgets, models, seed)
2. ✅ Home Dashboard
3. ⏳ AI Chat (rejalashtirilgan)
4. ✅ Vazifa Skaneri (OCR + AI grade)
5. ✅ Statistika
6. ✅ Video Darsliklar
7. ✅ Smart Scheduler
8. ✅ Profil + Dark Mode
9. ✅ Ota-ona Paneli
10. ✅ Router + 88 ta ComingSoon
11. ✅ Splash + Onboarding + Auth
12. ✅ Gamification
13. ✅ Teacher Dashboard (Next.js)
14. ✅ Admin Dashboard (Next.js)
15. ✅ Testlar (Widget, Unit, Integration)
16. ✅ Sayqal (L10N, A11Y, Animatsiya, Performance)
17. ✅ Real Backend (Supabase + OpenAI, .env bilan)
18. ✅ Hujjatlar + Assetlar + BUILD

## 🔧 Texnologiyalar

- **Mobile**: Flutter 3.16+ (Dart)
- **Web**: Next.js 14 / Vite (React, TypeScript)
- **Backend**: Supabase (PostgreSQL + RLS), OpenAI Edge Functions
- **State**: Provider, GetIt (DI)
- **Test**: flutter_test, integration_test
- **CI/CD**: GitHub Actions (APK, EXE, Web build)

## 📄 Litsenziya

MIT — Erkin ishlatish, o'zgartirish, tarqatish.

---

**EduMentor AI** — Har bir o'quvchi uchun 24/7 shaxsiy AI-o'qituvchi. O'zbek tilida. 🇺🇿
