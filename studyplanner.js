let jadwal = JSON.parse(localStorage.getItem("jadwalBelajar")) || [];
let tugas = JSON.parse(localStorage.getItem("daftarTugas")) || [];

function tampilkanJadwal() {
    const daftar = document.getElementById("daftarJadwal");
    daftar.innerHTML = "";

    if(jadwal.length === 0) {
        daftar.innerHTML = '<p class="empty">Belum ada jadwal belajar.</p>'
    }

    jadwal.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "schedule-item";

        const info = document.createElement("div");
        const nama = document.createElement("p");
        nama.textContent = item.mapel;

        const detail = document.createElement("small");
        detail.textContent = item.hari + " • " + item.jam;

        info.append(nama, detail);

        const hapus = document.createElement("button");
        hapus.textContent = "Hapus";
        hapus.className = "delete";

        hapus.onclick = () => {
            jadwal.splice(index, 1);
            simpanData();
        };

        div.append(info, hapus);
        daftar.appendChild(div);
    });
}

document.getElementById("formJadwal").addEventListener("submit", function(e) {
    e.preventDefault();

    const mapel = document.getElementById("mataPelajaran").value;
    const hari = document.getElementById("hari").value;
    const jam = document.getElementById("jam").value;

    jadwal.push({
        mapel: mapel,
        hari: hari,
        jam: jam
    });

    this.reset();
    simpanData();
});

function tampilkanTugas() {
    const daftar = document.getElementById("daftarTugas");
    daftar.innerHTML = "";

    if (tugas.length === 0) {
        daftar.innerHTML = '<p class="empty">Belum ada tugas.</p>';
    }

    tugas.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "task-item";

        if (item.selesai) {
            div.classList.add("completed");
        }

        const info = document.createElement("div");

        const nama = document.createElement("p");
        nama.textContent = item.nama;

        const tanggal = document.createElement("small");
        tanggal.textContent = "Batas pengumpulan: " + item.tanggal;

        info.append(nama, tanggal);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const selesai = document.createElement("button");
        selesai.textContent = item.selesai ? "Batal" : "Selesai";

        selesai.onclick = () => {
            tugas[index].selesai = !tugas[index].selesai;
            simpanData();
        };

        const hapus = document.createElement("button");
        hapus.textContent = "Hapus";
        hapus.className = "delete";

        hapus.onclick = () => {
            tugas.splice(index, 1);
            simpanData();
        };

        actions.append(selesai, hapus);
        div.append(info, actions);

        daftar.appendChild(div);
    });

    hitungProgres();
}

document.getElementById("formTugas").addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("namaTugas").value;
    const tanggal = document.getElementById("tanggalTugas").value;

    tugas.push({
        nama: nama,
        tanggal: tanggal,
        selesai: false
    });

    this.reset();
    simpanData();
});

function hitungProgres() {
    const total = tugas.length;
    const selesai = tugas.filter(item => item.selesai).length;
    const belum = total - selesai;

    const persen = total === 0 ? 0 : Math.round((selesai / total) * 100);

    document.getElementById("totalTugas").textContent = total;
    document.getElementById("belumSelesai").textContent = belum;
    document.getElementById("sudahSelesai").textContent = selesai;

    document.getElementById("persenProgres").textContent= persen + "%";

    document.getElementById("lingkaranProgres").style.background =
`   conic-gradient(#e879a3 ${persen}%, #ffe3ed ${persen}%)`;
}

function simpanData() {
    localStorage.setItem("jadwalBelajar", JSON.stringify(jadwal));
    localStorage.setItem("daftarTugas", JSON.stringify(tugas));

    tampilkanJadwal();
    tampilkanTugas();
}

let tanggalkalender = new Date();

function tampilkanKalender() {
    const tahun = tanggalKalender.getFullYear();
    const bulan = tanggalKalender.getMonth();

    const namaBulan = tanggalKalender.toLocaleDateString("id-ID", {
        month: "long",
        year: "numeric"
    });

    document.getElementById("namaBulan").textContent = namaBulan;

    const kalender = document.getElementById("kalenderTanggal");
    kalender.innerHTML = "";

    const hari = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

    hari.forEach(nama => {
        const span = document.createElement("span");
        span.textContent = nama;
        span.className = "day-name";
        kalender.appendChild(span);
    });

    const hariPertama = new Date(tahun, bulan, 1).getDay();
    const jumlahHari = new Date(tahun, bulan + 1, 0).getDate();

    for (let i = 0; i < hariPertama; i++) {
        kalender.appendChild(document.createElement("span"));
    }

    for (let i = 1; i <= jumlahHari; i++) {
        const span = document.createElement("span");
        span.textContent = i;

        const sekarang = new Date();

        if (
            i === sekarang.getDate() &&
            bulan === sekarang.getMonth() &&
            tahun === sekarang.getFullYear()
        ) {
            span.classList.add("today");
        }

        kalender.appendChild(span);
    }
}

document.getElementById("bulanSebelumnya").onclick = () => {
    tanggalKalender.setMonth(tanggalKalender.getMonth() - 1);
    tampilkanKalender();
};

document.getElementById("bulanBerikutnya").onclick = () => {
    tanggalKalender.setMonth(tanggalKalender.getMonth() +1);
    tampilkanKalender();
};

const sekarang = new Date();

document.getElementById("tanggalHariIni").textContent =
sekarang.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});

simpanData();
tampilkanKalender();
