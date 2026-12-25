/* ==========================================================================
   Kavitapu Dhanush — Portfolio Interactions
   Vanilla JS, zero dependencies, respects prefers-reduced-motion.
   ========================================================================== */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. Minimal Page Loader & Hero Entrance
const loader = document.getElementById("page-loader");
function finishIntro() {
  document.body.classList.add("ready");
  if (loader) loader.classList.add("done");
}
if (prefersReducedMotion) {
  finishIntro();
} else {
  window.addEventListener("load", () => setTimeout(finishIntro, 420));
  // Fallback in case external fonts take too long
  setTimeout(finishIntro, 1400);
}

// 2. Dynamic Year
const yearEl = document.getElementById("year");
const editionYearEl = document.getElementById("edition-year");
const currentYear = String(new Date().getFullYear());
if (yearEl) yearEl.textContent = currentYear;
if (editionYearEl) editionYearEl.textContent = currentYear;

// 3. Sticky Header Scroll State & Mobile Navigation
const header = document.getElementById("site-header");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("primary-nav");

function updateHeaderScroll() {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 24);
}
updateHeaderScroll();
window.addEventListener("scroll", updateHeaderScroll, { passive: true });

function closeMenu() {
  if (!nav || !menuToggle) return;
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });
}

// 4. Active Section Tracking (IntersectionObserver)
const navLinks = Array.from(document.querySelectorAll(".nav a[data-nav]"));
const trackedSections = navLinks
  .map(link => document.getElementById(link.dataset.nav))
  .filter(Boolean);

if ("IntersectionObserver" in window && trackedSections.length) {
  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle("active", link.dataset.nav === id);
          });
        }
      });
    },
    { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
  );
  trackedSections.forEach(sec => sectionObserver.observe(sec));
}

// 5. Scroll Reveal Animations (IntersectionObserver)
const revealEls = document.querySelectorAll(".reveal");
if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach(el => el.classList.add("visible"));
} else {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealEls.forEach(el => revealObserver.observe(el));
}

// 6. Hero Field Note Typewriter Carousel
const notes = [
  "Built AIAGriiii, an AI agricultural assistant, during my Gnanalytica internship.",
  "Exploring Retrieval-Augmented Generation and FastAPI backends.",
  "Won First Prize in Code Triathlon at Scientia 2K26, Andhra Loyola College.",
  "Open to entry-level AI/ML and Python software developer roles."
];
const noteTextEl = document.getElementById("typewriter-text");
const noteCountEl = document.getElementById("note-count");
const notePrev = document.getElementById("note-prev");
const noteNext = document.getElementById("note-next");

let noteIndex = 0;
let typingTimer = null;
let autoRotateTimer = null;

function renderNote(index, animate = true) {
  noteIndex = (index + notes.length) % notes.length;
  const fullText = notes[noteIndex];
  if (noteCountEl) {
    noteCountEl.textContent = `${String(noteIndex + 1).padStart(2, "0")} / ${String(notes.length).padStart(2, "0")}`;
  }
  if (!noteTextEl) return;
  if (typingTimer) clearTimeout(typingTimer);

  if (!animate || prefersReducedMotion) {
    noteTextEl.textContent = fullText;
    return;
  }

  noteTextEl.textContent = "";
  let charPos = 0;
  function typeNext() {
    if (charPos <= fullText.length) {
      noteTextEl.textContent = fullText.slice(0, charPos);
      charPos += 1;
      typingTimer = setTimeout(typeNext, 22);
    }
  }
  typeNext();
}

function resetAutoRotate() {
  if (autoRotateTimer) clearInterval(autoRotateTimer);
  if (!prefersReducedMotion) {
    autoRotateTimer = setInterval(() => renderNote(noteIndex + 1, true), 6500);
  }
}

if (notePrev) {
  notePrev.addEventListener("click", () => {
    renderNote(noteIndex - 1, true);
    resetAutoRotate();
  });
}
if (noteNext) {
  noteNext.addEventListener("click", () => {
    renderNote(noteIndex + 1, true);
    resetAutoRotate();
  });
}
resetAutoRotate();

// 7. Interactive Tech Stack Inspector
const stackChips = document.querySelectorAll(".stack-chip");
const inspectorLevel = document.getElementById("inspector-level");
const inspectorTitle = document.getElementById("inspector-title");
const inspectorDesc = document.getElementById("inspector-desc");

