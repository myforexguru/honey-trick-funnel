// script.js — Overdrive upgrade: animated UI hooks, no audio, safe for mobile + desktop
document.addEventListener('DOMContentLoaded', () => {

  /* ===========================
     Greeting / headline shuffler
     =========================== */
  const greetings = [
    "Her Honey Spot... Unlocked 🍯",
    "She gasped in seconds 😮‍💨",
    "The Trick She’ll Never Forget 🔥",
    "One Move. Endless Pleasure 💦",
    "She Leaked for *4 Minutes* Straight 🍑"
  ];
  const greetingText = document.getElementById("greeting");
  function setGreeting(text) {
    if (!greetingText) return;
    greetingText.style.opacity = 0;
    setTimeout(() => {
      greetingText.textContent = text;
      greetingText.style.opacity = 1;
    }, 320);
  }
  setGreeting(greetings[Math.floor(Math.random() * greetings.length)]);
  setInterval(() => {
    const next = greetings[Math.floor(Math.random() * greetings.length)];
    setGreeting(next);
  }, 7000);

  /* ===========================
     Spin-to-reveal (small header text)
     =========================== */
  const spinPhrases = [
    "🔥 Unlock Now",
    "🍯 Limited Seats",
    "💥 Instant Access",
    "⏳ 3-Min Offer"
  ];
  const spinText = document.getElementById("spin-text");
  const spinTarget = document.querySelectorAll('.spin-target');
  function spinUpdate() {
    const next = spinPhrases[Math.floor(Math.random() * spinPhrases.length)];
    if (spinText) {
      spinText.classList.add('spin');
      setTimeout(() => {
        spinText.textContent = next;
        spinText.classList.remove('spin');
      }, 300);
    }
    if (spinTarget.length) {
      spinTarget.forEach(el => {
        el.classList.add('spin');
        setTimeout(() => {
          el.textContent = ["Tap to Unlock Access","Get Instant Access","Unlock Her Secret","Reveal the Trick"][Math.floor(Math.random()*4)];
          el.classList.remove('spin');
        }, 300);
      });
    }
  }
  setInterval(spinUpdate, 3000);

  /* ===========================
     FOMO COUNTDOWN TIMER
     =========================== */
  let duration = 180; // seconds
  const timerText = document.getElementById("timer-text");
  let countdown = null;
  function startCountdown() {
    if (!timerText) return;
    timerText.textContent = formatTime(duration);
    countdown = setInterval(() => {
      duration--;
      if (duration <= 0) {
        clearInterval(countdown);
        timerText.textContent = "00:00";
        document.querySelectorAll(".unlock-btn").forEach(btn => {
          btn.disabled = true;
          btn.textContent = "❌ Offer Expired";
        });
        return;
      }
      timerText.textContent = formatTime(duration);
    }, 1000);
  }
  function formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2,'0');
    const s = (sec % 60).toString().padStart(2,'0');
    return `${m}:${s}`;
  }
  startCountdown();

  /* ===========================
     CTA BUTTON BEHAVIOR
     =========================== */
  document.querySelectorAll(".unlock-btn").forEach(button => {
    button.addEventListener("click", () => {
      const raw = button.getAttribute("data-link") || "";
      const link = raw.trim();
      if (!link) return;
      if (link.startsWith("#")) {
        const target = document.querySelector(link);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      try {
        const a = document.createElement('a');
        a.href = link;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        a.remove();
      } catch (err) {
        window.open(link, '_blank');
      }
    });
  });

  /* ===========================
     Sticky CTA ON SCROLL
     =========================== */
  const scrollCTA = document.getElementById("scrollReveal");
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!scrollCTA) return;
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const show = window.scrollY > 600;
        if (show) {
          scrollCTA.style.opacity = "1";
          scrollCTA.style.pointerEvents = "auto";
          scrollCTA.style.transform = "translateY(0)";
        } else {
          scrollCTA.style.opacity = "0";
          scrollCTA.style.pointerEvents = "none";
          scrollCTA.style.transform = "translateY(100%)";
        }
        ticking = false;
      });
      ticking = true;
    }
  });

  /* ===========================
     Floating 'pleasure tip' notifications
     =========================== */
  const tips = [
    "💡 Most men rub it wrong... slow wins.",
    "✨ Rhythm > Force — slow for better results.",
    "🍯 One drip can change everything.",
    "💋 Soft touch beats speed every time."
  ];
  function showTip() {
    const div = document.createElement('div');
    div.className = 'floating-tip';
    div.textContent = tips[Math.floor(Math.random()*tips.length)];
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 4200);
  }
  setTimeout(showTip, 4500);
  setInterval(showTip, 12000);

  /* ===========================
     Floating emojis (rising)
     =========================== */
  const emojiPool = ["🍯","🍑","💦","🔥","🍓"];
  function floatEmoji() {
    const e = document.createElement('div');
    e.className = 'emoji-float';
    e.textContent = emojiPool[Math.floor(Math.random()*emojiPool.length)];
    const left = Math.random() * 85;
    e.style.left = left + 'vw';
    const dur = 7000 + Math.random()*4500;
    e.style.animationDuration = dur + 'ms';
    document.body.appendChild(e);
    setTimeout(() => e.remove(), dur + 200);
  }
  setInterval(floatEmoji, 1600);

  /* ===========================
     Magnetic button (desktop only)
     =========================== */
  function enableMagnetic() {
    if (window.innerWidth < 720) return;
    document.querySelectorAll('.dopamine-btn').forEach(btn => {
      btn.addEventListener('mousemove', (ev) => {
        const rect = btn.getBoundingClientRect();
        const x = ev.clientX - rect.left - rect.width / 2;
        const y = ev.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.08}px, ${y * 0.06}px) scale(1.02)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }
  enableMagnetic();
  window.addEventListener('resize', enableMagnetic);

  /* ===========================
     Button click visual feedback
     =========================== */
  document.querySelectorAll('.dopamine-btn').forEach(b => {
    b.addEventListener('mousedown', () => {
      b.style.transform = (b.style.transform ? b.style.transform + ' scale(0.98)' : 'scale(0.98)');
    });
    b.addEventListener('mouseup', () => {
      setTimeout(() => b.style.transform = '', 150);
    });
  });

  /* ===========================
     Accessibility
     =========================== */
  document.querySelectorAll('.unlock-btn').forEach(btn => {
    btn.addEventListener('keyup', (e) => {
      if (e.key === 'Enter' || e.key === ' ') btn.click();
    });
  });

  /* ===========================
     🌍 GEO-BASED PRICING + LINKS
     =========================== */
  fetch("https://ipapi.co/json/")
    .then(res => res.json())
    .then(data => {
      const country = data.country_name || "";
      const isNigeria = country === "Nigeria";

      const buttons = document.querySelectorAll(".unlock-btn");
      if (!buttons.length) return;

      if (isNigeria) {
        // 🇳🇬 Local Naira pricing
        buttons[0].textContent = "₦7,999 – Get Guide";
        buttons[0].setAttribute("data-link", "https://selar.com/77946u9393");

        buttons[1].textContent = "₦11,999 – Full Visuals";
        buttons[1].setAttribute("data-link", "https://selar.com/11e3r578ww");

        buttons[2].textContent = "₦14,999 – Ultimate Experience";
        buttons[2].setAttribute("data-link", "https://selar.com/cb16w0m1ol");
      } else {
        // 🌎 Default International pricing (USD style)
        buttons[0].textContent = "$12 – Get Guide";
        buttons[0].setAttribute("data-link", "https://selar.com/us-guide");

        buttons[1].textContent = "$18 – Full Visuals";
        buttons[1].setAttribute("data-link", "https://selar.com/us-visuals");

        buttons[2].textContent = "$25 – Ultimate Experience";
        buttons[2].setAttribute("data-link", "https://selar.com/us-ultimate");
      }
    })
    .catch(err => console.error("Geo pricing failed:", err));

}); // end DOMContentLoaded
