
// =========================
// ELEMENT HTML
// =========================

const openButton = document.getElementById("openInvitation");
const cover = document.getElementById("cover");
const mainInvitation = document.getElementById("mainInvitation");

const musicButton = document.getElementById("musicButton");
const weddingMusic = document.getElementById("weddingMusic");

weddingMusic.addEventListener("error", function () {
    console.log("Audio error:", weddingMusic.error);
});

weddingMusic.addEventListener("canplay", function () {
    console.log("Audio siap diputar!");
});

let isPlaying = false;


// =========================
// OPEN INVITATION
// =========================

openButton.addEventListener("click", function () {

    cover.classList.add("hidden");
    mainInvitation.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Putar suara burung
    weddingMusic.play()
        .then(() => {
            isPlaying = true;
            musicButton.textContent = "♫ Hentikan Suara";
        })
        .catch((error) => {
            console.log("Audio gagal diputar:", error);
        });

});


// =========================
// MUSIC CONTROL
// =========================

musicButton.addEventListener("click", function () {

    if (isPlaying) {

        weddingMusic.pause();
        musicButton.textContent = "♫ Putar Suara";
        isPlaying = false;

    } else {

        weddingMusic.play()
            .then(() => {
                musicButton.textContent = "♫ Hentikan Suara";
                isPlaying = true;
            })
            .catch((error) => {
                console.log("Audio gagal diputar:", error);
            });

    }

});


// =========================
// COUNTDOWN PERNIKAHAN
// =========================

// 7 Januari 2027, pukul 11.00 WIB

const weddingDate = new Date(
    "2027-01-07T11:00:00+07:00"
).getTime();


function updateCountdown() {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    const countdown = document.getElementById("countdown");

    if (distance <= 0) {

        countdown.innerHTML =
            "<p>Hari bahagia Devi & Dodik telah tiba! ♡</p>";

        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}


// Jalankan countdown
updateCountdown();

setInterval(updateCountdown, 1000);


// =========================
// NAMA TAMU DARI LINK (?to=Nama+Tamu)
// =========================

const guestName = new URLSearchParams(window.location.search).get("to");

if (guestName) {
    document.querySelector(".guest-box strong").textContent = guestName;
}


// =========================
// ANIMASI MUNCUL SAAT DIGULIR
// =========================

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll(".section > *").forEach(function (element) {
        // ornamen yang sudah punya animasi sendiri dilewati
        if (!element.matches(".ampersand, .bird-decoration")) {
            element.classList.add("reveal");
            observer.observe(element);
        }
    });

}


// =========================
// KELOPAK BERJATUHAN
// =========================

for (let i = 0; i < 14; i++) {
    const petal = document.createElement("span");
    const side = Math.random() * 14;

    petal.className = "petal";
    petal.style.left = (i % 2 ? side : 82 + side) + "%";
    petal.style.animationDuration = 8 + Math.random() * 8 + "s";
    petal.style.animationDelay = -Math.random() * 14 + "s";

    document.body.appendChild(petal);
}
