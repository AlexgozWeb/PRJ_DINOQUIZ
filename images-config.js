/**
 * Configurazione delle immagini di Dino Quiz!
 *
 * Tutto ciò che riguarda immagini, scene, icone degli oggetti e colori di sfondo
 * è gestito qui, fuori da index.html.
 *
 * Per sostituire o aggiungere un'immagine:
 * 1) Salva il file in images/scenes/ (scene SÌ/NO, consigliato 800×500 PNG)
 *    o in images/items/ (icone conteggio, consigliato sfondo trasparente).
 * 2) Aggiungi o aggiorna la riga corrispondente qui sotto.
 * 3) Se aggiungi un nuovo oggetto/scena per il quiz, collegalo poi in questions.js.
 */
window.DINO_IMAGES = {
  // 12 scene principali usate dalle domande SÌ / NO
  scenes: {
    trex: './images/scenes/trex.webp',
    longneck: './images/scenes/longneck.webp',
    fly: './images/scenes/fly.webp',
    triceratops: './images/scenes/triceratops.webp',
    stegosaurus: './images/scenes/stegosaurus.webp',
    egg: './images/scenes/egg.webp',
    sleep: './images/scenes/sleep.webp',
    green: './images/scenes/green.webp',
    tech: './images/scenes/tech.webp',
    food: './images/scenes/food.webp',
    velociraptor_cosciotto: './images/scenes/velociraptor_cosciotto.webp',
    water: './images/scenes/water.webp'
  },

  // 20 scene animate WebP per le domande Sinistra / Destra (dinosauro al centro + 2 scelte ai lati)
  // Puoi sostituire ogni .webp con un tuo .webp/.gif/.png aggiornando qui il percorso.
  lrScenes: {
    triceratops_food: './images/lr/triceratops_food.webp',
    trex_grow: './images/lr/trex_grow.webp',
    trex_food: './images/lr/trex_food.webp',
    pterodactyl_home: './images/lr/pterodactyl_home.webp',
    plesiosaur_home: './images/lr/plesiosaur_home.webp',
    brachio_food: './images/lr/brachio_food.webp',
    egg_mom: './images/lr/egg_mom.webp',
    sleep_time: './images/lr/sleep_time.webp',
    dino_danger: './images/lr/dino_danger.webp',
    stego_grow: './images/lr/stego_grow.webp',
    dino_cold: './images/lr/dino_cold.webp',
    dino_hot: './images/lr/dino_hot.webp',
    dino_strong: './images/lr/dino_strong.webp',
    dino_size: './images/lr/dino_size.webp',
    dino_rain: './images/lr/dino_rain.webp',
    dino_fast: './images/lr/dino_fast.webp',
    dino_tall: './images/lr/dino_tall.webp',
    dino_clean: './images/lr/dino_clean.webp',
    dino_light: './images/lr/dino_light.webp',
    dino_world: './images/lr/dino_world.webp'
  },

  // 13 icone degli oggetti usate nelle domande di conteggio (1-5)
  items: {
    uova: './images/items/uova.svg',
    foglie: './images/items/foglie.svg',
    impronte: './images/items/impronte.svg',
    stelle: './images/items/stelle.svg',
    vulcani: './images/items/vulcani.svg',
    cuccioli: './images/items/cuccioli.svg',
    ossa: './images/items/ossa.svg',
    nuvole: './images/items/nuvole.svg',
    pesci: './images/items/pesci.svg',
    fiori: './images/items/fiori.svg',
    cuori: './images/items/cuori.svg',
    cosciotti: './images/items/cosciotti.png',
    mele: './images/items/mele.svg'
  },

  // Colori di sfondo pastello dietro le icone nelle domande di conteggio (1-5)
  itemBackgrounds: {
    uova: '#fff8e1',
    foglie: '#e9f9e6',
    impronte: '#f9ecdc',
    stelle: '#2c3e50',
    vulcani: '#ffeedb',
    cuccioli: '#e6f9f7',
    ossa: '#eef3f8',
    nuvole: '#c9ecff',
    pesci: '#d4f1ff',
    fiori: '#fff0f6',
    cuori: '#fff0f3',
    cosciotti: '#fff3e0',
    mele: '#f5fbe7'
  },

  // 5 mani cartoon per i pulsanti numerici da 1 a 5
  hands: {
    1: './images/hands/1.svg',
    2: './images/hands/2.svg',
    3: './images/hands/3.svg',
    4: './images/hands/4.svg',
    5: './images/hands/5.svg'
  },

  // Musica di sottofondo (sostituisci il file in audio/ o cambia il percorso qui)
  audio: {
    bgMusic: './audio/bg-music.mp3'
  },

  // Opzionale: sostituisci Dino Felice / Dino Brontolone laterali con immagini fisse
  // Esempio: happy: './images/dinos/happy.png'
  dinos: {
    happy: null,
    grumpy: null
  },

  // Opzionale: assegna un'immagine personalizzata a una singola domanda SÌ / NO
  // usando il testo esatto della domanda come chiave.
  // Esempio:
  // 'Il T-Rex sa volare nel cielo?': './images/scenes/trex-custom.png'
  questionOverrides: {}
};
