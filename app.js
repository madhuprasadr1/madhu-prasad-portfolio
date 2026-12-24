/* ==========================================================================
   Madhu Prasad R — White Theme Portfolio Interactive Logic & Carousels
   ========================================================================== */

const PROJECTS = [
  {
    id: "metro",
    category: "cv forecast-cloud",
    badge: "01 · Edge CV & Forecasting",
    date: "Dec 2026",
    title: "Metro Sarathi — 12-Channel Crowd AI & Anti-Herding System",
    summary:
      "End-to-end edge transit analytics monitoring 12 CCTV feeds locally via YOLO26s detection, a distilled ResNet-18 density student (~12 ms vs. 86.8 ms HRNet-W48), Ridge calibration, an 83-station BMRCL LightGBM forecaster, and anti-herding softmax coach guidance.",
    kpis: [
      { val: "92.62% mAP", lbl: "MetroStation CCTV (n=468)" },
      { val: "-40.3% Gini", lbl: "Anti-herding (30 seeds)" },
      { val: "31 / 31 Pass", lbl: "Automated unit & API tests" }
    ],
    tags: ["Python", "PyTorch", "YOLO26s", "ONNX Runtime", "LightGBM", "FastAPI", "SQLite"],
    repo: "https://github.com/madhuprasadr1/MINI-PROJECT-METRO-SARATHI",
    media: [
      {
        type: "video",
        src: "assets/projects/metro/demo.mp4",
        poster: "assets/projects/metro/studio_12ch.jpg",
        caption: "Live Demo Video: 12-Channel Station UI, Counts & Route Planner",
        dark: true
      },
      {
        type: "image",
        src: "assets/projects/metro/studio_12ch.jpg",
        caption: "12-Channel Camera Studio (Platforms, Staircases, Coaches, Exits)",
        dark: false
      },
      {
        type: "image",
        src: "assets/projects/metro/coach_ablation.jpg",
        caption: "2x2 Model Ablation: YOLO26s CrowdHuman vs. MetroStation & Student Heatmaps",
        dark: true
      },
      {
        type: "image",
        src: "assets/projects/metro/platform_board.jpg",
        caption: "Arriving Train Platform Board & Distributed EBC Boarding Guidance",
        dark: false
      },
      {
        type: "image",
        src: "assets/projects/metro/passenger_guide.jpg",
        caption: "BMRCL 83-Station Shortest-Path & Hourly Ridership Planner",
        dark: false
      }
    ],
    bullets: [
      "Curated 14,090 Clean CrowdHuman images (402,032 heads) using 2x2 tiled inference & head-point gating, dropping 37,519 noisy pseudo-boxes.",
      "YOLO26s attains 90.49% mAP@50 on CrowdHuman (n=1,404) and 92.62% mAP@50 on unseen MetroStation CCTV (1.056 MAE @ 11.23 ms p50).",
      "Distilled ResNet-18 DensityStudent delivers 7.23x speedup over FIDTM HRNet-W48 (12.01 ms vs. 86.81 ms) with exact 2.046 ONNX FP32 parity.",
      "LightGBM models 83 Namma Metro stations (R² = 0.9786 boardings, 0.0188 EBC alight MAE), while softmax quota control cuts coach Gini from 0.1011 to 0.0603."
    ]
  },
  {
    id: "pothole",
    category: "cv",
    badge: "02 · Instance Seg & 3D GIS",
    date: "Dec 2026",
    title: "Pothole Segmentation, Depth Severity & 3D Repair Map",
    summary:
      "Multi-weather YOLO26s-seg + BoT-SORT optical-flow tracker with RealSense D415 depth-distilled YOLO26s-cls RGB severity grading, pinhole geo-projection, 5-meter SQLite deduplication, and interactive PyDeck 3D repair prioritization.",
    kpis: [
      { val: "0.845 / 0.841", lbl: "Box / Mask mAP@50 (36.2 FPS)" },
      { val: "96.37%", lbl: "Within-1-tier severity accuracy" },
      { val: "74.6% Merge", lbl: "5m spatial dedupe (31/31 tests)" }
    ],
    tags: ["YOLO26s-seg", "BoT-SORT", "OpenCV", "PyDeck 3D", "SQLite", "FastAPI"],
    repo: "https://github.com/madhuprasadr1/Pothole-segmentation-and-prioritization",
    media: [
      {
        type: "video",
        src: "assets/projects/pothole/demo.mp4",
        poster: "assets/projects/pothole/studio_dashboard.jpg",
        caption: "Live README Video: Real-Time Pothole Segmentation & Severity Tracking",
        dark: true
      },
      {
        type: "image",
        src: "assets/projects/pothole/studio_dashboard.jpg",
        caption: "White Frosted AI Studio: Drag-and-Drop Road Segmentation Output",
        dark: false
      },
      {
        type: "image",
        src: "assets/projects/pothole/map_3d.jpg",
        caption: "Live 3D PyDeck Repair Console with P1/P2/P3 Severity Fly-To",
        dark: true
      },
      {
        type: "image",
        src: "assets/projects/pothole/work_order.jpg",
        caption: "Printable Municipal Maintenance Work-Order & GeoJSON Export",
        dark: false
      }
    ],
    bullets: [
      "Evaluated across 402 multi-weather test frames (694 potholes) reaching 0.845 Box mAP@50 and 0.841 Mask mAP@50 at 36.2 FPS (27.6 ms/img).",
      "Distilled Intel RealSense D415 3D depth planes (1,050 potholes, 3.7 mm RMSE) into RGB severity classification (Spearman rho = 0.6198, 96.37% within-1-tier).",
      "100% corridor detection recall and 87.0 ms mean phone-to-3D-map latency with 5 m spatial merging across passes.",
      "Includes HTTPS mobile QR scanner, GeoJSON/CSV exports, and 31/31 passing unittest + Playwright headless checks."
    ]
  },
  {
    id: "dpdp",
    category: "genai-med",
    badge: "03 · GenAI Security & Full-Stack",
    date: "Nov 2026",
    title: "Privacy Gateway AI — DPDP LLM Compliance Control Plane",
    summary:
      "Eight-stage enterprise LLM PII compliance proxy (Detect → Mask → Verify → Forward → Inspect → Restore → Audit) combining Presidio/Indic NER, AES-256-GCM Redis token vaults, HMAC-SHA256 gates, and 6-role JWT/bcrypt RBAC.",
    kpis: [
      { val: "8-Stage Pipe", lbl: "Zero raw-PII outbound egress" },
      { val: "AES-256-GCM", lbl: "Redis vault + 3 token formats" },
      { val: "6-Role RBAC", lbl: "Forged-token block + audit" }
    ],
    tags: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Redis", "Presidio", "Docker"],
    repo: "https://github.com/madhuprasadr1/DPDP-Compliance-Generative-AI-Gateway",
    media: [
      {
        type: "image",
        src: "assets/projects/dpdp/gateway_pipeline.jpg",
        caption: "3-Pane Gateway Studio: PII Span Highlight, AES-GCM Vault & Restoration Trace",
        dark: false
      },
      {
        type: "image",
        src: "assets/projects/dpdp/governance_audit.jpg",
        caption: "Purpose-Bound Role Restoration Matrix & Zero-PII Audit Log",
        dark: false
      }
    ],
    bullets: [
      "Deterministic 8-stage pipeline integrating Presidio, spaCy NER, contextual Hinglish/Indic recognizers, and Verhoeff/Mod-36/PAN/Luhn checksum validators.",
      "Real AES-256-GCM Redis TTL vaulting supporting cryptographic random, typed sequential, and format-preserving placeholders.",
      "Fail-closed HMAC-SHA256 SecurityGate checking outbound text before routing to Gemini, OpenAI, or policy-gated local SLMs.",
      "Built 4 React + TypeScript workspaces backed by PostgreSQL zero-raw-PII audit ledgers and role-based unmasking policies."
    ]
  },
  {
    id: "neuro",
    category: "forecast-cloud",
    badge: "04 · Multi-Cloud FinOps & MLOps",
    date: "Oct 2026",
    title: "NeuroSwarmOpti — Autonomous Cloud Cost Intelligence",
    summary:
      "Multi-cloud cost & telemetry intelligence across AWS, Azure, and GCP combining CloudWatch/Monitor streams, LightGBM SKU right-sizing, Isolation Forest anomaly checks, Borg PyTorch resilience, PPO policies, and 10-min auto-rollback.",
    kpis: [
      { val: "99.67% Acc", lbl: "LightGBM right-sizing (0.9967 F1)" },
      { val: "0.8416 AUC", lbl: "Isolation Forest (n=55,514)" },
      { val: "R² 0.93 / PPO", lbl: "Spend forecast + 29/29 pytest" }
    ],
    tags: ["LightGBM", "PyTorch + PPO", "Isolation Forest", "AWS / Azure / GCP", "FastAPI"],
    repo: "https://github.com/madhuprasadr1/NeuroSwarmOpti-AI-Powered-Cloud-Cost-Resource-Intelligence",
    media: [
      {
        type: "image",
        src: "assets/projects/neuro/ai_rightsizing.jpg",
        caption: "AI Right-Sizing Engine: LightGBM, Borg Resilience & PPO Consensus",
        dark: false
      },
      {
        type: "image",
        src: "assets/projects/neuro/auto_rollback.jpg",
        caption: "600s Post-Optimization Finite State Machine & Auto-Rollback Safeguard",
        dark: false
      },
      {
        type: "image",
        src: "assets/projects/neuro/live_telemetry.jpg",
        caption: "Live Telemetry Stream vs. 85% Safety Threshold Monitoring",
        dark: false
      }
    ],
    bullets: [
      "Integrates live AWS STS session tokens, CloudWatch/Monitor ingestion, EBS gp2-to-gp3 tuning, and AWS SQS / GCP PubSub / Azure Queue dispatching.",
      "600-second automated post-optimization health monitor triggering instant SKU rollback on >85% CPU saturation breach.",
      "5-model suite: 99.67% right-sizing LightGBM, 0.8416 ROC-AUC anomaly detector, R²=0.93 daily spend forecaster ($34.29 MAE), and PyTorch Borg/PPO models.",
      "Environment-aware optimization policies (PROD conservative approval vs. DEV auto-rightsize) verified by 29/29 passing pytest checks."
    ]
  },
  {
    id: "drishti",
    category: "genai-med cv",
    badge: "05 · Offline Clinical AI (SIH)",
    date: "Aug – Oct 2026",
    title: "DrishtiSetu — Explainable Diabetic Retinopathy Screening",
    summary:
      "16-module offline MATLAB & Simulink PHC screening system featuring ResNet-50 5-level ICDR grading, Lesion/Vessel U-Nets, temperature scaling (T=2.1414), OOD/entropy gating, Grad-CAM explainability, and 3D retinal vascular modeling.",
    kpis: [
      { val: "16 Modules", lbl: "100% offline PHC & Simulink" },
      { val: "T = 2.1414", lbl: "Uncertainty + OOD safety gate" },
      { val: "36 / 36 Pass", lbl: "Clinical regression tests" }
    ],
    tags: ["MATLAB", "Simulink", "ResNet-50", "U-Net", "Grad-CAM", "SQLite"],
    repo: "https://github.com/madhuprasadr1/DrishtiSetu-SIH",
    extVideo: "https://youtu.be/qFzCdkRTA2U",
    media: [
      {
        type: "youtube",
        youtubeId: "qFzCdkRTA2U",
        poster: "assets/projects/drishti/clinical_report.jpg",
        caption: "Project Demo Video (YouTube): Complete 16-Module Offline DR Walkthrough",
        dark: false
      },
      {
        type: "image",
        src: "assets/projects/drishti/clinical_report.jpg",
        caption: "6-Panel Clinical Screening Report with Grad-CAM, Lesions & Safety Gate",
        dark: false
      },
      {
        type: "image",
        src: "assets/projects/drishti/retina_3d.jpg",
        caption: "Decoupled 3D Retinal Vascular Relief Mesh & Synthetic OCT B-Scan",
        dark: true
      }
    ],
    bullets: [
      "Decoupled architecture guarantees primary DR diagnosis and referral proceed even if optional 3D structural rendering encounters hardware limits.",
      "Combines image quality triage, CLAHE normalization, ResNet-50 5-level ICDR grading, and U-Net vessel/lesion segmentation.",
      "Temperature calibration (T=2.1414) + Shannon entropy/OOD gating routes borderline scans to human ophthalmologist review.",
      "Tracks quantitative Disc-Diameter lesion distances, SQLite append-only audit trails, and discrete-event Simulink PHC clinic queues (36/36 tests)."
    ]
  },
  {
    id: "brats",
    category: "genai-med cv",
    badge: "06 · Medical 3D Deep Learning",
    date: "Jul 2026",
    title: "Brain Tumour MRI Enhancement & 3D U-Net (BraTS)",
    summary:
      "TensorFlow 4-class volumetric 3D U-Net (Dice + sparse cross-entropy) fusing FLAIR, T1ce, and T2 MRI sequences with percentile clipping, per-slice CLAHE enhancement, resumable checkpoints, and 3D Slicer / ITK-SNAP NIfTI exports.",
    kpis: [
      { val: "4-Class 3D", lbl: "Dice + Sparse CE loss net" },
      { val: "FLAIR/T1ce/T2", lbl: "Multi-modal NIfTI stacking" },
      { val: "3D Slicer", lbl: "Full-res clinical NIfTI out" }
    ],
    tags: ["TensorFlow", "3D U-Net", "NIfTI", "OpenCV CLAHE", "ITK-SNAP"],
    repo: "https://github.com/madhuprasadr1/Brain-Tumour-MRI-Enhancement-3D-Segmentation",
    media: [
      {
        type: "image",
        src: "assets/projects/brats/flair_pred.jpg",
        caption: "Enhanced FLAIR MRI Input vs. 4-Class 3D U-Net Tumour Prediction",
        dark: true
      },
      {
        type: "image",
        src: "assets/projects/brats/t1ce_3d.jpg",
        caption: "Multi-Planar T1ce Contrast-Enhanced NIfTI Volume Inspection",
        dark: true
      },
      {
        type: "image",
        src: "assets/projects/brats/seg_mask_3d.jpg",
        caption: "Full-Resolution 3D Segmentation Overlay Export for 3D Slicer / ITK-SNAP",
        dark: true
      }
    ],
    bullets: [
      "Deterministic NIfTI volume preprocessor applying non-zero percentile intensity clipping and slice-wise CLAHE contrast enhancement.",
      "Reusable TensorFlow Keras Sequence loader and 3D U-Net architecture outputting BraTS labels 0, 1, 2, 4 plus voxel probability volumes.",
      "Resumable checkpoint training, per-epoch Dice metrics, and clean PNG + NIfTI spatial-metadata-preserved exports."
    ]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const scrollBar = document.getElementById("scroll-progress");
  const header = document.getElementById("site-header");
  const portraitImg = document.getElementById("portrait-img");
  const portraitCard = document.getElementById("portrait-card");

  // Smooth Curtain Reveal for Studio Portrait
  const revealPortrait = () => {
    requestAnimationFrame(() => portraitImg.classList.add("revealed"));
  };
  if (portraitImg.complete) {
    setTimeout(revealPortrait, 120);
  } else {
    portraitImg.addEventListener("load", () => setTimeout(revealPortrait, 80));
  }

  // Subtle 3D Tilt on Portrait Hover
  if (portraitCard && window.matchMedia("(pointer: fine)").matches) {
    portraitCard.addEventListener("pointermove", (e) => {
      const r = portraitCard.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      portraitCard.style.transform = `rotateY(${nx * 6}deg) rotateX(${-ny * 6}deg)`;
    });
    portraitCard.addEventListener("pointerleave", () => {
      portraitCard.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  // Scroll Progress + Active Nav Links
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = ["projects", "about", "skills", "education", "contact"].map((id) =>
    document.getElementById(id)
  );

  const onScroll = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    scrollBar.style.width = `${h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0}%`;
    header.classList.toggle("scrolled", window.scrollY > 18);

    let activeId = "";
    for (const sec of sections) {
      if (sec && window.scrollY + 140 >= sec.offsetTop) activeId = sec.id;
    }
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile Menu Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const closeDrawer = document.getElementById("close-drawer");
  const setDrawer = (open) => {
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
  };
  menuToggle.addEventListener("click", () => setDrawer(true));
  closeDrawer.addEventListener("click", () => setDrawer(false));
  document.querySelectorAll(".drawer-link").forEach((l) => l.addEventListener("click", () => setDrawer(false)));

  // Helper: Render Individual Slide Content
  const createSlideElement = (item, isActive, isModal = false) => {
    const slide = document.createElement("div");
    slide.className = `${isModal ? "modal-slide" : "media-slide"}${item.dark ? " dark-stage" : ""}${isActive ? " active" : ""}`;

    if (item.type === "video") {
      const vid = document.createElement("video");
      vid.src = item.src;
      if (item.poster) vid.poster = item.poster;
      vid.muted = true;
      vid.loop = true;
      vid.playsInline = true;
      vid.preload = "metadata";
      vid.controls = isModal || false;
      if (!isModal) {
        vid.autoplay = true;
      }
      slide.appendChild(vid);
    } else if (item.type === "youtube") {
      if (isModal) {
        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube.com/embed/${item.youtubeId}?rel=0`;
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        slide.appendChild(iframe);
      } else {
        const img = document.createElement("img");
        img.src = item.poster;
        img.alt = item.caption;
        img.loading = "lazy";
        slide.appendChild(img);
        const playOverlay = document.createElement("button");
        playOverlay.type = "button";
        playOverlay.className = "btn btn-accent btn-sm";
        playOverlay.style.cssText = "position:absolute; z-index:4; box-shadow:0 10px 30px rgba(0,0,0,0.45);";
        playOverlay.textContent = "▶ Play Project Demo Video";
        slide.appendChild(playOverlay);
      }
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption;
      img.loading = "lazy";
      slide.appendChild(img);
    }
    return slide;
  };

  // Render All 6 Project Cards with Crossfade Galleries
  const grid = document.getElementById("projects-grid");

  PROJECTS.forEach((proj) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    card.dataset.category = proj.category;

    // Carousel Viewport
    const carousel = document.createElement("div");
    carousel.className = "media-carousel";

    let currentIndex = 0;
    const slides = proj.media.map((m, idx) => {
      const el = createSlideElement(m, idx === 0, false);
      if (m.type === "youtube") {
        const btn = el.querySelector("button");
        if (btn) btn.addEventListener("click", () => openModal(proj, idx));
      }
      carousel.appendChild(el);
      return el;
    });

    // Top overlay bar (Badge + Expand)
    const topBar = document.createElement("div");
    topBar.className = "media-top-bar";
    const typeBadge = document.createElement("span");
    const updateTypeBadge = (idx) => {
      const m = proj.media[idx];
      const isVid = m.type === "video" || m.type === "youtube";
      typeBadge.className = `media-badge${isVid ? " video-pill" : ""}`;
      typeBadge.textContent = m.type === "video" ? "DEMO VIDEO" : m.type === "youtube" ? "YOUTUBE DEMO" : `VIEW ${idx + 1}/${proj.media.length}`;
    };
    updateTypeBadge(0);

    const expandBtn = document.createElement("button");
    expandBtn.className = "media-expand-btn";
    expandBtn.type = "button";
    expandBtn.textContent = "Inspect Gallery ↗";
    expandBtn.addEventListener("click", () => openModal(proj, currentIndex));

    topBar.append(typeBadge, expandBtn);
    carousel.appendChild(topBar);

    // Bottom Carousel Controls
    const ctrlBar = document.createElement("div");
    ctrlBar.className = "carousel-controls";
    const capPill = document.createElement("span");
    capPill.className = "carousel-caption-pill";
    capPill.textContent = proj.media[0].caption;

    const navWrap = document.createElement("div");
    navWrap.className = "carousel-nav";

    const dotsWrap = document.createElement("div");
    dotsWrap.className = "carousel-dots";
    const dots = proj.media.map((_, idx) => {
      const d = document.createElement("button");
      d.type = "button";
      d.className = `c-dot${idx === 0 ? " active" : ""}`;
      d.setAttribute("aria-label", `Show slide ${idx + 1}`);
      d.addEventListener("click", () => setSlide(idx));
      dotsWrap.appendChild(d);
      return d;
    });

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "carousel-btn";
    prevBtn.innerHTML = "&lsaquo;";
    prevBtn.setAttribute("aria-label", "Previous media");

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "carousel-btn";
    nextBtn.innerHTML = "&rsaquo;";
    nextBtn.setAttribute("aria-label", "Next media");

    const setSlide = (nextIdx) => {
      const n = proj.media.length;
      const prevIdx = currentIndex;
      currentIndex = (nextIdx + n) % n;
      if (prevIdx === currentIndex) return;

      const oldVid = slides[prevIdx].querySelector("video");
      if (oldVid) oldVid.pause();

      slides[prevIdx].classList.remove("active");
      dots[prevIdx].classList.remove("active");

      slides[currentIndex].classList.add("active");
      dots[currentIndex].classList.add("active");

      const newVid = slides[currentIndex].querySelector("video");
      if (newVid) newVid.play().catch(() => {});

      capPill.textContent = proj.media[currentIndex].caption;
      updateTypeBadge(currentIndex);
    };

    prevBtn.addEventListener("click", () => setSlide(currentIndex - 1));
    nextBtn.addEventListener("click", () => setSlide(currentIndex + 1));

    navWrap.append(prevBtn, dotsWrap, nextBtn);
    ctrlBar.append(capPill, navWrap);
    carousel.appendChild(ctrlBar);

    // Body Content
    const bodyEl = document.createElement("div");
    bodyEl.className = "project-body";
    bodyEl.innerHTML = `
      <div>
        <div class="project-meta">
          <span>${proj.badge}</span>
          <span class="date">${proj.date}</span>
        </div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.summary}</p>
      </div>
      <div>
        <div class="kpi-strip">
          ${proj.kpis
            .map(
              (k) => `
            <div>
              <div class="kpi-val">${k.val}</div>
              <div class="kpi-lbl">${k.lbl}</div>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="tag-list" style="margin-top:0.95rem;">
          ${proj.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
      <div class="card-footer">
        <button type="button" class="btn btn-primary btn-sm view-details-btn">View Architecture &amp; Media &rarr;</button>
        <div style="display:flex; gap:1rem; align-items:center;">
          ${proj.extVideo ? `<a href="${proj.extVideo}" target="_blank" rel="noopener noreferrer" style="font-size:0.84rem; font-weight:600; color:var(--primary);">YouTube Demo &#8599;</a>` : ""}
          <a href="${proj.repo}" target="_blank" rel="noopener noreferrer" style="font-size:0.84rem; font-weight:600; color:var(--text);">GitHub Repo &#8599;</a>
        </div>
      </div>
    `;
    bodyEl.querySelector(".view-details-btn").addEventListener("click", () => openModal(proj, currentIndex));

    card.append(carousel, bodyEl);
    grid.appendChild(card);
  });

  // Reveal Observer (after cards render)
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Domain Filter Pills
  const filterBtns = document.querySelectorAll(".filter-pill");
  const cards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.dataset.filter;
      cards.forEach((c) => {
        const cats = (c.dataset.category || "").split(" ");
        c.classList.toggle("hidden", !(target === "all" || cats.includes(target)));
      });
    });
  });

  // Fullscreen Media & Case-Study Modal
  const modalBackdrop = document.getElementById("case-modal");
  const modalClose = document.getElementById("modal-close");
  const mKicker = document.getElementById("modal-kicker");
  const mTitle = document.getElementById("modal-title");
  const mStage = document.getElementById("modal-media-stage");
  const mThumbs = document.getElementById("modal-thumbs");
  const mOverview = document.getElementById("modal-overview");
  const mBullets = document.getElementById("modal-bullets");
  const mRepo = document.getElementById("modal-repo");
  const mExtVid = document.getElementById("modal-video-ext");

  let activeModalSlides = [];
  let activeModalIdx = 0;

  const setModalSlide = (idx) => {
    const btns = Array.from(mThumbs.children);
    const oldVid = activeModalSlides[activeModalIdx]?.querySelector("video");
    if (oldVid) oldVid.pause();

    activeModalSlides.forEach((s, i) => s.classList.toggle("active", i === idx));
    btns.forEach((b, i) => b.classList.toggle("active", i === idx));
    activeModalIdx = idx;

    const newVid = activeModalSlides[idx]?.querySelector("video");
    if (newVid) newVid.play().catch(() => {});
  };

  function openModal(proj, startIdx = 0) {
    mKicker.textContent = `${proj.badge} · ${proj.date}`;
    mTitle.textContent = proj.title;
    mOverview.textContent = proj.summary;
    mRepo.href = proj.repo;

    if (proj.extVideo) {
      mExtVid.href = proj.extVideo;
      mExtVid.style.display = "inline-flex";
    } else {
      mExtVid.style.display = "none";
    }

    mStage.innerHTML = "";
    mThumbs.innerHTML = "";
    activeModalIdx = startIdx;
    activeModalSlides = proj.media.map((m, idx) => {
      const slide = createSlideElement(m, idx === startIdx, true);
      mStage.appendChild(slide);

      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = `modal-thumb-btn${idx === startIdx ? " active" : ""}`;
      thumb.textContent = m.type === "video" || m.type === "youtube" ? `▶ ${m.type === "youtube" ? "YouTube Video" : "Demo Video"}` : m.caption.split(":")[0];
      thumb.addEventListener("click", () => setModalSlide(idx));
      mThumbs.appendChild(thumb);
      return slide;
    });

    mBullets.innerHTML = "";
    proj.bullets.forEach((b) => {
      const li = document.createElement("li");
      li.textContent = b;
      mBullets.appendChild(li);
    });

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const activeVid = activeModalSlides[startIdx]?.querySelector("video");
    if (activeVid) activeVid.play().catch(() => {});
  }

  const closeModal = () => {
    mStage.querySelectorAll("video").forEach((v) => v.pause());
    mStage.querySelectorAll("iframe").forEach((f) => (f.src = ""));
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Toast & Copy Actions
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  };

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.dataset.copy;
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

  const getDraft = () => ({
    subject: document.getElementById("sender-subject").value.trim() || "Onsite AI/ML Internship Inquiry — Madhu Prasad R",
    body: `Hi Madhu,\n\n${document.getElementById("sender-body").value.trim()}\n\nBest regards,\n${document.getElementById("sender-name").value.trim() || "Recruiter"}`
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const { subject, body } = getDraft();
    window.location.href = `mailto:madhuprasadr1@gmail.com?cc=madhuprasadrdvg4@gmail.com&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showToast("Opening email draft to madhuprasadr1@gmail.com");
  });

  copyDraftBtn.addEventListener("click", async () => {
    const { subject, body } = getDraft();
    const full = `To: madhuprasadr1@gmail.com, madhuprasadrdvg4@gmail.com\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(full);
      showToast("Draft message copied to clipboard");
    } catch {
      showToast("Ready to send to madhuprasadr1@gmail.com");
    }
  });

  // Live IST Footer Time
  const clockEl = document.getElementById("ist-clock");
  const tickClock = () => {
    try {
      const t = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(new Date());
      clockEl.textContent = `DAVANAGERE, IN · ${t.toUpperCase()} IST`;
    } catch {
      clockEl.textContent = "DAVANAGERE, INDIA";
    }
  };
  tickClock();
  setInterval(tickClock, 30000);
});
