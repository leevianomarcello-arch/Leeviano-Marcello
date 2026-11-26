
// ======================================
// 1. FUNGSI EVALUASI NILAI
// ======================================

function evaluasiSkor(nama, skor) {

    const batasMinimal = 75;
    let status = "";

    // Menentukan kelulusan
    if (skor >= batasMinimal) {
        status = "Selamat " + nama + ", Anda dinyatakan LULUS!";
    } else {
        status = "Maaf " + nama + ", Anda BELUM LULUS dan perlu remedial.";
    }

    // Menentukan Grade
    let grade = "";

    if (skor >= 90) {
        grade = "Grade: A - Istimewa";
    } else if (skor >= 80) {
        grade = "Grade: B - Baik";
    } else if (skor >= 75) {
        grade = "Grade: C - Cukup";
    } else {
        grade = "Grade: D - Kurang";
    }

    // Menggabungkan status dan grade
    return status + "\n" + grade;
}


// ======================================
// 2. KALKULATOR NILAI
// ======================================

const tombolProses = document.getElementById("btn-proses");
const elemenHasil = document.getElementById("box-hasil");

tombolProses.onclick = function () {

    // Mengambil data dari input
    let namaSiswa = document.getElementById("input-nama").value.trim();
    let nilaiSiswa = document.getElementById("input-nilai").value;

    // Validasi input kosong
    if (namaSiswa === "" || nilaiSiswa === "") {

        elemenHasil.textContent =
            "Mohon isi nama dan nilai terlebih dahulu!";

        elemenHasil.style.color = "#dc2626";
        elemenHasil.style.borderLeftColor = "#dc2626";

        return;
    }

    // Mengubah String menjadi Number
    let nilaiAngka = Number(nilaiSiswa);

    // Validasi nilai
    if (isNaN(nilaiAngka) || nilaiAngka < 0 || nilaiAngka > 100) {

        elemenHasil.textContent =
            "Nilai harus berada antara 0 sampai 100!";

        elemenHasil.style.color = "#dc2626";
        elemenHasil.style.borderLeftColor = "#dc2626";

        return;
    }

    // Memanggil fungsi evaluasi
    let hasilKesimpulan =
        evaluasiSkor(namaSiswa, nilaiAngka);

    // Menampilkan hasil
    elemenHasil.textContent = hasilKesimpulan;

    // Mengubah warna hasil
    if (nilaiAngka >= 75) {

        elemenHasil.style.color = "#15803d";
        elemenHasil.style.borderLeftColor = "#15803d";

    } else {

        elemenHasil.style.color = "#b91c1c";
        elemenHasil.style.borderLeftColor = "#b91c1c";

    }
};


// ======================================
// 3. LOOPING GENERATOR
// ======================================

const tombolLoop = document.getElementById("btn-loop");
const elemenLoop = document.getElementById("box-loop");

tombolLoop.onclick = function () {

    let penampungTeks = "";

    // Perulangan angka 1 sampai 5
    for (let i = 1; i <= 5; i++) {

        penampungTeks +=
            "Mencetak Baris Angka ke-" + i + "\n";

    }

    // Menampilkan hasil perulangan
    elemenLoop.textContent = penampungTeks;

    elemenLoop.style.fontStyle = "normal";
};


// ======================================
// 4. DARK MODE
// ======================================

const tombolTema = document.getElementById("btn-toggle");

tombolTema.onclick = function () {

    // Mengaktifkan atau menonaktifkan Dark Mode
    document.body.classList.toggle("dark-theme");

    // Mengecek kondisi tema
    if (document.body.classList.contains("dark-theme")) {

        tombolTema.textContent = "Mode Terang";

        tombolTema.style.backgroundColor = "#2e8bfe";

    } else {

        tombolTema.textContent = "Mode Gelap";

        tombolTema.style.backgroundColor = "#334155";

    }
};
