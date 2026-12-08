/* =====================================================================
   FILE 3: js/transaksi.js
   Logika Formulir Transaksi, Konversi Dolar (USD), Event, & Dialog Box
   Referensi Modul: Pertemuan XV (Alert, Prompt, Confirm, Event), XVI-XIX
   ===================================================================== */

// Variabel penyimpanan diskon promo & Array riwayat transaksi (Pertemuan XIX: push)
let persenDiskon = 0;
const riwayatTransaksi = [];

// EVENT onload pada halaman transaksi: Mengisi dropdown <select> dari Array
function siapkanFormTransaksi() {
    const selectWisata = document.getElementById("pilihWisata");
    const selectHotel = document.getElementById("pilihHotel");

    for (let i = 0; i < dataWisata.length; i++) {
        const w = dataWisata[i];
        selectWisata.innerHTML += `<option value="${i}">${w.nama} - ${formatRupiah(w.hargaTiket)} (${konversiKeUSD(w.hargaTiket)})</option>`;
    }

    for (let i = 0; i < dataHotel.length; i++) {
        const h = dataHotel[i];
        selectHotel.innerHTML += `<option value="${i}">${h.nama} - ${formatRupiah(h.hargaPerMalam)} (${konversiKeUSD(h.hargaPerMalam)})</option>`;
    }

    document.getElementById("infoKurs").innerText = "1 USD = " + formatRupiah(KURS_USD);
}

// EVENT onclick: Menggunakan Dialog Box PROMPT & fungsi String toUpperCase (Pertemuan XV & XVIII)
function pakaiKodePromo() {
    const inputKode = prompt("Masukkan kode promo wisatawan (Ketik: PESONA10 untuk diskon 10%):", "");
    if (inputKode === null) return;

    const kode = inputKode.trim().toUpperCase();
    if (kode === "PESONA10") {
        persenDiskon = 10;
        alert("Kode promo PESONA10 aktif! Anda mendapatkan potongan harga 10%.");
    } else {
        persenDiskon = 0;
        alert("Kode promo tidak ditemukan. Transaksi menggunakan harga normal.");
    }
    hitungEstimasi();
}

// Function menghitung rincian harga (mengembalikan Object hasil perhitungan)
function ambilPerhitunganBiaya() {
    const idxWisata = document.getElementById("pilihWisata").value;
    const idxHotel = document.getElementById("pilihHotel").value;
    const peserta = parseInt(document.getElementById("jumlahPeserta").value) || 0;
    const malam = parseInt(document.getElementById("lamaMenginap").value) || 0;
    const pakaiPemandu = document.getElementById("layananPemandu").checked;

    const hargaWisata = idxWisata !== "" ? dataWisata[idxWisata].hargaTiket : 0;
    const hargaHotel = idxHotel !== "" ? dataHotel[idxHotel].hargaPerMalam : 0;

    const subWisata = hargaWisata * peserta;
    const subHotel = hargaHotel * malam;
    const biayaPemandu = pakaiPemandu ? 400000 : 0; // Rp 400.000 ($25.00 USD)

    const kotor = subWisata + subHotel + biayaPemandu;
    const potongan = (persenDiskon / 100) * kotor;
    const totalBersih = kotor - potongan;

    return { subWisata, subHotel, biayaPemandu, potongan, totalBersih };
}

// EVENT onchange & oninput: Memperbarui estimasi Rupiah & Dolar secara langsung
function hitungEstimasi() {
    const biaya = ambilPerhitunganBiaya();
    document.getElementById("estimasiIDR").innerText = formatRupiah(biaya.totalBersih);
    document.getElementById("estimasiUSD").innerText = konversiKeUSD(biaya.totalBersih);
}

