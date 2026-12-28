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

/* ---------- dawn and night theme toggle ---------- */
(function () {
  var btn = document.getElementById("themeBtn");
  var label = document.getElementById("themeLabel");
  if (!btn) return;

  function paint() {
    var dawn = document.documentElement.getAttribute("data-theme") === "dawn";
    btn.setAttribute("aria-pressed", dawn ? "true" : "false");
    btn.setAttribute("aria-label", dawn ? "Switch to village night" : "Switch to village dawn");
    if (label) label.textContent = dawn ? "Night" : "Dawn";
  }

  btn.addEventListener("click", function () {
    var dawn = document.documentElement.getAttribute("data-theme") === "dawn";
    if (dawn) {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", "dawn");
    }
    try {
      localStorage.setItem("azim-theme", dawn ? "night" : "dawn");
    } catch (e) {}
    paint();
  });

  paint();
})();

/* ---------- greeting by Dhaka time ---------- */
(function () {
  var el = document.getElementById("dhakaGreeting");
  if (!el) return;

  var hour;
  try {
    hour = parseInt(new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "numeric",
      hour12: false
    }).format(new Date()), 10);
  } catch (e) {
    hour = new Date().getHours();
  }

  var bn, en;
  if (hour >= 5 && hour < 12) {
    bn = "শুভ সকাল"; en = "Good morning from Dhaka";
  } else if (hour >= 12 && hour < 17) {
    bn = "শুভ দুপুর"; en = "Good afternoon from Dhaka";
  } else if (hour >= 17 && hour < 20) {
    bn = "শুভ সন্ধ্যা"; en = "Good evening from Dhaka";
  } else {
    bn = "শুভ রাত্রি"; en = "Good night from Dhaka";
  }

  el.innerHTML = "";
  el.appendChild(document.createTextNode(bn + " "));
  var span = document.createElement("span");
  span.textContent = "(" + en + ")";
  el.appendChild(span);
})();

/* ---------- gentle fireflies in the hero ---------- */
(function () {
  var box = document.getElementById("fireflies");
  if (!box || reduceMotion) return;

  var count = window.innerWidth < 640 ? 8 : 14;
  for (var i = 0; i < count; i++) {
    var fly = document.createElement("span");
    fly.className = "firefly";
    fly.style.left = (4 + Math.random() * 92) + "%";
    fly.style.top = (18 + Math.random() * 68) + "%";
    fly.style.setProperty("--dx", (Math.random() * 90 - 45).toFixed(0) + "px");
    fly.style.setProperty("--dy", (Math.random() * 70 - 45).toFixed(0) + "px");
    fly.style.setProperty("--drift", (7 + Math.random() * 6).toFixed(1) + "s");
    fly.style.setProperty("--blink", (2.6 + Math.random() * 2.4).toFixed(1) + "s");
    fly.style.animationDelay = (Math.random() * 4).toFixed(1) + "s";
    box.appendChild(fly);
  }
})();

/* ---------- small firefly trail behind the mouse ---------- */
(function () {
  if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  var last = 0;
  var alive = 0;

  window.addEventListener("pointermove", function (e) {
    var now = Date.now();
    if (now - last < 90 || alive >= 14) return;
    last = now;

    var fly = document.createElement("span");
    fly.className = "trail-fly";
    fly.style.left = (e.clientX + (Math.random() * 22 - 11)).toFixed(0) + "px";
    fly.style.top = (e.clientY + (Math.random() * 22 - 11)).toFixed(0) + "px";
    document.body.appendChild(fly);
    alive++;

    setTimeout(function () {
      fly.remove();
      alive--;
    }, 920);
  }, { passive: true });
})();

/* ---------- project story toggles ---------- */
(function () {
  document.querySelectorAll(".story-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var story = btn.nextElementSibling;
      if (!story) return;
      var open = story.hidden;
      story.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Hide the story" : "The story";
    });
  });
})();

