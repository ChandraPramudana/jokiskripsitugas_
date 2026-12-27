export const WA = '6285846635543' // dari 085846635543
export const waLink = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`
export const hello = waLink('Halo jokiskripsitugas_, saya ingin konsultasi mengenai kebutuhan akademik saya.')
export const order = (name, price) => waLink(price === 'Ask' ? `Halo jokiskripsitugas_, saya ingin bertanya tentang layanan ${name}. Boleh minta informasi harga dan detailnya?` : `Halo jokiskripsitugas_, saya ingin memesan layanan ${name} dengan harga ${price}. Boleh minta informasi lebih lanjut?`)
export const ask = waLink('Halo jokiskripsitugas_, saya ingin konsultasi revisi skripsi (REVISI SKRIPSI — Ask). Boleh saya jelaskan kebutuhan revisinya?')

export const socials = [
 ['Instagram','https://www.instagram.com/jokiskripsitugas_?jplx=MWRobDJqNWRtN21pZA=='],
 ['TikTok','https://www.tiktok.com/@jokiskripsitugas_?_r=1&_t=ZS-9CZHE5WgAvk'],
]

export const nav = [['Home','home'],['Layanan','layanan'],['Daftar Harga','layanan'],['Tentang Kami','tentang'],['FAQ','faq']]

export const categories = [
 { id:'olah', title:'Olah Data', desc:'Layanan pengolahan data statistik untuk mendukung kebutuhan penelitian dan tugas akhir.', badge:'Popular', items:[
   ['Uji Paket Uji Data SPSS','Sesuai Request — Mulai Rp60.000'],
   ['Uji Data Satuan','Mulai Rp15.000'],
   ['Olah Data + Interpretasi Output','Rp100.000']]},
 { id:'skripsi', title:'Skripsi', desc:'Pendampingan kebutuhan skripsi dari penyusunan bab hingga penyelesaian revisi.', badge:'Mulai dari Rp100.000', items:[
   ['Skripsi BAB IV – BAB V','Mulai Rp200.000'],
   ['Skripsi BAB I','Rp100.000 – Rp150.000'],
   ['Skripsi BAB II','Rp120.000'],
   ['Skripsi BAB III','Rp100.000']]},
 { id:'revisi', title:'Revisi Skripsi', desc:'Butuh bantuan revisi skripsi? Konsultasikan kebutuhan revisimu terlebih dahulu bersama kami.', badge:'Konsultasi dulu', items:[
   ['REVISI SKRIPSI — Ask','Konsultasi terlebih dahulu']]},
 { id:'akademik', title:'Akademik', desc:'Pendampingan tugas, laporan, dan presentasi. Isi dan naskah tetap karya kamu.', badge:'Best Value', items:[
   ['Makalah','Rp30.000 – Rp60.000'],
   ['PPT / Presentasi','Rp20.000 – Rp50.000'],
   ['Pembuatan Website/App','Ask'],
   ['Laporan Praktikum','Rp50.000'],
   ['Laporan Magang','Rp50.000'],
   ['Laporan PKL','Rp50.000'],
   ['Revisi Laporan/Tugas','Ask'],
   ['Rencana Pelaksanaan Pembelajaran (RPP)','Rp50.000'],
   ['Artikel Ilmiah & Jurnal','Rp40.000 – Rp150.000'],
   ['Resume/Rangkuman','Rp15.000 – Rp30.000'],
   ['Tugas Kuliah Lainnya','Ask']]},
 { id:'desain', title:'Desain', desc:'Kebutuhan desain untuk CV, poster, dan lainnya.', badge:'Mulai dari Rp25.000', items:[
   ['CV','Rp25.000'],
   ['Poster','Ask'],
   ['Desain Lainnya','Ask']]},
 { id:'turnitin', title:'Turnitin', desc:'Cek kemiripan dokumen dan pendampingan parafrase dengan sitasi yang benar.', badge:'Cek Rp23.000', items:[
   ['Cek Turnitin','Rp23.000'],
   ['Parafrase','Ask']]},
 { id:'layout', title:'Layouting', desc:'Perapihan format dokumen agar rapi dan sesuai pedoman penulisan.', badge:'Rp15.000 per item', items:
   ['Daftar Isi','Daftar Gambar','Daftar Lampiran','Daftar Tabel','Penomoran Halaman','Daftar Pustaka','Format Margin'].map(n => [n,'Rp15.000'])},
]

// Isi HANYA dengan ulasan asli (seizin pelanggan): { text, name, service }
export const testimonials = []

export const faqs = [
 ['Bagaimana cara memesan layanan?','Pilih layanan, klik tombol WhatsApp, lalu kirim pesan yang sudah terisi otomatis. Detail dibahas lewat chat.'],
 ['Apakah harga bisa disesuaikan?','Harga mengikuti daftar. Untuk yang bertuliskan "Mulai" atau berupa rentang, harga akhir bergantung pada kebutuhan dan tingkat kerumitan.'],
 ['Apakah bisa konsultasi terlebih dahulu?','Bisa. Ceritakan kebutuhanmu lewat WhatsApp sebelum memutuskan memesan.'],
 ['Bagaimana sistem pembayaran?','Payment boleh di akhir. Metode pembayaran dikonfirmasi lewat WhatsApp.'],
 ['Berapa lama proses pengerjaan?','Tergantung jenis layanan, jumlah data, dan tenggatmu. Estimasi disepakati saat konsultasi.'],
]
