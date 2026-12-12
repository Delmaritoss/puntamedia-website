# Puntamedia

Sito portfolio di **Puntamedia** — studio di web design metà croato e metà italiano. Siti su misura e multilingue (HR · EN · DE · IT) per ristoranti, negozi e piccole imprese.

## Com'è fatto

Un unico file HTML autonomo. Nessuna build, nessuna dipendenza da installare, nessun framework — si apre facendo doppio clic su `index.html`.

```
index.html          tutto il sito: markup, CSS e JavaScript
img/                fotografie di sfondo e delle sezioni (WebP)
video/              i filmati della hero e il film "The Wave" (the-wave-1080p/720p + poster)
showcase/           le pagine dei progetti inventati, da cui escono gli screenshot
fonts/              i font del sito, serviti da qui e non da Google (GDPR)
worker/             il Worker di Cloudflare del modulo contatti (vedi worker/README.md)
3d-ads/             Unbriefed, le reklame 3D: pagina a se' (EN/HR, noindex), sorgente in Learn V1/portfolio/site
listino/            listino extra e automazioni in PDF (HR · EN · IT), rifatto da listino.py
404.html            la pagina per gli indirizzi che non esistono
robots.txt          cosa possono leggere i motori di ricerca (showcase/ escluso)
sitemap.xml         la mappa del sito per Google
favicon.*, icon-*   l'icona nella scheda del browser e sul telefono
site.webmanifest    nome e icone quando il sito viene salvato sul telefono
image-prompts.md    i prompt usati per generare le immagini
```

Gli screenshot nella sezione lavori si rifanno cosi, da `showcase/`:

```bash
msedge --headless=new --hide-scrollbars --force-device-scale-factor=2 --window-size=1240,806 --screenshot=out.png showcase/riva-grill.html
```

Poi si riduce a 1240x806 e si salva in `img/` come WebP. La pagina e alta
esattamente 806 px perche 1240x806 e il rapporto della finestrella (16/10.4):
cosi l'immagine entra intera, senza tagli.

Librerie esterne: nessuna. Anche i font (Cormorant Garamond, Jost, e per
`showcase/` Alfa Slab One e DM Sans) sono nel repo, in `fonts/`: nessuna
richiesta a Google, quindi niente dati dei visitatori a terzi. Licenza OFL,
testo in `fonts/OFL.txt`.

I prezzi stanno in due posti: la sezione `#pricing` di `index.html` (pacchetti
ed extra, con la traduzione croata nel dizionario `HR`) e `listino/listino.py`,
che scrive i tre PDF. Si cambiano insieme, poi si rifanno i PDF:

```bash
pip install playwright && playwright install chromium
python listino/listino.py
```

## Cosa contiene

- **Hero video** che si scorre con lo scroll: un carrello verso un laptop, con la pagina reale disegnata in HTML sopra lo schermo e agganciata fotogramma per fotogramma. È l'unica hero del sito.
- **Hero di ripiego** con la foto dello smartphone: compare ogni volta che quella video non parte — schermo stretto, *reduced motion*, video che non arriva — qualunque sia il motivo.
- **Il film "The Wave"** (30 secondi, con la voce) subito dopo *What I do*. Parte solo al clic e con l'audio; fino ad allora si scarica solo il poster. 1080p a 60 fps sugli schermi larghi, 720p su telefono o col risparmio dati. Il sorgente originale (26 MB) non è nel repo: queste sono le versioni compresse per il web.
- **Bilingue HR / EN** con selettore nella navigazione, che ricorda la scelta e parte in croato per i browser croati.
- **Confronto prima/dopo** trascinabile, navigazione che si raccoglie in pillola allo scroll, menu a tutto schermo su mobile.
- Fotografie graduate in CSS tramite la variabile `--grade` (0 = naturale, 1 = duotone navy). Nessun ritocco esterno necessario.

## Pubblicarlo

È un sito statico senza passo di build: nessun comando, nessuna cartella di
output, la radice del repo è già il sito.

**Cloudflare Pages**, collegato a questo repo. Workers & Pages → Create
application → Pages → Connect to Git → `puntamedia-website`. Framework preset
*None*, build command vuoto, output directory `/`. Da lì ogni push su `main`
pubblica da solo.

`_headers` viene letto da Cloudflare e aggiunge le intestazioni di sicurezza che
un file statico non può darsi da sé. Non tocca la cache: ci pensa già Pages.

Il dominio è **puntamedia.net**, comprato su Cloudflare e collegato in Pages →
il progetto → Custom domains. L'email `hello@puntamedia.net` è in Email Routing
e inoltra alle caselle personali.

Nel markup i percorsi sono relativi, quindi il sito si apre anche da
`pages.dev` o con doppio clic. Le eccezioni sono volute: `canonical`, `og:` e
la `sitemap.xml` dicono a Google e ai social l'indirizzo vero
(`https://puntamedia.net/`), e `404.html` usa percorsi dalla radice perché
Pages la serve a qualunque profondità.

**Pubblicare su `main` solo a lavoro finito**: ogni push su `main` va subito in
linea. Si lavora su un branch, che Pages pubblica come anteprima, e si unisce a
`main` una volta sola.

## Da completare

- [ ] Numero WhatsApp vero e profili social (Instagram, LinkedIn)
- [ ] Attivare il worker del modulo contatti: istruzioni in `worker/README.md`
- [ ] I dati dell'attività nel piede della pagina (nome, OIB, sede)
- [ ] Il sito di **Apartmani Kalelarga** (la scheda c'è già, la finestrella è ancora quella in lavorazione)
- [ ] Konoba Makara è un cliente vero; Riva Grill e Apartmani Kalelarga sono inventati. Se vuoi essere trasparente, basta scrivere "Concept" nella riga del tag.
