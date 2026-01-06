// Fungsi 1: Mengarahkan langsung ke WhatsApp dengan nomor kamu
function sapaPengunjung() {
    // Nomor WA sudah disesuaikan (tanpa tanda + atau spasi)
    const nomorWA = "6285858171951"; 
    
    // Mengambil nama dari elemen HTML (ID: nama-mhs) agar pesan otomatis terasa personal
    const namaMhs = document.getElementById('nama-mhs').innerText;
    
    // Menyusun pesan otomatis yang akan muncul di kolom chat WA
    const pesan = encodeURIComponent(`Halo ${namaMhs}, saya telah melihat website biodata kamu dan ingin menyapa!`);

    // Membuka link WhatsApp di tab baru
    window.open(`https://wa.me/${nomorWA}?text=${pesan}`, "_blank");
}

// Fungsi 2: Mengubah Tema Warna (Dark/Light Mode)
function ubahTema() {
    const body = document.body;
    
    // Menambah atau menghapus class 'dark-mode' pada elemen body
    body.classList.toggle("dark-mode");

    // Mengubah teks pada tombol agar interaktif saat mode berubah
    const btn = document.querySelector('.btn-outline');
    if (body.classList.contains("dark-mode")) {
        btn.innerText = " Mode Terang";
    } else {
        btn.innerText = " Mode Gelap";
    }
}