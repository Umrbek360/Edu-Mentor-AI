# 🚀 EduMentor AI - Build Qo'llanmasi

Bu hujjat **EduMentor AI** ilovasini **.apk** (Android), **.exe** (Windows Desktop), va **Web App** sifatida qanday qurishni ko'rsatadi.

## 📋 Talablar

### Mobile (.apk / .ipa) uchun:
- Flutter SDK (3.16+)
- Android SDK (API 33+)
- Java JDK 17
- Xcode (faqat macOS, iOS uchun)

### Desktop (.exe / .dmg / .deb) uchun:
- Flutter SDK
- Visual Studio (Windows, C++ desktop development bilan)
- CMake

### Web App uchun:
- Node.js 18+
- pnpm yoki npm

---

## 1️⃣ Web App Qurish (Eng Tez)

Web versiyasi Admin va Teacher dashboard'lari uchun.

```bash
# Web papkasiga o'tish
cd artifacts/edumentor-web

# Dependencies o'rnatish
npm install --legacy-peer-deps

# Production build (dist/ papkasi hosil bo'ladi)
npm run build

# Natija: dist/ papkasidagi fayllarni har qanday hostingga (Vercel, Netlify, Firebase) yuklang
```

**Natija:** `dist/` papkasida statik HTML/CSS/JS fayllar.  
**Demo:** `npm run serve` orqali lokal test qilishingiz mumkin.

---

## 2️⃣ Android .apk Qurish

Mobile ilova uchun.

```bash
# Loyiha ildiziga qaytish
cd /workspace

# Flutter dependencies
flutter pub get

# Android keystore sozlash (agar play store ga yuklasangiz)
# key.properties faylini android/ papkasiga qo'shing

# Debug APK (test uchun)
flutter build apk --debug

# Release APK (production uchun)
flutter build apk --release

# Split per ABI (kichik hajmli APK)
flutter build apk --split-per-abi --release
```

**Natija:** `build/app/outputs/flutter-apk/` papkasida:
- `app-debug.apk` (test)
- `app-release.apk` (umumiy)
- `app-armeabi-v7a-release.apk`, `app-arm64-v8a-release.apk` (ABI bo'yicha)

---

## 3️⃣ Windows .exe Qurish (Desktop)

O'qituvchi va Ota-ona paneli uchun desktop ilova.

```bash
# Windows platformani yoqish
flutter config --enable-windows-desktop

# Dependencies
flutter pub get

# Release EXE
flutter build windows --release
```

**Natija:** `build/windows/runner/Release/` papkasida:
- `edumentor.exe`
- Kerakli DLL fayllar

> **Eslatma:** Buni faqat Windows mashinasida yoki GitHub Actions Windows runner'da qurish mumkin.

---

## 4️⃣ iOS .ipa Qurish (macOS talab qiladi)

```bash
# iOS platform
flutter config --enable-ios

# Dependencies
flutter pub get

# Archive
flutter build ipa --release
```

**Natija:** `build/ios/archive/Runner.xcarchive`

---

## 🐳 Docker Orqali Web Build (Alternativa)

Agar lokal muhit bo'lmasa, Docker ishlatishingiz mumkin:

```dockerfile
# Dockerfile.web
FROM node:18-alpine AS builder
WORKDIR /app
COPY artifacts/edumentor-web/package*.json ./
RUN npm install --legacy-peer-deps
COPY artifacts/edumentor-web/ ./
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
# Build va ishga tushirish
docker build -f Dockerfile.web -t edumentor-web .
docker run -p 8080:80 edumentor-web
```

---

## 🔄 CI/CD (GitHub Actions) Misol

`.github/workflows/build.yml`:

```yaml
name: Build All Platforms

on:
  push:
    tags: ['v*']

jobs:
  build-web:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with: { node-version: '18' }
      - run: cd artifacts/edumentor-web && npm install --legacy-peer-deps && npm run build
      - uses: actions/upload-artifact@v3
        with: { name: web-build, path: artifacts/edumentor-web/dist }

  build-android:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: subosito/flutter-action@v2
        with: { flutter-version: '3.16' }
      - run: flutter pub get
      - run: flutter build apk --release
      - uses: actions/upload-artifact@v3
        with: { name: android-apk, path: build/app/outputs/flutter-apk/*.apk }

  build-windows:
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v3
      - uses: subosito/flutter-action@v2
        with: { flutter-version: '3.16' }
      - run: flutter config --enable-windows-desktop
      - run: flutter pub get
      - run: flutter build windows --release
      - uses: actions/upload-artifact@v3
        with: { name: windows-exe, path: build/windows/runner/Release/ }
```

---

## 📦 Fayl Hajmlari (Kutilayotgan)

| Platforma | Fayl | Hajm |
|-----------|------|------|
| Android | app-release.apk | ~45-60 MB |
| Windows | edumentor.exe + DLL | ~150 MB |
| Web | dist/ (zip) | ~5-10 MB |
| iOS | Runner.ipa | ~70 MB |

---

## ✅ Tekshirish

Qurilgandan keyin:

1. **APK:** Android emulyator yoki haqiqiy qurilmaga o'rnatib tekshiring.
2. **EXE:** Windows da ikki marta bosib oching.
3. **Web:** `dist/` papkasini Vercel/Netlify ga sudrab qo'ying yoki `npx serve dist` orqali test qiling.

---

## 🆘 Muammolar

### "No space left on device"
```bash
# Tozalash
flutter clean
rm -rf node_modules
rm -rf build
```

### "Keystore not found"
Android release uchun `android/key.properties` faylini to'g'ri sozlang.

### "Catalog protocol error"
Web build da `pnpm` ishlatish tavsiya etiladi:
```bash
pnpm install --no-frozen-lockfile
```

---

**Tayyor!** Har qanday savol bo'lsa, README.md yoki support@edumentor.uz ga murojaat qiling.
