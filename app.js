(() => {
  "use strict";

  const DISH_DATA = {
    "adana-kebab-plate": {
      title: "Adana Kebab Plate",
      price: "$14.99 (Delivery Ref.)",
      badge: "Halal · House Favorite",
      img: "images/adana-kebab-plate-800.jpg",
      alt: "Adana Kebab Plate with two chargrilled skewers, saffron rice, salad, and sauces",
      desc: "Two long skewers of hand-minced lamb and beef seasoned with Turkish red pepper flakes, roasted garlic, and warm spices, chargrilled over open flame.",
      sides: "Served with: saffron basmati rice, crisp garden salad, warm flatbread, whipped garlic tzatziki, and house spicy red sauce."
    },
    "iskender-kebab-plate": {
      title: "İskender Kebab Plate",
      price: "$15.99 (Delivery Ref.)",
      badge: "Turkish Classic",
      img: "images/iskender-kebab-plate-800.jpg",
      alt: "Iskender Kebab Plate over pita with tomato sauce, cool yogurt, and grilled green peppers",
      desc: "Thinly shaved roasted beef and lamb doner layered over toasted pita bread squares and finished with warm tomato İskender sauce, cool strained yogurt, and blistered green peppers.",
      sides: "Served with: toasted pita base, cool Anatolian yogurt, parsley garnish, and grilled peppers."
    },
    "beyti-sarma-plate": {
      title: "Beyti Sarma Plate",
      price: "$16.99 (Delivery Ref.)",
      badge: "Chef Specialty",
      img: "images/beyti-sarma-plate-800.jpg",
      alt: "Beyti Sarma Plate with sliced wrapped kebab pinwheels and tomato sauce",
      desc: "Flame-grilled Adana kebab wrapped snugly in thin flatbread, sliced into generous pinwheels, and dressed with warm house tomato sauce.",
      sides: "Served with: saffron basmati rice, garden salad, creamy garlic tzatziki, and house red hot sauce."
    },
    "lamb-shank-plate": {
      title: "Braised Lamb Shank Plate",
      price: "$19.99 (Delivery Ref.)",
      badge: "Top Reviewed in Little Rock",
      img: "images/lamb-shank-plate-800.jpg",
      alt: "Slow-braised Lamb Shank Plate over saffron rice with diced tomato salad",
      desc: "A signature Little Rock favorite—slow-braised bone-in lamb shank simmered until fork-tender in savory herb pan gravy.",
      sides: "Served with: generous mound of saffron basmati rice and crisp tomato-lettuce salad."
    },
    "lamb-chops-plate": {
      title: "Chargrilled Lamb Chops Plate",
      price: "$22.99 (Delivery Ref.)",
      badge: "Halal · Signature Cut",
      img: "images/lamb-chops-plate-800.jpg",
      alt: "Four chargrilled Lamb Chops over pita triangles with rice, salad, and sauces",
      desc: "Four thick-cut marinated lamb chops kissed by charcoal heat for crisp savory edges and tender juicy centers.",
      sides: "Served with: toasted pita wedges, saffron rice, fresh cucumber-tomato salad, tzatziki, and house hot sauce."
    },
    "mixed-grill-plate": {
      title: "Mixed Grill Feast Plate",
      price: "$19.99 (Delivery Ref.)",
      badge: "Best Value Trio",
      img: "images/mixed-grill-plate-800.jpg",
      alt: "Mixed Grill Plate with Adana kebab, chicken shish, and lamb shish",
      desc: "Our signature combination platter uniting tender lamb shish, marinated chicken shish, and a full Adana kebab skewer over flatbread.",
      sides: "Served with: saffron basmati rice, crisp garden salad with red cabbage, warm pita, and house dipping sauces."
    },
    "lamb-shish-plate": {
      title: "Lamb Shish Plate",
      price: "$16.99 (Delivery Ref.)",
      badge: "Halal · Grilled to Order",
      img: "images/lamb-shish-plate-800.jpg",
      alt: "Chargrilled Lamb Shish Plate with lamb cubes, rice, salad, and sauces",
      desc: "Hand-cubed marinated lamb skewered and flame-charred to order with Mediterranean herbs and olive oil.",
      sides: "Served with: flatbread, saffron rice, fresh salad, garlic white sauce, and spicy red sauce."
    },
    "chicken-shish-plate": {
      title: "Grilled Chicken Shish Plate",
      price: "$15.99 (Delivery Ref.)",
      badge: "Lean & Savory",
      img: "images/chicken-shish-plate-800.jpg",
      alt: "Grilled Chicken Shish Plate with chicken cubes, yellow rice, and salad",
      desc: "Marinated chicken breast cubes grilled to smoky tenderness without drying out—paired effortlessly with our white garlic sauce.",
      sides: "Served with: saffron basmati rice, crisp garden salad, warm pita, garlic sauce, and red pepper sauce."
    },
    "aleppo-kebab-plate": {
      title: "Aleppo Kebab Plate",
      price: "$15.99 (Delivery Ref.)",
      badge: "Heritage Recipe",
      img: "images/aleppo-kebab-plate-800.jpg",
      alt: "Aleppo Kebab Plate with spiced minced kebab skewer, rice, salad, and sauces",
      desc: "A living tribute to Kebab House's founding Syrian owner, kept proudly on our menu: rich ground kebab accented with sweet-warm Aleppo chili flakes.",
      sides: "Served with: warm pita, saffron rice, crisp salad, house garlic sauce, and red sauce."
    },
    "chicken-shawarma-plate": {
      title: "Chicken Shawarma Plate",
      price: "$13.99 (Delivery Ref.)",
      badge: "Halal · Quick Lunch",
      img: "images/chicken-shawarma-plate-800.jpg",
      alt: "Chicken Shawarma Plate with sliced chicken, toasted pita wedges, rice, and salad",
      desc: "Spit-roasted chicken thighs and breast marinated in warm Turkish and Levantine spices, shaved thin with golden edges.",
      sides: "Served with: toasted pita wedges, saffron basmati rice, garden salad, and garlic sauce."
    },
    "chicken-shish-feta": {
      title: "Chicken Shish & Feta Platter",
      price: "$15.99 (Delivery Ref.)",
      badge: "Dine-In Favorite",
      img: "images/chicken-shish-feta-800.jpg",
      alt: "Chargrilled chicken shish on toasted pita with feta salad, rice, and tzatziki",
      desc: "Marinated chargrilled chicken breast served over crisp toasted pita triangles with crumbled feta salad and cool cucumber-dill tzatziki.",
      sides: "Served with: saffron basmati rice, feta garden salad, pita triangles, and tzatziki."
    },
    "falafel-plate": {
      title: "House Falafel Plate",
      price: "$10.99 (Delivery Ref.)",
      badge: "Vegetarian",
      img: "images/falafel-plate-800.jpg",
      alt: "Falafel Plate with crisp falafel patties, white yogurt tahini dip, pita, rice, and salad",
      desc: "Four crisp chickpea, parsley, and garlic falafel patties fried fresh to order for a crunchy golden crust and herb-bright interior.",
      sides: "Served with: creamy hummus, tahini-yogurt dip, warm pita wedges, saffron rice, and fresh salad."
    },
    "stuffed-grape-leaves": {
      title: "Stuffed Grape Leaves (Yaprak Sarma)",
      price: "$5.99 (Delivery Ref.)",
      badge: "Vegan · Gluten-Friendly",
      img: "images/stuffed-grape-leaves-800.jpg",
      alt: "Five glistening stuffed grape leaves on an olive plate",
      desc: "Five tender grape leaves hand-rolled around rice, fresh parsley, dill, mint, and warm Mediterranean spices, drizzled with olive oil and lemon.",
      sides: "Served chilled or room temperature as a traditional Turkish mezze starter."
    },
    "falafel-appetizer": {
      title: "Crispy Falafel Appetizer",
      price: "$0.75 / pc · Plate $5.99",
      badge: "Vegan Favorite",
      img: "images/falafel-appetizer-800.jpg",
      alt: "Four sesame-crusted ring falafels with cucumber slices",
      desc: "Crunchy sesame-crusted chickpea falafel fritters fried fresh when you order—ideal for sharing before kebabs arrive.",
      sides: "Served with crisp cucumber slices and creamy hummus or tahini dip."
    },
    "ezme-salad": {
      title: "Turkish Ezme Salad",
      price: "$5.99 (Delivery Ref.)",
      badge: "Vegan · Spicy-Bright",
      img: "images/ezme-salad-800.jpg",
      alt: "Bowl of finely diced Turkish Ezme tomato and onion salad",
      desc: "A classic Turkish Anatolian table staple: finely chopped ripe tomatoes, white onions, parsley, lemon, and Aleppo pepper warmth.",
      sides: "Pairs wonderfully with Adana kebab, mixed grill plates, and warm pita bread."
    },
    "gyro-salad": {
      title: "Gyro Salad (Large)",
      price: "$9.99 (Delivery Ref.)",
      badge: "Protein-Rich Salad",
      img: "images/gyro-salad-800.jpg",
      alt: "Large Gyro Salad with sliced beef and lamb gyro over greens",
      desc: "Generous ribbons of warm roasted beef and lamb gyro served crisp and light over fresh lettuce and ripe tomatoes.",
      sides: "Includes house dressing or cool tzatziki sauce on the side."
    },
    "shrimp-salad": {
      title: "Grilled Shrimp Salad (Large)",
      price: "$12.99 (Delivery Ref.)",
      badge: "Light & Fresh",
      img: "images/shrimp-salad-800.jpg",
      alt: "Large Shrimp Salad with five grilled spiced shrimp over lettuce and tomatoes",
      desc: "Five large spice-rubbed shrimp char-seared until tender and nestled over crisp garden lettuce and vine-ripened tomatoes.",
      sides: "Includes lemon-herb dressing and house garlic sauce on request."
    }
  };

  /* 1. Conditional Popover Polyfill (classic script-safe for both http(s) and file://) */
  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    const poly = document.createElement("script");
    poly.type = "module";
    poly.src = "https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js";
    document.head.appendChild(poly);
  }

  /* 2. Dynamic Responsive Navbar Measurement */
  function initResponsiveHeader() {
    const header = document.getElementById("site-header");
    const inner = header?.querySelector(".header-inner");
    const menu = document.getElementById("site-menu");
    if (!header || !inner || !menu) return;

    let lastMeasuredWidth = 0;

    function syncNavLayout() {
      const currentWidth = header.getBoundingClientRect().width;
      const isCurrentlyWide = header.classList.contains("is-wide");
      if (!isCurrentlyWide && currentWidth <= lastMeasuredWidth && lastMeasuredWidth > 0) {
        return;
      }
      lastMeasuredWidth = currentWidth;

      const wasPopoverOpen = !isCurrentlyWide && menu.matches(":popover-open, .\\:popover-open");
      if (wasPopoverOpen && typeof menu.hidePopover === "function") {
        try { menu.hidePopover(); } catch {}
      }

      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;
      if (!fitsInline) {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        if (wasPopoverOpen && typeof menu.showPopover === "function") {
          try { menu.showPopover(); } catch {}
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    }

    const ro = new ResizeObserver(() => syncNavLayout());
    ro.observe(header);
    ro.observe(menu);

    if (document.fonts?.ready) {
      document.fonts.ready.then(syncNavLayout);
    }
    syncNavLayout();

    menu.addEventListener("click", (event) => {
      const link = event.target.closest("a[href^='#']");
      if (link && !header.classList.contains("is-wide") && typeof menu.hidePopover === "function") {
        try { menu.hidePopover(); } catch {}
      }
    });

    if (!CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)")) {
      const onScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 36);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  /* 3. Accessible Tabs, Horizontal Scroll Buttons, Search & beforematch */
  function initMenuTabsAndSearch() {
    const tablist = document.querySelector(".menu-tablist");
    const scroller = document.getElementById("menu-tablist-scroller");
    const prevBtn = document.getElementById("tab-scroll-prev");
    const nextBtn = document.getElementById("tab-scroll-next");
    const stage = document.querySelector(".tab-panels-stage");
    const searchForm = document.getElementById("menu-search-form");
    const searchInput = document.getElementById("menu-search-input");
    const clearBtn = document.getElementById("clear-search-btn");
    const statusEl = document.getElementById("search-status");

    if (!tablist || !scroller) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((tab) =>
      document.querySelector(`[role="tabpanel"][aria-labelledby="${tab.id}"]`)
    );
    const cards = Array.from(document.querySelectorAll(".dish-card"));
    const ledgerRows = Array.from(document.querySelectorAll(".menu-ledger-table tbody tr"));

    function selectTab(targetTab, shouldFocus = false) {
      tabs.forEach((tab, idx) => {
        const selected = tab === targetTab;
        tab.setAttribute("aria-selected", String(selected));
        tab.setAttribute("tabindex", selected ? "0" : "-1");

        const panel = panels[idx];
        if (panel) {
          if (selected) {
            panel.removeAttribute("hidden");
            panel.setAttribute("tabindex", "0");
          } else {
            panel.setAttribute("hidden", "until-found");
            panel.removeAttribute("tabindex");
          }
        }
      });

      targetTab.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });

      if (shouldFocus) {
        targetTab.focus();
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        if (searchInput && searchInput.value.trim()) {
          searchInput.value = "";
          clearBtn.hidden = true;
          stage?.classList.remove("is-searching");
          cards.forEach((card) => card.removeAttribute("data-search-hidden"));
          ledgerRows.forEach((row) => { row.hidden = false; });
          statusEl.textContent = "";
        }
        selectTab(tab);
      });

      tab.addEventListener("keydown", (event) => {
        let nextIdx = null;
        if (event.key === "ArrowRight") nextIdx = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIdx = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIdx = 0;
        else if (event.key === "End") nextIdx = tabs.length - 1;
        if (nextIdx !== null) {
          event.preventDefault();
          selectTab(tabs[nextIdx], true);
        }
      });
    });

    panels.forEach((panel, idx) => {
      if (!panel) return;
      panel.addEventListener("beforematch", () => {
        selectTab(tabs[idx]);
      });
    });

    // Horizontal tablist slider controls & edge indicators
    function updateTabScrollControls() {
      const maxScroll = scroller.scrollWidth - scroller.clientWidth;
      const hasOverflow = maxScroll > 4;
      const canPrev = hasOverflow && scroller.scrollLeft > 4;
      const canNext = hasOverflow && scroller.scrollLeft < maxScroll - 4;
      if (prevBtn) prevBtn.hidden = !canPrev;
      if (nextBtn) nextBtn.hidden = !canNext;
      if (!CSS.supports("animation-timeline", "scroll()")) {
        scroller.classList.toggle("more-start", canPrev);
        scroller.classList.toggle("more-end", canNext);
      }
    }

    prevBtn?.addEventListener("click", () => {
      scroller.scrollBy({ left: -200, behavior: "smooth" });
    });
    nextBtn?.addEventListener("click", () => {
      scroller.scrollBy({ left: 200, behavior: "smooth" });
    });
    scroller.addEventListener("scroll", updateTabScrollControls, { passive: true });
    new ResizeObserver(updateTabScrollControls).observe(scroller);
    updateTabScrollControls();

    // Live Menu Search across ALL tabs
    if (!searchInput || !searchForm) return;
    searchForm.addEventListener("submit", (e) => e.preventDefault());

    function runSearch() {
      const query = searchInput.value.trim().toLowerCase();
      clearBtn.hidden = query.length === 0;

      if (!query) {
        stage?.classList.remove("is-searching");
        cards.forEach((card) => card.removeAttribute("data-search-hidden"));
        ledgerRows.forEach((row) => { row.hidden = false; });
        const activeTab = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
        selectTab(activeTab);
        statusEl.textContent = "";
        return;
      }

      stage?.classList.add("is-searching");
      let matches = 0;

      panels.forEach((panel) => {
        if (!panel) return;
        const panelCards = Array.from(panel.querySelectorAll(".dish-card"));

        if (panelCards.length > 0) {
          let panelMatches = 0;
          panelCards.forEach((card) => {
            const text = `${card.textContent} ${card.dataset.tags || ""}`.toLowerCase();
            const hit = text.includes(query);
            card.toggleAttribute("data-search-hidden", !hit);
            if (hit) {
              matches++;
              panelMatches++;
            }
          });

          if (panelMatches > 0) {
            panel.removeAttribute("hidden");
          } else {
            panel.setAttribute("hidden", "until-found");
          }
        } else {
          panel.setAttribute("hidden", "until-found");
        }
      });

      ledgerRows.forEach((row) => {
        row.hidden = !row.textContent.toLowerCase().includes(query);
      });

      if (matches === 0) {
        statusEl.textContent = `No dishes matched "${searchInput.value.trim()}". Try lamb, chicken, falafel, or clear search.`;
      } else {
        statusEl.textContent = `Showing ${matches} matching menu ${matches === 1 ? "item" : "items"} for "${searchInput.value.trim()}".`;
      }
    }

    searchInput.addEventListener("input", runSearch);
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      runSearch();
      searchInput.focus();
    });
  }

  /* 4. Native <dialog> Dish Modal + ClosedBy & Top-Layer Exit Fallbacks */
  function initDishDialog() {
    const dialog = document.getElementById("dish-dialog");
    if (!dialog) return;

    const imgEl = document.getElementById("dish-dialog-img");
    const titleEl = document.getElementById("dish-dialog-title");
    const priceEl = document.getElementById("dish-dialog-price");
    const badgeEl = document.getElementById("dish-dialog-badge");
    const descEl = document.getElementById("dish-dialog-desc");
    const sidesEl = document.getElementById("dish-dialog-sides");

    let supportsDisplayTransition;
    function canTransitionDisplay() {
      if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
      if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
        supportsDisplayTransition = false;
        return false;
      }
      const probe = document.createElement("div");
      probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
      document.body.appendChild(probe);
      getComputedStyle(probe).display;
      probe.style.display = "none";
      supportsDisplayTransition = getComputedStyle(probe).display === "block";
      probe.remove();
      return supportsDisplayTransition;
    }

    function supportsTopLayerExit() {
      return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
    }

    async function closeTopLayer(el) {
      if (!el.open) return;
      if (!supportsTopLayerExit()) {
        el.setAttribute("data-closing", "");
        const animations = el.getAnimations({ subtree: true });
        if (animations.length > 0) {
          await Promise.race([
            Promise.allSettled(animations.map((a) => a.finished)),
            new Promise((r) => setTimeout(r, 800))
          ]);
        }
        if (!el.hasAttribute("data-closing")) return;
        el.removeAttribute("data-closing");
      }
      el.close("dismiss");
    }

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => { pressedOutside = isOutside(e); });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e)) closeTopLayer(dialog);
      });
    }

    dialog.addEventListener("cancel", (event) => {
      if (!supportsTopLayerExit() && event.cancelable) {
        event.preventDefault();
        closeTopLayer(dialog);
      }
    });

    const dialogForm = dialog.querySelector('form[method="dialog"]');
    dialogForm?.addEventListener("submit", (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeTopLayer(dialog);
      }
    });

    dialog.addEventListener("close", () => {
      dialog.removeAttribute("data-closing");
      dialog.returnValue = "";
    });

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-open-dish]");
      if (!trigger) return;

      const dish = DISH_DATA[trigger.dataset.openDish];
      if (!dish) return;

      imgEl.src = dish.img;
      imgEl.alt = dish.alt;
      titleEl.textContent = dish.title;
      priceEl.textContent = dish.price;
      badgeEl.textContent = dish.badge;
      descEl.textContent = dish.desc;
      sidesEl.textContent = dish.sides;

      dialog.showModal();
    });
  }

  /* 5. Copy Phone Helper for Fee-Less Pickup */
  function initCopyPhone() {
    const btn = document.getElementById("copy-phone-btn");
    const feedback = document.getElementById("copy-feedback");
    if (!btn || !feedback) return;

    btn.addEventListener("click", async () => {
      const phone = btn.dataset.phone || "(501) 246-4597";
      try {
        await navigator.clipboard.writeText(phone);
        feedback.textContent = "Copied (501) 246-4597 — ready to call for fee-less pickup!";
      } catch {
        feedback.textContent = "Phone number: (501) 246-4597";
      }
    });
  }

  /* 6. Persistent Mobile Slider Track & Step Buttons */
  function initMobileSliders() {
    const controls = Array.from(document.querySelectorAll(".slider-ui[data-slider-for]"));
    controls.forEach((bar) => {
      const scroller = document.getElementById(bar.dataset.sliderFor);
      const thumb = bar.querySelector(".slider-thumb");
      const countEl = bar.querySelector(".slider-count");
      const prevBtn = bar.querySelector('[data-dir="-1"]');
      const nextBtn = bar.querySelector('[data-dir="1"]');
      if (!scroller || !thumb) return;

      const items = Array.from(scroller.children);

      function syncSlider() {
        const maxScroll = scroller.scrollWidth - scroller.clientWidth;
        if (maxScroll <= 2) {
          thumb.style.setProperty("--thumb-width", "100%");
          thumb.style.setProperty("--thumb-x", "0%");
          if (prevBtn) prevBtn.disabled = true;
          if (nextBtn) nextBtn.disabled = true;
          return;
        }
        const ratio = Math.min(1, Math.max(0.22, scroller.clientWidth / scroller.scrollWidth));
        const widthPct = ratio * 100;
        const progress = Math.min(1, Math.max(0, scroller.scrollLeft / maxScroll));
        // translateX percentage on thumb is relative to thumb's own width
        const maxShiftPct = ((100 - widthPct) / widthPct) * 100;
        thumb.style.setProperty("--thumb-width", `${widthPct.toFixed(1)}%`);
        thumb.style.setProperty("--thumb-x", `${(progress * maxShiftPct).toFixed(1)}%`);

        if (prevBtn) prevBtn.disabled = scroller.scrollLeft <= 4;
        if (nextBtn) nextBtn.disabled = scroller.scrollLeft >= maxScroll - 4;

        if (countEl && items.length > 0) {
          const itemStride = scroller.scrollWidth / items.length;
          const activeIndex = Math.min(
            items.length,
            Math.max(1, Math.round(scroller.scrollLeft / itemStride) + 1)
          );
          countEl.textContent = `${activeIndex} / ${items.length}`;
        }
      }

      bar.addEventListener("click", (event) => {
        const btn = event.target.closest(".slider-step-btn");
        if (!btn) return;
        const dir = Number(btn.dataset.dir) || 1;
        const step = Math.max(220, scroller.clientWidth * 0.82);
        scroller.scrollBy({
          left: dir * step,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
      });

      scroller.addEventListener("scroll", syncSlider, { passive: true });
      new ResizeObserver(syncSlider).observe(scroller);
      syncSlider();
    });
  }

  /* 7. Mobile "View All" Menu Toggle After Top 3 Items */
  function initMobileMenuExpand() {
    const buttons = Array.from(document.querySelectorAll(".menu-expand-btn"));
    buttons.forEach((btn) => {
      const targetId = btn.getAttribute("aria-controls");
      const grid = targetId ? document.getElementById(targetId) : null;
      if (!grid) return;

      btn.addEventListener("click", () => {
        const collapsed = grid.classList.toggle("is-mobile-collapsed");
        const expanded = !collapsed;
        btn.setAttribute("aria-expanded", String(expanded));
        btn.textContent = expanded ? btn.dataset.collapseLabel : btn.dataset.expandLabel;
        if (collapsed) {
          const menuTop = document.getElementById("menu-tabs-shell");
          menuTop?.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
      });
    });
  }

  initResponsiveHeader();
  initMenuTabsAndSearch();
  initDishDialog();
  initCopyPhone();
  initMobileSliders();
  initMobileMenuExpand();
})();