// EVENT onclick: Validasi form, Confirm Box, dan Cetak Bukti Transaksi (IDR & USD)
function prosesTransaksi() {
    const nama = document.getElementById("namaWisatawan").value.trim();
    const email = document.getElementById("emailWisatawan").value.trim();
    const tanggal = document.getElementById("tanggalKunjungan").value;
    const idxWisata = document.getElementById("pilihWisata").value;
    const idxHotel = document.getElementById("pilihHotel").value;
    const peserta = parseInt(document.getElementById("jumlahPeserta").value);
    const malam = parseInt(document.getElementById("lamaMenginap").value);
    const metodeRadio = document.querySelector('input[name="metodeBayar"]:checked');

    // Validasi Form dengan If-Else dan Alert (Pertemuan XV & XVII)
    if (nama === "" || email === "" || tanggal === "") {
        alert("Mohon lengkapi Nama, Email, dan Tanggal Kunjungan terlebih dahulu!");
        return;
    }
    if (idxWisata === "" || idxHotel === "") {
        alert("Silakan pilih Destinasi Wisata dan Hotel tempat menginap!");
        return;
    }
    if (peserta < 1 || malam < 1) {
        alert("Jumlah peserta dan lama menginap minimal adalah 1.");
        return;
    }

    const wisata = dataWisata[idxWisata];
    const hotel = dataHotel[idxHotel];
    const metode = metodeRadio ? metodeRadio.value : "Transfer Bank";
    const biaya = ambilPerhitunganBiaya();

    // Dialog Box CONFIRM sebelum menyimpan transaksi (Pertemuan XV)
    const setuju = confirm(
        "Konfirmasi Reservasi Indonesian Tourism:\n" +
        "Pemesan : " + nama + "\n" +
        "Paket   : " + wisata.nama + " & " + hotel.nama + "\n" +
        "Total   : " + formatRupiah(biaya.totalBersih) + " (" + konversiKeUSD(biaya.totalBersih) + ")\n\n" +
        "Lanjutkan proses pemesanan?"
    );

    if (!setuju) return;

    // Menyimpan Object ke dalam Array riwayatTransaksi menggunakan push() (Pertemuan XIX)
    const waktuCetak = new Date().toLocaleDateString("id-ID");
    riwayatTransaksi.push({ nama: nama, totalIDR: biaya.totalBersih, tanggal: waktuCetak });

    // Menampilkan struk bukti transaksi lengkap dalam Rupiah & Dolar AS
    document.getElementById("hasilTransaksi").innerHTML = `
        <div class="receipt-row"><span>Nama Wisatawan</span><strong>${nama}</strong></div>
        <div class="receipt-row"><span>Email & Tanggal</span><span>${email} (${tanggal})</span></div>
        <div class="receipt-row"><span>Metode Pembayaran</span><span>${metode}</span></div>
        <div class="receipt-row">
            <span>Wisata: ${wisata.nama} (${peserta} org)</span>
            <span>${formatRupiah(biaya.subWisata)} <small>(${konversiKeUSD(biaya.subWisata)})</small></span>
        </div>
        <div class="receipt-row">
            <span>Hotel: ${hotel.nama} (${malam} mlm)</span>
            <span>${formatRupiah(biaya.subHotel)} <small>(${konversiKeUSD(biaya.subHotel)})</small></span>
        </div>
        <div class="receipt-row">
            <span>Pemandu Wisata Bahasa Asing</span>
            <span>${formatRupiah(biaya.biayaPemandu)} <small>(${konversiKeUSD(biaya.biayaPemandu)})</small></span>
        </div>
        <div class="receipt-row">
            <span>Potongan Promo (${persenDiskon}%)</span>
            <span>- ${formatRupiah(biaya.potongan)}</span>
        </div>
        <div class="receipt-total">
            <div class="currency-row">
                <span>Total Rupiah (IDR)</span>
                <span class="idr-text">${formatRupiah(biaya.totalBersih)}</span>
            </div>
            <div class="currency-row">
                <span>Total Dolar AS (USD)</span>
                <span class="usd-text">${konversiKeUSD(biaya.totalBersih)}</span>
            </div>
            <small>Total pesanan diproses sesi ini: ${riwayatTransaksi.length} transaksi</small>
        </div>
    `;
}

// EVENT onclick: Mereset tampilan estimasi dan struk saat form di-reset
function resetTransaksi() {
    persenDiskon = 0;
    document.getElementById("estimasiIDR").innerText = "Rp 0";
    document.getElementById("estimasiUSD").innerText = "$0.00 USD";
    document.getElementById("hasilTransaksi").innerHTML =
        "<p>Belum ada transaksi. Isi formulir di samping untuk melihat rincian harga dalam <strong>Rupiah (IDR)</strong> dan <strong>Dolar (USD)</strong>.</p>";
}
