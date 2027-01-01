// =========================
// RSVP
// =========================

// TEMPEL URL Web App dari Apps Script di antara tanda kutip
const RSVP_URL = "https://script.google.com/macros/s/AKfycbyT6jCZ8sR4fkiPoELRKNRHNFKLZ7r5_qsYuDolPMNUd-WU7AuO6urUzZB0XZgu4No3/exec";

const rsvpForm = document.getElementById("rsvpForm");
const rsvpStatus = document.getElementById("rsvpStatus");
const rsvpSubmit = document.getElementById("rsvpSubmit");
const rsvpCount = document.getElementById("rsvpCount");

// isi nama otomatis dari link ?to=
const rsvpGuest = new URLSearchParams(window.location.search).get("to");
if (rsvpGuest) {
    document.getElementById("rsvpName").value = rsvpGuest.slice(0, 80);
}

// sembunyikan jumlah orang kalau tidak hadir
function updateCount() {
    const absent = rsvpForm.elements.kehadiran.value === "Tidak Hadir";
    document.getElementById("rsvpCountGroup").classList.toggle("hidden", absent);
    rsvpCount.disabled = absent;
}

rsvpForm.addEventListener("change", updateCount);

function showStatus(message, isError) {
    rsvpStatus.textContent = message;
    rsvpStatus.classList.toggle("error", isError);
}

rsvpForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!RSVP_URL) {
        showStatus("Penyimpanan belum disambungkan (RSVP_URL masih kosong).", true);
        return;
    }

    const data = new URLSearchParams(new FormData(rsvpForm));

    if (!data.get("nama").trim()) {
        showStatus("Mohon isi nama Anda.", true);
        return;
    }

    rsvpSubmit.disabled = true;
    rsvpSubmit.textContent = "Mengirim...";
    showStatus("", false);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);

    try {
        const response = await fetch(RSVP_URL, {
            method: "POST",
            body: data,
            signal: controller.signal
        });
        const result = await response.json();

        if (!result.ok) {
            throw new Error(result.error);
        }

        rsvpForm.reset();
        updateCount();
        showStatus("Jazakumullahu khairan, konfirmasi Anda sudah kami terima.", false);

    } catch (error) {
        console.log("RSVP gagal:", error);
        showStatus("Konfirmasi belum dapat dipastikan terkirim. Periksa internet, lalu coba lagi.", true);
    }

    clearTimeout(timer);
    rsvpSubmit.disabled = false;
    rsvpSubmit.textContent = "Kirim Konfirmasi";
});
