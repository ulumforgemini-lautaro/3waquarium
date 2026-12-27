# 3W Aquarium — SvelteKit Starterkit

Storefront 3W Aquarium dibangun dengan SvelteKit, Svelte 5, SSR, dan metadata SEO per halaman. Isi katalog tetap menggunakan satu sumber data statis yang juga tersedia untuk publik.

## Menjalankan proyek

Gunakan Node.js 22.12 atau lebih baru.

```sh
npm install
npm run dev
```

Validasi dan build produksi:

```sh
npm run check
npm run build
npm start
```

Server produksi Node tersedia di `http://localhost:3000` secara default. `npm run preview` juga dapat dipakai untuk pratinjau build melalui Vite.

## Konfigurasi domain

Atur URL publik untuk canonical, Open Graph, `robots.txt`, dan `sitemap.xml` melalui variabel `PUBLIC_SITE_URL`. Buat `.env` di root proyek, misalnya:

```dotenv
PUBLIC_SITE_URL=https://3waquarium.id
```

Jika belum ditentukan, URL fallback adalah `https://example.com`. Endpoint `robots.txt` dan `sitemap.xml` dibuat saat build dan memakai nilai konfigurasi build tersebut.

## Data toko

Ubah katalog di [`static/data/store-data.json`](static/data/store-data.json). Berkas itu disajikan apa adanya pada `/data/store-data.json`, sekaligus diimpor oleh server agar halaman katalog dapat dirender di server untuk SEO.

Data mencakup profil toko, kategori, produk, promo, koleksi, panduan, testimoni, dan kebijakan. Produk, panduan, serta promo dirender sebagai HTML pada respons SSR.

## Halaman dan fitur

- Beranda: `/`
- Kategori: `/akuarium/`, `/ikan-hias/`, `/tanaman-air/`, `/pakan/`, dan `/perlengkapan/`
- Panduan: `/panduan/`
- Promo: `/promo/`
- Peta situs dan aturan crawler: `/sitemap.xml` dan `/robots.txt`

Metadata title, description, canonical, Open Graph, Twitter, dan JSON-LD dikelola per halaman. Navigasi sisi klien ke halaman kategori, panduan, atau promo menampilkan skeleton **5 kartu** sebagai jumlah default.

Keranjang dan favorit disimpan di browser menggunakan key `akuarium-cart` dan `akuarium-favorites`. Checkout menyiapkan pesan WhatsApp; tidak ada pembayaran atau pengiriman otomatis.
