# Penjana Bahan PdP Pendidikan Khas Tahun 2

Aplikasi web untuk guru Program Pendidikan Khas Integrasi (PPKI) menjana:

- **RPH harian** dengan objektif dan aktiviti dua aras, refleksi mengikut kumpulan, dan muat turun Word (.docx) satu muka surat A4.
- **Lembaran kerja** bergambar garis untuk diwarna, boleh disunting, dan dimuat turun sebagai PDF.

Kandungan diselaraskan dengan Rancangan Pengajaran Tahunan (RPT) dan unit buku teks KSSRPK Semakan 2017 Tahun 2 (Masalah Pembelajaran).

## Fail

| Fail | Kandungan |
|---|---|
| `index.html` | Aplikasi: borang, paparan, penjana PDF dan Word, mod Edit |
| `data.js` | Data kurikulum daripada RPT: Tajuk, SK, SP, minggu dan TP bagi setiap subjek |

## Cara menjalankan

Buka `index.html` dalam pelayar, atau letakkan kedua-dua fail dalam folder yang sama di mana-mana hos web statik (contohnya GitHub Pages atau Cloudflare Pages).

## Had penting

Aplikasi ini asalnya dibina sebagai artifact Claude. Dua fungsi bergantung pada `window.claude.use(...)`, yang hanya wujud apabila dibuka dalam Claude:

- `sample`: menjana RPH, lembaran kerja dan lukisan dengan AI
- `downloads`: menyimpan fail PDF dan Word

Di luar Claude, butang Jana akan memaparkan mesej bahawa penjanaan AI tidak tersedia, dan butang muat turun tidak dipaparkan. Untuk menjalankannya sebagai laman web sendiri, gantikan:

1. Panggilan `sampleFn(...)` dan `sampleFn.json(...)` dengan panggilan `fetch` ke pelayan anda sendiri (contohnya Cloudflare Worker) yang memanggil Claude API. Simpan kunci API di pelayan, jangan dalam fail ini.
2. `dl.save({filename, data})` dengan muat turun biasa pelayar, contohnya `URL.createObjectURL(blob)` dan pautan `<a download>`.

## Nota hak cipta dan privasi

- Data dalam `data.js` diambil daripada fail RPT, dan ringkasan unit buku teks dalam `index.html` merujuk kepada buku teks terbitan KPM/DBP. Simpan repositori ini sebagai **Private** sehingga anda pasti tentang kebenaran penggunaannya.
- Nama murid hanya digunakan dalam dokumen yang dijana dan tidak dihantar kepada AI.
