# EduMentor AI 🚀

O'zbek tilidagi AI-ta'lim mobil ilovasi (Flutter)

## Loyiha tuzilishi

```
lib/
├── core/
│   ├── theme/
│   │   ├── design_tokens.dart    # Ranglar, fontlar, spacing
│   │   └── app_theme.dart        # ThemeData konfiguratsiyasi
│   ├── widgets/
│   │   ├── cosmic_background.dart # Kosmik fon + yulduzlar
│   │   ├── glass_card.dart       # Shisha effektli karta
│   │   ├── app_button.dart       # Gradient tugma
│   │   └── progress_bar.dart     # Progress indicatorlar
│   └── models/
│       └── models.dart           # Barcha data modellari
├── data/
│   └── seed.dart                 # Mock ma'lumotlar (Umbrek, XP, fanlar)
├── screens/                      # Ekranlar (keyingi bosqichlarda)
├── edumentor.dart                # Barrel exports
└── main.dart                     # App entry point
```

## Dizayn xususiyatlari

- **Fon**: Qatlamli kosmik — to'q binafsha gradient (#1E1B4B → #0B0716) + yulduzlar + glow
- **Kartalar**: Shisha (glassmorphism) effekt, radius 16px
- **Ranglar**:
  - Asosiy: `#6B46C1` (binafsha)
  - Aksent: `#3B82F6` (ko'k)
  - Oltin: `#FBBF24`
  - Muvaffaqiyat: `#10B981` (yashil)
- **Shriftlar**: 
  - Sarlavha: Space Grotesk
  - Matn: Inter

## Mock-First Yondashuv

✅ Hech qanday API kalit talab qilinmaydi
✅ Barcha ma'lumot `seed.dart` dan keladi:
- O'quvchi: Umbrek, XP 2450, streak 15
- 6 ta fan (Matematika, Fizika, Kimyo, Biologiya, Tarix, Adabiyot)
- Vazifalar, leaderboard, video darsliklar

`.env` faylini to'ldirsangiz, real backend (Supabase + OpenAI) avtomatik yoqiladi.

## Bosqichlar

- [x] **1-bosqich**: Poydevor (design_tokens, theme, widgets, models, seed)
- [ ] **2-bosqich**: Home dashboard
- [ ] **3-bosqich**: AI Chat
- [ ] **4-bosqich**: Vazifa skaneri (OCR)
- [ ] **5-bosqich**: Statistika
- [ ] **6-bosqich**: Video darsliklar
- [ ] **7-bosqich**: Smart scheduler
- [ ] **8-bosqich**: Profil + tungi rejim
- [ ] **9-bosqich**: Ota-ona paneli
- [ ] **10-bosqich**: Router + 88 ta "Tez kunda" ekrani

## Ishga tushirish

```bash
flutter pub get
flutter run
```

## Keyingi qadam

"davom et" deb yozing, 2-bosqich (Home dashboard) ni yozaman.
