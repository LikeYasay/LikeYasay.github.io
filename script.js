/* ==========================================================
   Lichael Ursulo — Portfolio interactions
   ========================================================== */
(() => {
  const EMAIL = "lichael.ursulo@gmail.com";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Data ---------------- */
  const figmaEmbed = (path, params) =>
    `https://embed.figma.com/proto/${path}?${params}&embed-host=share&scaling=scale-down&content-scaling=fixed&hide-ui=0`;

  const projects = [
    {
      id: "nurselink",
      type: "Capstone · Web & Mobile",
      title: "NurseLINK",
      subtitle: "Clinical tracking & scheduling for nursing students",
      desc: "Nursing students juggle duty hours, case logs, schedules and approvals across paper and chats. I designed one calm portal that brings it all together, with clear dashboards for students, quick approvals for clinical instructors, and compliance at a glance for admins.",
      meta: [["Role", "UI/UX Designer & PM"], ["Year", "2026"], ["Platform", "Web + Mobile"]],
      tags: ["Dashboard UX", "Scheduling", "Multi-role flows", "Research"],
      badge: "Presented at ICEEL 2026 · Tokyo",
      bg: "linear-gradient(135deg, #8d1b2c 0%, #5a0f1b 55%, #2a0710 100%)",
      visual: "browser",
      img: "assets/projects/nurselink.webp",
      imgW: 800, imgH: 397,
      embed: figmaEmbed("XA2A0O2kol7rNPYoTwC3BE/NurseLINK-Wireframe", "page-id=807%3A57874&node-id=807-58728&starting-point-node-id=807%3A58728"),
      link: "https://www.figma.com/proto/XA2A0O2kol7rNPYoTwC3BE/NurseLINK-Wireframe?page-id=807%3A57874&node-id=807-58728&starting-point-node-id=807%3A58728&t=0EYrJ8WrnsQN5eKM-1",
    },
    {
      id: "roomrelay",
      type: "ServiceNow Capstone · Web App",
      title: "RoomRelay AI",
      subtitle: "AI-assisted room readiness & shift handoff for hotels",
      desc: "Hotel rooms pass through many hands before a guest checks in. RoomRelay AI gives housekeepers, maintenance staff, supervisors and admins one role-based workspace: clean and inspect rooms, report and resolve defects, and hand off shifts with AI-generated briefings and readiness checks.",
      meta: [["Role", "UI/UX Designer"], ["Year", "2026"], ["Platform", "ServiceNow web app"]],
      tags: ["Role-based UX", "Task checklists", "AI briefings", "Hospitality ops"],
      badge: "Built on ServiceNow",
      bg: "linear-gradient(135deg, #1f8a7a 0%, #0f4d4a 50%, #072326 100%)",
      visual: "browser",
      img: "assets/projects/roomrelay.webp",
      imgW: 640, imgH: 317,
      embed: figmaEmbed("4t9lqnm3OlCHte1FFsNsor/RoomRelay-AI", "node-id=9-2435&page-id=0%3A1&starting-point-node-id=9%3A2435"),
      link: "https://www.figma.com/proto/4t9lqnm3OlCHte1FFsNsor/RoomRelay-AI?node-id=9-2435&page-id=0%3A1&t=YfLvJPBUHHKrvWIU-1",
    },
    {
      id: "bytezone",
      type: "Mobile App · Kotlin",
      title: "ByteZone",
      subtitle: "Integrated computer café management & reservation",
      desc: "Waiting for a free PC shouldn't be a guessing game. ByteZone lets gamers reserve a station, extend playtime, order snacks and track usage from their phone, while café staff see every seat in real time.",
      meta: [["Role", "Designer & Developer"], ["Year", "2024–2025"], ["Platform", "Android (Kotlin)"]],
      tags: ["Mobile UI", "Booking flow", "Ordering", "Usage tracking"],
      bg: "linear-gradient(135deg, #1fb8e6 0%, #165a9c 45%, #0b1030 100%)",
      visual: "phone",
      img: "assets/projects/bytezone-home.webp",
      imgW: 308, imgH: 686,
      img2: "assets/projects/bytezone-login.webp",
      alt: "ByteZone mobile home screen showing play hours and reservation status",
      alt2: "ByteZone mobile login screen",
      embed: figmaEmbed("i0pffrBQ1n1lKsfH5BVR6c/BYTZONE", "page-id=0%3A1&node-id=40-10&starting-point-node-id=3%3A15"),
      link: "https://www.figma.com/proto/i0pffrBQ1n1lKsfH5BVR6c/BYTZONE?page-id=0%3A1&node-id=40-10&starting-point-node-id=3%3A15&t=Jy17UyVAmpymLYzV-1",
    },
    {
      id: "campusconnect",
      type: "Web Platform",
      title: "CIT-U Campus Connect",
      subtitle: "Lost-and-found & student forum platform",
      desc: "A single place for the CIT-U community to report lost items, claim found ones and join campus discussions. I focused on obvious navigation, fast reporting and notifications that bring people back when their item turns up.",
      meta: [["Role", "UI/UX Designer"], ["Year", "2025"], ["Platform", "Responsive web"]],
      tags: ["Landing page", "Forms", "Community", "Notifications"],
      bg: "linear-gradient(135deg, #e0a91b 0%, #b5541a 50%, #6d1214 100%)",
      visual: "tall",
      img: "assets/projects/campusconnect.webp",
      imgW: 225, imgH: 450,
      embed: figmaEmbed("EWy38k20FofuI3uQUDsasH/Elective", "node-id=3-434&page-id=0%3A1&starting-point-node-id=3%3A434"),
      link: "https://www.figma.com/proto/EWy38k20FofuI3uQUDsasH/Elective?node-id=3-434&page-id=0%3A1&starting-point-node-id=3%3A434&t=na9soD72AQej31HV-1",
    },
    {
      id: "wildcart",
      type: "Mobile App · Marketplace",
      title: "WildCart",
      subtitle: "Mobile marketplace for the CIT-U community",
      desc: "A student-to-student marketplace for Wildcats. Browse listings, chat with sellers and meet up on campus, all wrapped in a bold maroon-and-gold identity that feels unmistakably CIT-U.",
      meta: [["Role", "UI/UX Designer"], ["Focus", "Brand + Mobile UI"], ["Platform", "iOS / Android"]],
      tags: ["Mobile UI", "E-commerce", "Branding", "Onboarding"],
      bg: "linear-gradient(135deg, #ffd23f 0%, #f2a516 55%, #b5651d 100%)",
      visual: "phone",
      img: "assets/projects/wildcart-home.webp",
      imgW: 474, imgH: 1053,
      img2: "assets/projects/wildcart-login.webp",
      statusBar: "#fcfaf6",
      statusBar2: "#800000",
      alt: "WildCart mobile home screen: Your One Stop Campus Shop",
      alt2: "WildCart mobile sign-in screen",
      embed: figmaEmbed("1WoenQzjIcbJpaz9EQiiKE/Wildcart", "node-id=52-53&page-id=0%3A1&starting-point-node-id=52%3A53"),
      link: "https://www.figma.com/proto/1WoenQzjIcbJpaz9EQiiKE/Wildcart?node-id=52-53&page-id=0%3A1&starting-point-node-id=52%3A53&t=3RVZshtGoxmhRJYK-1",
    },
  ];

  const certs = [
    {
      img: "iceel-ccs-award", cat: "award", featured: true, kind: "International research",
      title: "ICEEL 2026 — Research Presentation",
      meta: "10th International Conference on Education and E-Learning · Tokyo, Japan · Nov 2026",
      desc: "Co-authored “NurseLINK: Multi-Stakeholder Evaluation of a Mobile and Web-Based Platform for Clinical Learning Management in Nursing Education”, recognized by CIT-U College of Computer Studies.",
    },
    { img: "parangal-2026", cat: "award", kind: "Academic award", title: "Academic Achiever — Parangal 2026", meta: "Cebu Institute of Technology – University · May 2026" },
    { img: "parangal-2025", cat: "award", kind: "Academic award", title: "Academic Achiever — Parangal 2025", meta: "Cebu Institute of Technology – University · May 2025" },
    {
      img: "top10-flexhibit", cat: "award", kind: "Academic excellence",
      title: "Top 10 Students — 2nd Year BSIT",
      meta: "CCS FlexhibIT 4.0 · Cebu Institute of Technology – University · Aug 2025",
      desc: "Recognized as one of the Top 10 students in 2nd Year BS Information Technology for exemplary dedication, excellence and distinction.",
    },
    { img: "parangal-2024", cat: "award", kind: "Academic award", title: "Academic Achiever — Parangal 2024", meta: "Cebu Institute of Technology – University · Jun 2024" },
    { img: "osaka-winter-2026", cat: "award", kind: "Global program", title: "Winter Program 2026", meta: "Setsunan University · Osaka, Japan · Jan 2026" },
    {
      img: "udemy-figma-advanced", cat: "design", featured: true, kind: "UI/UX · Udemy",
      title: "Figma UI UX Design Advanced",
      meta: "Udemy · Instructor Daniel Walter Scott · Nov 2026 · 9 hrs",
      desc: "Advanced Figma workflows: components, variants, auto layout, advanced prototyping and real-world UI/UX projects. Builds on the Design Essentials course.",
    },
    { img: "udemy-figma-essentials", cat: "design", kind: "UI/UX · Udemy", title: "Figma UI UX Design Essentials", meta: "Udemy · Daniel Walter Scott · Jul 2026 · 9.5 hrs" },
    { img: "graphic-design-essentials", cat: "design", kind: "Graphic design", title: "Graphic Design Essentials", meta: "Canva Design School · Sep 2024" },
    { img: "ibm-ai-fundamentals", cat: "tech", kind: "AI · IBM SkillsBuild", title: "Artificial Intelligence Fundamentals", meta: "IBM SkillsBuild · Jul 2026" },
    { img: "ai-ready-asean", cat: "tech", kind: "AI · ASEAN Foundation", title: "AI Ready ASEAN — Certificate of Completion", meta: "ASEAN Foundation · with Google.org · Sep 2026" },
    { img: "csit227-certificate", cat: "tech", kind: "Programming", title: "CSIT227 G1 — Completion Certificate", meta: "CodeChum · Score 2458/2470 · Nov 2024" },
    { img: "sololearn", cat: "tech", kind: "Web development", title: "Introduction to HTML", meta: "Sololearn · Jan 2025" },
  ];

  const credly = (id) => `https://www.credly.com/badges/${id}/public_url`;
  const badges = [
    { img: "aws-cloud-architecting", title: "AWS Academy Graduate — Cloud Architecting", issuer: "Amazon Web Services", date: "Oct 2026", url: credly("25e65776-1dae-482e-b4a7-afc381da877d") },
    { img: "aws-cloud-foundations", title: "AWS Academy Graduate — Cloud Foundations", issuer: "Amazon Web Services", date: "Oct 2026", url: credly("df1841c1-6746-4f92-b779-ca7f2f0fce25") },
    { img: "aws-genai", title: "AWS Academy Graduate — Generative AI Foundations", issuer: "Amazon Web Services", date: "Oct 2026", url: credly("9a3a0896-6e2a-4c8a-8f22-53881fc9797c") },
    { img: "ibm-ai", title: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild", date: "Jul 2026", url: "https://www.credly.com/badges/a274c0bc-dd47-40ed-a370-183de9fb44d6" },
    { img: "servicenow-welcome", title: "Micro-Certification — Welcome to ServiceNow", issuer: "ServiceNow", date: "Feb 2026", url: credly("2f7dc598-cc58-42be-b2e8-8129be4e55d5") },
    { img: null, title: "Now Assist Executive Micro-Certification", issuer: "ServiceNow", date: "Mar 2026" },
  ];

  /* ---------------- Render projects ---------------- */
  const visualHTML = (p) => {
    const img = `<img src="${p.img}" alt="${p.alt || `${p.title} prototype screen`}" width="${p.imgW}" height="${p.imgH}" loading="lazy" />`;
    switch (p.visual) {
      case "browser":
        return `<div class="browser"><div class="browser__bar"><i></i><i></i><i></i><b></b></div>${img}</div>`;
      case "tall":
        return `<div class="browser browser--tall"><div class="browser__bar"><i></i><i></i><i></i><b></b></div><div class="browser__screen">${img}</div></div>`;
      case "phone":
        const scr = (c) => (c ? `<div class="phone__screen phone__screen--inset" style="background:${c}">` : `<div class="phone__screen">`);
        return p.img2
          ? `<div class="phone">${scr(p.statusBar)}${img}</div></div><div class="phone phone--back">${scr(p.statusBar2)}<img src="${p.img2}" alt="${p.alt2 || ""}" width="${p.imgW}" height="${p.imgH}" loading="lazy" /></div></div>`
          : `<div class="phone"><div class="phone__screen">${img}</div></div><div class="phone-ghost" aria-hidden="true"></div>`;
      default:
        return `<div class="cover">${img}<span class="cover__label">${p.title}</span></div>`;
    }
  };

  const projectsEl = $("#projects");
  projectsEl.innerHTML = projects
    .map(
      (p, i) => `
    <article class="project reveal" id="project-${p.id}">
      <div class="project__visual" style="--p-bg:${p.bg}">
        <span class="project__num">${String(i + 1).padStart(2, "0")}</span>
        ${p.badge ? `<span class="project__badge">${p.badge}</span>` : ""}
        ${visualHTML(p)}
      </div>
      <div class="project__body">
        <p class="project__type">${p.type}</p>
        <h3 class="project__title">${p.title}</h3>
        <p class="project__subtitle">${p.subtitle}</p>
        <p class="project__desc">${p.desc}</p>
        <dl class="project__meta">${p.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
        <ul class="tags">${p.tags.map((t) => `<li class="tag">${t}</li>`).join("")}</ul>
        <div class="project__actions">
          <button class="btn btn--accent" data-proto="${i}"><span class="play-dot" aria-hidden="true">▶</span> Play prototype</button>
          <a class="btn btn--ghost" href="${p.link}" target="_blank" rel="noopener">Open in Figma ↗</a>
        </div>
      </div>
    </article>`
    )
    .join("");

  /* ---------------- Render certificates ---------------- */
  const certsEl = $("#certs");
  certsEl.innerHTML = certs
    .map(
      (c, i) => `
    <button class="cert reveal ${c.featured ? "cert--featured" : ""}" data-cat="${c.cat}" data-index="${i}" aria-label="View certificate: ${c.title}">
      <span class="cert__img"><img src="assets/certs/${c.img}.jpg" alt="${c.title} certificate" loading="lazy" /><span class="cert__zoom" aria-hidden="true">⤢</span></span>
      <span class="cert__body">
        <span class="cert__kind">${c.kind}</span>
        <span class="cert__title">${c.title}</span>
        <span class="cert__meta">${c.meta}</span>
        ${c.desc && c.featured ? `<span class="cert__desc">${c.desc}</span>` : ""}
      </span>
    </button>`
    )
    .join("");

  $("#badges").innerHTML = badges
    .map((b) => {
      const art = b.img
        ? `<img src="assets/badges/${b.img}.webp" alt="${b.title} badge" width="320" height="320" loading="lazy" />`
        : `<span class="badge__placeholder" aria-hidden="true"><small>servicenow</small>Now Assist<br/>Executive</span>`;
      const inner = `<span class="badge__art">${art}</span>
        <span class="badge__title">${b.title}</span>
        <span class="badge__meta">${b.issuer} · ${b.date}</span>
        ${b.url ? `<span class="badge__verify">Verify ↗</span>` : `<span class="badge__verify badge__verify--muted">Micro-certification</span>`}`;
      return `<li>${b.url ? `<a class="badge" href="${b.url}" target="_blank" rel="noopener" aria-label="Verify ${b.title} on Credly">${inner}</a>` : `<div class="badge">${inner}</div>`}</li>`;
    })
    .join("");
  $("#badge-count").textContent = badges.length;

  /* ---------------- Filters ---------------- */
  const filterBtns = $$(".filters button");
  filterBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      $$(".cert").forEach((el) => {
        const show = f === "all" || el.dataset.cat === f;
        el.classList.toggle("is-hidden", !show);
        if (show) el.classList.add("is-in");
      });
    })
  );

  /* ---------------- Modals ---------------- */
  let lastFocus = null;
  const openModal = (m) => {
    lastFocus = document.activeElement;
    m.hidden = false;
    document.body.classList.add("no-scroll");
    const c = $("[data-close].icon-btn", m);
    c && c.focus();
  };
  const closeModal = (m) => {
    m.hidden = true;
    document.body.classList.remove("no-scroll");
    if (m.id === "proto-modal") $("#proto-frame").src = "about:blank";
    lastFocus && lastFocus.focus();
  };
  $$(".modal").forEach((m) =>
    $$("[data-close]", m).forEach((el) => el.addEventListener("click", () => closeModal(m)))
  );

  // Prototype modal
  const protoModal = $("#proto-modal");
  const protoFrame = $("#proto-frame");
  projectsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-proto]");
    if (!btn) return;
    const p = projects[+btn.dataset.proto];
    $("#proto-title").textContent = `${p.title} — ${p.subtitle}`;
    $("#proto-open").href = p.link;
    protoFrame.title = `${p.title} Figma prototype`;
    protoFrame.src = p.embed;
    openModal(protoModal);
  });

  // Lightbox
  const lb = $("#lightbox");
  let lbIndex = 0;
  const visibleCerts = () => $$(".cert:not(.is-hidden)").map((el) => +el.dataset.index);
  const showCert = (i) => {
    lbIndex = i;
    const c = certs[i];
    const img = $("#lb-img");
    img.src = `assets/certs/${c.img}.jpg`;
    img.alt = `${c.title} certificate`;
    $("#lb-title").textContent = c.title;
    $("#lb-meta").textContent = c.meta;
  };
  const stepCert = (dir) => {
    const list = visibleCerts();
    const pos = list.indexOf(lbIndex);
    showCert(list[(pos + dir + list.length) % list.length]);
  };
  certsEl.addEventListener("click", (e) => {
    const card = e.target.closest(".cert");
    if (!card) return;
    showCert(+card.dataset.index);
    openModal(lb);
  });
  $(".lightbox__prev").addEventListener("click", () => stepCert(-1));
  $(".lightbox__next").addEventListener("click", () => stepCert(1));

  document.addEventListener("keydown", (e) => {
    const open = $$(".modal").find((m) => !m.hidden);
    if (!open) return;
    if (e.key === "Escape") closeModal(open);
    if (open === lb && e.key === "ArrowRight") stepCert(1);
    if (open === lb && e.key === "ArrowLeft") stepCert(-1);
  });

  /* ---------------- Nav ---------------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = $(".nav__toggle");
  const menu = $("#mobile-menu");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
    nav.classList.toggle("is-scrolled", open || window.scrollY > 20);
  };
  toggle.addEventListener("click", () => setMenu(menu.hidden));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Active section highlight
  const links = $$(".nav__links a");
  const sections = links.map((a) => $(a.getAttribute("href")));
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => s && spy.observe(s));

  /* ---------------- Reveal on scroll ---------------- */
  const revealEls = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-in"));
  } else {
    // stagger siblings
    revealEls.forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      const idx = sibs.indexOf(el);
      if (idx > 0) el.style.setProperty("--d", `${Math.min(idx, 6) * 0.08}s`);
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------------- Count-up stats ---------------- */
  const counters = $$("[data-count]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const end = +el.dataset.count;
        const suffix = el.dataset.suffix || "";
        const t0 = performance.now();
        const dur = 1200;
        const tick = (t) => {
          const k = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - k, 3);
          el.textContent = Math.round(end * eased) + suffix;
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        co.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => co.observe(el));
  }

  /* ---------------- Copy + toast ---------------- */
  const toast = $("#toast");
  let toastT;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove("is-on"), 2200);
  };
  $$("button.copy").forEach((b) =>
    b.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        showToast("Copied to clipboard ✓");
      } catch {
        showToast(b.dataset.copy);
      }
    })
  );

  /* ---------------- Hire form → delivered to inbox via FormSubmit ---------------- */
  const form = $("#hire-form");
  const err = $("#form-error");
  const done = $("#hire-done");
  const submitBtn = $("#hire-submit");
  const ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;
  const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const showError = (html, focusEl) => { err.innerHTML = html; err.hidden = false; focusEl && focusEl.focus(); };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const val = (k) => (d.get(k) || "").toString().trim();
    const name = val("name"), email = val("email"), company = val("company"), type = val("type"), message = val("message");
    if (val("_honey")) return; // bot
    if (!name) return showError("Please add your name.", $("#f-name"));
    if (!validEmail(email)) return showError("Please add a valid email so I can reply.", $("#f-email"));
    if (message.length < 10) return showError("Please add a short message about the role or project.", $("#f-msg"));
    err.hidden = true;

    const subject = `${type} inquiry from ${name}${company ? ` (${company})` : ""}`;
    submitBtn.disabled = true;
    submitBtn.classList.add("is-loading");
    $(".btn-label", submitBtn).textContent = "Sending…";
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name, email, company: company || "-", opportunity: type, message,
          _subject: subject, _replyto: email, _template: "table", _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") throw new Error(data.message || `HTTP ${res.status}`);
      $("#hire-done-text").textContent = `Thanks, ${name}! Your message is in my inbox and I'll reply to ${email} soon.`;
      form.hidden = true;
      done.hidden = false;
      done.focus();
      form.reset();
    } catch (ex) {
      const body = [message, "", name, company, email].filter((line, i) => i < 3 || line).join("\n");
      const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showError(`Sorry, the message couldn't be sent right now. Please <a href="${mail}">email me directly</a> at ${EMAIL}.`);
    } finally {
      submitBtn.disabled = false;
      submitBtn.classList.remove("is-loading");
      $(".btn-label", submitBtn).textContent = "Send inquiry";
    }
  });
  $("#hire-again").addEventListener("click", () => { done.hidden = true; form.hidden = false; $("#f-name").focus(); });

  $("#year").textContent = new Date().getFullYear();
})();

