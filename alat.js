function bukaModal(nama, deskripsi) {
    document.getElementById("modalTitle").innerText = nama;
    document.getElementById("modalText").innerText = deskripsi;
    document.getElementById("modalDeskripsi").style.display = "block";
}

function tutupModal() {
    document.getElementById("modalDeskripsi").style.display = "none";
}

function tutupModalLuar(event) {
    const modal = document.getElementById("modalDeskripsi");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

function beliProduk(nama, harga, gambar, material, ukuran) {
    localStorage.setItem("produkTerpilih", nama);
    localStorage.setItem("hargaTerpilih", harga);
    localStorage.setItem("gambarProduk", gambar);
    localStorage.setItem("materialTerpilih", material);
    localStorage.setItem("ukuranTerpilih", ukuran);
    window.location.href = "Alat2.html";
}

document.addEventListener("DOMContentLoaded", function () {
    const produkElem = document.getElementById("produk");
    const hargaElem = document.getElementById("harga");
    const gambarElem = document.getElementById("gambar-produk");
    const materialElem = document.getElementById("material");
    const ukuranElem = document.getElementById("ukuran");
    
    if (produkElem) {
        produkElem.innerText = localStorage.getItem("produkTerpilih") || "-";
    }

    if (materialElem) {
        materialElem.innerText = localStorage.getItem("materialTerpilih") || "-";
    }

    if (ukuranElem) {
        ukuranElem.innerText = localStorage.getItem("ukuranTerpilih") || "-";
    }

    if (hargaElem) {
        const h = localStorage.getItem("hargaTerpilih") || 0;
        hargaElem.innerText = Number(h).toLocaleString("id-ID");
    }

    if (gambarElem) {
        const savedImg = localStorage.getItem("gambarProduk");
        gambarElem.src = savedImg ? savedImg : "";
    }
});

function prosesPembayaran() {
    const nama = document.getElementById("nama").value;
    const metode = document.getElementById("metode").value;

    if (!nama || !metode) {
        alert("Mohon lengkapi Nama dan Metode Pembayaran!");
        return;
    }
    
    alert(
        "PEMBAYARAN BERHASIL!\n\n" +
        "Nama: " + nama + "\n" +
        "Produk: " + localStorage.getItem("produkTerpilih") + "\n" +
        "Material: " + localStorage.getItem("materialTerpilih") + "\n" +
        "Ukuran: " + localStorage.getItem("ukuranTerpilih") + "\n" +
        "Metode: " + metode + "\n\n" +
        "Barang akan segera dikirim. Terima kasih!"
    );

    localStorage.clear();
    window.location.href = "index.html";
}
