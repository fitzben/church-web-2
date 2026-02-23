# Church Web – Next.js

Template Churche (Religion & Church) telah diubah ke **Next.js** dengan **index-2.html** sebagai halaman utama (home).

## Menjalankan proyek

```bash
# Install dependencies (jika belum)
npm install

# Development
npm run dev

# Build production
npm run build

# Jalankan production
npm start
```

Buka [http://localhost:3000](http://localhost:3000) untuk development.

## Struktur

- **`app/page.tsx`** – Halaman utama (konten dari index-2: banner, mission, about, service, events, testimonial, team, brand, blog, contact, footer).
- **`app/layout.tsx`** – Layout root (meta, CSS template, body class).
- **`components/`** – Header, Footer (HomeFooter), Preloader, SearchPopup, Offcanvas, MobileMenu, TemplateScripts, TemplateLayout.
- **`public/assets/`** – Salinan dari folder `assets/` template (CSS, JS, images). File disajikan dari `/assets/...`.

## Navigasi

Link di header/footer mengarah ke route Next.js:

- `/` – Home (index-2)
- `/about` – About (belum ada halaman, bisa ditambah)
- `/contact` – Contact
- `/event`, `/event-details` – Event
- `/team`, `/ministrie`, `/sermons`, `/ministry` – Pages
- `/blog`, `/blog-details` – Blog

Untuk halaman yang belum ada, buat file di `app/`, misalnya `app/about/page.tsx`, `app/contact/page.tsx`, dan seterusnya, lalu gunakan layout/komponen yang sama (Header, Footer) agar tampilan konsisten.

## Catatan

- Script template (jQuery, Swiper, AOS, GSAP, dll.) dimuat lewat `TemplateScripts` dengan `next/script` (strategy: afterInteractive).
- Gambar dan aset memakai path `/assets/...` (dari `public/assets/`).
- Preloader, search popup, mobile menu, back-to-top, dan interaksi lain mengandalkan `main.js` template; pastikan `public/assets/js/` lengkap.
