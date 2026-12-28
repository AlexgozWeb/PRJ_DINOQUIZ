# Dino Quiz! 🦖

Mini web app educativa statica pensata per bambini di 3–4 anni, con zero dipendenze esterne e zero backend, pronta per l'installazione come PWA e il deploy statico su Vercel.

## Caratteristiche
- **200 domande uniche** sui dinosauri (100 numeriche 1–10 e 100 SÌ/NO), con pesca casuale di 10 domande a partita.
- **Dino Felice** e **Dino Brontolone** ai lati con stato iniziale + 10 evoluzioni SVG ciascuno.
- **Sintesi vocale italiana** (`Web Speech API`, `it-IT`), **effetti sonori** (`Web Audio API`) e **coriandoli** su Canvas.
- **Zero dipendenze esterne** e configurazione PWA di base (`manifest.json` + `icon.svg`).

## Struttura della cartella
- `index.html` — Applicazione completa (HTML, CSS, JS, grafica SVG, quiz e meta tag PWA).
- `manifest.json` — Manifest Web App (`Dino Quiz!`, modalità `standalone`, colori coerenti col gioco).
- `icon.svg` — Icona vettoriale del dinosauro in stile cartone animato.
- `.gitignore` — Esclude file di sistema, editor e cartella locale `.vercel`.

## Avvio locale
Puoi aprire direttamente `index.html` nel browser oppure avviare un server statico locale (consigliato per testare il manifest PWA), ad esempio:

```powershell
npx serve .
```

## Deploy statico su Vercel
### Opzione 1: Da GitHub (consigliata)
1. Inizializza il repository e carica la cartella su GitHub.
2. Importa il repository su Vercel.
3. Imposta **Framework Preset**: `Other`, **Build Command**: vuoto, **Output Directory**: `.`.
4. Avvia il deploy (Vercel servirà automaticamente `index.html` dalla root).

### Opzione 2: Da terminale con Vercel CLI
```powershell
npx vercel --prod
```
