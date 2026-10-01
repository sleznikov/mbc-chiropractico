# MBC Chiropractico — sito Dr. Mukesh Bhardwaj

Static site: plain HTML, CSS and JavaScript. No build step, no dependencies.
Open `index.html` in a browser, or upload the whole folder to any host
(Netlify, Vercel, Aruba, GitHub Pages, a classic FTP space — all fine).

```
index.html            the whole page
assets/css/style.css  all styling
assets/js/main.js     menu, scroll effects, contact form
assets/img/           logo variants + the doctor's portrait
```

---

## 1. What still needs real content

Everything below is marked in the source with `TODO`, or shown on the page
inside a dashed gold chip so you cannot miss it. Search the files for `TODO`
to jump between them.

### Contact details — `index.html`
These appear in **four** places (top bar, contact section, footer, mobile call
bar) plus the structured-data block at the very bottom. Search for the value
and replace every occurrence.

| What | Current placeholder | Where |
|---|---|---|
| Email | `INSERIRE@EMAIL.it` | top bar, contacts, footer, JSON-LD, `main.js` |
| Opening hours | `orario da inserire` | contact section, JSON-LD |
| Social links | `href="#"` on Instagram / Facebook / MioDottore | contact section |
| VAT number | `P. IVA da inserire` | footer |
| Domain | `ESEMPIO-DOMINIO.it` | `<link rel="canonical">`, OG tags, JSON-LD |
| Prices / visit length | `da inserire` | end of "Trattamenti" |
| Studio description | `Breve descrizione dello studio` | "Lo studio" |
| Reviews | `Testo della recensione da inserire` | "Testimonianze" |

> **Please double-check the address.** The business card says
> **Via Campobasso 11, 00186 Roma** and that is what I used. The
> communication plan instead talks about *Monteverde*, which is a different
> part of the city. Whichever is right, it has to be changed in the contact
> section, the footer and the JSON-LD block together.
>
> Same for the phone number: `348 532 3633` comes from the card. Links use the
> international form `tel:+393485323633` / `wa.me/393485323633`.

### Photos
Dashed placeholders show exactly where a photo goes and the size to supply.
Drop the file into `assets/img/` and swap the placeholder `<div>` for an
`<img>`:

```html
<!-- before -->
<div class="ph reveal" data-label="Sala trattamenti · 1600×1100"></div>

<!-- after -->
<img class="reveal" src="assets/img/sala-trattamenti.jpg"
     alt="Sala trattamenti dello studio" width="1600" height="1100">
```

Needed: one portrait in the studio (`900×1150`), four studio shots
(two at `1600×1100`, two at `1200×1100`), and ideally a dedicated
social-sharing image at `1200×630`.

### Map
Replace the map placeholder with the embed code from Google Maps
(*Share → Embed a map → copy iframe*):

```html
<iframe class="ph--map" src="https://www.google.com/maps/embed?pb=..."
        width="100%" height="320" style="border:0" loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        title="Dove siamo"></iframe>
```

### Legal pages
`Privacy policy` and `Cookie policy` in the footer currently point at `#privacy`
and `#cookie`, which do not exist yet. Italian law requires a real privacy
notice as soon as the contact form collects data — create `privacy.html` and
`cookie.html` and update the two links.

---

## 2. Contact form

Right now the form validates the fields and then opens the visitor's own mail
client with the message pre-filled. It works with no server, but it is not
ideal: visitors on webmail may see nothing happen.

To receive messages properly, pick a service and change two things.
With [Formspree](https://formspree.io) (free tier available):

1. In `index.html`, give the form an action and method:
   ```html
   <form class="contact__form" id="contactForm"
         action="https://formspree.io/f/XXXXXXX" method="POST">
   ```
2. In `assets/js/main.js`, delete the whole `form.addEventListener('submit', ...)`
   block so the browser submits normally.

Alternatives that need no backend either: EmailJS, Web3Forms, Netlify Forms
(just add `netlify` to the `<form>` tag if you host there).

---

## 3. Design notes

Colours and fonts are defined once, at the top of `style.css` under `:root`.
Change `--gold`, `--cream`, `--ink` there and the whole site follows.

The palette and the lettering follow the business card: gold on ivory,
Cormorant Garamond for headings, Jost for body text. The arched frame around
the portrait echoes the two curves around the spine in the logo.

Three logo files, used in different places:

- `logo.png` — the full original, with the address block
- `logo-mark.png` — just *MBC / CHIROPRACTICO*, used in the header
- `logo-mark-light.png` — the same, gold on transparent, used on the dark footer

---

## 4. Before going live

- [ ] Fill in every `TODO` listed above
- [ ] Replace photo placeholders with real pictures
- [ ] Write the privacy and cookie pages
- [ ] Set the real domain in the canonical link, OG tags and JSON-LD
- [ ] Check the services list in "Trattamenti" is accurate
- [ ] Claim the Google Business Profile and use the same address and hours
      as the JSON-LD block, so Google sees them as consistent
- [ ] Compress the photos (TinyPNG or Squoosh) before uploading

---

## 5. Viewing the site locally

**Quickest:** double-click `index.html`. Everything is relative paths with no
`fetch` calls, so it works straight off the filesystem.

**Better (recommended):** run a tiny local server. The address bar then shows a
real `http://` URL, which behaves exactly like the live site:

```bash
cd ~/School/Projects/chiro-website
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Press `Ctrl+C` in the terminal to stop it.

Use the server method when testing anything involving the Google Maps embed or
a contact-form service — some of those refuse to load from a `file://` page.

To check the phone layout, open Chrome DevTools (`Cmd+Opt+I`) and click the
device-toolbar icon (`Cmd+Shift+M`).

---

## 6. Publishing on GitHub Pages

The repository is already initialised and committed locally. Two things are
left, and both need you, because signing in to GitHub opens a browser:

```bash
cd ~/School/Projects/chiro-website

# 1. sign in (once per machine) — choose: GitHub.com > HTTPS > login with browser
gh auth login

# 2. create the repo, push it, and turn on Pages
gh repo create mbc-chiropractico --public --source=. --remote=origin --push
gh api -X POST repos/:owner/mbc-chiropractico/pages \
  -f 'source[branch]=main' -f 'source[path]=/'
```

Your link appears about a minute later at:

```
https://<your-github-username>.github.io/mbc-chiropractico/
```

Check it with `gh repo view --web`, or in the repo under **Settings → Pages**.

**Publishing later updates** — after any edit:

```bash
git add -A && git commit -m "Aggiorna contenuti" && git push
```

Pages rebuilds on its own within a minute or so.

### Two things worth knowing

**The repo has to be public** for GitHub Pages to work on a free account, which
means the source files are public too. There are no passwords or keys in this
project, so nothing is at risk — but the page will carry Mukesh's photo, phone
number and address, exactly as the finished site would.

**The site carries a `noindex` tag** (line 16 of `index.html`) so Google will
not index a half-finished page. This matters: an incomplete site showing
`INSERIRE@EMAIL.it` ranking for "chiropratico Roma" would hurt him more than
help. The link still works for anyone you send it to — it only keeps search
engines away. **Delete that line when the real site goes live**, or it will stay
invisible to Google forever.

A `robots.txt` would not help here, by the way: GitHub only honours one at the
root of `username.github.io`, not inside a project folder. The meta tag is the
thing that works.

### Later: a custom domain

When he has a domain, add a file called `CNAME` containing just the domain
(for example `mbcchiropractico.it`), push it, then point the DNS at GitHub:
four `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
`185.199.111.153`. Enable **Enforce HTTPS** in Settings → Pages afterwards.
