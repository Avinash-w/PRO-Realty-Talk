(function () {
  "use strict";
  var PHONE = "917905921080";
  var TEL = "tel:+917905921080";

  function wa(text) {
    window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  }
  function $(id) { return document.getElementById(id); }
  function params() { return new URLSearchParams(window.location.search); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function imageUrl(file) {
    return /^(https?:)?\/\//i.test(file) || file.indexOf("assets/") === 0 || file.charAt(0) === "/"
      ? file
      : IMG_BASE + file;
  }
  function imageAlt(p, index) {
    return p.imageAlts && p.imageAlts[index] ? p.imageAlts[index] : p.name + " photo " + (index + 1);
  }

  /* ---------- Shared: close mobile menu after choosing a link ---------- */
  document.querySelectorAll("#mobileNav a").forEach(function (a) {
    a.addEventListener("click", function () {
      var c = window.bootstrap && bootstrap.Collapse.getInstance($("mobileNav"));
      if (c) c.hide();
    });
  });

  /* ---------- Home: hero search goes to the properties page ---------- */
  var sf = $("searchForm");
  if (sf) {
    var hintEl = $("finderHint");
    var submitBtn = $("searchSubmitBtn");
    var updateModeUi = function () {
      var mode = (sf.querySelector('input[name="mode"]:checked') || {}).value || "buy";
      if (hintEl) {
        if (mode === "sell") {
          hintEl.textContent = "Want to sell a property in Lucknow? Click Continue to share details on our contact page.";
        } else if (mode === "rent") {
          hintEl.textContent = "Rentals are handled directly by our team — click Search to view options or contact us.";
        } else {
          hintEl.textContent = "Filter homes and plots for sale by type, area, and budget.";
        }
      }
      if (submitBtn) {
        submitBtn.innerHTML = mode === "sell"
          ? '<i class="bi bi-arrow-right me-1"></i> Continue'
          : '<i class="bi bi-search me-1"></i> Search';
      }
    };
    sf.querySelectorAll('input[name="mode"]').forEach(function (radio) {
      radio.addEventListener("change", updateModeUi);
    });
    updateModeUi();

    sf.addEventListener("submit", function (e) {
      e.preventDefault();
      var mode = (sf.querySelector('input[name="mode"]:checked') || {}).value || "buy";
      if (mode === "sell") { window.location.href = "contact.html?interest=sell"; return; }
      var q = new URLSearchParams();
      if (mode === "rent") q.set("mode", "rent");
      if ($("sType").value) q.set("type", $("sType").value);
      if ($("sLoc").value) q.set("location", $("sLoc").value);
      if ($("sBudget").value) q.set("budget", $("sBudget").value);
      window.location.href = "properties.html" + (q.toString() ? "?" + q.toString() : "");
    });
  }

  /* ---------- Enquiry forms (home, contact, property detail) send to WhatsApp ---------- */
  var ef = $("enquiryForm");
  if (ef) {
    var pre = params().get("interest");
    if (pre && $("cInterest")) {
      $("cInterest").value = pre === "sell" ? "Sell my property" : pre === "rent" ? "Rent a property" : "Buy a property";
    }
    ef.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (id) { return $(id) ? $(id).value.trim() : ""; };
      var text = "Hi, I am " + v("cName") + " (" + v("cPhone") + ").";
      if (ef.dataset.property) text += " I am interested in " + ef.dataset.property + ".";
      if ($("cInterest")) text += " I want to " + $("cInterest").value.toLowerCase() + ".";
      if ($("cBudget")) text += " Budget: " + $("cBudget").value + ".";
      if (v("cMsg")) text += " " + v("cMsg");
      wa(text);
    });
  }

  /* ---------- Property cards ---------- */
  function cardBadges(p) {
    var badges = [];
    if (p.beds) {
      badges.push('<span class="listing-badge"><i class="bi bi-door-open"></i> ' + p.beds + " BHK</span>");
      badges.push('<span class="listing-badge"><i class="bi bi-aspect-ratio"></i> ' + p.sqft.toLocaleString("en-IN") + " sq.ft</span>");
    }
    if (p.video) {
      badges.push('<span class="listing-badge"><i class="bi bi-play-circle"></i> Video Tour</span>');
    }
    if (p.documents && p.documents.length) {
      badges.push('<span class="listing-badge has-pdf"><i class="bi bi-file-earmark-pdf"></i> ' + p.documents.length + (p.documents.length === 1 ? " PDF" : " PDFs") + "</span>");
    }
    return badges.join("");
  }

  function card(p) {
    var badgesHtml = cardBadges(p);
    return '<div class="col-md-6 col-lg-4">' +
      '<a class="listing" href="property.html?id=' + p.id + '">' +
        '<div class="ph-wrap">' +
          '<div class="ph"><img src="' + esc(imageUrl(p.images[0])) + '" alt="' + esc(imageAlt(p, 0)) + '" loading="lazy"></div>' +
          '<span class="tag">' + esc(p.status || "For sale") + "</span>" +
          '<span class="type-badge">' + esc(p.type) + "</span>" +
        "</div>" +
        '<div class="listing-body">' +
          "<h3>" + esc(p.name) + "</h3>" +
          '<div class="loc"><i class="bi bi-geo-alt-fill"></i><span>' + esc(p.short) + "</span></div>" +
          (badgesHtml ? '<div class="listing-badges">' + badgesHtml + "</div>" : "") +
          '<div class="row-meta">' +
            '<span class="pr">' + esc(p.price) + "</span>" +
            '<span class="cta-pill">View Details <i class="bi bi-arrow-right"></i></span>' +
          "</div>" +
        "</div>" +
      "</a>" +
    "</div>";
  }

  /* ---------- Homepage Interactive Listings Tabs ---------- */
  var homeGrid = $("homeListingsGrid");
  var homeTabs = $("homeCategoryTabs");
  if (homeGrid && typeof PROPERTIES !== "undefined") {
    var renderHomeTab = function (filterKey) {
      var list = PROPERTIES.filter(function (p) {
        if (filterKey === "priced") {
          return p.lakh !== null || (p.price && p.price.indexOf("₹") !== -1);
        }
        if (filterKey === "upcoming") {
          return Boolean(p.featured);
        }
        if (filterKey === "Plot") {
          return p.type === "Plot" || p.type === "Township";
        }
        return p.type === filterKey;
      });
      homeGrid.innerHTML = list.slice(0, 6).map(card).join("");
    };

    if (homeTabs) {
      homeTabs.querySelectorAll(".filter-pill").forEach(function (btn) {
        btn.addEventListener("click", function () {
          homeTabs.querySelectorAll(".filter-pill").forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
          renderHomeTab(btn.dataset.filter || "priced");
        });
      });
    }
    renderHomeTab("priced");
  }

  var toggleVideosBtn = $("toggleVideosBtn");
  if (toggleVideosBtn) {
    var videosExpanded = false;
    toggleVideosBtn.addEventListener("click", function () {
      videosExpanded = !videosExpanded;
      document.querySelectorAll("#videoToursGrid .extra-video").forEach(function (el) {
        el.classList.toggle("d-none", !videosExpanded);
      });
      toggleVideosBtn.setAttribute("aria-expanded", String(videosExpanded));
      toggleVideosBtn.innerHTML = videosExpanded
        ? '<i class="bi bi-chevron-up me-1"></i> Show Fewer Videos'
        : '<i class="bi bi-play-circle me-1"></i> Show All 8 Video Tours';
    });
  }

  /* ---------- Homepage Video Players ---------- */
  document.querySelectorAll(".project-video").forEach(function (videoCard) {
    var video = videoCard.querySelector("video");
    var playButton = videoCard.querySelector(".project-video-play");
    var status = videoCard.querySelector(".project-video-status");
    if (!video || !playButton || !status) return;

    playButton.addEventListener("click", function () {
      status.textContent = "";
      video.controls = true;
      playButton.hidden = true;
      videoCard.classList.add("is-playing");
      var playback = video.play();
      if (playback && typeof playback.catch === "function") {
        playback.catch(function (error) {
          video.controls = false;
          playButton.hidden = false;
          videoCard.classList.remove("is-playing");
          status.textContent = "This video could not start. Please try again.";
          if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
            console.error("Project video playback failed:", error);
          }
        });
      }
    });

    video.addEventListener("ended", function () {
      video.controls = false;
      video.currentTime = 0;
      playButton.hidden = false;
      videoCard.classList.remove("is-playing");
    });
  });

  function budgetOk(lakh, label) {
    if (!label) return true;
    if (lakh === null) return false;
    if (label.indexOf("Under") === 0) return lakh < 70;
    if (label.indexOf("and above") > 0) return lakh >= 100;
    return lakh >= 70 && lakh < 100;
  }

  function locationMatches(hay, selectedLoc) {
    if (!selectedLoc) return true;
    var loc = selectedLoc.toLowerCase();
    if (hay.indexOf(loc) !== -1) return true;
    if (loc === "sultanpur road" && hay.indexOf("sultanpur highway") !== -1) return true;
    return false;
  }

  /* ---------- Properties page ---------- */
  var grid = $("grid");
  if (grid && typeof PROPERTIES !== "undefined") {
    var P = params();
    if (P.get("mode") === "sell") { window.location.replace("contact.html?interest=sell"); return; }

    var fQ = $("fQ"), fType = $("fType"), fLoc = $("fLoc"), fBudget = $("fBudget"), fSort = $("fSort");
    fQ.value = P.get("q") || "";
    fType.value = P.get("type") || "";
    fLoc.value = P.get("location") || "";
    fBudget.value = P.get("budget") || "";
    fSort.value = P.get("sort") || "new";

    if (P.get("mode") === "rent") {
      $("modeNote").innerHTML = '<div class="notice mt-4">Our online listings are primarily for sale. For rental options in Lucknow, call <a href="' + TEL + '">+91 79059 21080</a> or message us on WhatsApp and we will share current availability.</div>';
    }

    var syncQuickChips = function () {
      var chipsWrap = $("quickFilterChips");
      if (!chipsWrap) return;
      chipsWrap.querySelectorAll(".quick-chip").forEach(function (chip) {
        var isMatch = false;
        if (chip.dataset.type !== undefined) {
          if (chip.dataset.type === "") {
            isMatch = !fType.value && !fLoc.value && !fBudget.value && !fQ.value.trim();
          } else {
            isMatch = fType.value === chip.dataset.type;
          }
        } else if (chip.dataset.location) {
          isMatch = fLoc.value === chip.dataset.location;
        } else if (chip.dataset.budget) {
          isMatch = fBudget.value === chip.dataset.budget;
        }
        chip.classList.toggle("active", isMatch);
      });
    };

    var apply = function () {
      var q = fQ.value.trim().toLowerCase();
      var list = PROPERTIES.filter(function (p) {
        var hay = (p.name + " " + p.address + " " + p.short + " " + p.type).toLowerCase();
        if (q && hay.indexOf(q) === -1) return false;
        if (fType.value && p.type !== fType.value) return false;
        if (!locationMatches(hay, fLoc.value)) return false;
        return budgetOk(p.lakh, fBudget.value);
      });

      var s = fSort.value;
      list.sort(function (a, b) {
        if (s === "low" || s === "high") {
          var av = a.lakh === null ? Infinity : a.lakh, bv = b.lakh === null ? Infinity : b.lakh;
          if (av === Infinity && bv === Infinity) return 0;
          if (av === Infinity) return 1;
          if (bv === Infinity) return -1;
          return s === "low" ? av - bv : bv - av;
        }
        return b.id - a.id;
      });

      grid.innerHTML = list.map(card).join("");
      $("count").textContent = "Showing " + list.length + (list.length === 1 ? " property" : " properties");
      $("empty").classList.toggle("d-none", list.length !== 0);

      var title = (fType.value ? fType.value + "s" : "Properties") + " in " + (fLoc.value || "Lucknow");
      $("pageTitle").textContent = title;
      document.title = title + " | Pro Realty Talk";

      var q2 = new URLSearchParams();
      if (fQ.value.trim()) q2.set("q", fQ.value.trim());
      if (fType.value) q2.set("type", fType.value);
      if (fLoc.value) q2.set("location", fLoc.value);
      if (fBudget.value) q2.set("budget", fBudget.value);
      if (fSort.value !== "new") q2.set("sort", fSort.value);
      if (P.get("mode") === "rent") q2.set("mode", "rent");
      history.replaceState(null, "", "properties.html" + (q2.toString() ? "?" + q2.toString() : ""));

      syncQuickChips();
    };

    var resetAll = function () {
      fQ.value = ""; fType.value = ""; fLoc.value = ""; fBudget.value = ""; fSort.value = "new";
      apply();
    };

    [fQ, fType, fLoc, fBudget, fSort].forEach(function (el) {
      el.addEventListener(el === fQ ? "input" : "change", apply);
    });
    $("filters").addEventListener("submit", function (e) { e.preventDefault(); });
    $("reset").addEventListener("click", resetAll);
    if ($("emptyResetBtn")) $("emptyResetBtn").addEventListener("click", resetAll);

    var chipsWrap = $("quickFilterChips");
    if (chipsWrap) {
      chipsWrap.querySelectorAll(".quick-chip").forEach(function (chip) {
        chip.addEventListener("click", function () {
          if (chip.dataset.type !== undefined) {
            if (chip.dataset.type === "") {
              resetAll();
              return;
            }
            fType.value = fType.value === chip.dataset.type ? "" : chip.dataset.type;
          } else if (chip.dataset.location) {
            fLoc.value = fLoc.value === chip.dataset.location ? "" : chip.dataset.location;
          } else if (chip.dataset.budget) {
            fBudget.value = fBudget.value === chip.dataset.budget ? "" : chip.dataset.budget;
          }
          apply();
        });
      });
    }

    apply();
  }

  /* ---------- Property detail page ---------- */
  var app = $("app");
  if (app && typeof PROPERTIES !== "undefined") {
    var rawId = params().get("id");
    var id = rawId ? parseInt(rawId, 10) : 7;
    var p = PROPERTIES.filter(function (x) { return x.id === id; })[0];

    if (!p) {
      app.innerHTML = '<div class="empty"><h2 class="h2 mb-2">We could not find that property</h2><p class="mx-auto mb-4">It may have been sold or the link may be outdated.</p><a class="btn btn-blue" href="properties.html">Browse All Properties</a></div>';
    } else {
      document.title = p.name + " | Pro Realty Talk";

      var findFact = function (keywords) {
        var facts = p.projectFacts || [];
        for (var i = 0; i < facts.length; i++) {
          var lbl = facts[i].label.toLowerCase();
          for (var k = 0; k < keywords.length; k++) {
            if (lbl.indexOf(keywords[k]) !== -1) return facts[i];
          }
        }
        return null;
      };

      var highlightItems = [];
      if (p.beds) {
        highlightItems.push({ icon: "bi-door-open", label: "Configuration", value: p.beds + " BHK" });
        highlightItems.push({ icon: "bi-droplet", label: "Bathrooms", value: String(p.baths) });
        highlightItems.push({ icon: "bi-aspect-ratio", label: "Built-up Area", value: p.sqft.toLocaleString("en-IN") + " sq.ft" });
        highlightItems.push({ icon: "bi-building", label: "Property Type", value: p.type });
      } else {
        highlightItems.push({ icon: "bi-building", label: "Property Type", value: p.type });
        var cfgFact = findFact(["configuration", "development", "3 bhk", "2 bhk"]);
        if (cfgFact) highlightItems.push({ icon: "bi-layers", label: "Configuration", value: cfgFact.value });
        var areaFact = findFact(["area", "total plots", "saleable"]);
        if (areaFact) highlightItems.push({ icon: "bi-aspect-ratio", label: "Scale / Size", value: areaFact.value });
        var reraFact = findFact(["rera"]);
        if (reraFact) highlightItems.push({ icon: "bi-patch-check", label: "RERA Number", value: reraFact.value });
        if (highlightItems.length < 4) {
          highlightItems.push({
            icon: "bi-file-earmark-pdf",
            label: "Brochures & Plans",
            value: p.documents && p.documents.length ? p.documents.length + (p.documents.length === 1 ? " PDF Ready" : " PDFs Ready") : "On Request"
          });
        }
      }

      var specGridHtml = highlightItems.slice(0, 4).map(function (h) {
        return '<div class="detail-spec-item"><small>' + esc(h.label) + "</small><strong>" + esc(h.value) + "</strong></div>";
      }).join("");

      var desc = p.description
        ? esc(p.description)
        : p.beds
          ? esc(p.name) + " is a " + p.beds + "-bedroom, " + p.baths + "-bathroom " + p.type.toLowerCase() + " of " + p.sqft.toLocaleString("en-IN") + " sq.ft at " + esc(p.address) + ". Ask us for the brochure, current availability and to book a site visit."
          : esc(p.name) + " is listed at " + esc(p.price) + " in " + esc(p.address) + ". Call or message us for sizes, current availability and a site visit.";

      var featureCatalog = [
        { match: "clubhouse", icon: "bi-cup-hot", label: "Clubhouse" },
        { match: "gym", icon: "bi-heart-pulse", label: "Gymnasium" },
        { match: "pool", icon: "bi-water", label: "Swimming Pool" },
        { match: "security", icon: "bi-shield-check", label: "3-Tier Security" },
        { match: "power backup", icon: "bi-lightning-charge", label: "24-Hr Power Backup" },
        { match: "kids", icon: "bi-emoji-smile", label: "Kids Play Area" },
        { match: "green", icon: "bi-tree", label: "Green Spaces" },
        { match: "gated", icon: "bi-lock", label: "Gated Community" },
        { match: "river", icon: "bi-tsunami", label: "River Views" },
        { match: "modular", icon: "bi-grid-1x2", label: "Modular Kitchen" },
        { match: "air conditioning", icon: "bi-snow", label: "Air Conditioning" },
        { match: "yoga", icon: "bi-peace", label: "Yoga Spaces" },
        { match: "superstore", icon: "bi-bag", label: "Superstore" },
        { match: "rera", icon: "bi-patch-check", label: "RERA Listed" }
      ];
      var fullText = (
        (p.description || "") + " " +
        (p.projectFacts || []).map(function (f) { return f.label + " " + f.value; }).join(" ")
      ).toLowerCase();
      var detectedAmenities = featureCatalog.filter(function (item) {
        return fullText.indexOf(item.match) !== -1;
      });
      var amenitiesHtml = detectedAmenities.length
        ? '<div class="amenity-list" aria-label="Highlights and amenities">' +
            detectedAmenities.slice(0, 8).map(function (a) {
              return '<span class="amenity-pill"><i class="bi ' + a.icon + '"></i>' + esc(a.label) + "</span>";
            }).join("") +
          "</div>"
        : "";

      var hasConfirmedMap = p.address && p.address.toLowerCase().indexOf("to be confirmed") === -1;
      var mapQuery = encodeURIComponent(p.address);
      var mapSectionHtml = hasConfirmedMap
        ? '<section class="detail-card" aria-labelledby="location-map-title">' +
            '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2">' +
              '<div class="detail-card-head mb-0"><i class="bi bi-geo-alt-fill"></i><h2 id="location-map-title">Location &amp; map</h2></div>' +
              '<a class="link-line small" href="https://www.google.com/maps/search/?api=1&query=' + mapQuery + '" target="_blank" rel="noopener noreferrer">Open in Google Maps <i class="bi bi-arrow-up-right"></i></a>' +
            "</div>" +
            '<p class="property-location mt-2 mb-0">' + esc(p.address) + "</p>" +
            '<iframe class="detail-map-frame" title="Map for ' + esc(p.name) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + mapQuery + '&output=embed"></iframe>' +
          "</section>"
        : "";

      var sameType = PROPERTIES.filter(function (x) { return x.id !== p.id && x.type === p.type; });
      var otherPool = PROPERTIES.filter(function (x) { return x.id !== p.id && x.type !== p.type; });
      var others = sameType.concat(otherPool).slice(0, 3).map(card).join("");

      var projectFacts = (p.projectFacts || []).map(function (fact) {
        return '<div class="project-fact"><dt>' + esc(fact.label) + '</dt><dd>' + esc(fact.value) + "</dd></div>";
      }).join("");

      var documents = (p.documents || []).map(function (doc) {
        return '<article class="property-document">' +
          '<span class="doc-file-icon" aria-hidden="true"><i class="bi bi-file-earmark-pdf-fill"></i></span>' +
          '<div><div class="document-label">' + esc(doc.label) + '</div><h3>' + esc(doc.title) + '</h3></div>' +
          '<div class="document-actions">' +
            '<a class="btn btn-outline-blue" href="' + esc(doc.url) + '" target="_blank" rel="noopener noreferrer">View PDF</a>' +
            '<a class="btn btn-blue" href="' + esc(doc.url) + '" download>Download</a>' +
          "</div></article>";
      }).join("");

      var documentNote = p.documentNote ? '<p class="small mt-3 mb-0" style="color: var(--text-muted);">' + esc(p.documentNote) + "</p>" : "";
      var documentRequests = p.documentRequest
        ? '<div class="document-actions mt-3" style="max-width: 440px;"><a class="btn btn-outline-blue" href="https://wa.me/' + PHONE + '?text=' + encodeURIComponent("Hi, I am interested in " + p.name + ". Please share the latest brochure.") + '" target="_blank" rel="noopener noreferrer">Request Brochure</a>' +
          '<a class="btn btn-blue" href="https://wa.me/' + PHONE + '?text=' + encodeURIComponent("Hi, I am interested in " + p.name + ". Please share the latest payment plan.") + '" target="_blank" rel="noopener noreferrer">Request Payment Plan</a></div>'
        : "";

      var waDirectUrl = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent("Hi, I am interested in " + p.name + " (" + p.price + "). Please share current availability and site visit timings.");

      app.innerHTML =
        '<div class="property-topbar">' +
          '<nav class="crumbs property-crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="properties.html">Properties</a><span>/</span><span>' + esc(p.name) + "</span></nav>" +
          '<div class="property-top-actions">' +
            '<button type="button" class="share-btn" id="sharePropertyBtn"><i class="bi bi-share"></i><span>Share</span></button>' +
            '<a class="link-line small" href="properties.html"><i class="bi bi-arrow-left"></i> All properties</a>' +
          "</div>" +
        "</div>" +

        '<section class="detail-split" aria-label="Property gallery and summary">' +
          '<div class="property-gallery" aria-label="' + esc(p.name) + ' photo gallery">' +
            '<div class="gallery-stage-wrap">' +
              '<div class="gal-stage" id="stage"></div>' +
              '<span class="gallery-status">' + esc(p.status || "For sale") + "</span>" +
              '<button type="button" class="gallery-zoom-btn" id="galleryZoomBtn" aria-label="View full size image"><i class="bi bi-arrows-fullscreen"></i><span>Full View</span></button>' +
              '<div class="gallery-controls"><button type="button" id="galleryPrev" aria-label="Previous image"><i class="bi bi-chevron-left"></i></button><span id="galleryCount"></span><button type="button" id="galleryNext" aria-label="Next image"><i class="bi bi-chevron-right"></i></button></div>' +
            "</div>" +
            '<div class="gal-thumbs" id="thumbs"></div>' +
            (p.galleryNote ? '<p class="gallery-note"><i class="bi bi-info-circle me-1"></i>' + esc(p.galleryNote) + "</p>" : "") +
          "</div>" +

          '<aside class="detail-summary-card" aria-label="Property overview">' +
            "<div>" +
              '<div class="detail-hero-badges">' +
                '<span class="detail-badge-type">' + esc(p.type) + "</span>" +
                '<span class="detail-badge-status">' + esc(p.status || "For sale") + "</span>" +
                (p.video ? '<span class="detail-badge-status"><i class="bi bi-play-circle-fill text-warning"></i> Video Tour</span>' : "") +
              "</div>" +
              '<h1 class="detail-title">' + esc(p.name) + "</h1>" +
              '<p class="property-location"><i class="bi bi-geo-alt-fill"></i><span>' + esc(p.address) + "</span></p>" +
            "</div>" +

            '<div class="detail-price-row"><small>Asking Price</small><div class="price-big">' + esc(p.price) + "</div></div>" +

            '<div class="detail-spec-grid">' + specGridHtml + "</div>" +

            '<div class="detail-summary-actions">' +
              '<a class="btn btn-blue" href="' + waDirectUrl + '" target="_blank" rel="noopener noreferrer"><i class="bi bi-whatsapp"></i> Chat on WhatsApp</a>' +
              '<div class="detail-summary-actions-row">' +
                '<a class="btn btn-outline-blue" href="' + TEL + '"><i class="bi bi-telephone"></i> Call Now</a>' +
                (p.documents && p.documents.length
                  ? '<a class="btn btn-outline-blue" href="#documents-section"><i class="bi bi-file-earmark-pdf"></i> Brochures (' + p.documents.length + ")</a>"
                  : '<a class="btn btn-outline-blue" href="#site-visit-box"><i class="bi bi-calendar-check"></i> Book Visit</a>') +
              "</div>" +
            "</div>" +
          "</aside>" +
        "</section>" +

        '<div class="property-layout">' +
          '<div class="property-main">' +
            '<section class="detail-card">' +
              '<div class="detail-card-head"><i class="bi bi-info-circle-fill"></i><h2>Overview &amp; highlights</h2></div>' +
              '<p class="property-description">' + desc + "</p>" +
              amenitiesHtml +
            "</section>" +

            (projectFacts
              ? '<section class="detail-card project-overview" aria-labelledby="project-overview-title">' +
                  '<div class="detail-card-head"><i class="bi bi-card-checklist"></i><h2 id="project-overview-title">Key project details</h2></div>' +
                  '<dl class="project-facts">' + projectFacts + "</dl>" +
                  '<p class="project-note"><i class="bi bi-shield-check me-1"></i>Project dates, availability, dimensions and registration details should be confirmed with the developer before booking.</p>' +
                "</section>"
              : "") +

            (documents || p.documentRequest
              ? '<section class="detail-card" id="documents-section" aria-labelledby="documents-title">' +
                  '<div class="detail-card-head"><i class="bi bi-file-earmark-text-fill"></i><h2 id="documents-title">Brochures &amp; price lists</h2></div>' +
                  documents + documentRequests + documentNote +
                "</section>"
              : "") +

            mapSectionHtml +
          "</div>" +

          '<aside class="enq" id="site-visit-box" aria-label="Book a site visit">' +
            '<div class="enq-head"><span>Local Property Advisor</span><strong>Book a Free Site Visit</strong></div>' +
            '<p class="enq-copy">Share your number and our Lucknow team will confirm current availability and site visit timings.</p>' +
            '<div class="enq-presets" aria-label="Quick message options">' +
              '<button type="button" class="enq-preset" data-msg="I would like to schedule a site visit this week.">Schedule Site Visit</button>' +
              '<button type="button" class="enq-preset" data-msg="Please share the latest price list and payment plan.">Latest Price List</button>' +
              '<button type="button" class="enq-preset" data-msg="Please confirm current unit/plot availability.">Check Availability</button>' +
            "</div>" +
            '<form id="enquiryForm" data-property="' + esc(p.name + " (" + p.price + ")") + '">' +
              '<div class="field"><label for="cName">Your Name</label><input class="form-control" id="cName" required autocomplete="name" placeholder="Enter your name"></div>' +
              '<div class="field"><label for="cPhone">Phone / WhatsApp Number</label><input class="form-control" id="cPhone" type="tel" required autocomplete="tel" placeholder="+91 98XXX XXXXX"></div>' +
              '<div class="field"><label for="cMsg">Message <span>(optional)</span></label><textarea class="form-control" id="cMsg" rows="2" placeholder="Preferred visit day or question"></textarea></div>' +
              '<button class="btn btn-blue w-100 enq-submit" type="submit"><i class="bi bi-whatsapp"></i>Send Enquiry on WhatsApp</button>' +
            "</form>" +
            '<div class="enq-trust"><i class="bi bi-clock"></i> Open daily 10 AM – 7 PM · Free site visits</div>' +
          "</aside>" +
        "</div>" +

        '<section class="other-properties"><div class="kicker">Keep exploring</div><h2>Similar properties in Lucknow</h2><div class="row g-4">' + others + "</div></section>" +
        '<div class="gallery-modal" id="galleryModal" hidden role="dialog" aria-modal="true" aria-label="Full size image view">' +
          '<button type="button" class="gallery-modal-close" id="galleryModalClose" aria-label="Close full view"><i class="bi bi-x-lg"></i></button>' +
          '<img id="galleryModalImg" src="" alt="">' +
        "</div>";

      // Gallery
      var stage = $("stage"), thumbs = $("thumbs"), zoomBtn = $("galleryZoomBtn"), items = [];
      p.images.forEach(function (f, i) { items.push({ type: "img", src: imageUrl(f), alt: imageAlt(p, i) }); });
      if (p.video) items.push({ type: "video", src: p.video });

      var current = 0;
      var modal = $("galleryModal");
      var modalImg = $("galleryModalImg");

      var openModal = function () {
        var it = items[current];
        if (!it || it.type !== "img") return;
        modalImg.src = it.src;
        modalImg.alt = it.alt;
        modal.hidden = false;
      };
      var closeModal = function () {
        modal.hidden = true;
      };

      var show = function (i) {
        current = i;
        var it = items[i];
        stage.innerHTML = it.type === "img"
          ? '<img src="' + esc(it.src) + '" alt="' + esc(it.alt) + '">'
          : '<video controls playsinline preload="metadata" src="' + it.src + '"></video>';
        if (zoomBtn) zoomBtn.hidden = it.type !== "img";
        if (it.type === "img" && stage.firstElementChild) {
          stage.firstElementChild.addEventListener("click", openModal);
        }
        thumbs.querySelectorAll(".gal-thumb").forEach(function (b, j) {
          b.classList.toggle("active", j === i);
          b.setAttribute("aria-pressed", j === i);
        });
        $("galleryCount").textContent = (i + 1) + " / " + items.length;
      };

      items.forEach(function (it, i) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "gal-thumb";
        b.setAttribute("aria-label", it.type === "img" ? "Show " + it.alt : "Play video");
        b.innerHTML = it.type === "img" ? '<img src="' + esc(it.src) + '" alt="">' : '<img src="' + esc(imageUrl(p.images[0])) + '" alt=""><span class="play"><i class="bi bi-play-fill"></i></span>';
        b.addEventListener("click", function () { show(i); });
        thumbs.appendChild(b);
      });
      if (items.length < 2) {
        thumbs.classList.add("d-none");
        var controls = document.querySelector(".gallery-controls");
        if (controls) controls.classList.add("d-none");
      }
      show(0);

      var moveGallery = function (direction) {
        show((current + direction + items.length) % items.length);
      };
      $("galleryPrev").addEventListener("click", function () { moveGallery(-1); });
      $("galleryNext").addEventListener("click", function () { moveGallery(1); });
      if (zoomBtn) zoomBtn.addEventListener("click", openModal);
      if ($("galleryModalClose")) $("galleryModalClose").addEventListener("click", closeModal);
      if (modal) {
        modal.addEventListener("click", function (e) {
          if (e.target === modal) closeModal();
        });
      }

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal && !modal.hidden) { closeModal(); return; }
        if (modal && !modal.hidden) return;
        if (items.length > 1 && document.activeElement && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
          if (e.key === "ArrowLeft") moveGallery(-1);
          if (e.key === "ArrowRight") moveGallery(1);
        }
      });

      // Share button
      var shareBtn = $("sharePropertyBtn");
      if (shareBtn) {
        shareBtn.addEventListener("click", function () {
          var url = window.location.href;
          if (navigator.share) {
            navigator.share({ title: p.name + " | Pro Realty Talk", url: url }).catch(function () {});
          } else if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(function () {
              shareBtn.innerHTML = '<i class="bi bi-check2"></i><span>Link Copied</span>';
              setTimeout(function () {
                shareBtn.innerHTML = '<i class="bi bi-share"></i><span>Share</span>';
              }, 2200);
            }).catch(function () {});
          }
        });
      }

      // Quick message presets
      document.querySelectorAll(".enq-preset").forEach(function (presetBtn) {
        presetBtn.addEventListener("click", function () {
          document.querySelectorAll(".enq-preset").forEach(function (b) { b.classList.remove("active"); });
          presetBtn.classList.add("active");
          if ($("cMsg")) $("cMsg").value = presetBtn.dataset.msg || "";
        });
      });

      // Re-bind the enquiry form that was just created
      var f2 = $("enquiryForm");
      f2.addEventListener("submit", function (e) {
        e.preventDefault();
        var text = "Hi, I am " + $("cName").value.trim() + " (" + $("cPhone").value.trim() + "). I am interested in " + f2.dataset.property + ". " + $("cMsg").value.trim();
        wa(text.trim());
      });
    }
  }
})();
