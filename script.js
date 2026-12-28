// Azim Ahmed portfolio - small interactions

var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- typing role text in the hero ---------- */
(function () {
  var roles = [
    "Software Developer",
    "System Automation Builder",
    "Web Tool Creator",
    "Telegram Bot Developer",
    "Problem Solver"
  ];
  var el = document.getElementById("typedRole");
  if (!el) return;

  if (reduceMotion) {
    el.textContent = roles[0];
    return;
  }

  var roleIndex = 0;
  var charIndex = 0;
  var deleting = false;

  function tick() {
    var word = roles[roleIndex];

    if (deleting) {
      charIndex--;
    } else {
      charIndex++;
    }
    el.textContent = word.slice(0, charIndex);

    var wait = deleting ? 42 : 82;

    if (!deleting && charIndex === word.length) {
      wait = 1700;
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      wait = 380;
    }

    setTimeout(tick, wait);
  }

  tick();
})();

/* ---------- navbar background on scroll + back to top ---------- */
(function () {
  var navbar = document.getElementById("navbar");
  var topBtn = document.getElementById("topBtn");

  function onScroll() {
    var y = window.scrollY;
    if (navbar) navbar.classList.toggle("scrolled", y > 40);
    if (topBtn) topBtn.classList.toggle("show", y > 520);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (topBtn) {
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }
})();

/* ---------- mobile menu ---------- */
(function () {
  var btn = document.getElementById("menuBtn");
  var links = document.getElementById("navLinks");
  if (!btn || !links) return;

  btn.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    btn.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  links.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      links.classList.remove("open");
      btn.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
})();

/* ---------- highlight the current section in the navbar ---------- */
(function () {
  var sections = document.querySelectorAll("section[id]");
  var navAnchors = document.querySelectorAll(".nav-links a");
  if (!sections.length || !navAnchors.length || !("IntersectionObserver" in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      navAnchors.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
      });
    });
  }, { rootMargin: "-38% 0px -52% 0px" });

  sections.forEach(function (section) { observer.observe(section); });
})();

/* ---------- reveal sections while scrolling ---------- */
(function () {
  var items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(function (item) { item.classList.add("visible"); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(function (item) { observer.observe(item); });
})();

/* ---------- animated numbers in the hero stats ---------- */
(function () {
  var counters = document.querySelectorAll(".count-up");
  if (!counters.length) return;

  function run(counter) {
    var target = parseInt(counter.dataset.target, 10) || 0;

    if (reduceMotion) {
      counter.textContent = target;
      return;
    }

    var start = null;
    var duration = 1300;

    function step(now) {
      if (!start) start = now;
      var progress = Math.min((now - start) / duration, 1);
      // ease out so the number slows down near the end
      var eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  if (!("IntersectionObserver" in window)) {
    counters.forEach(run);
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        run(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function (counter) { observer.observe(counter); });
})();

/* ---------- gentle 3D tilt on project cards (desktop only) ---------- */
(function () {
  if (reduceMotion || window.matchMedia("(hover: none)").matches) return;

  document.querySelectorAll(".tilt").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform =
        "perspective(900px) rotateX(" + (-y * 7).toFixed(2) + "deg)" +
        " rotateY(" + (x * 9).toFixed(2) + "deg) translateY(-6px)";
    });

    card.addEventListener("pointerleave", function () {
      card.style.transform = "";
    });
  });
})();

/* ---------- soft glow following the mouse ---------- */
(function () {
  var glow = document.getElementById("cursorGlow");
  if (!glow || reduceMotion || window.matchMedia("(hover: none)").matches) return;

  var targetX = window.innerWidth / 2;
  var targetY = window.innerHeight * 0.3;
  var x = targetX;
  var y = targetY;

  window.addEventListener("pointermove", function (e) {
    targetX = e.clientX;
    targetY = e.clientY;
  }, { passive: true });

  // lerp keeps the movement smooth instead of jumpy
  function move() {
    x += (targetX - x) * 0.07;
    y += (targetY - y) * 0.07;
    glow.style.left = x + "px";
    glow.style.top = y + "px";
    requestAnimationFrame(move);
  }

  move();
})();
