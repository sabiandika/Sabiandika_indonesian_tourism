/* =====================================================================
   FILE 1: js/data.js
   Penyimpanan Data Array, Object, & Fungsi Konversi Mata Uang (IDR & USD)
   Referensi Modul: Pertemuan XVI (Operator), XVIII & XIX (Function, Array, Object)
   ===================================================================== */

// Konstanta nilai tukar: 1 Dolar AS (USD) = Rp 16.000
const KURS_USD = 16000;

// Function mengubah angka menjadi format Rupiah (IDR)
function formatRupiah(nominal) {
    return "Rp " + nominal.toLocaleString("id-ID");
}

// Function menghitung konversi Rupiah ke Dolar AS menggunakan Math.round (Pertemuan XVIII)
function konversiKeUSD(nominalRupiah) {
    const nilaiDolar = nominalRupiah / KURS_USD;
    const dibulatkan = Math.round(nilaiDolar * 100) / 100;
    return "$" + dibulatkan.toFixed(2) + " USD";
}

// 1. Array of Objects: Kebudayaan Indonesia (Tarian, Upacara, Tradisi)
const dataBudaya = [
    {
        kategori: "Tarian Tradisional",
        nama: "Tari Kecak & Tari Saman",
        asal: "Bali & Aceh",
        gambar: "images/budaya-kecak.jpg",
        keistimewaan: "Paduan vokal ritmis puluhan penari tanpa alat musik serta kekompakan gerak tangan cepat.",
        deskripsi: "Tari Kecak mementaskan kisah epik Ramayana di tepi tebing Uluwatu saat matahari terbenam, sedangkan Tari Saman dikenal sebagai 'Tarian Seribu Tangan' yang diakui UNESCO."
    },
    {
        kategori: "Upacara Adat",
        nama: "Rambu Solo & Rumah Tongkonan",
        asal: "Tana Toraja, Sulawesi Selatan",
        gambar: "images/budaya-toraja.jpg",
        keistimewaan: "Arsitektur rumah adat beratap lengkung perahu dan ritual penghormatan leluhur yang sakral.",
        deskripsi: "Upacara Rambu Solo mencerminkan ikatan kekeluargaan dan gotong royong masyarakat Toraja dengan rangkaian prosesi adat di pelataran rumah Tongkonan."
    },
    {
        kategori: "Tradisi & Warisan",
        nama: "Seni Membatik Tulis Nusantara",
        asal: "Yogyakarta, Solo & Pekalongan",
        gambar: "images/budaya-batik.jpg",
        keistimewaan: "Setiap motif batik menyimpan filosofi kehidupan, doa, dan identitas etnik daerah setempat.",
        deskripsi: "Proses melukis kain menggunakan canting dan malam (lilin panas) yang diwariskan turun-temurun sebagai Warisan Budaya Takbenda Dunia."
    }
];

// 2. Array of Objects: Tempat Wisata Terbaik di Indonesia
const dataWisata = [
    {
        kode: "W01",
        nama: "Candi Borobudur",
        lokasi: "Magelang, Jawa Tengah",
        gambar: "images/wisata-borobudur.jpg",
        deskripsi: "Candi Buddha terbesar di dunia dari abad ke-9 dengan ribuan panel relief bersejarah dan panorama kabut pagi Bukit Menoreh.",
        hargaTiket: 375000
    },
    {
        kode: "W02",
        nama: "Kepulauan Raja Ampat",
        lokasi: "Papua Barat Daya",
        gambar: "images/wisata-rajaampat.jpg",
        deskripsi: "Gugusan pulau karst Wayag dan Piaynemo dengan keanekaragaman hayati terumbu karang tertinggi di dunia.",
        hargaTiket: 1600000
    },
    {
        kode: "W03",
        nama: "Taman Nasional Komodo",
        lokasi: "Labuan Bajo, Nusa Tenggara Timur",
        gambar: "images/wisata-komodo.jpg",
        deskripsi: "Habitat asli satwa purba Komodo yang berpadu dengan bukit ikonik Pulau Padar dan keindahan Pink Beach.",
        hargaTiket: 960000
    },
    {
        kode: "W04",
        nama: "Pura Ulun Danu Beratan",
        lokasi: "Tabanan, Bali",
        gambar: "images/wisata-bali.jpg",
        deskripsi: "Pura ikonik di tepi Danau Beratan berlatar pegunungan sejuk Bedugul yang memadukan keindahan alam dan spiritualitas Bali.",
        hargaTiket: 320000
    }
];

// 3. Array of Objects: Daftar Hotel Favorit di Indonesia
const dataHotel = [
    {
        kode: "H01",
        nama: "Plataran Heritage Borobudur",
        bintang: "Bintang 5",
        alamat: "Jl. Raya Borobudur No. 8, Magelang, Jawa Tengah",
        telepon: "(0293) 3301888",
        gambar: "images/hotel-borobudur.jpg",
        fasilitas: ["Kolam Renang Outdoor", "Spa Tradisional Jawa", "Sarapan Prasmanan", "Wi-Fi Cepat"],
        hargaPerMalam: 1280000
    },
    {
        kode: "H02",
        nama: "Meruorah Komodo Resort",
        bintang: "Bintang 5",
        alamat: "Kawasan Marina, Jl. Soekarno Hatta, Labuan Bajo, NTT",
        telepon: "(0385) 2440234",
        gambar: "images/hotel-labuanbajo.jpg",
        fasilitas: ["Infinity Pool Menghadap Laut", "Akses Dermaga Kapal", "Restoran Seafood", "Antar-Jemput Bandara"],
        hargaPerMalam: 1920000
    },
    {
        kode: "H03",
        nama: "Arborek Raja Ampat Dive Lodge",
        bintang: "Bintang 4 Eco-Resort",
        alamat: "Pulau Arborek, Distrik Meos Mansar, Raja Ampat, Papua",
        telepon: "(0951) 3175520",
        gambar: "images/hotel-rajaampat.jpg",
        fasilitas: ["Cottage Tepi Pantai", "Alat Snorkeling & Diving", "Makan 3x Sehari", "Pemandu Lokal"],
        hargaPerMalam: 2080000
    }
];