function showTool(chip) {
  stackChips.forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  if (inspectorLevel) inspectorLevel.textContent = (chip.dataset.level || "TOOL").toUpperCase();
  if (inspectorTitle) inspectorTitle.textContent = chip.dataset.tool || chip.textContent;
  if (inspectorDesc) inspectorDesc.textContent = chip.dataset.desc || "";
}

stackChips.forEach(chip => {
  chip.addEventListener("mouseenter", () => showTool(chip));
  chip.addEventListener("focus", () => showTool(chip));
  chip.addEventListener("click", () => showTool(chip));
});

// 8. Accessible Modal Helper
let lastFocusedElement = null;

function openModal(modal) {
  if (!modal) return;
  lastFocusedElement = document.activeElement;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  const closeBtn = modal.querySelector(".modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

// 9. Project Case Study Modal Data (strictly factual, no invented metrics)
const projectData = {
  aiagriiii: {
    kicker: "01 / CASE STUDY",
    title: "AIAGriiii — AI Agricultural Assistant",
    status: "Internship Project · Live Deployed",
    problem: "Farmers often need a quick way to check leaf symptoms, basic treatment guidance, local weather alerts, and market prices from a phone without jumping between separate tools.",
    built: "A mobile-first agricultural assistant web application built during the 30-day Build with AI Internship at Gnanalytica, combining leaf-image plant disease detection, fertilizer and treatment suggestions, weather alerts, and market price views.",
    contribution: "Designed and integrated the Python FastAPI backend, TensorFlow/Keras MobileNetV2 inference flow, PostgreSQL persistence, JWT authentication, and Docker setup for Render deployment.",
    challenges: "Packaging TensorFlow inference cleanly inside a container with fast startup on free-tier hosting, and keeping mobile views easy to navigate.",
    tech: ["Python", "FastAPI", "TensorFlow / Keras (MobileNetV2)", "PostgreSQL", "JWT", "Docker"],
    live: "https://aiagriiii-3.onrender.com",
    repo: "https://github.com/kavitapudhanush8-hue/AIAGriiii"
  },
  agrirag: {
    kicker: "02 / CASE STUDY",
    title: "Agri RAG Bot",
    status: "Live Deployed",
    problem: "General-purpose chatbots can give vague or inaccurate agricultural advice when they aren't grounded in specific reference documents.",
    built: "A Retrieval-Augmented Generation (RAG) chatbot that retrieves relevant chunks from agriculture documents before producing a response.",
    contribution: "Built the retrieval-and-response flow and deployed the web interface on Render.",
    challenges: "Selecting relevant document context so replies stay focused on the question asked.",
    tech: ["RAG", "Embeddings", "Python", "Chatbot UI"],
    live: "https://agre-rag-bot-1.onrender.com",
    repo: null
  },
  perai: {
    kicker: "03 / CASE STUDY",
    title: "PerAI — Personal AI Assistant",
    status: "Live Deployed",
    problem: "Wanted a straightforward personal web interface for everyday AI queries and quick file uploads without relying on heavy frameworks.",
    built: "A lightweight Python web application with a template-based interface and file-upload support, containerized with Docker.",
    contribution: "Built the Python app, upload handling, Dockerfile, and deployed it to Render.",
    challenges: "Handling template rendering and file uploads reliably across local and containerized environments.",
    tech: ["Python", "Web Templates", "File Upload", "Docker", "Render"],
    live: "https://perai-qqdz.onrender.com",
    repo: "https://github.com/kavitapudhanush8-hue/PerAI"
  },
  asther: {
    kicker: "04 / CASE STUDY",
    title: "ASTHER",
    status: "Live Deployed",
    problem: "Personal safety workflows often require quick access to SOS actions, trusted contacts, and location sharing with minimal friction.",
    built: "A safety-focused web application concept organized around emergency SOS assistance, trusted contacts, and location sharing.",
    contribution: "Built and deployed the interactive application prototype on Render.",
    challenges: "Keeping emergency-related actions clear, scannable, and fast to reach on smaller screens.",
    tech: ["Safety App", "Web Application", "Emergency SOS UI"],
    live: "https://asther-8ylp.onrender.com",
    repo: null
  },
  rps: {
    kicker: "05 / CASE STUDY",
    title: "Rock Paper Scissors Game",
    status: "Live Deployed",
    problem: "Practice core front-end programming fundamentals — conditionals, event handling, and immediate visual feedback — through a familiar game.",
    built: "An interactive browser-based Rock Paper Scissors game deployed on Render.",
    contribution: "Wrote the HTML structure, styling, and JavaScript game logic end to end.",
    challenges: "Keeping round state updates crisp and layout clean across screen sizes.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://rock-paper-sessior-game-1.onrender.com",
    repo: null
  }
};

const projectModal = document.getElementById("project-modal");
const projectModalKicker = document.getElementById("modal-kicker");
const projectModalBody = document.getElementById("project-modal-body");
const projectModalClose = document.getElementById("project-modal-close");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

document.querySelectorAll(".case-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const data = projectData[btn.dataset.project];
    if (!data || !projectModalBody) return;
    if (projectModalKicker) projectModalKicker.textContent = `${data.kicker} · ${data.status.toUpperCase()}`;
    const linksHtml = [
      data.live ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(data.live)}" target="_blank" rel="noopener noreferrer">Live Demo <span class="btn-arrow">↗</span></a>` : "",
      data.repo ? `<a class="btn btn-outline btn-sm" href="${escapeHtml(data.repo)}" target="_blank" rel="noopener noreferrer">GitHub Repo <span class="btn-arrow">↗</span></a>` : ""
    ].filter(Boolean).join("");

    projectModalBody.innerHTML = `
      <h3 class="modal-heading" id="modal-title">${escapeHtml(data.title)}</h3>
      <div class="chip-row">${data.tech.map(t => `<span class="chip">${escapeHtml(t)}</span>`).join("")}</div>
      <div class="modal-grid">
        <div><h4>Problem Statement</h4><p>${escapeHtml(data.problem)}</p></div>
        <div><h4>What I Built</h4><p>${escapeHtml(data.built)}</p></div>
        <div><h4>My Contribution</h4><p>${escapeHtml(data.contribution)}</p></div>
        <div><h4>Challenges &amp; Status</h4><p>${escapeHtml(data.challenges)}</p></div>
      </div>
      <div class="modal-actions">
        ${linksHtml || `<span class="status-text">Live demo and repository links are not yet published.</span>`}
      </div>
    `;
    openModal(projectModal);
  });
});

