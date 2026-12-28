# Dino Quiz! 🦖

Mini web app educativa statica pensata per bambini di 3–4 anni, con zero dipendenze esterne e zero backend, pronta per l'installazione come PWA e il deploy statico su Vercel.

## Caratteristiche
- **233 domande uniche** sui dinosauri (130 numeriche 1–10 su 13 soggetti + 103 SÌ/NO), con pesca casuale di 10 domande a partita.
- **Architettura separata e facile da modificare**: domande, configurazione immagini/sfondi e file grafici vivono tutti fuori da `index.html`.
- **Avanzamento automatico dopo 1 secondo**: nessuna conferma e nessun pulsante "Prossima domanda" da toccare.
- **Dino Felice** e **Dino Brontolone** ai lati con stato iniziale + 10 evoluzioni SVG ciascuno.
- **Assistente di lettura migliorato**: scelta automatica della migliore voce italiana naturale disponibile sul dispositivo, lettura automatica delle domande, esclamazioni simpatiche brevi e pulsante `🎙️` in alto per scegliere voce, stile ("Voce simpatica" / "Voce calma") e lettura automatica.
- **Effetti sonori** (`Web Audio API`), **musica di sottofondo continua** (con tasto rapido `🎵 / 🔇`, controllo volume nel pannello `🎙️` e abbassamento automatico mentre parla la voce) e **coriandoli** su Canvas.

## Struttura della cartella
- `index.html` — Solo motore dell'app, grafica UI, dinosauri laterali, assistente vocale e meta tag PWA.
- `questions.js` — Tutte le domande e risposte (`countSubjects` numeriche + `yesNo` SÌ/NO).
- `images-config.js` — Tutti i collegamenti alle immagini (`scenes`, `items`, `itemBackgrounds`, `dinos` opzionale, `questionOverrides` opzionale).
- `images/scenes/` — Le 11 illustrazioni cartoon PNG (`800×500`) delle domande SÌ/NO.
- `images/items/` — Le 13 icone degli oggetti da contare (12 `.svg` + `cosciotti.png`).
- `audio/bg-music.mp3` — Musica di sottofondo continua in loop.
- `manifest.json` — Manifest Web App (`Dino Quiz!`, modalità `standalone`, colori coerenti col gioco).
- `icon.svg` — Icona vettoriale del dinosauro in stile cartone animato.
- `.gitignore` — Esclude file di sistema, editor e cartella locale `.vercel`.

## Come modificare immagini e domande (senza toccare `index.html`)
1. **Sostituire un'immagine esistente**: rimpiazza il file in `images/scenes/` o `images/items/` (mantenendo lo stesso nome), oppure carica un nuovo `.png`/`.jpg`/`.webp` e aggiorna il percorso in `images-config.js`.
2. **Aggiungere un nuovo oggetto da contare (1–10)**:
   - Metti l'icona (consigliata con sfondo trasparente) in `images/items/`.
   - Registrala in `images-config.js` dentro `items` e `itemBackgrounds`.
   - Aggiungi `{ key: 'nome', question: 'Quanti ...?' }` in `countSubjects` dentro `questions.js`.
3. **Aggiungere o personalizzare una domanda SÌ/NO**:
   - Aggiungi la scena in `images/scenes/` e registrala in `images-config.js` (`scenes`).
   - Aggiungi `['Testo della domanda?', 'SI', 'chiave_scena']` in `yesNo` dentro `questions.js` (oppure usa `questionOverrides` in `images-config.js` per associare un'immagine dedicata a una singola domanda).

## Avvio locale
Puoi aprire direttamente `index.html` nel browser oppure avviare un server statico locale (consigliato per testare manifest PWA e immagini), ad esempio:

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
