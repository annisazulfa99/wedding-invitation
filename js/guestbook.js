// Daftar konfirmasi. Memakai RSVP_URL dari rsvp.js
(function () {
    const box = document.getElementById("guestbook");
    const list = document.getElementById("guestList");
    const status = document.getElementById("guestStatus");
    const more = document.getElementById("guestMore");
    let offset = 0;
    let request = 0;

    box.classList.remove("reveal");

    function add(tag, text, className, parent) {
        const element = document.createElement(tag);
        element.textContent = text; // teks tamu tidak pernah dibaca sebagai HTML
        element.className = className;
        parent.appendChild(element);
        return element;
    }

    async function load(reset) {
        if (!RSVP_URL) {
            status.textContent = "Daftar ucapan belum disambungkan.";
            return;
        }
        const current = ++request;
        if (reset) offset = 0;
        more.disabled = true;

        try {
            const response = await fetch(RSVP_URL + "?action=list&offset=" + offset + "&t=" + Date.now());
            const data = await response.json();
            if (current !== request) return;
            if (!data.ok || !Array.isArray(data.items)) throw new Error("Apps Script belum diperbarui");

            if (reset) list.textContent = "";
            data.items.forEach(function (item) {
                const row = add("li", "", "", list);
                add("strong", item.nama, "", row);
                add("span", item.kehadiran, item.kehadiran === "Hadir" ? "badge" : "badge absent", row);
                if (item.ucapan) add("p", item.ucapan, "", row);
            });

            offset += data.items.length;
            status.textContent = data.total
                ? data.total + " konfirmasi"
                : "Belum ada konfirmasi. Jadilah yang pertama mengirim doa untuk kami.";
            more.classList.toggle("hidden", offset >= data.total);

        } catch (error) {
            console.log("Daftar gagal dimuat:", error);
            status.textContent = "Daftar ucapan belum dapat dimuat. Silakan coba lagi nanti.";
        }
        more.disabled = false;
    }

    more.addEventListener("click", () => load(false));

    // muat ulang setelah RSVP berhasil terkirim
    new MutationObserver(function () {
        const sent = document.getElementById("rsvpStatus");
        if (sent.textContent.startsWith("Jazakumullahu")) load(true);
    }).observe(document.getElementById("rsvpStatus"), { childList: true });

    document.getElementById("openInvitation").addEventListener("click", () => load(true));
})();
