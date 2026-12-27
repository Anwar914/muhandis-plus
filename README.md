# دراسةفليكس | StudyFlix Arabic — Next.js Platform

منصة تعليمية عربية مبنية على Next.js مع دعم كامل لاتجاه RTL والترجمة التلقائية.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:3000
```

---

## 📁 Projektstruktur

```
studyflix-arabic/
├── src/
│   ├── app/
│   │   ├── layout.tsx       ← Root layout (RTL, Arabic fonts)
│   │   ├── globals.css      ← Global styles + RTL support
│   │   └── page.tsx         ← Homepage
│   ├── components/
│   │   ├── Navbar.tsx       ← Navigation mit Sprachumschalter
│   │   ├── VideoPlayer.tsx  ← Video.js mit arabischen Untertiteln
│   │   ├── VideoCard.tsx    ← Videokarte mit Untertitel-Badge
│   │   ├── Hero.tsx         ← Hero-Sektion
│   │   ├── SearchBar.tsx    ← RTL-Suchleiste
│   │   └── SubjectGrid.tsx  ← Fächerraster
│   └── locales/
│       ├── ar/common.json   ← Arabische Übersetzungen
│       └── de/common.json   ← Deutsche Übersetzungen
├── scripts/
│   └── translate-subtitles.mjs  ← KI-Übersetzungspipeline
├── public/
│   ├── videos/              ← Video-Dateien
│   └── subtitles/           ← .vtt Untertiteldateien
└── next.config.js           ← i18n Konfiguration
```

---

## 🌍 Untertitel-Pipeline (Whisper + DeepL)

### Voraussetzungen
```bash
pip install openai-whisper
npm install node-fetch
```

### Verwendung
```bash
# Deutschen Video in arabische Untertitel übersetzen
DEEPL_API_KEY=dein-api-key npm run translate mein-video.mp4

# Output: public/subtitles/mein-video-ar.vtt
```

### In VideoPlayer einbinden
```tsx
<VideoPlayer
  src="/videos/mein-video.mp4"
  subtitlesUrl="/subtitles/mein-video-ar.vtt"
/>
```

---

## 🔠 RTL-Support

Die gesamte App unterstützt RTL (Rechts-nach-Links) für Arabisch:

```css
/* Automatische RTL-Richtung */
html[lang="ar"] {
  direction: rtl;
}

/* Arabische Google Fonts */
font-family: 'Cairo', 'Tajawal', sans-serif;
```

Sprachumschaltung erfolgt über die Navbar — die gesamte Seite
dreht sich automatisch auf LTR (Deutsch) oder RTL (Arabisch).

---

## 📦 Tech Stack

| Bereich           | Technologie              |
|-------------------|--------------------------|
| Framework         | Next.js 14 (App Router)  |
| RTL-Support       | CSS `direction: rtl`     |
| Übersetzungen     | i18next + react-i18next  |
| Arabische Fonts   | Cairo + Tajawal (self-hosted, @fontsource) |
| Styling           | Tailwind CSS 4           |
| UI-Komponenten    | Magic UI (MIT) in `src/components/magicui/` |
| Animation         | motion                   |
| Simulationslabor  | Thermo-Kurs in `public/thermo/index.html` |
| Video-Player      | Video.js 8               |
| Untertitel-Format | WebVTT (.vtt)            |
| Transkription     | OpenAI Whisper           |
| Übersetzung       | DeepL API                |

---

## 💡 Nächste Schritte

1. **Videos hinzufügen**: MP4-Dateien in `public/videos/` ablegen
2. **Untertitel generieren**: `npm run translate video.mp4`
3. **Weitere Fächer**: `src/locales/ar/common.json` erweitern
4. **Backend**: API-Routes für User-Auth und Video-Catalog hinzufügen
5. **Deployment**: Auf Vercel deployen (RTL + i18n funktioniert out-of-the-box)

---

## ⚖️ Rechtliche Hinweise

Diese Plattform ist für **eigene Originalinhalte** gedacht.
Fremde urheberrechtlich geschützte Inhalte dürfen nicht ohne
Lizenz verwendet werden.

---

Made with ❤️ — Arabic E-Learning Platform
