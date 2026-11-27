
// ==========================================
// MEISYA DENTAL - SCRIPT UTAMA
// Mengambil materi dari database Supabase
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // --------------------------------------
    // 1. MENGHUBUNGKAN ELEMEN HTML
    // --------------------------------------

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    const materialGrid = document.getElementById("materialGrid");
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const resetSearch = document.getElementById("resetSearch");
    const searchInfo = document.getElementById("searchInfo");
    const noResults = document.getElementById("noResults");

    const materialModal = document.getElementById("materialModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");
    const closeModal = document.getElementById("closeModal");

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    const backToTop = document.getElementById("backToTop");

    // Menyimpan seluruh materi dari database
    let semuaMateri = [];


    // --------------------------------------
    // 2. MEMERIKSA KONEKSI SUPABASE
    // --------------------------------------

    if (!window.supabaseClient) {
        console.error("Supabase belum terhubung!");
        tampilkanPesan("Koneksi database belum tersedia.");
        return;
    }

    console.log("Meisya Dental berhasil terhubung ke Supabase!");


    // --------------------------------------
    // 3. MENGAMBIL DATA MATERI DARI SUPABASE
    // --------------------------------------

    async function ambilMateri() {

        materialGrid.innerHTML = "<p>Memuat materi...</p>";

        try {

            const { data, error } = await window.supabaseClient
                .from("materials")
                .select("id, title, category, description, content")
                .order("title", { ascending: true });

            if (error) {
                throw error;
            }

            semuaMateri = data || [];

            console.log("Materi berhasil dibaca:", semuaMateri);

            tampilkanMateri(semuaMateri);

        } catch (error) {

            console.error("Gagal mengambil materi:", error);

            materialGrid.innerHTML =
                "<p>Materi gagal dimuat. Periksa koneksi database.</p>";
        }
    }


    // --------------------------------------
    // 4. MENAMPILKAN MATERI KE WEBSITE
    // --------------------------------------

    function tampilkanMateri(data) {

        materialGrid.innerHTML = "";

        if (data.length === 0) {

            if (noResults) {
                noResults.style.display = "block";
            }

            return;
        }

        if (noResults) {
            noResults.style.display = "none";
        }

        data.forEach(function (materi) {

            const card = document.createElement("div");
            card.className = "material-card";

            const icon = document.createElement("div");
            icon.className = "material-icon";

            const kategori = (materi.category || "").toLowerCase();

            if (kategori.includes("penyakit")) {
                icon.textContent = "🦷";
            } else if (kategori.includes("anatomi")) {
                icon.textContent = "🧬";
            } else if (kategori.includes("perawatan")) {
                icon.textContent = "✨";
            } else {
                icon.textContent = "📚";
            }

            const heading = document.createElement("h3");
            heading.textContent = materi.title || "Materi Gigi";

            const category = document.createElement("p");
            category.className = "material-category";
            category.textContent = materi.category || "";

            const description = document.createElement("p");
            description.textContent = materi.description || "";

            const button = document.createElement("button");
            button.className = "detail-button";
            button.textContent = "Baca Selengkapnya";

            button.addEventListener("click", function () {
                bukaDetailMateri(materi);
            });

            card.appendChild(icon);
            card.appendChild(heading);
            card.appendChild(category);
            card.appendChild(description);
            card.appendChild(button);

            materialGrid.appendChild(card);

        });

    }


    // --------------------------------------
    // 5. MEMBUKA DETAIL MATERI
    // --------------------------------------

    function bukaDetailMateri(materi) {

        modalTitle.textContent = materi.title || "Detail Materi";

        modalBody.innerHTML = "";

        const isi = materi.content || "Belum ada isi materi.";

        const paragraf = isi.split(/\n+/);

        paragraf.forEach(function (teks) {

            if (teks.trim() !== "") {

                const p = document.createElement("p");
                p.textContent = teks;
                modalBody.appendChild(p);

            }

        });

        materialModal.classList.add("active");
        materialModal.style.display = "flex";

    }


    // --------------------------------------
    // 6. MENUTUP DETAIL MATERI
    // --------------------------------------

    function tutupModal() {

        materialModal.classList.remove("active");
        materialModal.style.display = "none";

    }

    if (closeModal) {
        closeModal.addEventListener("click", tutupModal);
    }

    if (materialModal) {

        materialModal.addEventListener("click", function (event) {

            if (event.target === materialModal) {
                tutupModal();
            }

        });

    }

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            tutupModal();
        }

    });


    // --------------------------------------
    // 7. FITUR PENCARIAN MATERI
    // --------------------------------------

    function cariMateri() {

        const kataKunci = searchInput.value.toLowerCase().trim();

        const hasil = semuaMateri.filter(function (materi) {

            return (
                (materi.title || "").toLowerCase().includes(kataKunci) ||
                (materi.category || "").toLowerCase().includes(kataKunci) ||
                (materi.description || "").toLowerCase().includes(kataKunci)
            );

        });

        tampilkanMateri(hasil);

        if (searchInfo) {
            searchInfo.textContent =
                "Ditemukan " + hasil.length + " materi.";
        }

    }

    if (searchButton) {
        searchButton.addEventListener("click", cariMateri);
    }

    if (searchInput) {

        searchInput.addEventListener("input", cariMateri);

        searchInput.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {
                cariMateri();
            }

        });

    }

    if (resetSearch) {

        resetSearch.addEventListener("click", function () {

            searchInput.value = "";

            if (searchInfo) {
                searchInfo.textContent = "";
            }

            tampilkanMateri(semuaMateri);

        });

    }


    // --------------------------------------
    // 8. MENU NAVIGASI MOBILE
    // --------------------------------------

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("active");
        });

        navMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                navMenu.classList.remove("active");
            });

        });

    }


    // --------------------------------------
    // 9. FORMULIR KONTAK
    // --------------------------------------

    if (contactForm) {

        contactForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const nama = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const pesan = document.getElementById("message").value.trim();

            if (!nama || !email || !pesan) {

                formStatus.textContent = "Mohon lengkapi semua kolom.";
                return;

            }

            formStatus.textContent = "Mengirim pesan...";

            try {

                const { error } = await window.supabaseClient
                    .from("pesan_kontak")
                    .insert([
                        {
                            nama: nama,
                            email: email,
                            pesan: pesan
                        }
                    ]);

                if (error) {
                    throw error;
                }

                formStatus.textContent =
                    "Pesan berhasil dikirim. Terima kasih!";

                contactForm.reset();

                console.log("Pesan kontak berhasil disimpan.");

            } catch (error) {

                console.error("Gagal mengirim pesan:", error);

                formStatus.textContent =
                    "Pesan gagal dikirim. Silakan coba lagi.";

            }

        });

    }


    // --------------------------------------
    // 10. TOMBOL KEMBALI KE ATAS
    // --------------------------------------

    window.addEventListener("scroll", function () {

        if (!backToTop) return;

        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }

    });

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // --------------------------------------
    // 11. PESAN STATUS
    // --------------------------------------

    function tampilkanPesan(pesan) {

        console.log(pesan);

    }


    // --------------------------------------
    // 12. JALANKAN WEBSITE
    // --------------------------------------

    ambilMateri();

});
