// ---------- Tema: shranjena izbira se nastavi, preden se stran izriše (da ne utripne) ----------
(() => {
  try {
    const t = localStorage.getItem("tema");
    if (t === "svetla" || t === "temna") document.documentElement.dataset.tema = t;
  } catch {}
})();
