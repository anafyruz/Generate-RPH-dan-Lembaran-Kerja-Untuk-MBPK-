# Penjana RPH dan Lembaran Kerja untuk MBPK (Tahun 2)

Aplikasi web untuk guru PPKI. Ia menjana:

- **RPH harian dua aras**, dimuat turun dalam Word, 1 muka surat A4
- **Lembaran kerja bergambar** untuk diwarna, dimuat turun dalam PDF

Kandungan selari dengan DSKP KSSRPK Semakan 2017, RPT dan buku teks Tahun 2.

**Aplikasi ini berjalan sepenuhnya dalam pelayar.** Ia tidak memerlukan:

- akaun Claude, Gemini atau mana-mana AI
- kunci API
- pelayan

## Struktur fail

| Fail | Fungsi |
|---|---|
| `index.html` | Aplikasi: borang, paparan, mod Edit, penjana PDF dan Word |
| `data.js` | Data RPT: Tajuk, SK, SP, minggu dan TP (10 subjek, 1,219 SP) |
| `kandungan.js` | Pangkalan kandungan PdP mengikut subjek dan topik SP |
| `engine.js` | Enjin penjanaan RPH dan lembaran kerja (templat pintar dan logik setempat) |
| `ilus.js` | Perpustakaan lebih 110 gambar garis hitam-putih untuk diwarna |

## Cara deploy ke Vercel

1. Muat naik **semua fail di atas** ke root repositori GitHub.
2. **Padam** fail lama yang tidak diperlukan lagi:
   - `api/generate.js`
   - `vercel.json`
   - `penjana-ppki.zip`
3. Vercel akan deploy secara automatik. Tiada Environment Variable diperlukan.
4. Buka alamat production, contohnya `nama-projek.vercel.app`.

## Bagaimana kandungan dijana

- **Objektif dua aras:** dibina daripada teks SP sebenar.
  - Aras rendah memfokus item pertama dalam SP, dengan bimbingan guru.
  - Aras sederhana dan tinggi merangkumi keseluruhan SP, dengan kriteria yang boleh diukur.
- **Aktiviti, BBM, pentaksiran, KBAT dan nilai:** dipilih daripada pangkalan kandungan topik.
  - Terdapat 60 topik dan setiap SP dipadankan secara automatik kepada topiknya.
  - Kandungan disesuaikan dengan halaman buku teks, watak buku teks dan kategori murid utama (akomodasi).
  - Minat murid yang ditulis dalam "Maklumat tambahan" turut diambil kira, contohnya "suka kereta".
- **Lembaran kerja:** dijana mengikut topik.
  - Matematik dijana dengan formula, iaitu nombor rawak dalam lingkungan yang betul mengikut aras.
  - BM dan BI dijana daripada bank perkataan bergambar dan suku kata.
  - Subjek lain dijana daripada bank objek, fakta dan pasangan.
  - Setiap kali butang Jana ditekan, soalan baharu dihasilkan.

## Batasan

- Variasi ayat lebih terhad berbanding AI. SP yang sama menghasilkan struktur RPH yang serupa, walaupun langkah dan soalan berubah.
- Medan "Maklumat tambahan" hanya mengesan minat murid (contohnya kereta, bola, kucing). Ayat bebas lain tidak diproses.
- Gambar diambil daripada perpustakaan sedia ada. Mod Edit membolehkan gambar ditukar kepada mana-mana nama dalam senarai.
- Huruf hijaiyah dalam lembaran kerja ditulis dengan nama rumi (contohnya alif, ba). Guru perlu menunjukkan bentuk huruf sebenar menggunakan kad.
- Teks al-Quran tidak ditulis. Lembaran kerja hanya merujuk nama surah dan bilangan ayat.
- Guru perlu menyemak setiap RPH dan lembaran kerja sebelum digunakan.

## Privasi

- Nama murid hanya dicetak dalam jadual refleksi RPH dan pada kertas lembaran kerja.
- Tiada data dihantar ke mana-mana pelayan.
- Pilihan borang disimpan dalam pelayar pengguna sahaja (localStorage).
