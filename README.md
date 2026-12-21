# Portfolio · Muhammad Rakha Akbar

Portofolio web developer front-end, dibangun dengan React, Framer Motion, dan Tailwind CSS. Live: [khaaportofolio.netlify.app](https://khaaportofolio.netlify.app/)

## Isi

- **Hero** dengan foto, info pribadi (klik foto), dan marquee skill
- **Tentang**: bento grid profil, quote, skill, tools
- **Proyek**: Ruang Suara, NutriJel, Toyota Indonesia, Notes App, KHA PhotoBooth
- **Kantor Rakha**: dunia kantor isometrik yang hidup mengikuti jam WIB, dibuka lewat tombol **Cek Kantor Rakha** (`/kantor-rakha/`)
- **Kontak** lewat EmailJS, email, dan WhatsApp

## Menjalankan

```bash
npm install
npm start        # http://localhost:5000
npm run build    # hasil di dist/
```

## Struktur

```
public/
  asset/           gambar (WebP)
  kantor-rakha/    kode Kantor Rakha (HTML, CSS, JS murni, Canvas 2D)
src/
  data/profile.js  semua data diri, proyek, dan link — ubah konten di sini
  components/      Intro, Header, Hero, About, Projects, KantorRakha, Contact, Footer
  styles/main.css  design system (kartu, tombol, label)
tailwind.config.js warna dan font
```

## Deploy

Netlify membangun dengan `npm run build` dan menerbitkan `dist/` (lihat `netlify.toml`).

## Author

**Muhammad Rakha Akbar** · [GitHub](https://github.com/Rakha999888) · [LinkedIn](https://www.linkedin.com/in/muhammad-rakha-akbar/)
