# Dino Quiz! 🦖

Mini web app educativa statica pensata per bambini di 3–4 anni, con zero dipendenze esterne e zero backend, installabile come PWA con supporto offline completo e deploy statico su Vercel.

## Caratteristiche
- **Landing page iniziale** con logo **Dino Quiz!** e menu (`Nuova partita`, `Opzioni`, `Crediti` — *Creato da AlexgozWeb*). Quando si torna al menu durante una partita compare anche **Riprendi partita**.
- **233 domande uniche** sui dinosauri (130 numeriche 1–10 su 13 soggetti + 103 SÌ/NO), pescate **senza ripetizioni tra una partita e l'altra** finché non vengono viste tutte.
- **Pulsanti contestuali**: mostra solo i numeri 1–10 per le domande numeriche e solo SÌ/NO per le domande SÌ/NO.
- **Architettura separata e facile da modificare**: domande, configurazione immagini/sfondi e file grafici vivono tutti fuori da `index.html`.
- **Avanzamento automatico dopo 1 secondo**: nessuna conferma e nessun pulsante "Prossima domanda" da toccare.
- **Schermata finale personalizzata** (campione 10/10 con fanfara, vittoria Dino Felice, pareggio, vittoria buffa Dino Brontolone).
- **Dino Felice** e **Dino Brontolone** ai lati con stato iniziale + 10 evoluzioni SVG ciascuno.
- **Opzioni audio complete** (accessibili sia dal menu sia in gioco): attiva/disattiva e volume regolabile separatamente per **Voce**, **Suoni** e **Musica di sottofondo continua**, tutto salvato in `localStorage`.
- **PWA offline (`sw.js`)**: funziona anche senza connessione dopo il primo caricamento (inclusa musica in loop con supporto `Range`), con icone PNG dedicate (`180×180`, `192×192`, `512×512`).
- **Scene leggere in WebP**: tutte le 11 illustrazioni `800×500` sono ottimizzate in `.webp` (`0.39 MB` totali anziché `5.58 MB`).

## Struttura della cartella
- `index.html` — Solo motore dell'app, grafica UI, dinosauri laterali, assistente vocale e meta tag PWA.
- `questions.js` — Tutte le domande e risposte (`countSubjects` numeriche + `yesNo` SÌ/NO).
- `images-config.js` — Tutti i collegamenti alle immagini (`scenes`, `items`, `itemBackgrounds`, `audio`, `dinos` opzionale, `questionOverrides` opzionale).
- `sw.js` — Service Worker per funzionamento offline completo.
- `images/scenes/` — Le 11 illustrazioni cartoon WebP (`800×500`) delle domande SÌ/NO.
- `images/items/` — Le 13 icone degli oggetti da contare (12 `.svg` + `cosciotti.png`).
- `icons/` — Icone PNG PWA (`icon-180.png` per iOS, `icon-192.png`, `icon-512.png`).
- `audio/bg-music.mp3` — Musica di sottofondo continua in loop.
- `manifest.json` — Manifest Web App (`Dino Quiz!`, modalità `standalone`, colori coerenti col gioco).
- `icon.svg` — Icona vettoriale sorgente.
- `.gitignore` — Esclude file di sistema, editor e cartella locale `.vercel`.

## Come modificare immagini e domande (senza toccare `index.html`)
1. **Sostituire un'immagine esistente**: rimpiazza il file in `images/scenes/` o `images/items/` (mantenendo lo stesso nome), oppure carica un nuovo `.webp`/`.png`/`.jpg` e aggiorna il percorso in `images-config.js`. *(Se aggiungi nuovi file, aggiungili anche a `PRECACHE_URLS` in `sw.js` per averli subito offline e incrementa `CACHE_NAME`.)*
2. **Aggiungere un nuovo oggetto da contare (1–10)**:
   - Metti l'icona (consigliata con sfondo trasparente) in `images/items/`.
   - Registrala in `images-config.js` dentro `items` e `itemBackgrounds`.
   - Aggiungi `{ key: 'nome', question: 'Quanti ...?' }` in `countSubjects` dentro `questions.js`.
3. **Aggiungere o personalizzare una domanda SÌ/NO**:
   - Aggiungi la scena in `images/scenes/` e registrala in `images-config.js` (`scenes`).
   - Aggiungi `['Testo della domanda?', 'SI', 'chiave_scena']` in `yesNo` dentro `questions.js` (oppure usa `questionOverrides` in `images-config.js` per associare un'immagine dedicata a una singola domanda).

## Avvio locale
Puoi aprire direttamente `index.html` nel browser oppure avviare un server statico locale (consigliato per testare PWA e Service Worker), ad esempio:

```powershell
npx serve .
```

## Deploy statico su Vercel
### Opzione 1: Da GitHub (consigliata)
1. Fai commit e push delle modifiche su GitHub.
2. Importa il repository su Vercel con **Framework Preset**: `Other`, **Build Command**: vuoto, **Output Directory**: `.`.
3. Ad ogni push successivo su `main`, Vercel aggiorna il sito automaticamente.

### Opzione 2: Da terminale con Vercel CLI
```powershell
npx vercel --prod
```
