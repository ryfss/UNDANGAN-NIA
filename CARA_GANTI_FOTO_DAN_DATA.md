# Panduan Mengganti Foto & Teks Undangan

Website ini telah dirancang secara modular agar Anda dapat **mengganti foto, musik, nama mempelai, tanggal acara, nomor rekening, dan teks lainnya dengan sangat mudah**.

---

## 1. Lokasi File Foto (`assets/images/`)
Semua foto tersimpan di folder `assets/images/`. Anda cukup menimpa (overwrite) file tersebut dengan foto Anda sendiri dengan nama file yang sama:

| Nama File | Keterangan & Posisi di Web | Rekomendasi Rasio |
|---|---|---|
| `cover.jpg` | Foto layar pembuka (Cover screen) | Portrait (9:16 atau 3:4) |
| `hero.jpg` | Foto utama berbingkai lengkung (Arch hero) | Portrait (3:4) |
| `groom.jpg` | Foto mempelai pria | Portrait (3:4) |
| `bride.jpg` | Foto mempelai wanita | Portrait (3:4) |
| `gallery-1.jpg` s/d `gallery-6.jpg` | Foto-foto album galeri | Portrait / Landscape |
| `story-1.jpg` s/d `story-3.jpg` | Foto timeline cerita cinta | Landscape / Square |
| `qris.jpg` | Gambar barcode QRIS untuk tanda kasih | Square (1:1) |

> **Tips:** Jika ingin menggunakan format lain (misal `.png` atau link URL online), Anda cukup mengubah nama/path-nya di file `assets/js/config.js`.

---

## 2. Mengedit Data & Teks (`assets/js/config.js`)
Buka file [assets/js/config.js](file:///C:/Users/R-TECH/Documents/web%20undangan%20nia/assets/js/config.js). Di dalamnya terdapat seluruh konfigurasi data:

```javascript
const WEDDING_DATA = {
  bride: {
    nickname: "Nia",
    fullName: "Kurniawati, S.Pd",
    // ...
  },
  groom: {
    nickname: "Diky",
    // ...
  },
  // Tanggal & Countdown (Format: YYYY-MM-DDTHH:mm:ss)
  targetDate: "2026-05-21T08:00:00",
  // Rekening Bank & E-Wallet
  gifts: [
    { bank: "BCA", accountNumber: "1234567890", accountName: "Nia" },
  ]
};
```

---

## 3. Mengganti Lagu / Musik Latar (`assets/audio/`)
Letakkan lagu romantis pilihan Anda di folder:
`assets/audio/wedding-song.mp3`

---

## 4. Cara Mengirim Undangan dengan Nama Tamu Khusus
Website ini mendukung parameter nama tamu di URL:
- `http://localhost:8080/?to=Bapak+Budi+Sekeluarga`
- `http://localhost:8080/?to=Amanda+Manopo`

Nama tamu otomatis akan tampil di kartu sampul depan undangan.

---

## 5. Cara Menjalankan Website Secara Lokal
Buka Command Prompt atau PowerShell di folder ini, lalu jalankan:
```bash
python -m http.server 8080
```
Lalu buka browser di: [http://localhost:8080](http://localhost:8080)
