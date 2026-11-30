
/* Mengambil data tugas dari Local Storage */
let tugas = JSON.parse(localStorage.getItem("tugas")) || [];

/* Fungsi menyimpan tugas */
function simpanTugas() {
    localStorage.setItem("tugas", JSON.stringify(tugas));
}

/* Fungsi menambahkan tugas */
function tambahTugas() {
    const input = document.getElementById("inputTugas");
    const nama = input.value.trim();

    // Validasi input kosong
    if (nama === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }

    // Membuat data tugas baru
    const tugasBaru = {
        id: Date.now(),
        nama: nama,
        selesai: false
    };

    tugas.push(tugasBaru);

    simpanTugas();
    tampilkanTugas();

    // Mengosongkan input
    input.value = "";
}

/* Fungsi menampilkan daftar tugas */
function tampilkanTugas() {
    const daftar = document.getElementById("daftarTugas");
    const pesanKosong = document.getElementById("pesanKosong");

    daftar.innerHTML = "";

    // Menampilkan pesan jika belum ada tugas
    if (tugas.length === 0) {
        pesanKosong.style.display = "block";
    } else {
        pesanKosong.style.display = "none";
    }

    tugas.forEach(function(item) {
        const li = document.createElement("li");

        // Checkbox status tugas
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = item.selesai;

        checkbox.onchange = function() {
            ubahStatus(item.id);
        };

        // Nama tugas
        const teks = document.createElement("span");
        teks.textContent = item.nama;

        if (item.selesai) {
            teks.classList.add("selesai");
        }

        // Tombol hapus
        const tombolHapus = document.createElement("button");
        tombolHapus.textContent = "Hapus";
        tombolHapus.classList.add("btn-hapus");

        tombolHapus.onclick = function() {
            hapusTugas(item.id);
        };

        li.appendChild(checkbox);
        li.appendChild(teks);
        li.appendChild(tombolHapus);

        daftar.appendChild(li);
    });
}

/* Fungsi mengubah status tugas */
function ubahStatus(id) {
    tugas = tugas.map(function(item) {
        if (item.id === id) {
            return {
                ...item,
                selesai: !item.selesai
            };
        }

        return item;
    });

    simpanTugas();
    tampilkanTugas();
}

/* Fungsi menghapus tugas */
function hapusTugas(id) {
    const konfirmasi = confirm("Apakah kamu yakin ingin menghapus tugas ini?");

    if (!konfirmasi) {
        return;
    }

    tugas = tugas.filter(function(item) {
        return item.id !== id;
    });

    simpanTugas();
    tampilkanTugas();
}

/* Menampilkan data ketika halaman dibuka */
tampilkanTugas();
