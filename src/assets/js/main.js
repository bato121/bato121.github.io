// ---------- E-pošta: naslov se sestavi šele v brskalniku (zaščita pred roboti za spam) ----------
(() => {
  const a = document.getElementById("mail");
  if (!a || !a.dataset.ime || !a.dataset.domena) return;
  const naslov = a.dataset.ime + "@" + a.dataset.domena;
  a.href = "mailto:" + naslov;
  a.textContent = naslov;
})();

// ---------- Blog: filter vse / projekti / zapiski ----------
(() => {
  const filter = document.querySelector(".filter");
  if (!filter) return;
  const vrstice = document.querySelectorAll(".seznam-blog li");
  const prazno = document.querySelector(".prazno");
  const gumbi = filter.querySelectorAll("button");
  filter.hidden = false; // brez JavaScripta se filter ne prikaže, objave pa so vse vidne

  const uporabi = (vrsta) => {
    let vidnih = 0;
    vrstice.forEach((li) => {
      const pokazi = vrsta === "vse" || li.dataset.vrsta === vrsta;
      li.hidden = !pokazi;
      if (pokazi) vidnih++;
    });
    gumbi.forEach((g) => g.setAttribute("aria-pressed", g.dataset.filter === vrsta));
    prazno.hidden = vidnih > 0;
  };
  gumbi.forEach((g) => g.addEventListener("click", () => uporabi(g.dataset.filter)));
  uporabi("vse");
})();

// ---------- Galerija: povečava slike ----------
(() => {
  const okno = document.getElementById("povecava");
  if (!okno) return;
  const velika = okno.querySelector("img");
  let zadnja = null;
  const zapri = () => { okno.hidden = true; velika.src = "data:,"; if (zadnja) zadnja.focus(); };

  document.querySelectorAll("[data-povecaj]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      zadnja = a;
      velika.src = a.getAttribute("href");
      velika.alt = a.querySelector("img").alt;
      okno.hidden = false;
      okno.querySelector(".zapri").focus();
    });
  });
  okno.addEventListener("click", zapri);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !okno.hidden) zapri(); });
})();

// ---------- Tema: gumb za preklop med temno in svetlo ----------
(() => {
  const g = document.getElementById("tema-gumb");
  if (!g) return;
  const html = document.documentElement;
  const svetlaNaprava = matchMedia("(prefers-color-scheme: light)");
  const trenutna = () => html.dataset.tema || (svetlaNaprava.matches ? "svetla" : "temna");
  const posodobi = () => {
    const t = trenutna();
    g.textContent = t === "svetla" ? "☾ temna" : "☀ svetla";
    g.setAttribute("aria-label", t === "svetla" ? "Preklopi na temno temo" : "Preklopi na svetlo temo");
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) =>
      m.setAttribute("content", t === "svetla" ? "#EAE5DA" : "#1A1916"));
  };
  g.hidden = false; // brez JavaScripta gumba ni, tema pa sledi nastavitvi naprave
  g.addEventListener("click", () => {
    const nova = trenutna() === "svetla" ? "temna" : "svetla";
    html.dataset.tema = nova;
    try { localStorage.setItem("tema", nova); } catch {}
    posodobi();
  });
  svetlaNaprava.addEventListener("change", posodobi);
  posodobi();
})();

// ---------- Gumb "na vrh": pokaže se, ko se pomakneš navzdol ----------
(() => {
  const g = document.getElementById("na-vrh");
  if (!g) return;
  g.hidden = false; // brez JavaScripta ga ni
  const mirno = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const posodobi = () => g.classList.toggle("vidno", scrollY > 500);
  addEventListener("scroll", posodobi, { passive: true });
  posodobi();
  g.addEventListener("click", (e) => {
    e.preventDefault();
    scrollTo({ top: 0, behavior: mirno ? "auto" : "smooth" });
    document.querySelector(".znamka")?.focus({ preventScroll: true });
  });
})();
