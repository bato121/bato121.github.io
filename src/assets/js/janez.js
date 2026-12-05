// ---------- Asistent Janez: klepet ----------
(() => {
  const box = document.getElementById("ai-box");
  if (!box) return;
  const URL_WORKER = box.dataset.url;
  const ime = box.dataset.ime || "";
  const btn = document.getElementById("ai-btn");
  const glava = document.getElementById("janez-glava");
  const telo = document.getElementById("janez-telo") || glava;
  const log = document.getElementById("ai-log");
  const form = document.getElementById("ai-form");
  const input = document.getElementById("ai-input");
  const history = [];
  let zadnji = null; // kdo je odprl klepet, da se fokus vrne tja

  // Besedilo z varnimi povezavami (samo https, nikoli HTML)
  const setText = (el, text) => {
    el.textContent = "";
    const re = /\[([^\]]+)\]\((https:\/\/[^\s)]+)\)|(https:\/\/[^\s<>()]*[^\s<>().,!?;:])/g;
    let last = 0, m;
    while ((m = re.exec(text))) {
      el.append(text.slice(last, m.index));
      const a = document.createElement("a");
      a.href = m[2] || m[3];
      a.textContent = m[1] || m[3];
      a.target = "_blank"; a.rel = "noopener noreferrer";
      el.append(a);
      last = re.lastIndex;
    }
    el.append(text.slice(last));
  };
  const add = (text, cls) => {
    const d = document.createElement("div");
    d.className = "ai-msg " + cls; setText(d, text);
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  };
  const preklopi = (odpri) => {
    const odprt = box.classList.toggle("open", odpri);
    if (btn) btn.setAttribute("aria-expanded", odprt);
    if (!log.children.length) add(`Živjo! Vprašaj me karkoli o ${ime}ovih projektih.`, "ai-bot");
    if (odprt) input.focus(); else (zadnji || btn)?.focus();
  };

  if (btn) btn.addEventListener("click", () => preklopi());
  document.getElementById("ai-zapri").addEventListener("click", () => preklopi(false));
  document.querySelectorAll("[data-odpri-janeza]").forEach((el) =>
    el.addEventListener("click", () => { zadnji = el; preklopi(true); })
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && box.classList.contains("open")) preklopi(false);
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = input.value.trim(); if (!text) return;
    input.value = ""; add(text, "ai-user");
    history.push({ role: "user", content: text });
    const wait = add("…", "ai-bot");
    glava.classList.add("razmislja"); telo.classList.add("razmislja");
    try {
      const r = await fetch(URL_WORKER, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-10) }),
      });
      const d = await r.json();
      setText(wait, d.reply || d.error || "Asistent trenutno ne more odgovoriti. Poskusi znova čez minuto.");
      if (d.reply) history.push({ role: "assistant", content: d.reply });
    } catch {
      wait.textContent = "Povezava z asistentom ni uspela. Preveri internet in poskusi znova.";
    }
    glava.classList.remove("razmislja"); telo.classList.remove("razmislja");
    log.scrollTop = log.scrollHeight;
  });
})();

// ---------- Janez se sprehaja ob desnem delu dna zaslona ----------
(() => {
  const j = document.getElementById("ai-btn");
  if (!j) return;
  const obl = document.getElementById("janez-oblacek");
  const oci = j.querySelector(".j-oci"), box = document.getElementById("ai-box");
  const svg = j.querySelector("svg");
  const mirno = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let x = innerWidth - 90, cilj = x, smer = -1, ustavljen = false, pocitek = 60;
  const meje = () => [Math.max(8, innerWidth - (innerWidth < 700 ? 180 : 320)), innerWidth - 80];

  function novCilj() {
    const [a, b] = meje();
    cilj = a + Math.random() * (b - a);
  }
  function zanka() {
    const odprt = box.classList.contains("open");
    if (odprt) cilj = innerWidth - 80;
    if (!ustavljen && Math.abs(cilj - x) > 1) {
      smer = cilj > x ? 1 : -1;
      x += smer * 0.8;
      j.classList.add("hodi");
    } else {
      j.classList.remove("hodi");
      if (!ustavljen && !odprt && --pocitek <= 0) { novCilj(); pocitek = 120 + Math.random() * 240; }
    }
    const [a, b] = meje(); x = Math.min(Math.max(x, a), b);
    j.style.transform = `translateX(${x}px)`;
    svg.style.transform = `scaleX(${smer})`;
    obl.style.left = Math.max(8, x - 72) + "px";
    requestAnimationFrame(zanka);
  }
  // oči sledijo miški
  addEventListener("mousemove", (e) => {
    const r = j.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * smer, dy = e.clientY - (r.top + 26);
    const d = Math.hypot(dx, dy) || 1;
    oci.style.transform = `translate(${(dx / d * 2.5).toFixed(2)}px, ${(dy / d * 2).toFixed(2)}px)`;
  });
  j.addEventListener("mouseenter", () => { ustavljen = true; j.classList.add("maha"); obl.classList.add("vidno"); });
  j.addEventListener("mouseleave", () => { ustavljen = false; j.classList.remove("maha"); obl.classList.remove("vidno"); });
  j.addEventListener("click", () => obl.classList.remove("vidno"));
  addEventListener("resize", novCilj);

  if (mirno) {
    j.style.transform = `translateX(${innerWidth - 90}px)`;
  } else {
    requestAnimationFrame(zanka);
    setTimeout(() => { obl.classList.add("vidno"); setTimeout(() => obl.classList.remove("vidno"), 2500); }, 1500);
  }
})();
