// Struktur data dummy detail untuk setiap topik chatbot pertanian

const topicDetails = {
    layanan: {
        deskripsi: "Layanan kami meliputi penjualan produk pertanian, konsultasi pertanian, pengiriman produk, dan customer service.",
        daftar: [
            "Penjualan produk pertanian dan artikel informatif pada blog",
            "Konsultasi gratis",
            "Layanan pengiriman produk ke seluruh Indonesia",
            "Customer service setiap hari pukul 08:00-20:00 WIB",
            "Pengembalian produk dalam waktu 3 hari jika tidak sesuai",
            "Wishlist dan favorit produk",
            "Kritik dan saran melalui WhatsApp"
        ],
        faq: [
            {
                question: "Apa saja layanan yang disediakan oleh toko ini?",
                answer: "Layanan yang disediakan pada website adalah penjualan dan pemaparan informasi pada halaman blog."
            },
            {
                question: "Apakah tersedia layanan customer service jika saya mengalami kendala?",
                answer: "Ya, layanan pelanggan kami tersedia setiap hari pukul 08.00–20.00 WIB melalui WhatsApp dengan nomor telepon yang tersedia di halaman Contact."
            },
            {
                question: "Apakah saya bisa melacak status pemesanan saya?",
                answer: "Mohon maaf sekali, untuk pelacakan pesanan belum tersedia."
            },
            {
                question: "Apakah ada layanan pengembalian produk jika barang tidak sesuai?",
                answer: "Kami menerima pengembalian produk dalam waktu maksimal 3 hari setelah barang diterima, selama produk belum digunakan dan masih dalam kondisi yang baik."
            },
            {
                question: "Apakah saya bisa menyimpan produk favorit saya?",
                answer: "Tentu! Gunakan fitur 'Tambahkan ke Favorit' yang tersedia pada halaman Shop."
            },
            {
                question: "Apakah saya bisa memesan produk untuk dikirim ke alamat berbeda?",
                answer: "Bisa. Anda dapat menggantinya sebelum melakukan proses checkout."
            },
            {
                question: "Bagaimana cara saya mengubah atau membatalkan pesanan yang sudah dikonfirmasi?",
                answer: "Silakan hubungi layanan pelanggan kami sesegera mungkin. Jika pesanan belum diproses oleh tim pengemasan, Anda masih bisa mengubah atau membatalkannya."
            },
            {
                question: "Apakah saya bisa melihat riwayat pesanan saya sebelumnya?",
                answer: "Ya! Silakan masuk ke akun Anda lalu buka menu 'Riwayat Pesanan' untuk melihat semua transaksi yang pernah dilakukan."
            },
            {
                question: "Bagaimana cara menghubungi layanan pelanggan jika saya mengalami kendala?",
                answer: "Anda dapat menghubungi kami melalui WhatsApp dengan nomor telepon yang sudah tersedia pada halaman Contact. Tim kami siap membantu setiap hari pukul 08.00–20.00 WIB."
            },
            {
                question: "Apakah saya bisa memesan produk yang tidak tersedia di katalog saat ini?",
                answer: "Mohon maaf sekali, untuk pemesanan produk di luar katalog tidak dapat dilakukan."
            },
            {
                question: "Apakah tersedia fitur wishlist untuk menyimpan produk yang ingin dibeli nanti?",
                answer: "Ya, Anda dapat menambahkan barang yang Anda sukai untuk dibeli selanjutnya dengan memilih ikon hati."
            },
            {
                question: "Bagaimana cara saya menyampaikan kritik dan saran untuk layanan ini?",
                answer: "Kami sangat menghargai masukan Anda. Silakan sampaikan kritik dan saran Anda pada nomor yang tersedia."
            },
            {
                question: "Apakah website ini mendukung pembelian dengan sistem cicilan?",
                answer: "Mohon maaf sekali, sistem cicilan tidak bisa dilakukan dalam pemesanan di website ini."
            },
            {
                question: "Apakah saya bisa mengganti alamat pengiriman setelah pesanan dibuat?",
                answer: "Mohon maaf sekali, jika pesanan sudah dipesan, perubahan alamat tidak bisa dilakukan."
            }
        ]
    },
    produk: {
        faq: [
            {
                question: "Apa saja produk yang tersedia di toko ini?",
                answer: "Kami menyediakan berbagai produk pertanian seperti: Alat pertanian, Benih dan bibit, Pupuk, Pestisida, dan Produk olahan."
            },
            {
                question: "Bagaimana cara mengetahui ketersediaan stok produk?",
                answer: "Anda bisa melihat status stok barang di halaman detail produk."
            },
            {
                question: "Apakah produk seperti pupuk dan bibit memiliki tanggal kadaluarsa?",
                answer: "Ya, produk seperti pupuk dan benih biasanya memiliki masa kadaluarsa. Informasi ini tersedia di bagian deskripsi produk."
            },
            {
                question: "Apakah ada panduan penggunaan untuk pupuk atau alat pertanian?",
                answer: "Ya, panduan penggunaan tersedia pada deskripsi produk."
            },
            {
                question: "Produk saya tiba dalam kondisi rusak, apa yang harus saya lakukan?",
                answer: "Silakan kirim foto produk rusak dan nomor pesanan ke layanan pelanggan kami agar dapat segera diproses penggantiannya."
            },
            {
                question: "Apakah harga produk sudah termasuk ongkos kirim?",
                answer: "Harga sudah termasuk ongkir, namun lokasi yang terlalu jauh akan dikenakan biaya tambahan yang akan diinformasikan melalui email."
            },
            {
                question: "Kapan produk dikirim setelah saya melakukan pemesanan?",
                answer: "Pesanan Anda akan dikirim dalam waktu 1 × 24 jam setelah pembayaran terkonfirmasi. Estimasi pengiriman tergantung lokasi tujuan."
            },
            {
                question: "Apakah saya bisa memilih ukuran atau berat produk seperti beras atau pupuk?",
                answer: "Tidak, produk yang dijual sudah mempunyai ukuran tetap."
            },
            {
                question: "Apakah ada diskon atau promo untuk produk tertentu?",
                answer: "Tentu! Diskon atau promo diberikan pada beberapa produk, dengan informasi tersedia di detail produk."
            },
            {
                question: "Apa keunggulan produk pertanian dari toko ini dibanding yang lain?",
                answer: "Produk di toko ini memiliki kualitas yang sangat baik."
            },
            {
                question: "Apakah saya bisa melihat ulasan seputar produk sebelum membeli?",
                answer: "Fitur ulasan produk saat ini belum tersedia. Untuk informasi lebih lanjut, silakan hubungi layanan pelanggan atau gunakan fitur chat penjual."
            },
            {
                question: "Bagaimana cara menyimpan bibit agar tidak cepat rusak?",
                answer: "Simpan bibit di tempat yang kering, sejuk, tidak terkena sinar matahari langsung. Jangan membuka kemasan sebelum digunakan."
            },
            {
                question: "Apa bedanya pupuk NPK dengan kompos?",
                answer: "Pupuk NPK: anorganik, mengandung Nitrogen, Fosfor, dan Kalium. Cocok untuk pertumbuhan cepat. Kompos: organik dari bahan alami, ramah lingkungan, memperbaiki struktur tanah."
            },
            {
                question: "Apakah ada masa tanam terbaik untuk bibit yang saya beli?",
                answer: "Ya, informasi musim tanam terbaik tersedia di deskripsi produk atau dapat ditanyakan langsung sesuai jenis bibit."
            },
            {
                question: "Apakah produk pertanian bisa dikirim ke seluruh Indonesia?",
                answer: "Ya, kami melayani pengiriman ke seluruh Indonesia. Namun, produk olahan hanya dikirim ke wilayah tertentu untuk menjaga kualitas."
            },
            {
                question: "Apakah produk bisa dipesan dengan sistem COD (Bayar di Tempat)?",
                answer: "Mohon maaf, sistem COD saat ini belum tersedia di website ini."
            },
            {
                question: "Apakah saya bisa menemukan secara mudah produk yang saya cari?",
                answer: "Ya, tersedia fitur pencarian produk di website untuk memudahkan pencarian."
            }
        ]
    },
    cara_pemesanan: {
        deskripsi: "Ikuti langkah-langkah berikut untuk memesan produk di website: mulai dari memilih produk, mendaftar akun, mengisi data pengiriman, memilih metode pembayaran, hingga konfirmasi dan pengiriman.",
        langkah: [
            "Pilih produk dari katalog di halaman shop.",
            "Klik tombol 'Pesan' atau 'Tambah ke Keranjang'.",
            "Login atau daftar akun jika belum punya.",
            "Isi alamat pengiriman dan data diri dengan benar.",
            "Pilih metode pembayaran: transfer bank, e-wallet, kartu kredit, atau gerai retail.",
            "Konfirmasi pesanan dan lakukan pembayaran.",
            "Tunggu informasi dari Admin melalui email/whatsapp, produk akan dikirim ke alamat Anda."
        ],
        faq: [
            {
                question: "Bagaimana cara memesan produk di website ini?",
                answer: "Anda bisa melakukan pemesanan pada halaman Shop dengan melakukan pendaftaran akun terlebih dahulu."
            },
            {
                question: "Apakah saya perlu membuat akun terlebih dahulu sebelum melakukan pemesanan?",
                answer: "Ya, harus. Akun diperlukan agar data pesanan Anda tersimpan oleh Admin."
            },
            {
                question: "Bagaimana cara saya mengetahui kondisi pesanan saya?",
                answer: "Anda bisa menanyakan status pesanan melalui email atau nomor telepon yang disediakan di website."
            },
            {
                question: "Metode pembayaran apa saja yang tersedia?",
                answer: "Kami menerima berbagai metode pembayaran: Transfer Bank, E-wallet (OVO, GoPay, DANA), Kartu Kredit, dan pembayaran di gerai retail (Alfamart/Indomaret)."
            },
            {
                question: "Apakah pembayaran bisa dibuka lagi ketika tidak sengaja tertutup?",
                answer: "Tidak bisa. Jika pembayaran tertutup, pengguna harus melakukan pemesanan dari awal."
            },
            {
                question: "Berapa lama waktu pengiriman?",
                answer: "Dalam kota: sekitar 1–3 hari. Luar kota: sekitar 3–7 hari. Tergantung pada lokasi tujuan."
            },
            {
                question: "Apakah akan ada informasi saat pemesanan dikirim?",
                answer: "Ya, informasi pengiriman akan dikirimkan oleh Admin melalui nomor telepon Anda."
            },
            {
                question: "Bisakah saya memilih jasa pengiriman?",
                answer: "Bisa, namun akan disesuaikan dengan jumlah barang dan jangkauan layanan jasa pengiriman."
            },
            {
                question: "Jika pesanan saya belum tiba, kepada siapa harus bertanya?",
                answer: "Hubungi nomor telepon yang tersedia di halaman Contact pada website."
            },
            {
                question: "Apakah saya bisa mengubah alamat ketika akan melakukan pemesanan?",
                answer: "Ya, alamat bisa diubah sebelum proses pemesanan dilakukan agar data tersimpan dengan benar."
            },
            {
                question: "Apakah saya bisa melakukan pembatalan pesanan?",
                answer: "Ya, dengan menunjukkan bukti pemesanan ke alamat email yang disediakan."
            },
            {
                question: "Berapa lama pesanan akan dikemas?",
                answer: "Pesanan akan dikemas dan dikirim dalam waktu 1 × 24 jam, tergantung jumlah barang."
            },
            {
                question: "Bagaimana cara membatalkan pesanan?",
                answer: "Hubungi langsung nomor telepon yang disediakan di website."
            },
            {
                question: "Saya salah memasukkan alamat pengiriman, bisakah diubah?",
                answer: "Mohon maaf, jika pesanan sudah dikonfirmasi, alamat tidak bisa diubah langsung untuk menghindari kesalahan pengiriman."
            },
            {
                question: "Apakah saya bisa melakukan pengembalian barang jika barang tidak sesuai dengan pesanan?",
                answer: "Ya, Anda bisa mengajukan keluhan melalui nomor telepon yang tersedia di halaman website."
            },
            {
                question: "Apakah saya akan mendapatkan notifikasi setelah berhasil melakukan pembayaran?",
                answer: "Ya, notifikasi akan dikirim melalui email yang Anda daftarkan."
            }
        ]
    },
    bantuan: {
        deskripsi: "Bantuan ini mencakup reset password, panduan penggunaan website, kontak customer service, FAQ, bantuan teknis pemesanan/pembayaran, keamanan transaksi, pengelolaan akun, wishlist, ulasan produk, serta kritik 1g. dan saran.",
        daftar: [
            "Reset password akun melalui fitur lupa password di halaman login",
            "Panduan penggunaan website di halaman bantuan",
            "Kontak customer service melalui telepon, email, atau WhatsApp",
            "FAQ (pertanyaan yang sering diajukan) di halaman bantuan",
            "Bantuan teknis untuk pemesanan dan pembayaran",
            "Keamanan transaksi online",
            "Pengelolaan akun dan alamat pengiriman",
            "Wishlist dan penyimpanan produk untuk dibeli nanti",
            "Kritik dan saran melalui WhatsApp, email, atau formulir kontak"
        ],
        kontak: {
            telepon: "+62 821-1300-3849",
            email: "info@tanibersama.com",
            alamat: "Jl. Pertanian No. 123, Jakarta Selatan, Indonesia"
        },
        faq: [
            {
                question: "Bagaimana cara saya melakukan pembelian?",
                answer: "Cari produk melalui pencarian atau kategori, klik produk → Tambah Keranjang → Checkout."
            },
            {
                question: "Metode pembayaran apa saja yang tersedia?",
                answer: "Transfer Bank, E-Wallet (OVO, DANA, GoPay), Virtual Account."
            },
            {
                question: "Bagaimana cara melacak pesanan?",
                answer: "Gunakan ID pesanan yang diberikan. Jika butuh bantuan, hubungi admin dan sertakan ID."
            },
            {
                question: "Apakah bisa mengembalikan barang yang tidak sesuai?",
                answer: "Bisa, maksimal 3 hari setelah barang diterima, dan barang belum digunakan."
            },
            {
                question: "Tidak bisa menyelesaikan pembayaran?",
                answer: "Periksa saldo dan data, atau coba metode lain. Hubungi customer service jika masih gagal."
            },
            {
                question: "Apakah tersedia panduan penggunaan produk?",
                answer: "Ya, tersedia di deskripsi produk atau artikel blog."
            },
            {
                question: "Di mana bisa membaca artikel pertanian?",
                answer: "Kunjungi halaman Blog untuk membaca berbagai artikel edukatif."
            },
            {
                question: "Kendala saat login?",
                answer: "Periksa email & password. Jika gagal, buat akun baru dan hubungi admin jika ada pesanan aktif."
            },
            {
                question: "Bisa membatalkan pesanan setelah pembayaran?",
                answer: "Bisa jika belum diproses. Segera hubungi admin."
            },
            {
                question: "Cara mengubah alamat pengiriman?",
                answer: "Masuk akun → Profil → Alamat → Edit atau tambah alamat."
            },
            {
                question: "Tidak menerima email konfirmasi?",
                answer: "Jika belum dapat dalam 1x24 jam, hubungi nomor yang tersedia."
            },
            {
                question: "Bisa lihat status pengembalian dana?",
                answer: "Belum bisa. Silakan tanya melalui kontak layanan pelanggan."
            },
            {
                question: "Cara hubungi customer service?",
                answer: "Lewat WhatsApp menggunakan nomor yang tersedia."
            },
            {
                question: "Bisa hapus akun?",
                answer: "Belum tersedia fitur ini."
            },
            {
                question: "Perlu login untuk baca artikel blog?",
                answer: "Tidak perlu, bisa dibaca gratis."
            },
            {
                question: "Gambar produk tidak muncul?",
                answer: "Coba refresh halaman atau pakai browser lain."
            },
            {
                question: "Bisa lihat riwayat pesanan?",
                answer: "Ya, masuk akun → buka Riwayat Pesanan."
            },
            {
                question: "Bisa ganti email akun?",
                answer: "Belum bisa diubah oleh pengguna."
            },
            {
                question: "Cara simpan produk favorit?",
                answer: "Klik ikon ❤ di halaman produk."
            },
            {
                question: "Bisa beri rating/ulasan?",
                answer: "Belum tersedia. Saran bisa dikirim via telepon."
            },
            {
                question: "Bisa pakai dua alamat pengiriman?",
                answer: "Tidak, hanya satu alamat per akun."
            },
            {
                question: "Batas waktu pembayaran setelah checkout?",
                answer: "Tercantum di halaman pembayaran. Jangan tutup halaman sebelum selesai."
            },
            {
                question: "Bisa share artikel blog ke media sosial?",
                answer: "Belum bisa."
            },
            {
                question: "Bisa beri komentar di blog?",
                answer: "Belum bisa."
            },
            {
                question: "Batas minimal pembelian?",
                answer: "Tidak ada."
            },
            {
                question: "Bisa simpan keranjang belanja?",
                answer: "Ya, di keranjang atau wishlist."
            },
            {
                question: "Website ini aman untuk transaksi?",
                answer: "Ya, karena menggunakan sistem pembayaran aman."
            },
            {
                question: "Ada biaya tambahan?",
                answer: "Ya, jika alamat di luar pulau Jawa."
            },
            {
                question: "Ada fitur wishlist?",
                answer: "Ya, tersedia untuk menyimpan produk favorit."
            },
            {
                question: "Di mana lihat produk terbaru?",
                answer: "Kunjungi kategori Produk Terbaru di halaman utama."
            },
            {
                question: "Ada filter produk berdasarkan kategori?",
                answer: "Ya, di sisi kiri halaman toko."
            },
            {
                question: "Bisa lihat total pengeluaran?",
                answer: "Belum tersedia fitur ini."
            },
            {
                question: "Cara perbarui nomor telepon?",
                answer: "Masuk akun → Profil → ubah nomor telepon."
            },
            {
                question: "Bisa ganti metode pembayaran setelah checkout?",
                answer: "Tidak bisa."
            },
            {
                question: "Cara hapus produk dari keranjang?",
                answer: "Klik keranjang → tekan tombol hapus."
            },
            {
                question: "Bisa simpan lebih dari satu alamat?",
                answer: "Belum bisa, hanya satu alamat."
            },
            {
                question: "Website tersedia dalam bahasa lain?",
                answer: "Hanya Bahasa Indonesia."
            },
            {
                question: "Bisa tulis ulasan setelah beli produk?",
                answer: "Belum tersedia."
            },
            {
                question: "Bisa lihat status pengiriman tanpa login?",
                answer: "Tidak bisa. Harus login."
            },
            {
                question: "Ingin ubah pesanan setelah checkout?",
                answer: "Hubungi admin via nomor telepon."
            },
            {
                question: "Ada informasi kandungan nutrisi produk pupuk?",
                answer: "Ya, di deskripsi produk."
            },
            {
                question: "Batas maksimal pembelian per produk?",
                answer: "Tidak ada, selama stok masih tersedia."
            },
            {
                question: "Bisa lihat riwayat produk yang dilihat?",
                answer: "Belum tersedia. Gunakan wishlist sebagai alternatif."
            },
            {
                question: "Bisa simpan produk untuk beli nanti?",
                answer: "Ya, simpan di wishlist."
            },
            {
                question: "Cara beri saran/masukan ke website?",
                answer: "Hubungi kami lewat nomor yang tersedia."
            },
            {
                question: "Bisa dapat salinan chat dengan chatbot?",
                answer: "Belum tersedia."
            },
            {
                question: "Ada fitur pencarian produk per kategori?",
                answer: "Ya, tersedia di Shop dan Blog."
            },
            {
                question: "Lama proses pengembalian dana?",
                answer: "Biasanya 7–14 hari kerja setelah barang diverifikasi."
            },
            {
                question: "Ada biaya administrasi untuk retur?",
                answer: "Tidak ada, selama sesuai syarat & ketentuan."
            },
            {
                question: "Cara laporkan keluhan soal produk?",
                answer: "Hubungi customer service melalui chat."
            },
            {
                question: "Bisa tukar produk jika ukuran tidak sesuai?",
                answer: "Bisa, ikuti kebijakan penukaran yang berlaku."
            },
            {
                question: "Bisa batalkan pengajuan retur?",
                answer: "Bisa, sebelum barang dikirimkan kembali. Hubungi customer service."
            },
            {
                question: "Bisa bayar dengan COD?",
                answer: "Tidak bisa. COD belum tersedia."
            },
            {
                question: "Bagaimana mendapatkan bukti pembayaran?",
                answer: "Anda bisa menyimpan atau mencetak bukti saat pembayaran dilakukan."
            },
            {
                question: "Bisa pakai lebih dari satu metode pembayaran?",
                answer: "Tidak bisa. Hanya satu metode per transaksi."
            },
            {
                question: "Ada biaya tambahan untuk e-wallet?",
                answer: "Biasanya tidak, tergantung kebijakan e-wallet."
            },
            {
                question: "Bagaimana tahu pembayaran berhasil?",
                answer: "Status pesanan berubah jadi 'sukses' di akun Anda."
            }
        ]
    },
    informasi: {
        faq: [
            {
                question: "Website ini menjual produk apa saja?",
                answer: "Produk pertanian seperti: Alat pertanian, Benih dan bibit, Pupuk, Pestisida, Produk olahan."
            },
            {
                question: "Bagaimana cara mencari produk yang saya butuhkan?",
                answer: "Gunakan kolom pencarian di bagian atas halaman, lalu ketik nama produk atau kategori seperti 'bibit jagung'."
            },
            {
                question: "Apakah saya harus membuat akun untuk bisa berbelanja?",
                answer: "Ya, akun diperlukan untuk melakukan pembelian dan menyimpan riwayat transaksi."
            },
            {
                question: "Apakah website ini melayani pengiriman ke seluruh Indonesia?",
                answer: "Ya, dengan dukungan berbagai jasa ekspedisi."
            },
            {
                question: "Apakah tersedia panduan penggunaan untuk produk?",
                answer: "Ya, panduan tersedia di deskripsi produk atau pada paket produk."
            },
            {
                question: "Apakah website ini menjual produk dari petani lokal?",
                answer: "Kami mengutamakan produk dari petani lokal, namun bisa saja tersedia dari luar."
            },
            {
                question: "Bagaimana cara mengetahui apakah produk tersedia?",
                answer: "Jumlah stok akan tampil di halaman detail produk saat produk dipilih."
            },
            {
                question: "Apakah tersedia informasi edukatif selain jual beli?",
                answer: "Ya! Blog pertanian kami menyajikan artikel edukatif seputar: Teknik budidaya, Penyakit dan hama, Musim dan teknologi, Kebijakan, Kisah sukses."
            },
            {
                question: "Bagaimana cara melihat detail produk sebelum membeli?",
                answer: "Klik gambar atau tombol lihat detail pada produk untuk membuka halaman rinciannya."
            },
            {
                question: "Apakah tersedia fitur filter pencarian di halaman toko?",
                answer: "Ya, filter tersedia berdasarkan kategori: alat pertanian, benih dan bibit, pupuk, pestisida, dan produk olahan."
            },
            {
                question: "Di mana saya bisa menemukan produk terbaru?",
                answer: "Lihat bagian Produk Terbaru di halaman utama."
            },
            {
                question: "Bagaimana cara mengetahui produk organik atau non-organik?",
                answer: "Produk organik biasanya dilabeli 'organik' di nama atau deskripsinya."
            },
            {
                question: "Apakah tersedia informasi masa kadaluarsa produk?",
                answer: "Ya, ditampilkan di deskripsi produk atau pada kemasan produk saat diterima."
            },
            {
                question: "Di mana saya bisa melihat metode pembayaran?",
                answer: "Metode pembayaran ditampilkan saat Anda masuk ke proses pembayaran."
            },
            {
                question: "Apakah tersedia fitur pencarian berdasarkan nama produk?",
                answer: "Ya, cukup ketik nama produk seperti 'botol semprotan' di kolom pencarian."
            },
            {
                question: "Apakah website ini ramah untuk pengguna pemula?",
                answer: "Ya, desainnya sederhana dan mudah digunakan."
            },
            {
                question: "Di mana saya bisa melihat berat dan ukuran produk?",
                answer: "Biasanya tersedia di deskripsi atau nama produk."
            },
            {
                question: "Apakah saya bisa melihat riwayat pembelian?",
                answer: "Ya, tersedia di halaman Riwayat Pesanan."
            },
            {
                question: "Apakah saya bisa melihat status pengiriman di website ini?",
                answer: "Belum tersedia. Silakan hubungi Admin melalui nomor telepon yang tersedia."
            },
            {
                question: "Apa saja data yang dibutuhkan untuk pendaftaran akun?",
                answer: "Nama, Email, Password, Konfirmasi password."
            },
            {
                question: "Apakah tersedia menu wishlist?",
                answer: "Ya, untuk menyimpan dan mengelompokkan produk favorit."
            },
            {
                question: "Apakah saya bisa mengubah data profil?",
                answer: "Ya, seperti nama lengkap, nomor telepon, dan alamat."
            },
            {
                question: "Apakah stok produk ditampilkan secara real-time?",
                answer: "Ya, stok ditampilkan otomatis di halaman produk."
            },
            {
                question: "Apakah ada batasan pembelian?",
                answer: "Tidak ada, Anda bisa membeli sebanyak yang dibutuhkan."
            },
            {
                question: "Apakah harga barang sudah termasuk ongkos kirim?",
                answer: "Ya, terutama untuk wilayah Jawa."
            },
            {
                question: "Apakah saya bisa melihat ulasan dari pengguna lain?",
                answer: "Belum tersedia."
            },
            {
                question: "Apakah ada halaman khusus untuk jasa pengiriman?",
                answer: "Tidak ada. Admin akan mengkonfirmasi pengiriman melalui email Anda."
            },
            {
                question: "Apakah website ini memiliki fitur edukasi pertanian?",
                answer: "Ya, tersedia blog khusus seputar dunia pertanian."
            },
            {
                question: "Apakah tersedia fitur testimoni pelanggan?",
                answer: "Belum tersedia."
            },
            {
                question: "Apakah harus login untuk memesan produk?",
                answer: "Ya, login diperlukan untuk memesan."
            },
            {
                question: "Apakah harus login untuk membaca blog?",
                answer: "Tidak perlu. Blog dapat diakses langsung."
            },
            {
                question: "Apakah chatbot tersedia 24 jam?",
                answer: "Ya, namun Admin hanya aktif pada jam operasional 08.00–20.00 WIB."
            },
            {
                question: "Apakah produk favorit bisa dibagikan ke luar website?",
                answer: "Mohon maaf, saat ini fitur tersebut belum tersedia."
            }
        ]
    }
};

module.exports = topicDetails; 