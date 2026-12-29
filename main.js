(() => {
  // Mobile menu toggle (SVG-safe toggleAttribute)
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const iconOpen = menuToggle?.querySelector(".icon-open");
  const iconClose = menuToggle?.querySelector(".icon-close");

  const setMenuOpen = (open) => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileNav.hidden = !open;
    iconOpen?.toggleAttribute("hidden", open);
    iconClose?.toggleAttribute("hidden", !open);
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  mobileNav?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setMenuOpen(false));
  });

  // Project data for Hero Deck, Quick-View Modal & Single Project Page
  const projectsData = {
    bardiya: {
      title: "Bardiya Heritage Resort",
      category: "Hotel Website",
      url: "bardiyaheritage.com.np",
      location: "Bardiya, Nepal",
      highlight: "Mobile + WhatsApp Ready",
      status: "completed",
      statusLabel: "Completed",
      summary: "Fast mobile-first resort website with room showcase, photo gallery, Google Maps directions, and direct WhatsApp room booking.",
      goal: "Bardiya Heritage Resort relied heavily on social media posts and phone referrals, making it hard for visiting guests to inspect rooms, see clear pricing, or find exact directions.",
      solution: "WebAagan designed a clean, mobile-first hospitality website highlighting room categories, high-resolution resort photography, embedded Google Maps directions, and one-tap WhatsApp booking.",
      outcome: "Guests now browse rooms comfortably on mobile 4G and send direct booking inquiries straight to the resort's front desk WhatsApp every week.",
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=80",
      service: "Hotel / Clinic Site",
      features: ["Mobile-First Design", "Room Photo Gallery", "Google Maps Pin", "Direct WhatsApp Booking"]
    },
    dental: {
      title: "Kohalpur Dental Care",
      category: "Clinic Website",
      url: "kohalpurdental.com.np",
      location: "Kohalpur, Banke",
      highlight: "One-Tap Appointments",
      status: "completed",
      statusLabel: "Completed",
      summary: "Clean medical clinic website highlighting treatments, doctor profiles, clinic hours, and one-tap appointment booking.",
      goal: "Local patients frequently called just to ask about clinic opening hours, available dental treatments, and exact street location in Kohalpur.",
      solution: "We built an approachable, fast-loading clinic website with clear treatment listings, doctor introductions, clinic timings, Google Maps directions, and instant call/WhatsApp booking buttons.",
      outcome: "Patients easily verify services and hours online before booking, saving front-desk staff hours of repetitive phone calls each week.",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80",
      service: "Hotel / Clinic Site",
      features: ["Clear Service List", "One-Tap Call & WhatsApp", "Google Maps Embed", "Fast Mobile Loading"]
    },
    furnishings: {
      title: "Midwest Furnishings",
      category: "Showroom Catalog",
      url: "midwestfurnishings.com.np",
      location: "Nepalgunj, Banke",
      highlight: "Interactive Showroom",
      status: "completed",
      statusLabel: "Completed",
      summary: "Modern furniture showroom catalog allowing local customers to browse rooms, compare styles, and send quick inquiries.",
      goal: "Homeowners around Nepalgunj and Kohalpur wanted to preview sofa sets, beds, and wooden dining collections before traveling to the showroom.",
      solution: "WebAagan created a structured digital showroom organized by room category with crisp product photos, showroom directions, and instant quote buttons for every item.",
      outcome: "Visitors arrive at the showroom already knowing which pieces they want to purchase, increasing weekly qualified inquiries.",
      image: "https://images.unsplash.com/photo-1634712282287-14ed57b9cc89?auto=format&fit=crop&w=1000&q=80",
      service: "Online Store",
      features: ["Product Catalog", "Category Filters", "Showroom Directions", "Quick Quote Form"]
    },
    travel: {
      title: "Western Trails Travel",
      category: "Travel Website",
      url: "westerntrails.com.np",
      location: "Pokhara, Nepal",
      highlight: "Tour Packages",
      status: "completed",
      statusLabel: "Completed",
      summary: "Tour and trekking showcase featuring clear itineraries, Himalayan photography, and instant WhatsApp trip inquiries.",
      goal: "Western Trails needed a trustworthy digital storefront to present Western Nepal and Annapurna trekking packages to both domestic and international travelers.",
      solution: "We built a visually rich yet lightweight travel website with day-by-day itineraries, clear package highlights, and direct WhatsApp & email quote forms.",
      outcome: "Travelers quickly compare packages on mobile and send complete trip details directly to the agency's booking team.",
      image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1000&q=80",
      service: "Business Website",
      features: ["Tour Itineraries", "Fast Image Loading", "Inquiry Form", "Mobile-Ready Layout"]
    },
    school: {
      title: "Banke Public School",
      category: "School Portal",
      url: "bankepublicschool.edu.np",
      location: "Kohalpur, Banke",
      highlight: "Ongoing · 80% Built",
      status: "ongoing",
      statusLabel: "Ongoing · 80%",
      progress: 80,
      progressLabel: "Final Review & Launch Prep",
      summary: "Modern school website and notice portal for admissions, academic programs, exam schedules, and parent updates.",
      goal: "Parents needed one reliable place to check admission dates, school notices, academic programs, and campus photos without digging through chat groups.",
      solution: "WebAagan is finalizing a clean school website with an admission inquiry form, easy-to-update notice board, and mobile-friendly campus gallery.",
      outcome: "Currently at 80% completion (final staff review and launch preparation underway for the upcoming admission season).",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80",
      service: "Business Website",
      features: ["Admission Inquiry Form", "Notice Board Portal", "Photo Gallery", "Easy Staff Updates"]
    },
    agro: {
      title: "Karnali Agro Mart",
      category: "Online Store",
      url: "karnaliagromart.com.np",
      location: "Surkhet, Nepal",
      highlight: "Ongoing · 55% Built",
      status: "ongoing",
      statusLabel: "Ongoing · 55%",
      progress: 55,
      progressLabel: "Storefront & Order Flow Build",
      summary: "Local online store for fresh produce and packaged goods with simple mobile ordering and cash-on-delivery / wallet support.",
      goal: "Karnali Agro Mart wanted local households to browse seasonal produce and packaged goods from their phones and place fast delivery orders.",
      solution: "We are actively building a lightweight mobile-first storefront with simple category browsing, WhatsApp order alerts, and local payment/COD support.",
      outcome: "Currently at 55% completion — storefront design is approved and order checkout workflow is in active development.",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80",
      service: "Online Store",
      features: ["Mobile Storefront", "WhatsApp Order Alerts", "Simple Admin Panel", "Fast 4G Performance"]
    }
  };

  // Interactive Hero Deck
  const heroSlides = ["bardiya", "dental", "school"];
  let currentSlide = 0;

  const deckImg = document.getElementById("deck-image");
  const deckUrl = document.getElementById("deck-url");
  const deckBadge = document.getElementById("deck-badge");
  const deckHighlight = document.getElementById("deck-highlight");
  const deckLoc = document.getElementById("deck-location");
  const deckTitle = document.getElementById("deck-title");
  const deckDesc = document.getElementById("deck-desc");
  const deckThumbs = document.querySelectorAll(".deck-thumb");
  const deckOpenBtn = document.getElementById("deck-open-modal");

  const renderHeroSlide = (index) => {
    const key = heroSlides[index];
    const data = projectsData[key];
    if (!data || !deckImg) return;

    currentSlide = index;
    deckImg.src = data.image;
    deckImg.alt = `${data.title} preview`;
    if (deckUrl) deckUrl.textContent = data.url;
    if (deckBadge) {
      deckBadge.textContent = data.statusLabel;
      deckBadge.className = `status-badge ${data.status === "ongoing" ? "badge-ongoing" : "badge-done"}`;
    }
    if (deckHighlight) deckHighlight.textContent = data.highlight;
    if (deckLoc) deckLoc.textContent = data.location;
    if (deckTitle) deckTitle.textContent = data.title;
    if (deckDesc) deckDesc.textContent = data.features.slice(0, 3).join(" · ");

    deckThumbs.forEach((btn, idx) => {
      const active = idx === index;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  };

  let slideTimer = window.setInterval(() => {
    renderHeroSlide((currentSlide + 1) % heroSlides.length);
  }, 5500);

  deckThumbs.forEach((btn) => {
    btn.addEventListener("click", () => {
      window.clearInterval(slideTimer);
      renderHeroSlide(Number(btn.getAttribute("data-slide") || 0));
    });
  });

  // Service selector tiles in Quote Panel
  const svcTiles = document.querySelectorAll(".svc-tile");
  const hiddenSvc = document.getElementById("selected-service");

  const setService = (val) => {
    if (!val) return;
    if (hiddenSvc) hiddenSvc.value = val;
    svcTiles.forEach((tile) => {
      tile.classList.toggle("is-selected", tile.getAttribute("data-value") === val);
    });
  };

  svcTiles.forEach((tile) => {
    tile.addEventListener("click", () => setService(tile.getAttribute("data-value")));
  });

  document.querySelectorAll("[data-pick]").forEach((el) => {
    el.addEventListener("click", () => setService(el.getAttribute("data-pick")));
  });

  // Interactive Client-Focus Business Type Switcher
  const clientFocusData = {
    hotel: {
      eyebrow: "For Hotels & Resorts",
      title: "Turn travelers into direct room bookings.",
      benefits: [
        "Room photos, rates & clear facilities",
        "Direct WhatsApp & phone booking buttons",
        "Google Maps directions for easy arrival"
      ],
      ctaLabel: "Build My Hotel Website",
      service: "Hotel / Clinic Site",
      timeline: "Launch in 2–3 weeks",
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=80",
      badge: "Direct Booking",
      mockName: "Your Hotel & Resort",
      mockSub: "Rooms · Gallery · Google Maps",
      mockBtn: "Book on WhatsApp"
    },
    clinic: {
      eyebrow: "For Clinics & Hospitals",
      title: "Make it effortless for patients to book a visit.",
      benefits: [
        "Clear doctor profiles, treatments & hours",
        "One-tap call & WhatsApp appointment booking",
        "Verified Google Maps location for patients"
      ],
      ctaLabel: "Build My Clinic Website",
      service: "Hotel / Clinic Site",
      timeline: "Launch in 2 weeks",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
      badge: "Patient Ready",
      mockName: "Your Medical Clinic",
      mockSub: "Doctors · Timings · Appointments",
      mockBtn: "Book Appointment"
    },
    school: {
      eyebrow: "For Schools & Colleges",
      title: "Build trust with parents and simplify admissions.",
      benefits: [
        "Online admission inquiry & fee info",
        "Notice board, calendar & exam updates",
        "Campus gallery built for mobile phones"
      ],
      ctaLabel: "Build My School Website",
      service: "Business Website",
      timeline: "Launch in 2–3 weeks",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80",
      badge: "Admissions Open",
      mockName: "Your School & College",
      mockSub: "Programs · Notices · Gallery",
      mockBtn: "Admission Inquiry"
    },
    shop: {
      eyebrow: "For Shops & Showrooms",
      title: "Let customers browse your products before visiting.",
      benefits: [
        "Clean product catalog with categories & prices",
        "eSewa, Khalti, Fonepay or Cash-on-Delivery",
        "Instant order alerts straight to your phone"
      ],
      ctaLabel: "Build My Shop Website",
      service: "Online Store",
      timeline: "Launch in 3 weeks",
      image: "https://images.unsplash.com/photo-1634712282287-14ed57b9cc89?auto=format&fit=crop&w=900&q=80",
      badge: "Online Catalog",
      mockName: "Your Showroom & Store",
      mockSub: "Catalog · Prices · Showroom Map",
      mockBtn: "Order on WhatsApp"
    },
    travel: {
      eyebrow: "For Travel & Trekking Companies",
      title: "Showcase packages clearly and win direct inquiries.",
      benefits: [
        "Day-by-day tour itineraries & photo highlights",
        "Fast loading for local & overseas travelers",
        "Instant WhatsApp & email trip quote forms"
      ],
      ctaLabel: "Build My Travel Website",
      service: "Business Website",
      timeline: "Launch in 2–3 weeks",
      image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=900&q=80",
      badge: "Tour Packages",
      mockName: "Your Travel Company",
      mockSub: "Packages · Itineraries · Inquiry",
      mockBtn: "Get Trip Quote"
    }
  };

  const cfTabs = document.querySelectorAll(".cf-tab");
  const cfEyebrow = document.getElementById("cf-eyebrow");
  const cfTitle = document.getElementById("cf-title");
  const cfBenefits = document.getElementById("cf-benefits");
  const cfCta = document.getElementById("cf-cta");
  const cfCtaLabel = document.getElementById("cf-cta-label");
  const cfTimeline = document.getElementById("cf-timeline");
  const cfImage = document.getElementById("cf-image");
  const cfBadge = document.getElementById("cf-badge");
  const cfMockName = document.getElementById("cf-mock-name");
  const cfMockSub = document.getElementById("cf-mock-sub");
  const cfMockBtn = document.getElementById("cf-mock-btn");

  cfTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-client");
      const d = key ? clientFocusData[key] : null;
      if (!d) return;

      cfTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      if (cfEyebrow) cfEyebrow.textContent = d.eyebrow;
      if (cfTitle) cfTitle.textContent = d.title;
      if (cfCtaLabel) cfCtaLabel.textContent = d.ctaLabel;
      if (cfCta) cfCta.setAttribute("data-pick", d.service);
      if (cfTimeline) cfTimeline.textContent = d.timeline;
      if (cfImage) {
        cfImage.src = d.image;
        cfImage.alt = `${d.mockName} preview`;
      }
      if (cfBadge) cfBadge.textContent = d.badge;
      if (cfMockName) cfMockName.textContent = d.mockName;
      if (cfMockSub) cfMockSub.textContent = d.mockSub;
      if (cfMockBtn) cfMockBtn.textContent = d.mockBtn;

      if (cfBenefits) {
        cfBenefits.innerHTML = "";
        d.benefits.forEach((b) => {
          const li = document.createElement("li");
          li.innerHTML = `<svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span></span>`;
          li.querySelector("span").textContent = b;
          cfBenefits.appendChild(li);
        });
      }
    });
  });

  // Project Quick-View Modal
  const modal = document.getElementById("project-modal");
  const modalImg = document.getElementById("modal-image");
  const modalStatus = document.getElementById("modal-status");
  const modalLoc = document.getElementById("modal-loc");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalFeatures = document.getElementById("modal-features");
  const modalProgressWrap = document.getElementById("modal-progress-wrap");
  const modalProgressLabel = document.getElementById("modal-progress-label");
  const modalProgressPct = document.getElementById("modal-progress-pct");
  const modalProgressBar = document.getElementById("modal-progress-bar");
  const modalCaseBtn = document.getElementById("modal-case-btn");
  const modalQuoteBtn = document.getElementById("modal-quote-btn");
  const modalClose = document.getElementById("modal-close");

  let activeModalService = "Business Website";

  const openProjectModal = (key) => {
    const data = projectsData[key];
    if (!data || !modal) return;

    activeModalService = data.service;
    if (modalCaseBtn) modalCaseBtn.href = `project.html?id=${encodeURIComponent(key)}`;
    if (modalImg) {
      modalImg.src = data.image;
      modalImg.alt = data.title;
    }
    if (modalStatus) {
      modalStatus.textContent = data.statusLabel;
      modalStatus.className = `status-badge ${data.status === "ongoing" ? "badge-ongoing" : "badge-done"}`;
    }
    if (modalLoc) modalLoc.textContent = data.location;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalSummary) modalSummary.textContent = data.summary;

    if (modalProgressWrap && modalProgressLabel && modalProgressPct && modalProgressBar) {
      if (data.status === "ongoing" && data.progress) {
        modalProgressWrap.hidden = false;
        modalProgressLabel.textContent = data.progressLabel || "In Progress";
        modalProgressPct.textContent = `${data.progress}%`;
        modalProgressBar.style.width = `${data.progress}%`;
      } else {
        modalProgressWrap.hidden = true;
      }
    }

    if (modalFeatures) {
      modalFeatures.innerHTML = "";
      data.features.forEach((feat) => {
        const li = document.createElement("li");
        li.innerHTML = `<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0F7A5A" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span></span>`;
        li.querySelector("span").textContent = feat;
        modalFeatures.appendChild(li);
      });
    }

    modal.showModal();
  };

  deckOpenBtn?.addEventListener("click", () => {
    openProjectModal(heroSlides[currentSlide]);
  });

  document.querySelectorAll(".project-card").forEach((card) => {
    const key = card.getAttribute("data-project");
    if (!key) return;
    card.addEventListener("click", () => openProjectModal(key));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(key);
      }
    });
  });

  const closeModal = () => {
    if (modal?.open) modal.close();
  };

  modalClose?.addEventListener("click", closeModal);
  modalQuoteBtn?.addEventListener("click", () => {
    setService(activeModalService);
    closeModal();
  });

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Completed / Ongoing filter
  const projTabs = document.querySelectorAll(".proj-tab");
  const projCards = document.querySelectorAll(".project-card");

  projTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");
      projTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      projCards.forEach((card) => {
        const status = card.getAttribute("data-status");
        card.hidden = filter !== "all" && status !== filter;
      });
    });
  });

  // Copy email button
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "webaagan@gmail.com";
      const label = copyBtn.querySelector("span");
      try {
        await navigator.clipboard.writeText(email);
        if (label) label.textContent = "Copied";
        window.setTimeout(() => {
          if (label) label.textContent = "Copy";
        }, 1800);
      } catch {
        if (label) label.textContent = email;
      }
    });
  }

  // Quote form validation
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  if (form && statusEl) {
    const inputs = Array.from(form.querySelectorAll("input[required]"));

    const validate = (input) => {
      const wrap = input.closest(".field");
      const err = wrap?.querySelector(".field-error");
      if (!wrap || !err) return true;

      const val = input.value.trim();
      let msg = "";
      if (!val) {
        msg = "Required";
      } else if (input.id === "phone" && val.replace(/\D/g, "").length < 7) {
        msg = "Enter a valid number";
      }

      wrap.classList.toggle("has-error", Boolean(msg));
      err.textContent = msg;
      return !msg;
    };

    inputs.forEach((input) => {
      input.addEventListener("blur", () => validate(input));
      input.addEventListener("input", () => {
        if (input.closest(".field")?.classList.contains("has-error")) validate(input);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      let firstBad = null;

      inputs.forEach((input) => {
        if (!validate(input)) {
          ok = false;
          if (!firstBad) firstBad = input;
        }
      });

      if (!ok) {
        firstBad?.focus();
        statusEl.hidden = true;
        return;
      }

      const name = form.querySelector("#name")?.value.trim() || "there";
      const svc = hiddenSvc?.value || "website";
      statusEl.textContent = `Thank you, ${name}! WebAagan will call or WhatsApp you shortly about your ${svc}.`;
      statusEl.hidden = false;
      form.reset();
      setService("Business Website");
    });
  }

  // Pre-select service from URL query (?service=...) on contact.html
  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get("service");
  if (serviceParam) {
    setService(serviceParam);
  }

  // Hydrate Single Project Detail Page (project.html?id=...)
  if (document.body.getAttribute("data-page") === "single-project") {
    const reqId = params.get("id");
    const activeKey = reqId && projectsData[reqId] ? reqId : "bardiya";
    const d = projectsData[activeKey];

    document.title = `${d.title} — WebAagan`;
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("sp-crumb", d.title);
    setText("sp-title", d.title);
    setText("sp-summary", d.summary);
    setText("sp-location", d.location);
    setText("sp-category", d.category);
    setText("sp-goal", d.goal);
    setText("sp-solution", d.solution);
    setText("sp-outcome", d.outcome);
    setText("sp-dl-loc", d.location);
    setText("sp-dl-cat", d.category);
    setText("sp-dl-status", d.statusLabel);
    setText("sp-dl-url", d.url);

    const statusBadge = document.getElementById("sp-status");
    if (statusBadge) {
      statusBadge.textContent = d.statusLabel;
      statusBadge.className = `status-badge ${d.status === "ongoing" ? "badge-ongoing" : "badge-done"}`;
    }

    const imgEl = document.getElementById("sp-image");
    if (imgEl) {
      imgEl.src = d.image;
      imgEl.alt = d.title;
    }

    const quoteHref = `contact.html?service=${encodeURIComponent(d.service)}`;
    const q1 = document.getElementById("sp-quote-cta");
    const q2 = document.getElementById("sp-side-cta");
    if (q1) q1.href = quoteHref;
    if (q2) q2.href = quoteHref;

    const progCard = document.getElementById("sp-progress-card");
    if (progCard) {
      if (d.status === "ongoing" && d.progress) {
        progCard.hidden = false;
        setText("sp-progress-label", d.progressLabel || "In Progress");
        setText("sp-progress-pct", `${d.progress}%`);
        const bar = document.getElementById("sp-progress-bar");
        if (bar) bar.style.width = `${d.progress}%`;
      } else {
        progCard.hidden = true;
      }
    }

    const delivEl = document.getElementById("sp-deliverables");
    if (delivEl) {
      delivEl.innerHTML = "";
      d.features.forEach((f) => {
        const li = document.createElement("li");
        li.innerHTML = `<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0F7A5A" stroke-width="2.5" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span></span>`;
        li.querySelector("span").textContent = f;
        delivEl.appendChild(li);
      });
    }

    const moreGrid = document.getElementById("sp-more-grid");
    if (moreGrid) {
      const others = Object.keys(projectsData)
        .filter((k) => k !== activeKey)
        .slice(0, 2);
      moreGrid.innerHTML = "";
      others.forEach((k) => {
        const item = projectsData[k];
        const a = document.createElement("a");
        a.className = "project-card";
        a.href = `project.html?id=${encodeURIComponent(k)}`;
        a.innerHTML = `
          <div class="proj-media">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <div class="proj-media-overlay">
              <span class="status-badge ${item.status === "ongoing" ? "badge-ongoing" : "badge-done"}">${item.statusLabel}</span>
              <span class="proj-loc-badge">${item.location}</span>
            </div>
          </div>
          <div class="proj-body">
            <div class="proj-info">
              <h3>${item.title}</h3>
              <span class="proj-sub">${item.category}</span>
            </div>
            <span class="proj-arrow" aria-hidden="true">
              <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
            </span>
          </div>
        `;
        moreGrid.appendChild(a);
      });
    }
  }

  // Smooth Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -10px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