/* ==========================================================
   Interactive section backgrounds
   ========================================================== */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointers = new WeakMap();

  /* ---- Pointer tracking: feeds CSS vars (--mx/--my in px, --px/--py in -1..1) ---- */
  document.querySelectorAll("[data-fx-track]").forEach((sec) => {
    const state = { x: -9999, y: -9999, active: false };
    pointers.set(sec, state);
    let raf = 0;
    sec.addEventListener("pointermove", (e) => {
      const r = sec.getBoundingClientRect();
      state.x = e.clientX - r.left;
      state.y = e.clientY - r.top;
      state.active = true;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        sec.style.setProperty("--mx", `${state.x}px`);
        sec.style.setProperty("--my", `${state.y}px`);
        sec.style.setProperty("--px", ((state.x / r.width) * 2 - 1).toFixed(3));
        sec.style.setProperty("--py", ((state.y / r.height) * 2 - 1).toFixed(3));
        sec.classList.add("is-tracking");
      });
    });
    sec.addEventListener("pointerleave", () => {
      state.active = false;
      sec.classList.remove("is-tracking");
      sec.style.setProperty("--px", 0);
      sec.style.setProperty("--py", 0);
    });
  });

  /* ---- Canvas helper: DPR-aware sizing, runs only while visible ---- */
  function canvasLoop(canvas, draw) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const sec = canvas.closest("[data-fx-track]");
    let w = 0, h = 0, visible = false, raf = 0, onResize = null;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      onResize && onResize(w, h);
    };
    const api = { ctx, get w() { return w; }, get h() { return h; }, pointer: () => pointers.get(sec), set onResize(fn) { onResize = fn; } };
    const frame = (t) => {
      raf = 0;
      if (!visible || document.hidden) return;
      draw(api, t);
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(frame); };
    new ResizeObserver(() => { size(); start(); }).observe(canvas);
    new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) start(); }, { rootMargin: "100px" }).observe(canvas);
    document.addEventListener("visibilitychange", start);
    return api;
  }

  /* ---- Hero: constellation that reaches toward the cursor ---- */
  (() => {
    let pts = [];
    const api = canvasLoop(document.getElementById("fx-hero"), ({ ctx, w, h, pointer }) => {
      ctx.clearRect(0, 0, w, h);
      const p = pointer();
      const link = 130, reach = 180;
      for (const a of pts) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        if (p && p.active) {
          const dx = a.x - p.x, dy = a.y - p.y, d = Math.hypot(dx, dy);
          if (d < reach && d > 0.1) { a.x += (dx / d) * 0.6; a.y += (dy / d) * 0.6; }
        }
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link) { ctx.strokeStyle = `rgba(156,207,255,${(1 - d / link) * 0.22})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        if (p && p.active) {
          const d = Math.hypot(a.x - p.x, a.y - p.y);
          if (d < reach) { ctx.strokeStyle = `rgba(76,155,255,${(1 - d / reach) * 0.55})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(p.x, p.y); ctx.stroke(); }
        }
        ctx.fillStyle = `rgba(190,222,255,${a.o})`;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
    });
    if (api) api.onResize = (w, h) => {
      const n = Math.min(90, Math.round((w * h) / 15000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.4 + 0.6, o: Math.random() * 0.5 + 0.3,
      }));
    };
  })();

  /* ---- Skills: dot matrix that swells around the cursor and ripples ---- */
  canvasLoop(document.getElementById("fx-skills"), ({ ctx, w, h, pointer }, t = 0) => {
    ctx.clearRect(0, 0, w, h);
    const p = pointer(), gap = 26, time = t / 1000;
    for (let y = gap / 2; y < h; y += gap) {
      for (let x = gap / 2; x < w; x += gap) {
        const wave = (Math.sin(x * 0.012 + time * 1.2) + Math.cos(y * 0.015 - time * 0.9)) * 0.25;
        let boost = 0;
        if (p && p.active) { const d = Math.hypot(x - p.x, y - p.y); boost = Math.exp(-(d * d) / (2 * 140 * 140)); }
        const r = 1.1 + wave * 0.7 + boost * 3;
        ctx.fillStyle = `rgba(${boost > 0.15 ? "90,169,255" : "156,207,255"},${0.24 + wave * 0.14 + boost * 0.7})`;
        ctx.beginPath(); ctx.arc(x, y, Math.max(0.4, r), 0, Math.PI * 2); ctx.fill();
      }
    }
  });

  /* ---- Experience: progress beam fills as you scroll ---- */
  const tl = document.querySelector(".timeline");
  if (tl) {
    const items = [...tl.children];
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = tl.getBoundingClientRect(), mid = window.innerHeight * 0.6;
      const pct = Math.max(0, Math.min(1, (mid - r.top) / r.height));
      tl.style.setProperty("--progress", `${(pct * 100).toFixed(1)}%`);
      items.forEach((li) => li.classList.toggle("is-past", li.getBoundingClientRect().top + 44 < mid));
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
})();
