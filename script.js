// ===== CUSTOM CURSOR =====
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursorDot.style.left = mouseX + "px";
    cursorDot.style.top = mouseY + "px";
});

// Smooth lagging ring
function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;

    cursorRing.style.left = ringX + "px";
    cursorRing.style.top = ringY + "px";

    requestAnimationFrame(animateRing);
}
animateRing();

// Scale ring on hoverable elements
const hoverEls = document.querySelectorAll("a, button, label, .chat-button, .arrow, .gallery img");
hoverEls.forEach(el => {
    el.addEventListener("mouseenter", () => {
        cursorRing.style.width = "60px";
        cursorRing.style.height = "60px";
        cursorRing.style.borderColor = "rgba(255,255,255,0.8)";
        cursorDot.style.width = "4px";
        cursorDot.style.height = "4px";
    });
    el.addEventListener("mouseleave", () => {
        cursorRing.style.width = "36px";
        cursorRing.style.height = "36px";
        cursorRing.style.borderColor = "rgba(255,255,255,0.4)";
        cursorDot.style.width = "8px";
        cursorDot.style.height = "8px";
    });
});

// ===== DARK/LIGHT MODE =====
const toggleBtn = document.getElementById("themeToggle");

// Default to dark (no class = dark via CSS variables set for dark)
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    toggleBtn.textContent = "☀️";
}

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    localStorage.setItem("theme", isLight ? "light" : "dark");
    toggleBtn.textContent = isLight ? "☀️" : "🌙";
});

// ===== TYPING EFFECT =====
const roles = ["Computer Science", "Full Stack Developer", "CETA"];
let roleIndex = 0;
let charIndex = 0;
const typingElement = document.getElementById("typing");

function typeEffect() {
    if (charIndex < roles[roleIndex].length) {
        typingElement.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 90);
    } else {
        setTimeout(eraseEffect, 1800);
    }
}

function eraseEffect() {
    if (charIndex > 0) {
        typingElement.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 45);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 400);
    }
}

typeEffect();

// ===== GALLERY =====
const gallery = document.querySelector(".gallery");
const galleryImgs = document.querySelectorAll(".gallery img");
const leftArrow = document.querySelector(".left");
const rightArrow = document.querySelector(".right");
let index = 0;

function updateGallery() {
    if (gallery) gallery.style.transform = `translateX(${-index * 100}%)`;
}

if (rightArrow) {
    rightArrow.addEventListener("click", () => {
        index = (index + 1) % galleryImgs.length;
        updateGallery();
    });
}

if (leftArrow) {
    leftArrow.addEventListener("click", () => {
        index = (index - 1 + galleryImgs.length) % galleryImgs.length;
        updateGallery();
    });
}

// Auto slide
setInterval(() => {
    index = (index + 1) % galleryImgs.length;
    updateGallery();
}, 5000);

// ===== LOADER =====
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.transition = "opacity 0.6s ease";
            setTimeout(() => loader.style.display = "none", 600);
        }, 800);
    }
});

// ===== SCROLL REVEAL =====
const revealSections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.12 });

revealSections.forEach(sec => observer.observe(sec));

// ===== PROGRESS BARS ANIMATE ON SCROLL =====
const progressBars = document.querySelectorAll(".progress-bar");

const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const target = bar.getAttribute("data-width") || bar.style.width;
            bar.style.width = "0";
            setTimeout(() => bar.style.width = target, 100);
            barObserver.unobserve(bar);
        }
    });
}, { threshold: 0.5 });

progressBars.forEach(bar => {
    bar.setAttribute("data-width", bar.style.width);
    barObserver.observe(bar);
});

// ===== ACTIVE NAV LINK =====
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";
    document.querySelectorAll("section[id]").forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 250) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// ===== IMAGE MODAL =====
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".gallery img").forEach(img => {
    img.addEventListener("click", () => {
        modal.style.display = "block";
        modalImg.src = img.src;
    });
});

if (closeBtn) closeBtn.onclick = () => modal.style.display = "none";
if (modal) modal.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; }