if (projectModalClose) projectModalClose.addEventListener("click", () => closeModal(projectModal));
if (projectModal) {
  projectModal.addEventListener("click", e => {
    if (e.target === projectModal) closeModal(projectModal);
  });
}

// 10. Certificate Lightbox Modal (real scanned certificates)
const certData = {
  triathlon: {
    index: "CERT. 01 · SCIENTIA 2K26",
    badge: "FIRST PRIZE · WINNER",
    isWinner: true,
    title: "Code Triathlon — First Prize",
    org: "State Level Techno-Meet · Dept. of Computer Science, Andhra Loyola College (Autonomous), Vijayawada",
    image: "images/certificates/code-triathlon.jpg",
    alt: "Scientia 2K26 Code Triathlon First Prize certificate awarded to K. Dhanush"
  },
  codespark: {
    index: "CERT. 02 · AUG 2025",
    badge: "CERTIFICATE OF PARTICIPATION",
    isWinner: false,
    title: "Code Spark India 2025",
    org: "Two-day National-Level Coding & Innovation Hackathon · KBN College (Autonomous), Vijayawada · 22–23 Aug 2025",
    image: "images/certificates/code-spark-india.jpg",
    alt: "Code Spark India 2025 Certificate of Participation awarded to K. Dhanush"
  },
  mindsprint: {
    index: "CERT. 03 · DEC 2025",
    badge: "CERTIFICATE OF PARTICIPATION",
    isWinner: false,
    title: "Mind Sprint 2K25 — 36-Hour National Level Hackathon",
    org: "PSCMR College of Engineering & Technology (Autonomous), Vijayawada · in association with Brainovision · 11–12 Dec 2025",
    image: "images/certificates/mind-sprint.jpg",
    alt: "Mind Sprint 2K25 36-Hour National Level Hackathon certificate awarded to K. Dhanush"
  }
};

const certModal = document.getElementById("cert-modal");
const certModalKicker = document.getElementById("cert-modal-kicker");
const certModalBody = document.getElementById("cert-modal-body");
const certModalClose = document.getElementById("cert-modal-close");

