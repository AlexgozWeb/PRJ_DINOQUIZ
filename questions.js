/**
 * Archivio domande di Dino Quiz!
 *
 * Tutto ciò che riguarda domande e risposte è gestito qui, fuori da index.html.
 *
 * COME AGGIUNGERE UN NUOVO OGGETTO DA CONTARE (1-10):
 * 1) Metti l'icona in images/items/ e registrala in images-config.js (items + itemBackgrounds).
 * 2) Aggiungi una riga in `countSubjects` qui sotto:
 *    { key: 'banane', question: 'Quante banane mangia il dinosauro?' }
 *    (genera automaticamente 10 domande con risposta da 1 a 10).
 *
 * COME AGGIUNGERE UNA DOMANDA SÌ / NO:
 * 1) Assicurati che la scena esista in images-config.js (`scenes`).
 * 2) Aggiungi una riga in `yesNo` qui sotto:
 *    ['Testo della domanda?', 'SI', 'nome_scena']   // oppure 'NO'
 */
window.DINO_QUESTIONS = {
  // 13 soggetti × 10 numeri (1-10) = 130 domande numeriche uniche
  countSubjects: [
    { key: 'uova',      question: 'Quante uova ha deposto il dinosauro?' },
    { key: 'foglie',    question: 'Quante foglie mangia il Diplodoco?' },
    { key: 'impronte',  question: 'Quante impronte giganti vedi?' },
    { key: 'stelle',    question: 'Quante stelle brillano sopra il dinosauro?' },
    { key: 'vulcani',   question: 'Quanti vulcani ci sono nel disegno?' },
    { key: 'cuccioli',  question: 'Quanti cuccioli di dinosauro vedi?' },
    { key: 'ossa',      question: 'Quante ossa di dinosauro ci sono?' },
    { key: 'nuvole',    question: 'Quante nuvole ci sono nel cielo?' },
    { key: 'pesci',     question: 'Quanti pesci nuotano vicino al dinosauro?' },
    { key: 'fiori',     question: 'Quanti fiori sono cresciuti nel prato?' },
    { key: 'cuori',     question: 'Quanti cuori vedi per il nostro dino?' },
    { key: 'cosciotti', question: 'Quanti cosciotti vuole mangiare il T-Rex?' },
    { key: 'mele',      question: 'Quante mele vuole mangiare il dinosauro?' }
  ],

  // 103 domande SÌ / NO uniche: [domanda, 'SI' | 'NO', chiave_scena]
  yesNo: [
    // 1-20
    ['Il T-Rex sa volare nel cielo?', 'NO', 'trex'],
    ['Il Brachiosauro ha il collo lunghissimo?', 'SI', 'longneck'],
    ['I dinosauri usano il computer?', 'NO', 'tech'],
    ['Questo dinosauro è verde?', 'SI', 'green'],
    ['Le uova di dinosauro sono rotonde?', 'SI', 'egg'],
    ['Lo Pterodattilo aveva le ali per volare?', 'SI', 'fly'],
    ['Il T-Rex aveva dei denti grandi?', 'SI', 'trex'],
    ['I dinosauri mangiavano la pizza?', 'NO', 'food'],
    ['Il Triceratopo aveva delle corna sulla testa?', 'SI', 'triceratops'],
    ['Il dinosauro in figura sta dormendo?', 'SI', 'sleep'],
    ['I dinosauri telefonavano con lo smartphone?', 'NO', 'tech'],
    ['Il T-Rex era più grande di una formica?', 'SI', 'trex'],
    ['I cuccioli di dinosauro nascevano dalle uova?', 'SI', 'egg'],
    ['I dinosauri guidavano la macchina?', 'NO', 'tech'],
    ['Lo Pterodattilo nuotava come un pesce rosso?', 'NO', 'fly'],
    ['I dinosauri erbivori mangiavano le foglie?', 'SI', 'longneck'],
    ['Questo dinosauro ha la coda?', 'SI', 'green'],
    ['Il Triceratopo era rosso come un pompiere?', 'NO', 'triceratops'],
    ['I dinosauri guardavano la televisione?', 'NO', 'tech'],
    ['I dinosauri potevano camminare sulla terra?', 'SI', 'trex'],
    // 21-40
    ['Il T-Rex sapeva andare in bicicletta?', 'NO', 'trex'],
    ['Il Brachiosauro arrivava alle foglie alte?', 'SI', 'longneck'],
    ['I dinosauri portavano le scarpe da ginnastica?', 'NO', 'trex'],
    ['Le uova di dinosauro hanno il guscio?', 'SI', 'egg'],
    ['Lo Pterodattilo volava sopra le nuvole?', 'SI', 'fly'],
    ['Il dinosauro ha gli occhi per vedere?', 'SI', 'green'],
    ['I dinosauri facevano la spesa al supermercato?', 'NO', 'food'],
    ['Il Triceratopo usava le corna per difendersi?', 'SI', 'triceratops'],
    ['Di notte anche i dinosauri dormivano?', 'SI', 'sleep'],
    ['I dinosauri mandavano messaggi sul tablet?', 'NO', 'tech'],
    ['Il T-Rex aveva la coda lunga?', 'SI', 'trex'],
    ['I dinosauri potevano ruggire forte?', 'SI', 'trex'],
    ['I dinosauri si lavavano i denti con lo spazzolino elettrico?', 'NO', 'tech'],
    ['Alcuni dinosauri vivevano vicino all’acqua?', 'SI', 'water'],
    ['Il dinosauro verde è un elefante?', 'NO', 'green'],
    ['Le uova di dinosauro si possono rompere?', 'SI', 'egg'],
    ['Lo Pterodattilo aveva un becco?', 'SI', 'fly'],
    ['I dinosauri cucinavano gli spaghetti?', 'NO', 'food'],
    ['Il Brachiosauro aveva quattro zampe?', 'SI', 'longneck'],
    ['Il Triceratopo aveva le ali?', 'NO', 'triceratops'],
    // 41-60
    ['I dinosauri giocavano con la PlayStation?', 'NO', 'tech'],
    ['Il T-Rex era un dinosauro piccolissimo?', 'NO', 'trex'],
    ['I dinosauri avevano il naso per annusare?', 'SI', 'green'],
    ['La pizza è un cibo dei dinosauri?', 'NO', 'food'],
    ['Il Brachiosauro poteva volare?', 'NO', 'longneck'],
    ['Alcuni dinosauri erano grandi come un pullman?', 'SI', 'longneck'],
    ['I dinosauri sapevano scrivere con la penna?', 'NO', 'tech'],
    ['Il dinosauro in figura ha gli occhi chiusi?', 'SI', 'sleep'],
    ['Le impronte di dinosauro erano molto grandi?', 'SI', 'trex'],
    ['I dinosauri indossavano il cappello da sole?', 'NO', 'green'],
    ['Il Triceratopo camminava su quattro zampe?', 'SI', 'triceratops'],
    ['I dinosauri mangiavano il gelato alla fragola?', 'NO', 'food'],
    ['Lo Pterodattilo volava in alto nel cielo?', 'SI', 'fly'],
    ['Le uova di dinosauro sono quadrate?', 'NO', 'egg'],
    ['Il T-Rex aveva le braccia corte?', 'SI', 'trex'],
    ['I dinosauri si facevano i selfie?', 'NO', 'tech'],
    ['Il dinosauro in figura è nella vasca da bagno?', 'NO', 'water'],
    ['I dinosauri esistevano tanti tanti anni fa?', 'SI', 'trex'],
    ['Il Brachiosauro mangiava le nuvole?', 'NO', 'longneck'],
    ['Alcuni dinosauri erano molto veloci?', 'SI', 'trex'],
    // 61-80
    ['I dinosauri dormivano nel letto con il cuscino?', 'NO', 'sleep'],
    ['Il Triceratopo ha un grande collare sulla testa?', 'SI', 'triceratops'],
    ['I dinosauri bevevano la Coca-Cola?', 'NO', 'food'],
    ['Lo Pterodattilo poteva planare nell’aria?', 'SI', 'fly'],
    ['I dinosauri avevano una pelle robusta?', 'SI', 'green'],
    ['Il T-Rex sapeva nuotare come un delfino?', 'NO', 'water'],
    ['I dinosauri usavano il navigatore per strada?', 'NO', 'tech'],
    ['I piccoli dinosauri stavano nel nido?', 'SI', 'egg'],
    ['Il Brachiosauro era un dinosauro erbivoro?', 'SI', 'longneck'],
    ['I dinosauri avevano la bocca?', 'SI', 'trex'],
    ['I dinosauri mangiavano i biscotti al cioccolato?', 'NO', 'food'],
    ['Il Triceratopo poteva volare come un uccello?', 'NO', 'triceratops'],
    ['La luna si vede quando il dinosauro dorme?', 'SI', 'sleep'],
    ['I dinosauri avevano le zampe?', 'SI', 'green'],
    ['I dinosauri usavano le forbici per tagliare la carta?', 'NO', 'tech'],
    ['Le uova di dinosauro sono più grandi di una biglia?', 'SI', 'egg'],
    ['Il T-Rex era un dinosauro carnivoro?', 'SI', 'trex'],
    ['I dinosauri potevano bere l’acqua del fiume?', 'SI', 'water'],
    ['Lo Pterodattilo aveva quattro zampe da cane?', 'NO', 'fly'],
    ['Il Brachiosauro aveva la coda lunga?', 'SI', 'longneck'],
    // 81-103
    ['I dinosauri usavano l’orologio da polso?', 'NO', 'tech'],
    ['Il Triceratopo aveva la testa piccola senza corna?', 'NO', 'triceratops'],
    ['I dinosauri potevano fare la nanna?', 'SI', 'sleep'],
    ['Il T-Rex poteva saltare sulla Luna?', 'NO', 'trex'],
    ['I dinosauri mangiavano i frutti sugli alberi?', 'SI', 'longneck'],
    ['Questo dinosauro è blu come il mare?', 'NO', 'green'],
    ['I dinosauri andavano in aereo?', 'NO', 'fly'],
    ['I dinosauri lasciavano le impronte nel fango?', 'SI', 'trex'],
    ['Le uova si schiudono quando nasce il cucciolo?', 'SI', 'egg'],
    ['I dinosauri preparavano le patatine fritte?', 'NO', 'food'],
    ['Alcuni dinosauri vivevano tra le piante verdi?', 'SI', 'green'],
    ['Il Triceratopo era più piccolo di un topo?', 'NO', 'triceratops'],
    ['I dinosauri ascoltavano la musica con le cuffie?', 'NO', 'tech'],
    ['Alcuni rettili antichi nuotavano nel mare?', 'SI', 'water'],
    ['Il Brachiosauro si arrampicava sugli alberi come una scimmia?', 'NO', 'longneck'],
    ['Il dinosauro in figura sta facendo sogni d’oro?', 'SI', 'sleep'],
    ['Il T-Rex aveva la testa grande?', 'SI', 'trex'],
    ['I dinosauri usavano il campanello di casa?', 'NO', 'tech'],
    ['Lo Pterodattilo apriva le ali per volare?', 'SI', 'fly'],
    ['È questo il cibo preferito dal Velociraptor?', 'SI', 'velociraptor_cosciotto'],
    ['Il Velociraptor mangiava la carne?', 'SI', 'velociraptor_cosciotto'],
    ['Il Velociraptor mangiava solo insalata?', 'NO', 'velociraptor_cosciotto'],
    ['Le domande sui dinosauri sono divertenti?', 'SI', 'green']
  ]
};