// ===== GALLERY DRAG / SWIPE =====
if (gallery) {
    let startX = 0;
    let isDragging = false;

    gallery.addEventListener("mousedown", (e) => {
        isDragging = true;
        startX = e.pageX;
    });

    gallery.addEventListener("mouseup", (e) => {
        if (!isDragging) return;
        const diff = e.pageX - startX;
        if (diff > 50) index = (index - 1 + galleryImgs.length) % galleryImgs.length;
        else if (diff < -50) index = (index + 1) % galleryImgs.length;
        updateGallery();
        isDragging = false;
    });

    gallery.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
    });

    gallery.addEventListener("touchend", (e) => {
        const diff = e.changedTouches[0].clientX - startX;
        if (diff > 50) index = (index - 1 + galleryImgs.length) % galleryImgs.length;
        else if (diff < -50) index = (index + 1) % galleryImgs.length;
        updateGallery();
    });
}

// ===== PAGE FADE TRANSITIONS =====
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = this.getAttribute("href");
        document.body.classList.add("fade-out");
        setTimeout(() => {
            window.location.hash = target;
            document.body.classList.remove("fade-out");
        }, 400);
    });
});

// ===== CHAT BOX =====
const chatBtn = document.querySelector(".chat-button");
const chatBox = document.querySelector(".chat-box");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.querySelector(".chat-messages");

if (chatBtn) {
    chatBtn.addEventListener("click", () => {
        chatBox.style.display = chatBox.style.display === "flex" ? "none" : "flex";
    });
}

if (chatInput) {
    chatInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            const userText = chatInput.value.trim();
            if (!userText) return;
            appendMessage("You: " + userText, "user");
            chatInput.value = "";
            setTimeout(() => {
                appendMessage("AI: Thanks for reaching out! 🤖", "ai");
            }, 500);
        }
    });
}

function appendMessage(msg, type) {
    const div = document.createElement("div");
    div.textContent = msg;
    div.style.marginBottom = "8px";
    div.style.color = type === "user" ? "#fff" : "#888";
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ===== PROFILE IMAGE UPLOAD / DELETE =====
document.addEventListener("DOMContentLoaded", function () {
    const uploadInput = document.getElementById("uploadProfile");
    const profilePreview = document.getElementById("profilePreview");
    const deleteBtn = document.getElementById("deleteProfile");

    if (!uploadInput || !profilePreview) return;

    const savedImage = localStorage.getItem("profileImage");
    if (savedImage) profilePreview.src = savedImage;

    uploadInput.addEventListener("change", function () {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                profilePreview.src = e.target.result;
                localStorage.setItem("profileImage", e.target.result);
            };
            reader.readAsDataURL(file);
        }
    });

    if (deleteBtn) {
        deleteBtn.addEventListener("click", function () {
            profilePreview.src = "graduation.jpg";
            localStorage.removeItem("profileImage");
        });
    }

    // Modal for profile
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImg");

    if (modal && modalImg) {
        profilePreview.addEventListener("click", function () {
            modal.style.display = "block";
            modalImg.src = profilePreview.src;
        });
    }
});

// ===== PROJECT IMAGE UPLOADS =====
function setupImageUpload(inputId, containerId) {
    const input = document.getElementById(inputId);
    const container = document.getElementById(containerId);
    if (!input || !container) return;

    input.addEventListener("change", function () {
        const file = this.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function (e) {
            const imgWrapper = document.createElement("div");
            imgWrapper.classList.add("image-wrapper");

            const img = document.createElement("img");
            img.src = e.target.result;

            const delBtn = document.createElement("button");
            delBtn.textContent = "Remove";
            delBtn.classList.add("delete-btn");
            delBtn.onclick = () => imgWrapper.remove();

            imgWrapper.appendChild(img);
            imgWrapper.appendChild(delBtn);
            container.appendChild(imgWrapper);
        };
        reader.readAsDataURL(file);
    });
}

setupImageUpload("uploadSaas", "saasImages");
setupImageUpload("uploadWorkout", "workoutImages");
setupImageUpload("uploadCert", "certImages");

// ===== TIMELINE DOT CHECK =====
const dots = document.querySelectorAll(".timeline-dot");
dots.forEach(dot => {
    dot.addEventListener("click", () => {
        dot.classList.toggle("checked");
    });
});