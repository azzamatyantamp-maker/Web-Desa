/* ==================================================
   WEBSITE PROFIL KELURAHAN - PROFESSIONAL EDITION
================================================== */

document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    initAOS();
    initNavbar();
    initCounter();
    initUMKMSearch();
    initGallery();
    initChart();
    initFeedbackSystem();
    initDigitalClock();
});

/* ==================================================
   LOADER
================================================== */

function initLoader() {

    const loader = document.getElementById("loader");

    if (!loader) return;

    window.addEventListener("load", () => {

        loader.style.transition = "opacity .6s ease";
        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 600);

    });

}

/* ==================================================
   AOS
================================================== */

function initAOS() {

    if (typeof AOS !== "undefined") {

        AOS.init({
            duration: 800,
            once: true,
            offset: 80
        });

    }

}

/* ==================================================
   NAVBAR SCROLL EFFECT
================================================== */

function initNavbar() {

    const navbar =
    document.querySelector(".custom-navbar");

    if (!navbar) return;

    const updateNavbar = () => {

        navbar.classList.toggle(
            "navbar-scrolled",
            window.scrollY > 50
        );

    };

    updateNavbar();

    window.addEventListener(
        "scroll",
        updateNavbar
    );

}

/* ==================================================
   COUNTER ANIMATION
================================================== */

function initCounter() {

    const counters =
    document.querySelectorAll(".counter");

    if (!counters.length) return;

    const observer =
    new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const element =
            entry.target;

            const target =
            Number(
                element.dataset.target || 0
            );

            let current = 0;

            const step =
            Math.max(
                1,
                Math.ceil(target / 100)
            );

            const timer =
            setInterval(() => {

                current += step;

                if (current >= target) {

                    current = target;

                    clearInterval(timer);

                }

                element.textContent =
                current.toLocaleString("id-ID");

            }, 20);

            observer.unobserve(element);

        });

    });

    counters.forEach(counter => {

        observer.observe(counter);

    });

}

/* ==================================================
   SEARCH UMKM
================================================== */

function initUMKMSearch() {

    const search =
    document.getElementById(
        "searchUMKM"
    );

    if (!search) return;

    search.addEventListener(
        "input",

        function () {

            const keyword =
            this.value
            .toLowerCase()
            .trim();

            document
            .querySelectorAll(".umkm-item")
            .forEach(item => {

                const visible =
                item.textContent
                .toLowerCase()
                .includes(keyword);

                item.style.display =
                visible ? "" : "none";

            });

        }

    );

}

/* ==================================================
   GALERI LIGHTBOX
================================================== */

function initGallery() {

    const lightbox =
    document.getElementById("lightbox");

    const lightboxImg =
    document.getElementById("lightbox-img");

    if (!lightbox || !lightboxImg)
    return;

    document
    .querySelectorAll(".galeri-img")
    .forEach(img => {

        img.addEventListener(
            "click",

            () => {

                lightbox.style.display =
                "flex";

                lightboxImg.src =
                img.src;

                lightboxImg.alt =
                img.alt || "Galeri";

                document.body.style.overflow =
                "hidden";

            }

        );

    });

    lightbox.addEventListener(
        "click",

        () => {

            lightbox.style.display =
            "none";

            document.body.style.overflow =
            "";

        }

    );

}

/* ==================================================
   CHART.JS
================================================== */

function initChart() {

    const canvas =
    document.getElementById("myChart");

    if (
        !canvas ||
        typeof Chart === "undefined"
    ) return;

    new Chart(canvas, {

        type: "bar",

        data: {

            labels: [
                "Pelajar",
                "Petani",
                "Pedagang",
                "PNS"
            ],

            datasets: [{

                label: "Jumlah Penduduk",

                data: [
                    500,
                    1200,
                    700,
                    300
                ],

                borderRadius: 8

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    display: true

                }

            }

        }

    });

}

/* ==================================================
   FEEDBACK SYSTEM
================================================== */

function initFeedbackSystem() {

    generateNomorLaporan();
    generateTanggal();
    previewFoto();
    statusProgress();
    feedbackValidation();

}

function generateNomorLaporan() {

    const input =
    document.getElementById(
        "nomorLaporan"
    );

    if (!input) return;

    const date =
    new Date();

    const kode =

        date.getFullYear() +

        String(
            date.getMonth() + 1
        ).padStart(2, "0") +

        String(
            date.getDate()
        ).padStart(2, "0");

    input.value =
    `FB-${kode}-${Math.floor(Math.random() * 9000 + 1000)}`;

}

function generateTanggal() {

    const tanggal =
    document.getElementById(
        "tanggal"
    );

    if (!tanggal) return;

    const now =
    new Date();

    now.setMinutes(
        now.getMinutes() -
        now.getTimezoneOffset()
    );

    tanggal.value =
    now.toISOString().slice(0, 16);

}

function statusProgress() {

    const status =
    document.getElementById("status");

    const progress =
    document.getElementById(
        "progressBar"
    );

    if (!status || !progress)
    return;

    const levels = {

        "Baru": 25,
        "Diproses": 70,
        "Selesai": 100

    };

    status.addEventListener(
        "change",

        () => {

            const value =
            levels[status.value] || 0;

            progress.style.width =
            value + "%";

            progress.textContent =
            value + "%";

            progress.setAttribute(
                "aria-valuenow",
                value
            );

        }

    );

}

function previewFoto() {

    const upload =
    document.getElementById(
        "uploadFoto"
    );

    const preview =
    document.getElementById(
        "previewFoto"
    );

    if (!upload || !preview)
    return;

    upload.addEventListener(
        "change",

        () => {

            const file =
            upload.files[0];

            if (!file) return;

            if (
                !file.type.startsWith(
                    "image/"
                )
            ) {

                alert(
                    "File harus berupa gambar."
                );

                upload.value = "";

                return;

            }

            preview.src =
            URL.createObjectURL(file);

            preview.style.display =
            "block";

        }

    );

}

function feedbackValidation() {

    const form =
    document.getElementById(
        "feedbackForm"
    );

    if (!form) return;

    form.addEventListener(
        "submit",

        (e) => {

            const nama =
            document.getElementById("nama")?.value.trim();

            const judul =
            document.getElementById("judul")?.value.trim();

            const isi =
            document.getElementById("isi")?.value.trim();

            if (
                !nama ||
                !judul ||
                !isi
            ) {

                e.preventDefault();

                if (
                    typeof Swal !==
                    "undefined"
                ) {

                    Swal.fire({

                        icon: "warning",

                        title:
                        "Data belum lengkap",

                        text:
                        "Mohon lengkapi seluruh form."

                    });

                } else {

                    alert(
                        "Mohon lengkapi seluruh form."
                    );

                }

            }

        }

    );

}

/* ==================================================
   JAM DIGITAL
================================================== */

function initDigitalClock() {

    const jam =
    document.getElementById(
        "jamDigital"
    );

    if (!jam) return;

    const update = () => {

        jam.textContent =
        new Date().toLocaleString(
            "id-ID",
            {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            }
        );

    };

    update();

    setInterval(update, 1000);

}

/* ==================================================
   CONSOLE MESSAGE
================================================== */

console.log(
    "%cWebsite System Ready",
    "color:#16a34a;font-size:14px;font-weight:bold;"
);