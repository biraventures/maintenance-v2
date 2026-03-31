// 👉 SET YOUR TARGET DATE HERE
const targetDate = new Date("2026-04-06T23:59:59").getTime();

// Smooth animation update for numbers
function setValue(id, value) {
    const el = document.getElementById(id);

    if (!el) return;

    if (el.innerText !== value) {
        el.style.transform = "scale(1.25)";
        el.innerText = value;

        setTimeout(() => {
            el.style.transform = "scale(1)";
        }, 150);
    }
}

// Timer logic
function updateTimer() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    // When timer ends
    if (diff <= 0) {
        const container = document.querySelector(".container");

        if (container) {
            container.innerHTML = `
        <h1>✅ We’re Back!</h1>
        <p>The system is live again. Redirecting...</p>
      `;
        }

        // 👉 OPTIONAL REDIRECT (uncomment if needed)
        // setTimeout(() => {
        //   window.location.href = "https://your-main-domain.com";
        // }, 3000);

        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    setValue("days", String(days).padStart(2, "0"));
    setValue("hours", String(hours).padStart(2, "0"));
    setValue("minutes", String(minutes).padStart(2, "0"));
    setValue("seconds", String(seconds).padStart(2, "0"));
}

// Initialize page
function initPage() {
    // Dynamic year
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.innerText = new Date().getFullYear();
    }

    // Start timer
    updateTimer();
    setInterval(updateTimer, 1000);
}

// Run
initPage();