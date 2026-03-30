# 🤠 RED DEAD REDEMPTION 3: ARTHUR'UN KURTULUŞU

Tam teşekküllü 3D açık dünya Western oyunu - React + Three.js + Cannon.js ile yapılmış.

## 🎮 ÖZELLİKLER

### Hikaye Modu
- **5 Bölüm** - Derin, etkileyici hikaye
- **15+ Görev** - Çeşitli görev tipleri (sinematik, dövüş, kurtarma, soygun)
- **Sinematik Sahneler** - Diyalog sistemi ve karakter gelişimi
- **Seçimler** - Kararların sonuçları (Honor sistemi)
- **Boss Savaşları** - Micah Bell, Dutch van der Linde
- **Görev Sistemi** - Gerçek hedefler, manuel tamamlama

### Oynanış
- **FPS Kontroller** - WASD hareket, Fare nişan alma
- **Fizik Sistemi** - Gerçekçi çarpışmalar, zıplama (Space)
- **Silah Sistemi** - 4 silah (Revolver, Repeater, Shotgun, Rifle)
- **Mermi Sistemi** - Gerçekçi balistik, iz efektleri
- **NPC Sistemi** - 20+ detaylı NPC, düşman AI, karşılık verme
- **At Sistemi** - Gerçekçi at modelleri, binme/inme (E/F)
- **Kamera Sistemi** - 1. ve 3. şahıs (Alt tuşu)
- **Envanter** - Silahlar, eşyalar, at bilgileri (I tuşu)
- **Wanted Sistemi** - Suç işleyince polis takibi

### Grafikler
- **Post-Processing** - Bloom, Vignette
- **Dinamik Gölgeler** - 4K shadow maps
- **Gerçekçi Dokular** - Prosedürel toprak dokusu
- **Atmosferik Efektler** - Sis, gökyüzü, dinamik ışıklandırma
- **Gece/Gündüz** - Dinamik zaman döngüsü
- **Detaylı Modeller** - NPC'ler, atlar, binalar

### Dünya
- **Açık Dünya** - 1000x1000 birim harita
- **Kasaba** - 8+ bina (Saloon, Banka, Şerif Ofisi)
- **Doğa** - Ağaçlar, kayalar, çitler, vahşi hayvanlar
- **Fizik Collider'lar** - Duvarlardan geçilemez
- **LOD Sistemi** - Performans optimizasyonu
- **Kamp Ateşleri** - Işık ve ısınma
- **Vahşi Hayvanlar** - Geyikler, av sistemi

### Ses Sistemi
- **Silah Sesleri** - Her silah için farklı ses
- **Ayak Sesleri** - Yürürken/koşarken
- **At Sesleri** - Kişneme, tırıs
- **NPC Sesleri** - Konuşma efektleri
- **Ambient Sesler** - Rüzgar, doğa

## 🎯 KONTROLLER

- **W/A/S/D** - Hareket (İleri/Sol/Geri/Sağ)
- **Shift** - Koş
- **Space** - Zıpla
- **E** - NPC ile konuş / Ata bin
- **F** - Attan in
- **Alt** - Kamera değiştir (1./3. şahıs)
- **I** - Envanter aç
- **M** - Görevi tamamla
- **Fare** - Kamera kontrolü
- **Sol Tık** - Ateş et
- **Sağ Tık** - Nişan al
- **R** - Silah doldur
- **1/2/3/4** - Silah değiştir
- **ESC** - Menü

## 🚀 KURULUM

```bash
cd rdr3-ultimate
npm install
npm run dev
```

Tarayıcıda `http://localhost:3001` adresini aç.

## 📖 HİKAYE

Arthur Morgan, Dutch van der Linde'nin çetesinden kaçarak Valentine kasabasına sığınır. Geçmişinden kaçarken yeni bir hayat kurmaya çalışır. Ancak Dutch onu bulmaya kararlıdır.

5 bölüm boyunca Arthur'un kurtuluş yolculuğunu yaşa. Kararların hikayeyi etkiler. Honor sistemine göre farklı sonlar.

Detaylı hikaye için `HIKAYE.md` dosyasına bak.

## 🎬 BÖLÜMLER

1. **Yeni Başlangıç** - Valentine'e varış, kasaba ile tanışma
2. **Güven ve İhanet** - Banka soygunu, gizemli adam
3. **Geçmişin Gölgesi** - Micah Bell ile hesaplaşma
4. **Son Hesaplaşma** - Dutch'a karşı savaş
5. **Yeni Ufuklar** - Meksika'ya yolculuk

## 🏆 HONOR SİSTEMİ

- **Yüksek Honor (>50)** - Kurtuluş sonu
- **Düşük Honor (<-50)** - Karanlık son
- **Nötr Honor** - Dengeli son

## 🎭 KARAKTERLER

### Ana Karakterler
- **Arthur Morgan** - Oyuncu karakteri
- **Dutch van der Linde** - Ana antagonist
- **Micah Bell** - İkincil antagonist
- **John Marston** - Sadık arkadaş
- **Sadie Adler** - İntikam arayan kadın

### Kasaba Halkı
- **Şerif Morgan** - Kasaba şerifi, görev veren
- **Barmen Joe** - Saloon sahibi
- **Mary Linton** - Öğretmen
- **Banker Smith** - Banka müdürü
- **Charles Smith** - Avcı
- **Hosea Matthews** - Yaşlı dolandırıcı

## 🛠️ TEKNOLOJİLER

- React 18
- Three.js
- React Three Fiber
- React Three Drei
- Cannon.js (Fizik)
- Zustand (State)
- Tailwind CSS
- Vite
- Web Audio API

## 🎨 YARATICI

Cesur - 2026

---

**Not:** Bu oyun tarayıcıda çalışır, backend gerektirmez. Tüm fizik ve grafik hesaplamaları client-side yapılır.

