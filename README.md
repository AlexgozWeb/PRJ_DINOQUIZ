# Dino Quiz! 🦖

Mini web app educativa statica pensata per bambini di 3–4 anni, con zero dipendenze esterne e zero backend, installabile come PWA con supporto offline completo e deploy statico su Vercel.

## Caratteristiche
- **Landing page iniziale** con logo **Dino Quiz!** e menu (`Nuova partita`, `Opzioni`, `Crediti` — *Creato da AlexgozWeb*, con QR code dell'app a scomparsa — ed `Esci`, di colore distinto per uscire dall'app o aprire la schermata di saluto). Quando si torna al menu durante una partita compare anche **Riprendi partita**.
- **3 tipi di quiz e 275 domande uniche** (`N001`–`N065`, `S001`–`S170`, `D001`–`D040`), con **ogni partita sempre composta da 3 numeriche (1–5) + 4 SÌ/NO + 3 Sinistra/Destra**, mischiate in ordine casuale non sequenziale e pescate **senza ripetizioni per categoria tra una partita e l'altra**:
  - **65 domande numeriche** (`1–5` su 13 soggetti, con pulsanti illustrati a mano + cifra sotto).
  - **170 domande SÌ / NO** su 12 scene cartoon `.webp`.
  - **40 domande Sinistra / Destra** (20 illustrazioni animate WebP `16:9` in loop continuo con dinosauro/soggetto al centro + 2 scelte ai lati e pulsanti solo freccia `⬅️` e `➡️`).
- **ID sequenziale per categoria e revisione a fine partita**: ogni domanda mostra il proprio ID discreto in basso (`N001`–`N065` numeriche, `S001`–`S170` scena SÌ/NO, `D001`–`D040` direzione Sinistra/Destra) e alla fine della partita un link consente di rivedere tutte le domande giocate e copiare l'elenco degli ID.
- **Pulsanti contestuali**: mostra solo i pulsanti utili per la domanda corrente (mani `1–5`, `SÌ/NO` oppure frecce `⬅`/`➡`).
- **Architettura separata e facile da modificare**: domande, configurazione immagini/sfondi e file grafici vivono tutti fuori da `index.html`.
- **Avanzamento automatico coordinato con la voce**: alla risposta la voce usa frasi di esito varie (non ripetitive) — *"Esatto!"*, *"Bene!"*, *"Indovinato!"*, *"Splendido!"* oppure *"Sbagliato!"*, *"Non ci siamo!"*, *"Peccato, hai sbagliato!"*, *"Non credo proprio!"* — ripetendo prima il numero o *"Sì/No"* nelle domande numeriche e di scena, e dicendo solo l'esito nelle domande di direzione.
- **Schermata finale personalizzata** (campione 10/10 con fanfara, vittoria Dino Felice, pareggio, vittoria buffa Dino Brontolone).
- **Dino Felice** e **Dino Brontolone** ai lati con stato iniziale + 10 evoluzioni SVG ciascuno.
- **Opzioni audio complete** (accessibili sia dal menu sia in gioco): attiva/disattiva e volume regolabile separatamente per **Voce**, **Suoni** e **Musica di sottofondo continua**, tutto salvato in `localStorage`.
- **PWA offline (`sw.js`)**: funziona anche senza connessione dopo il primo caricamento (inclusa musica in loop con supporto `Range`), con icone PNG dedicate (`180×180`, `192×192`, `512×512`).
- **Scene leggere in WebP**: tutte le 12 illustrazioni SÌ/NO `800×500` sono ottimizzate in `.webp` (`~0.44 MB` totali).

## Struttura della cartella
- `index.html` — Solo motore dell'app, grafica UI, dinosauri laterali, assistente vocale e meta tag PWA.
- `questions.js` — Tutte le 275 domande e risposte (`countSubjects`, `yesNo`, `leftRight`).
- `images-config.js` — Tutti i collegamenti alle immagini (`scenes`, `lrScenes`, `items`, `itemBackgrounds`, `hands`, `audio`, `dinos` opzionale, `questionOverrides` opzionale).
- `sw.js` — Service Worker per funzionamento offline completo (`61` risorse precache).
- `images/scenes/` — Le 12 illustrazioni cartoon WebP (`800×500`) delle domande SÌ/NO.
- `images/lr/` — Le 20 illustrazioni animate WebP (`16:9`, loop continuo) delle domande Sinistra/Destra.
- `images/items/` — Le 13 icone degli oggetti da contare (12 `.svg` + `cosciotti.png`).
- `images/hands/` — Le 5 illustrazioni vettoriali SVG delle mani per i pulsanti numerici `1–5`.
- `icons/` — Icone PNG PWA (`icon-180.png` per iOS, `icon-192.png`, `icon-512.png`).
- `audio/bg-music.mp3` — Musica di sottofondo continua in loop.
- `manifest.json` — Manifest Web App (`Dino Quiz!`, modalità `standalone`, colori coerenti col gioco).
- `icon.svg` — Icona vettoriale sorgente.
- `.gitignore` — Esclude file di sistema, editor e cartella locale `.vercel`.

## Avvio locale
Puoi aprire direttamente `index.html` nel browser oppure avviare un server statico locale (consigliato per testare PWA e Service Worker), ad esempio:

```powershell
npx serve .
```

## Deploy statico su Vercel
1. Fai commit e push delle modifiche su GitHub.
2. Vercel aggiorna automaticamente https://prjdinoquiz.vercel.app.
