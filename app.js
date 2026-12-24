/* ==========================================================================
   Madhu Prasad R — Times New Roman Obsidian Portfolio
   Real-Time Canvas Halftone Dot-Matrix Portrait + Crossfade Galleries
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
      { val: "92.62<span>%</span> mAP", lbl: "MetroStation CCTV (n=468)" },
      { val: "<span>-</span>40.3<span>%</span> Gini", lbl: "Anti-herding (30 seeds)" },
      { val: "31 / 31 Pass", lbl: "Automated unit & API tests" }
    ],
    tags: ["Python", "PyTorch", "YOLO26s", "ONNX Runtime", "LightGBM", "FastAPI", "SQLite"],
    repo: "https://github.com/madhuprasadr1/MINI-PROJECT-METRO-SARATHI",
    media: [
      {
        type: "video",
        src: "assets/projects/metro/demo.mp4",
        poster: "assets/projects/metro/studio_12ch.jpg",
        caption: "Live Demo Video: 12-Channel Station UI, Counts & Route Planner"
      },
      {
        type: "image",
        src: "assets/projects/metro/studio_12ch.jpg",
        caption: "12-Channel Camera Studio (Platforms, Staircases, Coaches, Exits)"
      },
      {
        type: "image",
        src: "assets/projects/metro/coach_ablation.jpg",
        caption: "2x2 Model Ablation: YOLO26s CrowdHuman vs. MetroStation & Student Heatmaps"
      },
      {
        type: "image",
        src: "assets/projects/metro/platform_board.jpg",
        caption: "Arriving Train Platform Board & Distributed EBC Boarding Guidance"
      },
      {
        type: "image",
        src: "assets/projects/metro/passenger_guide.jpg",
        caption: "BMRCL 83-Station Shortest-Path & Hourly Ridership Planner"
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
      { val: "96.37<span>%</span>", lbl: "Within-1-tier severity accuracy" },
      { val: "74.6<span>%</span> Merge", lbl: "5m spatial dedupe (31/31 tests)" }
    ],
    tags: ["YOLO26s-seg", "BoT-SORT", "OpenCV", "PyDeck 3D", "SQLite", "FastAPI"],
    repo: "https://github.com/madhuprasadr1/Pothole-segmentation-and-prioritization",
    media: [
      {
        type: "video",
        src: "assets/projects/pothole/demo.mp4",
        poster: "assets/projects/pothole/studio_dashboard.jpg",
        caption: "Live README Video: Real-Time Pothole Segmentation & Severity Tracking"
      },
      {
        type: "image",
        src: "assets/projects/pothole/studio_dashboard.jpg",
        caption: "AI Road Studio: Drag-and-Drop Segmentation & Severity Output"
      },
      {
        type: "image",
        src: "assets/projects/pothole/map_3d.jpg",
        caption: "Live 3D PyDeck Repair Console with P1/P2/P3 Severity Fly-To"
      },
      {
        type: "image",
        src: "assets/projects/pothole/work_order.jpg",
        caption: "Printable Municipal Maintenance Work-Order & GeoJSON Export"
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
      { val: "AES<span>-</span>256<span>-</span>GCM", lbl: "Redis vault + 3 token formats" },
      { val: "6-Role RBAC", lbl: "Forged-token block + audit" }
    ],
    tags: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Redis", "Presidio", "Docker"],
    repo: "https://github.com/madhuprasadr1/DPDP-Compliance-Generative-AI-Gateway",
    media: [
      {
        type: "image",
        src: "assets/projects/dpdp/gateway_pipeline.jpg",
        caption: "3-Pane Gateway Studio: PII Span Highlight, AES-GCM Vault & Restoration Trace"
      },
      {
        type: "image",
        src: "assets/projects/dpdp/governance_audit.jpg",
        caption: "Purpose-Bound Role Restoration Matrix & Zero-PII Audit Log"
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
      { val: "99.67<span>%</span> Acc", lbl: "LightGBM right-sizing (0.9967 F1)" },
      { val: "0.8416 AUC", lbl: "Isolation Forest (n=55,514)" },
      { val: "R² 0.93 / PPO", lbl: "Spend forecast + 29/29 pytest" }
    ],
    tags: ["LightGBM", "PyTorch + PPO", "Isolation Forest", "AWS / Azure / GCP", "FastAPI"],
    repo: "https://github.com/madhuprasadr1/NeuroSwarmOpti-AI-Powered-Cloud-Cost-Resource-Intelligence",
    media: [
      {
        type: "image",
        src: "assets/projects/neuro/ai_rightsizing.jpg",
        caption: "AI Right-Sizing Engine: LightGBM, Borg Resilience & PPO Consensus"
      },
      {
        type: "image",
        src: "assets/projects/neuro/auto_rollback.jpg",
        caption: "600s Post-Optimization Finite State Machine & Auto-Rollback Safeguard"
      },
      {
        type: "image",
        src: "assets/projects/neuro/live_telemetry.jpg",
        caption: "Live Telemetry Stream vs. 85% Safety Threshold Monitoring"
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
      { val: "T <span>=</span> 2.1414", lbl: "Uncertainty + OOD safety gate" },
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
        caption: "Project Demo Video (YouTube): Complete 16-Module Offline DR Walkthrough"
      },
      {
        type: "image",
        src: "assets/projects/drishti/clinical_report.jpg",
        caption: "6-Panel Clinical Screening Report with Grad-CAM, Lesions & Safety Gate"
      },
      {
        type: "image",
        src: "assets/projects/drishti/retina_3d.jpg",
        caption: "Decoupled 3D Retinal Vascular Relief Mesh & Synthetic OCT B-Scan"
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
      { val: "FLAIR / T1ce / T2", lbl: "Multi-modal NIfTI stacking" },
      { val: "3D Slicer", lbl: "Full-res clinical NIfTI out" }
    ],
    tags: ["TensorFlow", "3D U-Net", "NIfTI", "OpenCV CLAHE", "ITK-SNAP"],
    repo: "https://github.com/madhuprasadr1/Brain-Tumour-MRI-Enhancement-3D-Segmentation",
    media: [
      {
        type: "image",
        src: "assets/projects/brats/flair_pred.jpg",
        caption: "Enhanced FLAIR MRI Input vs. 4-Class 3D U-Net Tumour Prediction"
      },
      {
        type: "image",
        src: "assets/projects/brats/t1ce_3d.jpg",
        caption: "Multi-Planar T1ce Contrast-Enhanced NIfTI Volume Inspection"
      },
      {
        type: "image",
        src: "assets/projects/brats/seg_mask_3d.jpg",
        caption: "Full-Resolution 3D Segmentation Overlay Export for 3D Slicer / ITK-SNAP"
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
  const body = document.body;
  const scrollBar = document.getElementById("scroll-progress");
  const navPill = document.getElementById("nav-pill");
  const motionBtn = document.getElementById("motion-toggle");
  const motionIcon = document.getElementById("motion-icon");
  const motionLabel = document.getElementById("motion-label");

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

  // Scroll Progress + Active Nav Highlighting (using true document offsets)
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = ["work", "about", "stack", "education", "contact"].map((id) =>
    document.getElementById(id)
  );

  const revealVisibleNodes = () => {
    const vh = window.innerHeight || 900;
    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh * 1.05) {
        el.classList.add("visible");
      }
    });
  };

  const onScroll = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    scrollBar.style.width = `${h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0}%`;
    navPill.classList.toggle("scrolled", window.scrollY > 40);

    let currentId = "";
    if (window.scrollY > 240) {
      for (const sec of sections) {
        if (!sec) continue;
        const topDoc = sec.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY + 200 >= topDoc) currentId = sec.id;
      }
    }
    navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`));
    revealVisibleNodes();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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
  document.querySelectorAll(".drawer-link").forEach((l) => l.addEventListener("click", () => toggleDrawer(false)));

  // Helper: Slide Content
  const createSlideEl = (item, isActive, isModal = false) => {
    const slide = document.createElement("div");
    slide.className = `${isModal ? "modal-slide" : "media-slide"}${isActive ? " active" : ""}`;

    if (item.type === "video") {
      const vid = document.createElement("video");
      vid.src = item.src;
      if (item.poster) vid.poster = item.poster;
      vid.muted = true;
      vid.loop = true;
      vid.playsInline = true;
      vid.preload = "metadata";
      vid.controls = isModal || false;
      if (!isModal) vid.autoplay = true;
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

        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "btn-pill btn-pill-accent btn-sm";
        playBtn.style.cssText = "position:absolute; z-index:4; box-shadow:0 12px 32px rgba(0,0,0,0.65);";
        playBtn.textContent = "▶ Play Project Demo Video";
        slide.appendChild(playBtn);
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

  // Render All 6 Cards
  const grid = document.getElementById("projects-grid");

  PROJECTS.forEach((proj) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    card.dataset.category = proj.category;

    const carousel = document.createElement("div");
    carousel.className = "media-carousel";

    let currentIdx = 0;
    const slides = proj.media.map((m, idx) => {
      const el = createSlideEl(m, idx === 0, false);
      if (m.type === "youtube") {
        const b = el.querySelector("button");
        if (b) b.addEventListener("click", () => openModal(proj, idx));
      }
      carousel.appendChild(el);
      return el;
    });

    const topBar = document.createElement("div");
    topBar.className = "media-top-bar";
    const typeBadge = document.createElement("span");
    const syncBadge = (idx) => {
      const m = proj.media[idx];
      const isVid = m.type === "video" || m.type === "youtube";
      typeBadge.className = `media-badge${isVid ? " video-pill" : ""}`;
      typeBadge.textContent = m.type === "video" ? "DEMO VIDEO" : m.type === "youtube" ? "YOUTUBE DEMO" : `VIEW ${idx + 1}/${proj.media.length}`;
    };
    syncBadge(0);

    const expandBtn = document.createElement("button");
    expandBtn.type = "button";
    expandBtn.className = "media-expand-btn";
    expandBtn.textContent = "Inspect Gallery ↗";
    expandBtn.addEventListener("click", () => openModal(proj, currentIdx));

    topBar.append(typeBadge, expandBtn);
    carousel.appendChild(topBar);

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
      const oldIdx = currentIdx;
      currentIdx = (nextIdx + n) % n;
      if (oldIdx === currentIdx) return;

      const oldVid = slides[oldIdx].querySelector("video");
      if (oldVid) oldVid.pause();

      slides[oldIdx].classList.remove("active");
      dots[oldIdx].classList.remove("active");

      slides[currentIdx].classList.add("active");
      dots[currentIdx].classList.add("active");

      const newVid = slides[currentIdx].querySelector("video");
      if (newVid) newVid.play().catch(() => {});

      capPill.textContent = proj.media[currentIdx].caption;
      syncBadge(currentIdx);
    };

    prevBtn.addEventListener("click", () => setSlide(currentIdx - 1));
    nextBtn.addEventListener("click", () => setSlide(currentIdx + 1));

    navWrap.append(prevBtn, dotsWrap, nextBtn);
    ctrlBar.append(capPill, navWrap);
    carousel.appendChild(ctrlBar);

    const bodyEl = document.createElement("div");
    bodyEl.className = "project-body";
    bodyEl.innerHTML = `
      <div>
        <div class="project-meta-row">
          <span class="project-badge">${proj.badge}</span>
          <span class="editorial-label">${proj.date}</span>
        </div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-summary">${proj.summary}</p>
      </div>
      <div>
        <div class="project-metrics-strip">
          ${proj.kpis
            .map(
              (k) => `
            <div>
              <div class="pm-val">${k.val}</div>
              <div class="pm-lbl">${k.lbl}</div>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="tag-row" style="margin-top:0.95rem;">
          ${proj.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
      <div class="card-actions">
        <button type="button" class="btn-pill btn-pill-accent btn-sm open-case-btn">Architecture &amp; Media &rarr;</button>
        <div style="display:flex; gap:1rem; align-items:center;">
          ${proj.extVideo ? `<a href="${proj.extVideo}" target="_blank" rel="noopener noreferrer" class="link-underline">YouTube Demo &#8599;</a>` : ""}
          <a href="${proj.repo}" target="_blank" rel="noopener noreferrer" class="link-underline">GitHub &#8599;</a>
        </div>
      </div>
    `;
    bodyEl.querySelector(".open-case-btn").addEventListener("click", () => openModal(proj, currentIdx));

    card.append(carousel, bodyEl);
    grid.appendChild(card);
  });

  // Scroll Reveal Observer + Immediate Pre-Viewport Sweep
  revealVisibleNodes();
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
      { threshold: 0.02, rootMargin: "160px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
  window.addEventListener("hashchange", () => setTimeout(revealVisibleNodes, 60));
  window.addEventListener("load", () => setTimeout(revealVisibleNodes, 60));

  // Work Filter Pills
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        card.classList.toggle("hidden", !(filter === "all" || cats.includes(filter)));
      });
    });
  });

  // Case Study Modal
  const modal = document.getElementById("case-modal");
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
      const slide = createSlideEl(m, idx === startIdx, true);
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

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    body.style.overflow = "hidden";
    const activeVid = activeModalSlides[startIdx]?.querySelector("video");
    if (activeVid) activeVid.play().catch(() => {});
  }

  const closeModal = () => {
    mStage.querySelectorAll("video").forEach((v) => v.pause());
    mStage.querySelectorAll("iframe").forEach((f) => (f.src = ""));
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    body.style.overflow = "";
  };

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Toast & Copy Chips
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

  const buildDraftText = () => ({
    subject: document.getElementById("sender-subject").value.trim() || "Onsite AI/ML Internship Inquiry — Madhu Prasad R",
    body: `Hi Madhu,\n\n${document.getElementById("sender-body").value.trim()}\n\nBest regards,\n${document.getElementById("sender-name").value.trim() || "Visitor"}`
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const { subject, body: mailBody } = buildDraftText();
    window.location.href = `mailto:madhuprasadr1@gmail.com?cc=madhuprasadrdvg4@gmail.com&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyMailSafe(mailBody))}`;
    showToast("Opening email draft to madhuprasadr1@gmail.com");
  });

  function bodyMailSafe(s) {
    return s || "";
  }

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
  // CRISP HIGH-RESOLUTION HALFTONE PORTRAIT + SCROLL DISPERSION PARTICLES
  // Renders assets/madhu-portrait.jpg sharp at rest (100% clarity),
  // wakes reactive hover ripples near cursor, and dissolves into particles on scroll.
  // =========================================================================
  const sourceImg = document.getElementById("portrait-source");
  const canvas = document.getElementById("portrait-canvas");
  const ctx = canvas.getContext("2d");

  let dots = [];
  let cw = 0;
  let ch = 0;
  let dpr = 1;
  let mouse = { x: -9999, y: -9999, active: false };

  function buildPortraitDots() {
    if (!sourceImg.complete || sourceImg.naturalWidth === 0) return;

    const rect = canvas.getBoundingClientRect();
    if (rect.width < 40) return;

    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = Math.floor(rect.width);
    ch = Math.floor(rect.height);
    canvas.width = Math.floor(cw * dpr);
    canvas.height = Math.floor(ch * dpr);

    // Dense grid for clean particle dissolve when scrolling or hovering
    const gridCols = cw < 340 ? 96 : 136;
    const gridRows = cw < 340 ? 96 : 136;
    const off = document.createElement("canvas");
    off.width = gridCols;
    off.height = gridRows;
    const octx = off.getContext("2d", { willReadFrequently: true });
    octx.drawImage(sourceImg, 0, 0, gridCols, gridRows);
    const data = octx.getImageData(0, 0, gridCols, gridRows).data;

    dots = [];
    const cellW = cw / gridCols;
    const cellH = ch / gridRows;

    for (let gy = 0; gy < gridRows; gy++) {
      for (let gx = 0; gx < gridCols; gx++) {
        const idx = (gy * gridCols + gx) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];

        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        const nx = (gx / gridCols - 0.5) * 2;
        const ny = (gy / gridRows - 0.45) * 2;
        const radial = Math.sqrt(nx * nx * 1.05 + ny * ny * 0.9);
        const mask = Math.max(0, Math.min(1, 1 - Math.pow(radial, 3.6)));
        const effLum = lum * mask;

        if (effLum > 0.06) {
          const hx = (gx + 0.5) * cellW;
          const hy = (gy + 0.5) * cellH;
          const angle = Math.atan2(hy - ch * 0.44, hx - cw * 0.5) + (Math.random() - 0.5) * 0.65;
          const spread = 42 + Math.random() * 140;

          dots.push({
            hx,
            hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            dxScroll: Math.cos(angle) * spread,
            dyScroll: -28 - Math.abs(Math.sin(angle)) * 115 - Math.random() * 75,
            r: Math.max(0.65, (0.35 + effLum * 0.85) * (cellW * 0.48)),
            color: `rgb(${Math.min(255, Math.round(r * 1.08))}, ${Math.min(255, Math.round(g * 1.05))}, ${Math.min(255, Math.round(b * 1.02))})`,
            alpha: Math.min(1, 0.42 + effLum * 0.9)
          });
        }
      }
    }
  }

  if (sourceImg.complete && sourceImg.naturalWidth > 0) {
    buildPortraitDots();
  } else {
    sourceImg.addEventListener("load", buildPortraitDots);
  }
  window.addEventListener("resize", buildPortraitDots);

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.active = true;
  });
  canvas.addEventListener("pointerleave", () => {
    mouse.active = false;
  });

  function animatePortrait() {
    const scrollRatio = Math.min(1, window.scrollY / 320);

    if (!motionEnabled) {
      sourceImg.style.opacity = "1";
      requestAnimationFrame(animatePortrait);
      return;
    }

    // Keep base portrait 100% sharp at top; crossfade smoothly into particle dissolve on scroll
    const baseOpacity = Math.max(0, 1 - scrollRatio * 3.1);
    sourceImg.style.opacity = String(baseOpacity);

    const dissolveWeight = Math.min(1, scrollRatio * 3.2);
    const fadeOut = Math.max(0, 1 - Math.max(0, scrollRatio - 0.25) / 0.75);

    if (dots.length > 0) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      const repulseRadius = 72;
      const drawCanvas = dissolveWeight > 0.02 || mouse.active;

      if (drawCanvas && fadeOut > 0.01) {
        for (let i = 0; i < dots.length; i++) {
          const p = dots[i];
          const tx = p.hx + p.dxScroll * scrollRatio * scrollRatio;
          const ty = p.hy + p.dyScroll * scrollRatio * scrollRatio;

          let hoverWeight = 0;
          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < repulseRadius && dist > 0.1) {
              const norm = (repulseRadius - dist) / repulseRadius;
              hoverWeight = norm * 0.85;
              p.vx += (dx / dist) * norm * 3.6;
              p.vy += (dy / dist) * norm * 3.6;
            }
          }

          p.vx = (p.vx + (tx - p.x) * 0.16) * 0.76;
          p.vy = (p.vy + (ty - p.y) * 0.16) * 0.76;
          p.x += p.vx;
          p.y += p.vy;

          const speed = Math.hypot(p.vx, p.vy);
          const motionWake = Math.min(0.85, speed * 0.28);
          const particleAlpha = Math.max(dissolveWeight * fadeOut, Math.max(hoverWeight, motionWake));

          if (particleAlpha <= 0.03) continue;

          ctx.globalAlpha = Math.min(1, p.alpha * particleAlpha);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    }
    requestAnimationFrame(animatePortrait);
  }
  requestAnimationFrame(animatePortrait);
});
