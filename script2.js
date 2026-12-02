const navlinks = document.getElementById("navLinks");

function openMenu() {
    if (navlinks) navlinks.style.right = "0";
}

function closeMenu() {
    if (navlinks) navlinks.style.right = "-220px";
}

const whyTabMessages = {
    quality: "All products sold and managed by MA AERO meet stringent aviation quality standards with full traceability and certified documentation.",
    delivery: "With responsive dispatch and a global logistics network, we help keep your fleet moving and minimize aircraft downtime.",
    flexible: "From outright sales and exchanges to loan/lease programs, repair management, and surplus stock solutions, we tailor support to your operation."
};

function switchWhyTab(tabKey, buttonEl) {
    const tabs = document.querySelectorAll(".why-tab");
    tabs.forEach(tab => tab.classList.remove("active"));
    if (buttonEl) buttonEl.classList.add("active");

    const panel = document.getElementById("why-tab-content");
    if (panel && whyTabMessages[tabKey]) {
        panel.textContent = whyTabMessages[tabKey];
    }
}

function toggleCapability(headerEl) {
    const row = headerEl.parentElement;
    if (!row) return;
    row.classList.toggle("open");
    const icon = headerEl.querySelector(".cap-toggle");
    if (icon) {
        icon.textContent = row.classList.contains("open") ? "−" : "+";
    }
}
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