document.querySelectorAll(".cert-card").forEach(card => {
  card.addEventListener("click", () => {
    const data = certData[card.dataset.cert];
    if (!data || !certModalBody) return;
    if (certModalKicker) certModalKicker.textContent = data.index;
    certModalBody.innerHTML = `
      <img class="cert-lightbox-img" src="${escapeHtml(data.image)}" alt="${escapeHtml(data.alt)}">
      <div class="cert-lightbox-meta">
        <div>
          <span class="tag ${data.isWinner ? "tag-accent" : ""}">${escapeHtml(data.badge)}</span>
          <h3 id="cert-modal-title">${escapeHtml(data.title)}</h3>
          <p>${escapeHtml(data.org)}</p>
        </div>
        <a class="link-inline" href="${escapeHtml(data.image)}" target="_blank" rel="noopener noreferrer">Open Full Size <span>↗</span></a>
      </div>
    `;
    openModal(certModal);
  });
});

if (certModalClose) certModalClose.addEventListener("click", () => closeModal(certModal));
if (certModal) {
  certModal.addEventListener("click", e => {
    if (e.target === certModal) closeModal(certModal);
  });
}

// 11. Resume Modal (honest handler until resume.pdf is added)
const resumeBtn = document.getElementById("resume-btn");
const resumeModal = document.getElementById("resume-modal");
const resumeModalClose = document.getElementById("resume-modal-close");

if (resumeBtn && resumeModal) {
  resumeBtn.addEventListener("click", () => openModal(resumeModal));
}
if (resumeModalClose) resumeModalClose.addEventListener("click", () => closeModal(resumeModal));
if (resumeModal) {
  resumeModal.addEventListener("click", e => {
    if (e.target === resumeModal) closeModal(resumeModal);
  });
}

// Global Escape key handler
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeMenu();
    if (projectModal && !projectModal.hidden) closeModal(projectModal);
    if (certModal && !certModal.hidden) closeModal(certModal);
    if (resumeModal && !resumeModal.hidden) closeModal(resumeModal);
  }
});

// 12. Copy Email Helper
const copyBtn = document.getElementById("copy-email");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Copied";
      setTimeout(() => { copyBtn.textContent = "Copy"; }, 2000);
    } catch {
      copyBtn.textContent = "Failed";
      setTimeout(() => { copyBtn.textContent = "Copy"; }, 2000);
    }
  });
}

// 13. Contact Form Validation & Honest Mailto Draft Launch
const contactForm = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");
const submitLabel = document.getElementById("submit-label");
const formStatus = document.getElementById("form-status");

function setFieldError(id, message) {
  const input = document.getElementById(id);
  const errorEl = document.getElementById(`error-${id}`);
  if (input) {
    input.classList.toggle("invalid", Boolean(message));
    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
  }
  if (errorEl) errorEl.textContent = message;
}

if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    let valid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    setFieldError("name", "");
    setFieldError("email", "");
    setFieldError("subject", "");
    setFieldError("message", "");
    if (formStatus) {
      formStatus.textContent = "";
      formStatus.className = "form-status";
    }

    if (name.length < 2) {
      setFieldError("name", "Please enter your name.");
      valid = false;
    }
    if (!emailPattern.test(email)) {
      setFieldError("email", "Please enter a valid email address.");
      valid = false;
    }
    if (subject.length < 3) {
      setFieldError("subject", "Please add a short subject.");
      valid = false;
    }
    if (message.length < 10) {
      setFieldError("message", "Please write at least 10 characters.");
      valid = false;
    }

    if (!valid) {
      if (formStatus) {
        formStatus.textContent = "Please fix the highlighted fields above.";
        formStatus.classList.add("error");
      }
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = "Preparing Draft...";

    const mailBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:kavitapu8@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;

    setTimeout(() => {
      try {
        window.location.href = mailtoUrl;
        if (formStatus) {
          formStatus.textContent = "Email draft opened in your default mail app. You can also write directly to kavitapu8@gmail.com.";
          formStatus.classList.add("success");
        }
        contactForm.reset();
      } catch {
        if (formStatus) {
          formStatus.textContent = "Could not open an email client automatically. Please email kavitapu8@gmail.com directly.";
          formStatus.classList.add("error");
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = "Send Message";
      }
    }, 300);
  });
}
