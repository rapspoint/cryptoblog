# CryptoBlog

Blog cryptocurrency modern dengan fitur lengkap, desain responsif, dark mode, dan AI chatbot mandiri tanpa API eksternal.

## Fitur

| Fitur | Status | Keterangan |
|-------|--------|------------|
| **TradingView Ticker** | Sticky | GOLD, BTC, ETH, XRP, SOL, USDT, USDC, ARB — selalu terlihat saat scroll |
| **Header Sticky** | | Menempel di bawah ticker saat scroll |
| **Post Preview (Homepage)** | | Thumbnail + Judul + Cuplikan + "Baca Selengkapnya" |
| **Full Article (Item Page)** | | Konten lengkap dengan TOC |
| **TOC Generator** | | Auto dari H2/H3, sticky di sidebar kiri |
| **Sidebar Kanan Sticky** | | Widget tetap terlihat saat scroll |
| **Scroll Animations** | | Fade-in, slide-up, scale-in dengan stagger delay |
| **Dark Mode** | | Toggle + auto detect sistem |
| **AI Widget** | | Wrapper siap inject chatbot |
| **SEO Meta Tags** | | Open Graph + Twitter Card + JSON-LD |
| **Share Buttons** | | FB, Twitter, WA, Telegram |
| **Responsive** | | Mobile + tablet + desktop |

## Struktur File

```
blog-project/
├── index.html          # Halaman beranda
├── article.html        # Halaman artikel lengkap
├── css/
│   └── style.css       # Stylesheet lengkap
├── js/
│   ├── main.js         # Dark mode, animations, TOC, mobile menu
│   └── ai-chat.js      # AI chatbot tanpa API
└── images/             # Folder gambar (kosong, tambahkan sendiri)
```

## Cara Upload ke GitHub

### 1. Buat Repository Baru
1. Buka [github.com](https://github.com) dan login
2. Klik tombol **+** di pojok kanan atas → **New repository**
3. Isi **Repository name**: `cryptoblog` (atau nama lain)
4. Pilih **Public** atau **Private**
5. Jangan centang "Add a README" (sudah ada)
6. Klik **Create repository**

### 2. Upload File

**Cara 1: Via GitHub Web (Paling Mudah)**
1. Di halaman repository baru, klik **uploading an existing file**
2. Drag & drop semua file dari folder `blog-project/`
3. Atau klik **choose your files** dan pilih semua file
4. Isi commit message: `Initial commit - CryptoBlog`
5. Klik **Commit changes**

**Cara 2: Via Git Command Line**
```bash
# Buka terminal di folder blog-project
cd blog-project

# Inisialisasi git
git init

# Tambahkan semua file
git add .

# Commit
git commit -m "Initial commit - CryptoBlog"

# Tambahkan remote repository (ganti URL dengan milik Anda)
git remote add origin https://github.com/USERNAME/cryptoblog.git

# Push ke GitHub
git branch -M main
git push -u origin main
```

### 3. Deploy ke GitHub Pages (Opsional - Gratis Hosting)
1. Buka repository di GitHub
2. Klik **Settings** → **Pages** (di sidebar kiri)
3. Di bagian **Source**, pilih **Deploy from a branch**
4. Pilih branch **main** dan folder **/(root)**
5. Klik **Save**
6. Tunggu 1-2 menit, lalu akses: `https://USERNAME.github.io/cryptoblog`

## AI Chatbot (Tanpa API)

Chatbot **CryptoAI** yang ada di pojok kanan bawah berjalan **100% di browser** tanpa memerlukan:
- API Key OpenAI
- Koneksi ke server AI eksternal
- Biaya bulanan

### Cara Kerja AI:
1. **Pattern Matching** - Menganalisis kata kunci dalam pesan pengguna
2. **Context Memory** - Mengingat topik dan tingkat pengalaman pengguna
3. **Knowledge Base** - Database fakta dan analisis crypto yang embedded
4. **Adaptive Response** - Menyesuaikan jawaban untuk pemula vs advanced
5. **Sentiment Analysis** - Mendeteksi emosi dan merespons dengan empati

### Topik yang Dikuasai AI:
- Bitcoin & Ethereum (fundamental & teknikal)
- Trading strategies & risk management
- DeFi, yield farming, & security
- Portfolio allocation & DCA
- Altcoins & Layer 2 solutions
- Crypto security best practices

## Kustomisasi

### Ganti Logo/Nama
Edit di `index.html` dan `article.html`:
```html
<span class="logo-text">Crypto<span>Blog</span></span>
```

### Ganti Warna Tema
Edit variabel CSS di `css/style.css`:
```css
:root {
    --accent-primary: #3b82f6;    /* Ganti warna utama */
    --accent-secondary: #6366f1;  /* Ganti warna sekunder */
}
```

### Tambah Artikel Baru
Duplikat `article.html`, ubah konten di dalam `<div class="article-body">`, dan update meta tags SEO di `<head>`.

### Ganti Ticker Assets
Edit di bagian `<div class="ticker">` di `index.html` dan `article.html`.

## Lisensi

MIT License - Bebas digunakan untuk personal dan komersial.

**Disclaimer:** Konten di blog ini bukan saran keuangan. Selalu DYOR (Do Your Own Research) sebelum berinvestasi.
