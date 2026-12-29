/**
 * Zhen Tan Academic Website · Progressive Interactive Enhancements
 * - Theme switcher (light / dark)
 * - Mobile navigation drawer
 * - One-click email copy feedback
 * - Automatic News timeline categorization, filtering, and expand/collapse
 * - Automatic Publications card formatting, real-time search, and filters
 */
(function () {
  "use strict";

  function initThemeToggle() {
    var btn = document.getElementById("zt-theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var root = document.documentElement;
      var current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      var next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("zt-theme", next);
      } catch (e) {}
    });
  }

  function initMobileMenu() {
    var toggle = document.getElementById("zt-mobile-toggle");
    if (!toggle) return;
    var nav = toggle.closest("nav");
    var menu = document.getElementById(toggle.getAttribute("aria-controls"));

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    }

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(open);
      if (open) menu.querySelector("a").focus();
    });
    menu.addEventListener("click", function () { setOpen(false); });
    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      if (!navigator.clipboard) {
        btn.hidden = true;
        return;
      }
      var timer;
      btn.addEventListener("click", function () {
        navigator.clipboard.writeText(btn.dataset.copy).then(function () {
          clearTimeout(timer);
          btn.classList.add("is-copied");
          btn.setAttribute("aria-label", "Email copied");
          timer = setTimeout(function () {
            btn.classList.remove("is-copied");
            btn.setAttribute("aria-label", "Copy email address");
          }, 1600);
        }).catch(function () {
          window.getSelection().selectAllChildren(btn.previousElementSibling);
        });
      });
    });
  }

  function initFilters(buttons, change) {
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
      button.addEventListener("click", function () {
        buttons.forEach(function (other) {
          other.classList.toggle("is-active", other === button);
          other.setAttribute("aria-pressed", String(other === button));
        });
        change(button);
      });
    });
  }

  function classifyNewsCategory(rawTag) {
    var lower = (rawTag || "").toLowerCase();
    if (lower.indexOf("award") !== -1) {
      return { key: "award", label: "Award", cls: "zt-news-tag--award" };
    }
    if (lower.indexOf("patent") !== -1 || lower.indexOf("news") !== -1) {
      return { key: "award", label: "News & Patent", cls: "zt-news-tag--patent" };
    }
    if (lower.indexOf("tutorial") !== -1) {
      return { key: "talk", label: "Tutorial", cls: "zt-news-tag--tutorial" };
    }
    if (lower.indexOf("workshop") !== -1) {
      return { key: "talk", label: "Workshop", cls: "zt-news-tag--tutorial" };
    }
    if (lower.indexOf("talk") !== -1 || lower.indexOf("lecture") !== -1) {
      return { key: "talk", label: rawTag.replace(/[\[\]]/g, "").trim(), cls: "zt-news-tag--talk" };
    }
    return { key: "paper", label: "Paper", cls: "zt-news-tag--paper" };
  }

  function cleanInlineColorSpans(html) {
    var temp = document.createElement("div");
    temp.innerHTML = html;
    var spans = temp.querySelectorAll("span[style]");
    spans.forEach(function (sp) {
      sp.removeAttribute("style");
      sp.classList.add("zt-inline-highlight");
    });
    return temp.innerHTML;
  }

  function initNewsFeed() {
    var root = document.getElementById("zt-news-root");
    if (!root) return;
    var list = root.querySelector("ul");
    if (!list) return;

    var items = Array.prototype.slice.call(list.querySelectorAll("li"));
    if (!items.length) return;

    var INITIAL_LIMIT = 6;
    var activeFilter = "all";
    var isExpanded = false;

    items.forEach(function (li) {
      var html = li.innerHTML.trim();
      var match = html.match(/^(\d{4}\.\d{2})\s*:\s*(?:<span[^>]*>\s*)?\[([^\]]+)\](?:\s*<\/span>)?\s*([\s\S]*)$/i);
      if (match) {
        var dateStr = new Date(match[1].replace(".", "-") + "-01T12:00:00").toLocaleDateString("en-US", { month: "short", year: "numeric" });
        var rawTag = match[2];
        var bodyHtml = cleanInlineColorSpans(match[3]);
        var cat = classifyNewsCategory(rawTag);

        li.classList.add("zt-news-item");
        li.setAttribute("data-category", cat.key);
        li.innerHTML =
          '<span class="zt-news-date">' + dateStr + "</span>" +
          '<span class="zt-news-tag ' + cat.cls + '">' + cat.label + "</span>" +
          '<span class="zt-news-body">' + bodyHtml + "</span>";
      }
    });

    var moreWrap = document.getElementById("zt-news-more-wrap");
    var moreBtn = document.getElementById("zt-news-more-btn");
    var filterBtns = document.querySelectorAll("[data-news-filter]");

    function updateNewsVisibility() {
      var matching = items.filter(function (li) {
        return activeFilter === "all" || li.getAttribute("data-category") === activeFilter;
      });

      items.forEach(function (li) {
        li.classList.add("is-hidden");
      });

      var limit = (activeFilter === "all" && !isExpanded) ? INITIAL_LIMIT : matching.length;
      matching.forEach(function (li, idx) {
        if (idx < limit) {
          li.classList.remove("is-hidden");
        }
      });

      if (moreWrap && moreBtn) {
        if (activeFilter === "all" && matching.length > INITIAL_LIMIT) {
          moreWrap.style.display = "flex";
          moreBtn.setAttribute("aria-expanded", String(isExpanded));
          moreBtn.textContent = isExpanded
            ? "Show recent updates"
            : "Show all " + matching.length + " updates";
        } else {
          moreWrap.style.display = "none";
        }
      }
    }

    initFilters(filterBtns, function (btn) {
      activeFilter = btn.getAttribute("data-news-filter") || "all";
      updateNewsVisibility();
    });

    if (moreBtn) {
      moreBtn.addEventListener("click", function () {
        isExpanded = !isExpanded;
        updateNewsVisibility();
      });
    }

    updateNewsVisibility();
  }

  function extractShortVenue(venueText, yearLabel) {
    if (!venueText) return yearLabel === "Preprints" ? "Preprint" : "";
    var tutMatch = venueText.match(/Tutorial\s*@\s*[A-Za-z]+\s*\d{4}/i);
    if (tutMatch) return tutMatch[0].trim();
    var parenMatches = venueText.match(/\(([^)]+)\)/g);
    if (parenMatches && parenMatches.length) {
      for (var i = parenMatches.length - 1; i >= 0; i--) {
        var candidate = parenMatches[i].replace(/[()]/g, "").trim();
        if (!/google drive|slides/i.test(candidate) && candidate.length <= 28) {
          return candidate;
        }
      }
    }
    if (/USENIX Security/i.test(venueText)) return "USENIX Security " + (yearLabel || "");
    if (/SIGKDD Explorations/i.test(venueText)) return "SIGKDD Explorations " + (yearLabel || "");
    if (/IEEE Data Descriptions/i.test(venueText)) return "IEEE Data Descriptions";
    return yearLabel === "Preprints" ? "Preprint" : "";
  }

  function initPublications() {
    var root = document.getElementById("zt-publications-root");
    if (!root) return;

    var cards = [];
    var currentYear = "Preprints";
    var children = Array.prototype.slice.call(root.children);

    children.forEach(function (el) {
      if (el.tagName === "H2") {
        var yText = el.textContent.trim();
        currentYear = yText;
        el.id = "year-" + yText.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      } else if (el.tagName === "UL") {
        var ulYear = currentYear;
        el.setAttribute("data-year-group", ulYear);
        var lis = Array.prototype.slice.call(el.querySelectorAll("li"));

        lis.forEach(function (li) {
          var rawHTML = (li.querySelector("p") || li).innerHTML.trim();
          var parts = rawHTML.split(/<br\s*\/?>/i).map(function (s) { return s.trim(); }).filter(Boolean);
          if (!parts.length) return;

          var titleHTML = parts[0].replace(/\.\s*$/, "");
          var authorsHTML = parts.length >= 2 ? parts[1] : "";
          var venueHTML = parts.length >= 3 ? parts.slice(2).join(" · ") : "";

          // Handle 4-part tutorial items where part[1] is "Tutorial @ ..." and part[2] is authors
          if (parts.length >= 3 && /^Tutorial\s*@/i.test(parts[1])) {
            venueHTML = parts[1] + (parts[3] ? " · " + parts.slice(3).join(" · ") : "");
            authorsHTML = parts[2];
          }

          var plainAll = li.textContent.replace(/\s+/g, " ").trim();
          var plainAuthors = authorsHTML.replace(/<[^>]+>/g, "").trim();

          var isAward = /Best Paper|Distinguished Paper|Best Student Paper|Best Award/i.test(plainAll);
          var isOral = /\bOral\b/i.test(plainAll);
          var isSpotlight = /\bSpotlight\b/i.test(plainAll);
          var isFirst =
            /^Zhen Tan\b|^Tan,\s*Zhen\b/i.test(plainAuthors) ||
            /\bZhen Tan\s*\*/i.test(plainAuthors) ||
            /\bTan,\s*Zhen\s*\*/i.test(plainAuthors);

          var shortVenue = extractShortVenue(venueHTML.replace(/<[^>]+>/g, ""), ulYear);

          // Extract award/oral/media badges cleanly while cleaning inline red spans
          var cleanedVenue = cleanInlineColorSpans(venueHTML);
          var badgesHTML = "";

          if (shortVenue) {
            var pillCls = ulYear === "Preprints" && shortVenue === "Preprint"
              ? "zt-venue-pill zt-venue-pill--preprint"
              : "zt-venue-pill";
            badgesHTML += '<span class="' + pillCls + '">' + shortVenue + "</span>";
          }

          if (isAward) {
            var awardMatch = plainAll.match(/(Marco Ramoni Distinguished Paper Award|Best Student Paper Award|Best Paper Award)/i);
            var awardLabel = awardMatch ? awardMatch[1] : "Paper Award";
            badgesHTML += '<span class="zt-award-pill">★ ' + awardLabel + "</span>";
          }
          if (isOral) {
            badgesHTML += '<span class="zt-award-pill">Oral Presentation</span>';
          }
          if (isSpotlight) {
            badgesHTML += '<span class="zt-award-pill">Spotlight</span>';
          }

          // Keep each distinction and abbreviated venue visible only once.
          var displayVenue = cleanedVenue
            .replace(/,\s*<span class="zt-inline-highlight">\s*<strong>(Oral|Spotlight|[^<]*Award)<\/strong>\s*<\/span>\.?/gi, ".")
            .replace(/,\s*<strong>(Oral|Spotlight)<\/strong>\.?/gi, ".");

          if (shortVenue) {
            displayVenue = displayVenue.replace(" (" + shortVenue + ")", "");
            if (displayVenue.startsWith(shortVenue + " · ")) {
              displayVenue = displayVenue.slice(shortVenue.length + 3);
            }
          }

          li.innerHTML =
            '<div class="zt-pub-title">' + titleHTML + "</div>" +
            (authorsHTML ? '<div class="zt-pub-authors">' + authorsHTML + "</div>" : "") +
            '<div class="zt-pub-meta">' +
              badgesHTML +
              (displayVenue ? '<span class="zt-venue-full">' + displayVenue + "</span>" : "") +
            "</div>";

          cards.push({
            el: li,
            searchText: plainAll.toLowerCase(),
            isHighlight: isAward || isOral || isSpotlight,
            isFirst: isFirst,
            isPreprint: ulYear === "Preprints"
          });
        });
      }
    });

    var groups = Array.from(root.querySelectorAll("ul[data-year-group]"), function (list) {
      var heading = list.previousElementSibling;
      var counter = document.createElement("span");
      counter.className = "zt-year-badge-count";
      heading.appendChild(counter);
      return {
        list: list,
        heading: heading,
        counter: counter,
        link: document.querySelector('.zt-year-nav a[href="#' + heading.id + '"]')
      };
    });

    var searchInput = document.getElementById("zt-pub-search");
    var filterBtns = document.querySelectorAll("[data-pub-filter]");
    var countEl = document.getElementById("zt-pub-count");
    var emptyEl = document.getElementById("zt-pub-empty");
    var activeFilter = "all";

    function applyPubFilters() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var visibleCount = 0;

      cards.forEach(function (c) {
        var matchesQuery = !query || c.searchText.indexOf(query) !== -1;
        var matchesTab =
          activeFilter === "all" ||
          (activeFilter === "highlights" && c.isHighlight) ||
          (activeFilter === "first" && c.isFirst) ||
          (activeFilter === "preprints" && c.isPreprint);

        if (matchesQuery && matchesTab) {
          c.el.classList.remove("is-hidden");
          visibleCount++;
        } else {
          c.el.classList.add("is-hidden");
        }
      });

      groups.forEach(function (group) {
        var count = group.list.querySelectorAll("li:not(.is-hidden)").length;
        group.heading.hidden = group.list.hidden = count === 0;
        if (group.link) group.link.hidden = count === 0;
        group.counter.textContent = count + (count === 1 ? " paper" : " papers");
      });

      if (countEl) {
        countEl.textContent = "Showing " + visibleCount + " of " + cards.length + " works";
      }
      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", applyPubFilters);
    }

    initFilters(filterBtns, function (btn) {
      activeFilter = btn.getAttribute("data-pub-filter") || "all";
      applyPubFilters();
    });

    applyPubFilters();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var research = document.getElementById("research");
    if (research) {
      var aboutLink = document.querySelector(".zt-nav__list [aria-current]");
      var researchLink = document.querySelector('.zt-nav__list [href$="#research"]');
      if (aboutLink && researchLink) {
        new IntersectionObserver(function (entries) {
          var inResearch = entries[0].isIntersecting;
          (inResearch ? aboutLink : researchLink).removeAttribute("aria-current");
          (inResearch ? researchLink : aboutLink).setAttribute("aria-current", inResearch ? "location" : "page");
        }, { threshold: 0.25 }).observe(research);
      }
    }
    initThemeToggle();
    initMobileMenu();
    initCopyButtons();
    initNewsFeed();
    initPublications();
  });
})();
