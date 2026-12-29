# Peña Bética Escocesa

Redesign of the website of Peña Bética Escocesa, the Real Betis supporters' club in Edinburgh. It is a static site in Spanish and English: a home page, the matches list and the match page.

The current site is at https://betis-escocia.vercel.app/. This redesign is not connected to it yet: fixtures, league table and TV channels are entered by hand.

## View it

Open `docs/index.html` in a browser, or serve the project:

```sh
python3 -m http.server
```

Then go to http://localhost:8000/docs/.

## Structure

```text
docs/                     The site, ready to publish
  index.html              Home (generated)
  partidos.html           Matches (generated)
  partido.html            Match details (generated)
  styles.css              Styles
  site.js                 Fixtures, English text and behaviour
  assets/                 Font, crest, scarves and illustrations
herramientas/             Tools that build the site
  generar_paginas.py      Builds the three HTML pages
  tejer.py                Knits the scarf images
  telar/                  Drawings used by tejer.py
  pruebas.html            Layout and behaviour checks
DESIGN.md                 Design system
PRODUCT.md                Audience, purpose and constraints
```

## Make changes

The tools require Python 3; `tejer.py` also needs Google Chrome. Run them from the project folder.

| Task | Command |
|---|---|
| Rebuild the three HTML pages | `python3 herramientas/generar_paginas.py` |
| Re-knit every scarf image | `python3 herramientas/tejer.py` |

- **Page content:** edit `herramientas/generar_paginas.py` and rebuild. Never edit the generated HTML. English text is in `docs/site.js`.
- **Styles:** edit `docs/styles.css`, then raise the `?v=` number in `generar_paginas.py` and rebuild so browsers load the new version.
- **Fixtures:** edit the `M` list in `docs/site.js`.
- **TV channel:** set `tv` for the match in `docs/site.js`, using the UK broadcaster. Add `tvOpen:true` while its exact channel is unassigned. Leave `tv` out until it is announced.
- **New opponent:** add a line to `MORE` in `herramientas/telar/partido.html` with the name and three colours (dark, mid, light), and `true` if the scarf hangs on the right (away) side. The key is the team name in lower case, without accents and with hyphens. Then re-knit. Each opponent has one image, for the side it plays on in the current fixtures.
- **Featured match on the home page:** change the image and its alternative text in `generar_paginas.py`.
- **Knitted headlines:** edit the words in `herramientas/telar/titular.html` and re-knit.

## Check it

Serve the project and open http://localhost:8000/herramientas/pruebas.html. The first line must be `DONE`; any list starting with a screen width (360, 768 or 1280) is a layout problem.
