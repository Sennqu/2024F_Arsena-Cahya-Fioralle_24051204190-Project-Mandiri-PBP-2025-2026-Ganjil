document.querySelectorAll('.btnDetail').forEach(item => {
    item.addEventListener('click', (e) => {
        let parent = e.target.closest('.card');

        let gambar = parent.querySelector('.card-img-top').src;
        let harga = parent.querySelector('.harga').innerText;
        let judul = parent.querySelector('.card-text').innerText;
        let deskripsi = parent.querySelector('.deskripsi')
            ? parent.querySelector('.deskripsi').innerHTML
            : '<i>Tidak ada deskripsi untuk produk ini</i>';

        document.querySelector('.modalTitle').innerText = judul;
        document.querySelector('.modalDeskripsi').innerHTML = deskripsi;
        document.querySelector('.modalImage').innerHTML = `<img src="${gambar}" class="img-fluid rounded">`;
        document.querySelector('.modalHarga').innerText = harga;

        const btnBeli = document.querySelector('.btnBeli');
        btnBeli.dataset.title = judul;
        btnBeli.dataset.harga = harga;
        btnBeli.dataset.img = gambar;

        document.querySelector('.btnModal').click();
    });
});

document.querySelector('.btnBeli').addEventListener('click', (e) => {
    e.preventDefault();

    const btnBeli = e.target;
    const product = {
        nama: btnBeli.dataset.title,
        harga: btnBeli.dataset.harga,
        img: btnBeli.dataset.img,
        jumlah: 1
    };

    let keranjang = JSON.parse(localStorage.getItem('keranjang')) || [];

    const existingIndex = keranjang.findIndex(item => item.nama === product.nama);
    if (existingIndex >= 0) {
        keranjang[existingIndex].jumlah += 1;
    } else {
        keranjang.push(product);
    }

    localStorage.setItem('keranjang', JSON.stringify(keranjang));

    window.location.href = 'webkeranjang.html';
});

const btnSearch = document.getElementById('btnSearch');
if (btnSearch) {
    btnSearch.addEventListener('click', () => {
        const keyword = document.getElementById('searchInput').value.toLowerCase();
        const produk = document.querySelectorAll('.row .col');

        produk.forEach(card => {
            const text = card.innerText.toLowerCase();
            card.style.display = text.includes(keyword) ? '' : 'none';
        });
    });
}
