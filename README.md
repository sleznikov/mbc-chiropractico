# MBC Chiropractico — sito Dr. Mukesh Bhardwaj

Static site: plain HTML, CSS and JavaScript. No build step, no dependencies.
Open `index.html` in a browser, or upload the whole folder to any host
(Netlify, Vercel, Aruba, GitHub Pages, a classic FTP space — all fine).

```
index.html            the whole page
assets/css/style.css  all styling
assets/js/main.js     menu, scroll effects, contact form
assets/img/           logo variants + all the photos used on the page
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
All photo slots are filled. Where each one is used:

| Spot on the page | File | Made from |
|---|---|---|
| Hero (arched portrait) | `dr-bhardwaj-ritratto.jpg` | `IMG_4248` |
| Chi sono | `dr-bhardwaj-beagle.jpg` | `IMG_4242` |
| Lo studio, gallery (in order) | `dr-bhardwaj-giardino.jpg`, `studio-sala-trattamenti.jpg`, `studio-ambiente.jpg`, `dr-bhardwaj-beagle-2.jpg`, `dr-bhardwaj-edera.jpg`, `dr-bhardwaj-albero.jpg` | `IMG_4249`, `4253`, `4252`, `4245`, `4246`, `4243` |
| Link preview (WhatsApp, Facebook…) | `og-image.jpg` | `IMG_4249` |
| Not used, ready to swap in | `dr-bhardwaj-camice.jpg`, `studio-ambiente-2.jpg`, `dr-bhardwaj.jpg` (the old portrait) | `IMG_4247`, `4251` |

**Most of these are cropped phone screenshots, not the real photo files.**
`IMG_4242`–`IMG_4249` were screenshots of a file viewer (status bar,
"File 27 of 81", Share button). They have been cropped down to the
photo, but a screenshot only keeps about 946 px of width, and a landscape
shot ends up 946×626. That looks fine at normal size but a little soft on
large retina screens. The original files are the ones named on the
screenshots. Ask whoever has the shoot for these at full size:

`IMG_9494.JPG` (hero) · `IMG_9491 copy.jpg` · `IMG_9492.JPG` · `IMG_9498.JPG` ·
`IMG_9500.JPG` · the `IMG_95…copy.jpeg` with the beagle

To use a better file, save it over the matching `.jpg` above. Keep the
same name and orientation, then update the `width`/`height` numbers in
the `<img>` tag. Export at about 1600 px on the long side.

**Changing what part of a photo shows.** Gallery tiles crop each photo to
fit. Every gallery `<img>` has a `style="object-position:50% 25%"`.
The second number moves the visible area: `0%` shows the top of the
photo, `100%` the bottom.

The `IMG_*` files in `assets/img/` are the untouched originals. The page
does not use them, so you can delete them before publishing (they add
about 4 MB to the upload).

### Map
The contact section has a Google Maps embed that searches for the address
(`?q=Via+Campobasso+11,+00186+Roma&output=embed`, no API key needed). It
comes with an *Indicazioni stradali* link that opens directions in Google
Maps. If the address changes, update `q=` in the iframe and `query=` in
the link right below it.

**Check the postcode.** Google puts Via Campobasso in **Pigneto**, whose
postcode is most likely **00176**. The card's `00186` is the historic
center. It may be a one-digit typo. Whatever the right one is, fix it
in the contact section, the footer and the JSON-LD block.

Once the practice has a Google Business Profile, you can switch to the
official embed (*Share → Embed a map → copy iframe*). It pins the business
by name rather than by street address. Keep `class="map"` on the new
iframe so it keeps the same styling.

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
- [x] Replace photo placeholders with real pictures
- [ ] Swap in the full-resolution originals of the shoot (see *Photos* above)
- [ ] Delete the unused `IMG_*` originals from `assets/img/`
- [ ] Write the privacy and cookie pages
- [ ] Set the real domain in the canonical link, OG tags and JSON-LD
- [ ] Check the services list in "Trattamenti" is accurate
- [ ] Claim the Google Business Profile and use the same address and hours
      as the JSON-LD block, so Google sees them as consistent
- [x] Compress the photos (all are 85–270 KB)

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
