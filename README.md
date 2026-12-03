# Linktree Dea

Website statis (HTML + CSS + JS), tanpa build step, siap deploy ke Vercel.

## Ganti foto
1. Taruh foto profil di `assets/` dengan nama `profile.jpg`
2. Taruh foto background di `assets/` dengan nama `background.jpg`
   (kalau namanya/ekstensinya beda, ubah di `config.js`)

Sebelum foto ada, halaman otomatis menampilkan inisial + background marmer abu-abu.

## Ganti teks & link
Edit `config.js` saja: nama, tagline, tombol link, dan ikon sosial media.

## Preview di VS Code
Install ekstensi **Live Server**, klik kanan `index.html` > Open with Live Server.

## Deploy ke Vercel
- Lewat GitHub: push folder ini ke repo, lalu di vercel.com > Add New > Project > Import. Framework Preset: **Other**, tanpa Build Command. Deploy.
- Atau lewat terminal: `npm i -g vercel` lalu jalankan `vercel` di folder ini.
