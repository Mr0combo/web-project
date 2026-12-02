var navlinks = document.getElementById("navLinks");

function openMenu() {
    navlinks.style.right = "0";
}

function closeMenu() {
    navlinks.style.right = "-250px";
}

let currentSlide = 0;
const slides = document.querySelectorAll(".slide-text");
const dots = document.querySelectorAll(".slider-dots .dot");
const sliderImg = document.getElementById("slider-img");
const sliderCounter = document.getElementById("slider-counter");
const sliderSection = document.querySelector(".service-slider");

const images = [
    "repair1.jpg",         // 01: Repair Management
    "airplane.jpg",        // 02: Consignment & Surplus
    "transportation.jpg",  // 03: Logistics
    "exchange.png",        // 04: Exchange
    "sales.avif",          // 05: Outright Sales
    "exchange.jpg"         // 06: Loan & Lease
];

const SLIDE_INTERVAL = 5000;
let autoSlideTimer;

function goToSlide(index) {
    if (!slides.length) return;

    slides[currentSlide].classList.remove("active");
    if (dots[currentSlide]) dots[currentSlide].classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;

    // Restart downward text slide animation
    void slides[currentSlide].offsetWidth;
    slides[currentSlide].classList.add("active");

    // Restart progress pill animation
    if (dots[currentSlide]) {
        void dots[currentSlide].offsetWidth;
        dots[currentSlide].classList.add("active");
    }

    if (sliderCounter) {
        const currentNum = String(currentSlide + 1).padStart(2, "0");
        const totalNum = String(slides.length).padStart(2, "0");
        sliderCounter.textContent = `${currentNum} / ${totalNum}`;
    }

    // Swap image and trigger upward slide-in animation
    if (sliderImg && images[currentSlide]) {
        sliderImg.classList.remove("slide-up-in");
        sliderImg.src = images[currentSlide];
        void sliderImg.offsetWidth;
        sliderImg.classList.add("slide-up-in");
    }

    resetAutoSlide();
}

function changeSlide(direction) {
    goToSlide(currentSlide + direction);
}

function startAutoSlide() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(() => {
        goToSlide(currentSlide + 1);
    }, SLIDE_INTERVAL);
}

function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    if (sliderSection && !sliderSection.matches(":hover")) {
        startAutoSlide();
    }
}

if (sliderSection) {
    sliderSection.addEventListener("mouseenter", () => clearInterval(autoSlideTimer));
    sliderSection.addEventListener("mouseleave", startAutoSlide);

    let touchStartX = 0;
    sliderSection.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    sliderSection.addEventListener("touchend", (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 45) {
            changeSlide(diff > 0 ? 1 : -1);
        }
    }, { passive: true });
}

startAutoSlide();

/* ================= CHAT POPUP WIDGET LOGIC ================= */
const chatToggleBtn = document.getElementById("chatToggleBtn");
const chatWidget = document.getElementById("chatWidget");
const chatCloseBtn = document.getElementById("chatCloseBtn");
const chatTimeBadge = document.getElementById("chatTimeBadge");
const chatLeadForm = document.getElementById("chatLeadForm");
const chatBody = document.getElementById("chatBody");
const chatMessageInput = document.getElementById("chatMessageInput");
const chatSendBtn = document.getElementById("chatSendBtn");

if (chatToggleBtn && chatWidget) {
    chatToggleBtn.addEventListener("click", () => {
        if (chatTimeBadge) {
            const now = new Date();
            chatTimeBadge.textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
        }
        chatWidget.classList.add("open");
        chatWidget.setAttribute("aria-hidden", "false");
    });
}

if (chatCloseBtn && chatWidget) {
    chatCloseBtn.addEventListener("click", () => {
        chatWidget.classList.remove("open");
        chatWidget.setAttribute("aria-hidden", "true");
    });
}

if (chatLeadForm && chatBody) {
    chatLeadForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("chatName").value.trim();
        chatLeadForm.style.display = "none";

        const reply = document.createElement("div");
        reply.className = "chat-bubble-bot";
        reply.textContent = `Thanks ${name}! Our aviation support team received your details and will reach out shortly.`;
        chatBody.appendChild(reply);
        chatBody.scrollTop = chatBody.scrollHeight;
    });
}

function sendChatMessage() {
    if (!chatMessageInput || !chatBody) return;
    const text = chatMessageInput.value.trim();
    if (!text) return;

    const userMsg = document.createElement("div");
    userMsg.className = "chat-bubble-user";
    userMsg.textContent = text;
    chatBody.appendChild(userMsg);

    chatMessageInput.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;
}

if (chatSendBtn) {
    chatSendBtn.addEventListener("click", sendChatMessage);
}

if (chatMessageInput) {
    chatMessageInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            sendChatMessage();
        }
    });
}