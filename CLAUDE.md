# Mücahit Ünsal — Portfolio Sitesi

## Proje Özeti
Kişisel portfolio sitesi. Hem profesyonel (iş başvurusu) hem de kişisel marka amaçlı.
Şu anlık Türkçe, ileride İngilizce eklenecek (i18n-ready mimari).

## Dosya Yapısı
```
portfolio/
├── CLAUDE.md
├── index.html       # Ana sayfa
├── css/style.css    # Tüm stiller
├── js/main.js       # Animasyonlar, typed text, scroll reveal
└── assets/
    └── cv/          # CV PDF (opsiyonel, şimdilik yok)
```

## Tasarım Sistemi
- **Tema**: Koyu (dark), deep indigo-siyah
- **Arka plan**: `#0a0812`
- **Kart**: `rgba(20, 14, 40, 0.7)`
- **Vurgu 1**: `#7c3aed` (electric violet)
- **Vurgu 2**: `#10b981` (emerald green)
- **Yazı**: `#e2d9f3`
- **Soluk yazı**: `#6b5fa6`
- **Font**: Inter (body) + Fira Code (monospace/teknik)

## Sayfa Bölümleri (9 bölüm)
1. Hero — isim, MÜ monogramı, typing animasyonu, istatistikler
2. Hakkımda — biyografi + email/LinkedIn/GitHub info kartları
3. AI Uzmanlığı — 7 İngilizce domain kartı (GNN yok)
4. Beceriler — kategorili badge grubu (progress bar yok, seviye gösterilmez)
5. Deneyim — timeline
6. Eğitim — 2 kart, yıl gösterilmez, lise yok, araştırma BSc içinde
7. Projeler — 3-4 kart, GitHub linki yok, açıklama odaklı
8. Son Yazılarım — 3 placeholder blog kartı
9. İletişim — email, LinkedIn, GitHub (PDF indirme yok, telefon/konum yok)

## i18n Mimarisi
- HTML'de `data-i18n` attribute'ları
- `js/main.js` içinde `translations` objesi (tr/en)
- Nav'da `[TR | EN]` toggle — şimdi sadece TR aktif

## Kural ve Tercihler
- Telefon ve konum bilgisi hiçbir yerde gösterilmez
- Sertifikalar & Diller bölümü yok
- PDF CV indirme butonu yok
- Profil fotoğrafı yok — hero'da MÜ monogramı kullanılır
- Progress bar yok — skill seviyeleri gösterilmez
- AI Uzmanlığı bölümü İngilizce, diğerleri Türkçe