/* ---------- playable TapMission mini demo ---------- */
(function () {
  var circle = document.getElementById("demoCircle");
  var countEl = document.getElementById("demoCount");
  var status = document.getElementById("demoStatus");
  var reset = document.getElementById("demoReset");
  if (!circle || !countEl || !status) return;

  var count = 0;
  var target = 10;

  circle.addEventListener("click", function () {
    count++;
    countEl.textContent = count;
    if (count === target) {
      status.textContent = "Mission Completed. The full game goes up to 1000.";
      circle.classList.add("done");
      if (navigator.vibrate) navigator.vibrate(60);
    } else if (count < target) {
      status.textContent = "Tap the circle. Mission: reach 10. " + (target - count) + " to go.";
    } else {
      status.textContent = "Mission Completed. Keep tapping, or reset and go again.";
    }
  });

  if (reset) {
    reset.addEventListener("click", function () {
      count = 0;
      countEl.textContent = "0";
      status.textContent = "Tap the circle. Mission: reach 10.";
      circle.classList.remove("done");
    });
  }
})();

/* ---------- hidden terminal, type "azim" to open ---------- */
(function () {
  var wrap = document.getElementById("terminalWrap");
  var body = document.getElementById("terminalBody");
  var form = document.getElementById("terminalForm");
  var input = document.getElementById("terminalInput");
  var closeBtn = document.getElementById("terminalClose");
  if (!wrap || !body || !form || !input) return;

  var typed = "";
  var greeted = false;

  function print(text) {
    var line = document.createElement("div");
    line.textContent = text;
    body.appendChild(line);
    body.scrollTop = body.scrollHeight;
  }

  function printLink(label, href) {
    var line = document.createElement("div");
    var a = document.createElement("a");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = label;
    line.appendChild(a);
    body.appendChild(line);
    body.scrollTop = body.scrollHeight;
  }

  function open() {
    wrap.hidden = false;
    if (!greeted) {
      greeted = true;
      print("Welcome to Azim's terminal.");
      print("Type help to see the commands.");
    }
    input.focus();
  }

  function close() {
    wrap.hidden = true;
    typed = "";
  }

  document.addEventListener("keydown", function (e) {
    if (!wrap.hidden) {
      if (e.key === "Escape") close();
      return;
    }
    var t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;

    typed = (typed + e.key.toLowerCase()).slice(-4);
    if (typed === "azim") open();
  });

  wrap.addEventListener("click", function (e) {
    if (e.target === wrap) close();
  });

  if (closeBtn) closeBtn.addEventListener("click", close);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var cmd = input.value.trim().toLowerCase();
    input.value = "";
    if (!cmd) return;
    print("> " + cmd);

    if (cmd === "help") {
      print("help     - this list");
      print("projects - my live projects");
      print("contact  - how to reach me");
      print("about    - a few words about me");
      print("close    - close the terminal");
    } else if (cmd === "projects") {
      printLink("Typing Master", "https://azimahmed4.github.io/Typing-Master/");
      printLink("QuickCode Pro", "https://azimahmed4.github.io/QuickCode-Pro-UI/");
      printLink("NameGen Pro", "https://azimahmed4.github.io/NameGenPro/");
      printLink("TapMission", "https://azimahmed4.github.io/TapMission/");
      printLink("Dev Hub on Telegram", "https://t.me/azimahmed_dev");
      printLink("OmniSub Store bot", "https://t.me/OmniSubBot");
      printLink("TikSaveHD bot", "https://t.me/TikSaveHD_bot");
    } else if (cmd === "contact") {
      printLink("Email: ajimofficalbd@gmail.com", "mailto:ajimofficalbd@gmail.com");
      printLink("Telegram: @AjimAhmed", "https://t.me/AjimAhmed");
      printLink("WhatsApp: +8801308618044", "https://wa.me/8801308618044");
    } else if (cmd === "about") {
      print("I build web tools, Telegram bots and automation systems,");
      print("one project at a time, mostly at night.");
    } else if (cmd === "close" || cmd === "exit") {
      close();
    } else {
      print("Unknown command: " + cmd + ". Type help.");
    }
  });
})();
