/* ==========================================================================
   Madhu Prasad R — Portfolio Interactive Controller
   ========================================================================== */

const CASE_STUDIES = {
  metro: {
    kicker: "01 · EDGE COMPUTER VISION, FORECASTING & ANTI-HERDING CONTROL",
    title: "Metro Sarathi — 12-Channel Urban Rail Intelligence",
    overview:
      "Four-layer edge-to-cloud platform keeping raw station CCTV on the station compute node while streaming compact occupancy telemetry, Effective Boarding Capacity (EBC) forecasts, and anti-herding coach quotas to staff and commuter screens.",
    image: "assets/metro-sarathi-arch.png",
    bullets: [
      "Curated 14,090 CrowdHuman images (402,032 head labels) via 2x2 tiled inference & upper-body head gating, pruning 37,519 noisy boxes.",
      "YOLO26s hits 90.49% mAP@50 on CrowdHuman test (n=1,404) and 92.62% mAP@50 on MetroStation CCTV (n=468; 1.056 MAE @ 11.23 ms p50).",
      "Distilled ResNet-18 DensityStudent (from FIDTM HRNet-W48 ShanghaiB) cuts latency 7.23x (12.01 ms vs. 86.81 ms) with exact 2.046 ONNX FP32 MAE parity and 1.482 MAE on congested stairs.",
      "Group-held-out Ridge regression (zhaji04) cuts counting error from 1.725 (detector) / 2.200 (FIDTM) to 1.323 MAE.",
      "83-station Bengaluru Metro (BMRCL) LightGBM reaches R² = 0.9786 on boardings (+70.7% vs. persistence; 0.0188 EBC alight-rate MAE).",
      "Damped softmax anti-herding cuts coach Gini by 40.3% (0.0603 vs. 0.1011 naive emptiest) with 99.4% boarding completion across 30 seeds; 31/31 automated tests passing."
    ],
    repo: "https://github.com/madhuprasadr1/MINI-PROJECT-METRO-SARATHI",
    extra: "docs/Metro_Sarathi_IEEE_Paper.pdf"
  },
  pothole: {
    kicker: "02 · INSTANCE SEGMENTATION, DEPTH DISTILLATION & 3D GIS",
    title: "Pothole Segmentation & Depth-Distilled 3D Geo-Prioritization",
    overview:
      "End-to-end road hazard detection, tracking, severity estimation, and spatial deduplication platform supporting mobile LAN HTTPS capture, dashcam ingestion, and PyDeck 3D repair prioritization.",
    bullets: [
      "Multi-weather YOLO26s-seg + BoT-SORT optical-flow tracker evaluated across n=402 test frames (694 labeled potholes) reaching 0.845 Box mAP@50 and 0.841 Mask mAP@50 at 36.2 FPS.",
      "Distilled RealSense D415 depth measurements (1,050 potholes, 3.7 mm RMSE) into RGB YOLO26s-cls severity grading at 96.37% within-1-tier accuracy (Spearman rho = 0.62).",
      "Achieved 100% corridor recall with pinhole geo-projection and 5-meter SQLite spatial merge (74.6% duplicate cluster reduction at 87.0 ms end-to-end latency).",
      "Verified with 31/31 passing unit & integration tests alongside interactive PyDeck 3D municipal dashboards."
    ],
    repo: "https://github.com/madhuprasadr1/Pothole-segmentation-and-prioritization"
  },
  dpdp: {
    kicker: "03 · GENERATIVE AI PRIVACY & COMPLIANCE ARCHITECTURE",
    title: "Privacy Gateway AI — Enterprise DPDP Control Plane for LLMs",
    overview:
      "Zero-trust middleware enforcing India's Digital Personal Data Protection (DPDP) workflows over external (Gemini, OpenAI) and local SLM inference calls without exposing sensitive personal identifiers.",
    bullets: [
      "8-stage deterministic pipeline: Detect → Mask → Verify → Forward → Inspect → Restore → Audit built across FastAPI, React, TypeScript, PostgreSQL, Redis, and Docker.",
      "Combines Microsoft Presidio, spaCy NER, custom Indic/Hinglish recognizers, and strict Verhoeff (Aadhaar), Mod-36, PAN, and Luhn validators.",
      "AES-256-GCM encrypted Redis vault supporting 3 collision-safe tokenization modes and fail-closed HMAC-SHA256 outbound security verification.",
      "Full 6-role JWT + bcrypt RBAC, forged-token injection prevention, zero-raw-PII audit logs, and automated pytest regression coverage."
    ],
    repo: "https://github.com/madhuprasadr1/DPDP-Compliance-Generative-AI-Gateway"
  },
  neuro: {
    kicker: "04 · MULTI-CLOUD FINOPS & WORKLOAD RESILIENCE ML",
    title: "NeuroSwarmOpti — Autonomous Cloud Cost & Resource Intelligence",
    overview:
      "Multi-cloud cost governance and anomaly prevention platform ingesting live AWS, Azure, and GCP telemetry to right-size compute instances safely with automated rollback guards.",
    bullets: [
      "Live AWS STS auth, CloudWatch & Monitor telemetry ingestion, EBS gp2-to-gp3 migration tuning, and multi-cloud queue dispatch (AWS SQS, GCP PubSub, Azure Queue).",
      "Safety health monitor triggers automatic rollback within 10 minutes upon >85% CPU saturation breach.",
      "LightGBM right-sizing classifier reaches 99.67% accuracy (0.9967 F1); Isolation Forest attains 0.8416 anomaly ROC-AUC (n=55,514 records).",
      "Spend forecasting model hits R² = 0.93 ($34.29 MAE) paired with PyTorch Borg workload resilience & PPO RL agents (10,081 traces; 29/29 pytest pass)."
    ],
    repo: "https://github.com/madhuprasadr1/NeuroSwarmOpti-AI-Powered-Cloud-Cost-Resource-Intelligence"
  },
  drishti: {
    kicker: "05 · OFFLINE EXPLAINABLE CLINICAL AI (SMART INDIA HACKATHON)",
    title: "DrishtiSetu — Explainable Diabetic Retinopathy Screening",
    overview:
      "16-module offline-first MATLAB & Simulink diagnostic suite designed for rural Primary Health Centers (PHCs) with low-connectivity resilience, uncertainty gating, and anatomical biomarker extraction.",
    bullets: [
      "Unites automated fundus image quality triage, CLAHE contrast enhancement, ResNet-50 5-level ICDR staging, and specialized Lesion & Vessel U-Nets.",
      "Confidence calibration via temperature scaling (T = 2.1414) paired with predictive entropy & out-of-distribution (OOD) rejection gating.",
      "Generates Grad-CAM visual heatmaps, Disc-Diameter anatomical lesion coordinates, decoupled 3D vascular relief meshes, and synthetic B-scan visualizations.",
      "Backed by append-only SQLite audit ledgers, discrete-event Simulink PHC clinic queue modeling, and 36/36 regression tests across 5 schemas."
    ],
    repo: "https://github.com/madhuprasadr1/DrishtiSetu-SIH"
  },
  brats: {
    kicker: "06 · VOLUMETRIC MEDICAL IMAGING & 3D SEGMENTATION",
    title: "Brain Tumour MRI Enhancement & 3D U-Net (BraTS)",
    overview:
      "Multi-modal volumetric segmentation pipeline processing 3D brain MRI sequences into clinical NIfTI overlays ready for neuroradiology visualization tools.",
    bullets: [
      "4-class TensorFlow 3D U-Net optimized using composite Dice + sparse cross-entropy loss across registered FLAIR, T1ce, and T2 volumes.",
      "Applies robust intensity percentile clipping and slice-wise CLAHE histogram normalization prior to volumetric patch extraction.",
      "Supports resumable training checkpoints and full-resolution NIfTI + PNG diagnostic exports compatible with 3D Slicer and ITK-SNAP."
    ],
    repo: "https://github.com/madhuprasadr1/Brain-Tumour-MRI-Enhancement-3D-Segmentation"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const scrollBar = document.getElementById("scroll-progress");
  const navPill = document.getElementById("nav-pill");
  const motionBtn = document.getElementById("motion-toggle");
  const motionIcon = document.getElementById("motion-icon");
  const motionLabel = document.getElementById("motion-label");

  // Respect user OS reduced-motion setting cleanly
  let motionEnabled = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const syncMotionUI = () => {
    body.classList.toggle("no-motion", !motionEnabled);
    motionBtn.setAttribute("aria-pressed", String(motionEnabled));
    motionIcon.textContent = motionEnabled ? "❚❚" : "▶";
    motionLabel.textContent = motionEnabled ? "MOTION ON" : "MOTION OFF";
  };
  syncMotionUI();

  motionBtn.addEventListener("click", () => {
    motionEnabled = !motionEnabled;
    syncMotionUI();
  });

  // Scroll Progress + Floating Navbar state
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = ["work", "about", "stack", "research", "contact"].map((id) =>
    document.getElementById(id)
  );

  const onScroll = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    scrollBar.style.width = `${pct}%`;
    navPill.classList.toggle("scrolled", window.scrollY > 40);

    let currentId = "";
    for (const sec of sections) {
      if (sec && window.scrollY + 180 >= sec.offsetTop) {
        currentId = sec.id;
      }
    }
    navAnchors.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll Reveal Observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Mobile Menu Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const closeDrawer = document.getElementById("close-drawer");
  const toggleDrawer = (open) => {
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
  };
  menuToggle.addEventListener("click", () => toggleDrawer(true));
  closeDrawer.addEventListener("click", () => toggleDrawer(false));
  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", () => toggleDrawer(false));
  });

  // Work Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // Case Study Modal
  const modal = document.getElementById("case-modal");
  const modalClose = document.getElementById("modal-close");
  const mKicker = document.getElementById("modal-kicker");
  const mTitle = document.getElementById("modal-title");
  const mOverview = document.getElementById("modal-overview");
  const mImgSlot = document.getElementById("modal-image-slot");
  const mImg = document.getElementById("modal-img");
  const mBullets = document.getElementById("modal-bullets");
  const mRepo = document.getElementById("modal-repo");
  const mExtra = document.getElementById("modal-extra");

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    body.style.overflow = "";
  };

  document.querySelectorAll(".open-case").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = CASE_STUDIES[btn.dataset.project];
      if (!data) return;
      mKicker.textContent = data.kicker;
      mTitle.textContent = data.title;
      mOverview.textContent = data.overview;
      mRepo.href = data.repo;

      if (data.image) {
        mImg.src = data.image;
        mImgSlot.style.display = "block";
      } else {
        mImgSlot.style.display = "none";
      }

      if (data.extra) {
        mExtra.href = data.extra;
        mExtra.style.display = "inline-flex";
      } else {
        mExtra.style.display = "none";
      }

      mBullets.innerHTML = "";
      data.bullets.forEach((b) => {
        const li = document.createElement("li");
        li.textContent = b;
        mBullets.appendChild(li);
      });

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      body.style.overflow = "hidden";
    });
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Toast + Copy Chips
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  };

  document.querySelectorAll(".copy-chip").forEach((chip) => {
    chip.addEventListener("click", async () => {
      const val = chip.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copied: ${val}`);
      } catch {
        showToast(val);
      }
    });
  });

  // Direct Email Composer
  const contactForm = document.getElementById("contact-form");
  const copyDraftBtn = document.getElementById("copy-draft-btn");

  const buildDraftText = () => {
    const name = document.getElementById("sender-name").value.trim();
    const subject = document.getElementById("sender-subject").value.trim();
    const msg = document.getElementById("sender-body").value.trim();
    return {
      subject: subject || "Portfolio Inquiry — Madhu Prasad R",
      body: `Hi Madhu,\n\n${msg}\n\nBest,\n${name || "Visitor"}`
    };
  };

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const { subject, body: mailBody } = buildDraftText();
    const uri = `mailto:madhuprasadr1@gmail.com?cc=madhuprasadrdvg4@gmail.com&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;
    window.location.href = uri;
    showToast("Opening email draft to madhuprasadr1@gmail.com");
  });

  copyDraftBtn.addEventListener("click", async () => {
    const { subject, body: mailBody } = buildDraftText();
    const full = `To: madhuprasadr1@gmail.com, madhuprasadrdvg4@gmail.com\nSubject: ${subject}\n\n${mailBody}`;
    try {
      await navigator.clipboard.writeText(full);
      showToast("Draft message copied to clipboard");
    } catch {
      showToast("Ready to send to madhuprasadr1@gmail.com");
    }
  });

  // Live IST Clock in Footer
  const clockEl = document.getElementById("ist-clock");
  const updateClock = () => {
    try {
      const ist = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(new Date());
      clockEl.textContent = `DAVANAGERE, IN · ${ist.toUpperCase()} IST`;
    } catch {
      clockEl.textContent = "DAVANAGERE, INDIA";
    }
  };
  updateClock();
  setInterval(updateClock, 30000);

  // =========================================================================
  // Subtle Signature Hero Halftone Ember Dissolve + Pointer Parallax
  // =========================================================================
  const canvas = document.getElementById("hero-particles");
  const heroImg = document.getElementById("hero-portrait");
  const ctx = canvas.getContext("2d");
  const particles = [];
  const COUNT = 110;

  const resizeCanvas = () => {
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(rect.width * window.devicePixelRatio));
    canvas.height = Math.max(1, Math.floor(rect.height * window.devicePixelRatio));
  };
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: 0.22 + Math.random() * 0.56,
      y: 0.16 + Math.random() * 0.68,
      r: 0.7 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.00045,
      vy: 0.00025 + Math.random() * 0.00055,
      amber: Math.random() > 0.62,
      alpha: 0.18 + Math.random() * 0.48
    });
  }

  let pointerX = 0;
  let pointerY = 0;
  window.addEventListener(
    "pointermove",
    (e) => {
      if (!motionEnabled) return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 10;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 8;
      heroImg.style.transform = `translate3d(${pointerX * 0.6}px, ${pointerY * 0.6}px, 0)`;
    },
    { passive: true }
  );

  const renderParticles = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (motionEnabled) {
      const scrollFactor = Math.min(1, window.scrollY / 380);
      const speedMult = 1 + scrollFactor * 3.8;
      heroImg.style.opacity = String(Math.max(0.28, 1 - scrollFactor * 0.72));

      for (const p of particles) {
        p.x += p.vx * speedMult + (p.x - 0.5) * scrollFactor * 0.0022;
        p.y += p.vy * speedMult;
        if (p.y > 0.96 || p.x < 0.08 || p.x > 0.92) {
          p.x = 0.26 + Math.random() * 0.48;
          p.y = 0.15 + Math.random() * 0.3;
        }
        const px = p.x * canvas.width;
        const py = p.y * canvas.height;
        const radius = p.r * window.devicePixelRatio;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = p.amber
          ? `rgba(224, 109, 68, ${p.alpha * (0.55 + scrollFactor * 0.45)})`
          : `rgba(244, 242, 238, ${p.alpha * 0.65})`;
        ctx.fill();
      }
    } else {
      heroImg.style.transform = "";
      heroImg.style.opacity = "1";
    }
    requestAnimationFrame(renderParticles);
  };
  requestAnimationFrame(renderParticles);
});
