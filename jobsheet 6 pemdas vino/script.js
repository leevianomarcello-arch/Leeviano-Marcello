// Tombol Kenali Saya
const tombol = document.getElementById("tombol");

tombol.onclick = function () {
    alert("Hallo, saya adalah Levi yang baik hati, tidak sombong, sigma boy, mewing boy, coding boy, calon programmer masa depan, raja HTML, penguasa CSS, penakluk JavaScript, anak RPL penuh potensi, rendah hati tetapi berprestasi, tidak banyak gaya tetapi banyak karya, aura positif 1000%, skibidi coding master, gigachad berotak algoritma, dan pemilik masa depan cerah..");
};

// Tombol Dark Mode
const mode = document.getElementById("mode");

mode.onclick = function () {
    document.body.classList.toggle("dark");
};