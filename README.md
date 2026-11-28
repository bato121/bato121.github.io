# batvas.com – Valentinova stran

Statična osebna stran z blogom. Brez WordPressa, brez baze, brez prijave za admina.
Zgradi jo [Eleventy](https://www.11ty.dev/), objavi pa GitHub Pages.

## Prvič: kako jo spraviš na GitHub

1. V repozitoriju `bato121.github.io` **pobriši stare datoteke** (`index.html`, `slike.html`, `index_org.html`, stare slike in SVG-je).
   Datoteka `CNAME` (batvas.com) je že v mapi `src/`, zato domena ostane.
2. Naloži **vsebino te mape** (ne mape same) v repozitorij in naredi commit na vejo `main`.
3. Na GitHubu odpri **Settings → Pages → Build and deployment → Source** in izberi **GitHub Actions**.
4. Počakaj minuto ali dve. Pod zavihkom **Actions** vidiš, kako se stran gradi. Ko je kljukica zelena, je stran objavljena.
5. V **Settings → Pages** preveri, da je vklopljeno **Enforce HTTPS**.

## Nova objava

V mapi `src/blog/` naredi novo datoteko, npr. `src/blog/moj-novi-projekt.md`:

```markdown
---
title: Moj novi projekt
date: 2026-12-01
vrsta: projekt          # ali: zapisek
opis: En stavek, ki se pokaže v seznamu objav.
orodja: [C#, SQL]       # neobvezno
koda: https://github.com/bato121/nekaj   # neobvezno
slike:                  # neobvezno
  - datoteka: moj-projekt-1
    opis: Kaj je na sliki
---

Tukaj pišeš besedilo objave v **Markdownu**.

## Podnaslov

- točka
- točka
```

Ime datoteke postane naslov strani: `moj-novi-projekt.md` → `batvas.com/blog/moj-novi-projekt/`.
Naredi commit in čez minuto je objava na strani.

### Slike

Za vsako sliko daj v `src/assets/img/projekti/` **dve datoteki**:
- `ime.jpg` – velika (do ~1800 px), odpre se ob kliku,
- `ime-mala.jpg` – mala (~800 px), prikaže se v galeriji.

V objavi jo navedeš pod `slike:` brez končnice (`datoteka: ime`).
Nasvet: slike pred objavo pomanjšaj. Fotografije s telefona imajo lahko v sebi tudi lokacijo (EXIF), zato jih shrani na novo, npr. z izvozom v urejevalniku slik.

### Video

V besedilo objave dodaj eno vrstico z ID-jem videa z YouTuba:

```
{% youtube "dQw4w9WgXcQ" %}
```

Uporablja `youtube-nocookie.com`, ki ne nastavlja piškotkov, dokler obiskovalec ne pritisne predvajaj.

## Nastavitve

Vse je v `src/_data/site.json`:

| polje | kaj |
|---|---|
| `email_ime`, `email_domena` | e-pošta, npr. `"valentin"` in `"batvas.com"`. Naslov se sestavi šele v brskalniku, da ga roboti za spam težje najdejo. Če je prazno, se e-pošta ne pokaže. |
| `github`, `printables` | povezave |
| `janez_url` | naslov Cloudflare Workerja za asistenta Janeza |
| `goatcounter` | ime računa na goatcounter.com (npr. `"batvas"`) za štetje obiskov brez piškotkov. Prazno = izklopljeno. |

Znanja urejaš v `src/_data/znanja.json` (`nivo`: 3 = dobro, 2 = osnove).

## Predogled na svojem računalniku (neobvezno)

Potrebuješ [Node.js](https://nodejs.org/). V tej mapi poženi:

```
npm install
npm start
```

in odpri `http://localhost:8080`.

## Varnost

- Na GitHub računu imej vklopljeno **dvostopenjsko prijavo (2FA)**. Tvoj račun je edina pot do strani.
- Stran ima vgrajena pravila **Content-Security-Policy**: brskalnik sme naložiti samo datoteke s te strani in vire, ki so izrecno našteti (Janez, YouTube, GoatCounter). Pisave so na strani sami, nič se ne nalaga z Googla.
- **Dependabot** (`.github/dependabot.yml`) te enkrat na mesec opozori na posodobitve.
- V repozitorij nikoli ne daj gesel ali API ključev. Ključ za Janeza ostane v Cloudflare Workerju, ne tukaj.

## Kje je kaj

```
src/
  index.njk            domača stran
  blog/index.njk       seznam objav s filtrom
  blog/*.md            objave
  _includes/           predloge (glava, objava, Janez, risba)
  _data/               nastavitve in znanja
  assets/css, js       videz in skripte
  assets/img           logotip, favicon, slike projektov
  assets/fonts         pisave (Spectral, IBM Plex Sans)
.github/workflows/     samodejna objava na GitHub Pages
```
