/* =====================================================================
   FILE 2: js/main.js
   Fungsi Render Konten, Looping Array, Switch-Case, & Event UI
   Referensi Modul: Pertemuan XV (Event), XVII (Switch & For Loop), XVIII (Function)
   ===================================================================== */

// EVENT onclick: Membuka/menutup menu navigasi pada layar HP (Responsif)
function toggleMenu() {
    const menu = document.getElementById("navMenu");
    if (menu) {
        menu.classList.toggle("show");
    }
}

// EVENT onmouseover & onmouseout: Memberi efek sorot pada kartu (Pertemuan XV)
function sorotKartu(elemen, aktif) {
    if (aktif) {
        elemen.classList.add("card-aktif");
    } else {
        elemen.classList.remove("card-aktif");
    }
}

// Function menampilkan kartu Kebudayaan menggunakan For Loop (Pertemuan XVII)
function renderBudaya(idWadah, batasJumlah) {
    const wadah = document.getElementById(idWadah);
    if (!wadah) return;

    const total = batasJumlah || dataBudaya.length;
    let html = "";

    for (let i = 0; i < total; i++) {
        const item = dataBudaya[i];
        html += `
            <div class="card" onmouseover="sorotKartu(this, true)" onmouseout="sorotKartu(this, false)">
                <img src="${item.gambar}" alt="${item.nama}" title="${item.nama}" class="card-img">
                <div class="card-body">
                    <div class="card-top">
                        <span class="eyebrow">${item.kategori}</span>
                        <span class="card-num">0${i + 1}</span>
                    </div>
                    <h3>${item.nama}</h3>
                    <p>${item.deskripsi}</p>
                    <div class="card-meta">
                        <strong>Asal Daerah:</strong> ${item.asal}<br>
                        <strong>Keistimewaan:</strong> ${item.keistimewaan}
                    </div>
                </div>
            </div>
        `;
    }
    wadah.innerHTML = html;
}

// Function menampilkan kartu Tempat Wisata + Harga IDR & USD
function renderWisata(idWadah, batasJumlah) {
    const wadah = document.getElementById(idWadah);
    if (!wadah) return;

    const total = batasJumlah || dataWisata.length;
    let html = "";

    for (let i = 0; i < total; i++) {
        const item = dataWisata[i];
        html += `
            <div class="card" onmouseover="sorotKartu(this, true)" onmouseout="sorotKartu(this, false)">
                <img src="${item.gambar}" alt="${item.nama}" title="${item.nama}" class="card-img">
                <div class="card-body">
                    <div class="card-top">
                        <span class="eyebrow">${item.lokasi}</span>
                        <span class="card-num">${item.kode}</span>
                    </div>
                    <h3>${item.nama}</h3>
                    <p>${item.deskripsi}</p>
                    <div class="card-meta">
                        <span>Tarif Paket Wisata / Orang</span>
                        <div class="price-dual">
                            ${formatRupiah(item.hargaTiket)}
                            <span class="price-usd">/ ${konversiKeUSD(item.hargaTiket)}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    wadah.innerHTML = html;
}

// Function menampilkan kartu Hotel & Tabel Ringkasan Hotel (Pertemuan VII & XVII)
function renderHotel(idWadah, idTabelBody) {
    const wadah = document.getElementById(idWadah);
    const tabelBody = document.getElementById(idTabelBody);

    let htmlKartu = "";
    let htmlTabel = "";

    for (let i = 0; i < dataHotel.length; i++) {
        const h = dataHotel[i];
        const daftarFasilitas = h.fasilitas.join(", ");

        htmlKartu += `
            <div class="card" onmouseover="sorotKartu(this, true)" onmouseout="sorotKartu(this, false)">
                <img src="${h.gambar}" alt="${h.nama}" title="${h.nama}" class="card-img">
                <div class="card-body">
                    <div class="card-top">
                        <span class="eyebrow">${h.bintang}</span>
                        <span class="card-num">${h.kode}</span>
                    </div>
                    <h3>${h.nama}</h3>
                    <p><strong>Alamat:</strong> ${h.alamat}</p>
                    <div class="card-meta">
                        <strong>Fasilitas:</strong> ${daftarFasilitas}<br>
                        <strong>Kontak:</strong> ${h.telepon}
                        <div class="price-dual">
                            ${formatRupiah(h.hargaPerMalam)} / mlm
                            <span class="price-usd">(${konversiKeUSD(h.hargaPerMalam)})</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        htmlTabel += `
            <tr>
                <td>${i + 1}</td>
                <td><strong>${h.nama}</strong><br><small>${h.bintang}</small></td>
                <td>${h.alamat}</td>
                <td>${daftarFasilitas}</td>
                <td><strong>${formatRupiah(h.hargaPerMalam)}</strong><br><span class="price-usd">${konversiKeUSD(h.hargaPerMalam)}</span></td>
            </tr>
        `;
    }

    if (wadah) wadah.innerHTML = htmlKartu;
    if (tabelBody) tabelBody.innerHTML = htmlTabel;
}

// EVENT onload: Menjalankan fungsi sesuai halaman yang sedang dibuka (Switch-Case)
function jalankanHalaman(halaman) {
    switch (halaman) {
        case "beranda":
            renderBudaya("previewBudaya", 3);
            renderWisata("previewWisata", 3);
            break;
        case "kebudayaan":
            renderBudaya("daftarBudaya");
            break;
        case "wisata":
            renderWisata("daftarWisata");
            break;
        case "hotel":
            renderHotel("daftarHotel", "tabelHotelBody");
            break;
        default:
            break;
    }
}
