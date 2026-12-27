import type { AppInfo } from "./types";
import { studies } from "./studies";

export const forma3d: AppInfo = {
  id: "forma3d",
  name: "Forma3D",
  category: "GraphicsApplication",
  updated: "2026-12-27",
  price: { launch: 9.99, later: 19.99 },
  stores: {},
  copy: {
    it: {
      title: "Forma3D: scanner 3D e studio di stampa",
      description:
        "Scansiona persone, oggetti, natura e stanze con iPhone e Android, ripara il modello per la stampa 3D, esporta GLB, STL, OBJ e PLY. Gratis da provare.",
      h1: "Uno studio 3D nel telefono.",
      lead:
        "Forma3D prende ciò che hai davanti e lo trasforma in un modello che puoi girare, misurare, riparare, stampare e portare in Blender. La scansione e la ricostruzione avvengono sul telefono.",
      answer:
        "Forma3D è un'app per iPhone, iPad e Android che scansiona persone, oggetti, natura e stanze in 3D con LiDAR o fotocamera. Chiude i buchi, controlla lo spessore per la stampa 3D, crea scene fotorealistiche ed esporta in GLB, OBJ, STL e PLY. È gratis da provare e la versione completa si paga una volta, senza abbonamento.",
      features: [
        { t: "Persone con scheletro", d: "Un giro per il corpo, poi testa, mani e piedi. Il modello esce con le articolazioni, pronto da animare." },
        { t: "Oggetti e natura", d: "Da venti centimetri a un tronco d'albero. L'app mostra in rosso e giallo cosa ripassare mentre scansioni." },
        { t: "Pronto per la stampa", d: "Chiude i buchi, elimina i pezzi staccati, controlla spessori e base di appoggio, dà misure e materiale stimato." },
        { t: "Scene fotorealistiche", d: "Il gaussian splatting si calcola sul telefono: riflessi e foglie che una superficie normale non sa rendere." },
        { t: "Migliora il modello", d: "Reti neurali locali rifiniscono texture e profondità usando i processori dedicati del telefono, quando ci sono." },
        { t: "Crea da un testo", d: "Facoltativo: una descrizione o una foto diventa un modello tramite servizi esterni, solo dopo la tua conferma." },
        { t: "Video del modello", d: "Nove secondi, verticale o quadrato: il modello appare in reticolo, passa ai raggi X e prende colore mentre gira." },
        { t: "Modello a cubetti", d: "La scansione diventa un file .schem per i giochi a blocchi, con WorldEdit o Litematica, oppure .vox per MagicaVoxel." },
        { t: "Ottimizza", d: "Toglie i triangoli dove la superficie è piatta e misura lo scarto: in una mia prova da 360.000 a 3.550, con uno spostamento massimo dello 0,15%. L'IA del telefono protegge i dettagli, e si può spegnere." },
      ],
      shots: [
        { file: "stanza", alt: "Modello 3D di un salotto nel visualizzatore di Forma3D con divano blu, tavolino e finestra", cap: "Una stanza nel visualizzatore" },
        { file: "crea", alt: "Schermata Crea di Forma3D con le scelte Persona, Oggetto, Natura e Stanza", cap: "Scegli cosa scansionare" },
        { file: "manichino", alt: "Modello 3D di un manichino snodato nel visualizzatore di Forma3D", cap: "Modello dimostrativo di una figura" },
        { file: "vaso", alt: "Vaso ondulato in Forma3D con i comandi per stampa 3D, miglioramento e Blender", cap: "Dalla scansione alla stampa" },
        { file: "galleria", alt: "Galleria di Forma3D con cinque modelli tra cui manichino, roccia, salotto e fungo", cap: "La libreria" },
        { file: "fungo", alt: "Modello 3D di un fungo rosso nel visualizzatore di Forma3D", cap: "Viste, luci e materiali" },
      ],
      how: [
        {
          t: "LiDAR e foto fanno due mestieri diversi",
          d: "Il LiDAR misura la distanza ma con pochi punti; la foto ha milioni di pixel ma non sa quanto è lontano ciò che vede. Forma3D usa il primo per la forma e la seconda per i dettagli e il colore.",
          figure: "sampling",
          caption: "Curva calcolata con un campo visivo orizzontale di 69 gradi: mappa di profondità da 256 punti e foto da 4032 pixel. È la distanza tra due punti vicini, non l'errore della misura.",
        },
        {
          t: "Sui telefoni senza LiDAR",
          d: "ARCore dà una profondità affidabile solo dove c'è disegno da seguire: una parete liscia resta vuota. Una rete neurale completa le zone mancanti e l'app la mette in scala con le misure vere.",
          figure: "coverage",
          caption: "Test mio su immagini simulate: la copertura passa da 17-67% a 52-88%, con un errore medio di circa il 2% della distanza.",
        },
        {
          t: "Dalla superficie al pezzo stampabile",
          d: "Una scansione è un guscio bucato. Prima di stampare serve un volume chiuso: l'app ricostruisce il solido, conserva i dettagli dove le misure sono buone e segnala pareti troppo sottili e parti sospese.",
        },
      ],
      limits: [
        "Vetro, specchi, superfici nere lucide e capelli fini vengono male: è un limite dei sensori, non dell'impostazione.",
        "Sotto i 20 centimetri usa la foto-scansione, che dà più dettaglio ma chiede tempo e un Mac per il calcolo finale.",
        "Le misure sono indicative: per un incastro prova prima un campione.",
        "La creazione da testo o da foto usa servizi gratuiti di terzi, che possono essere lenti o non rispondere. Tutto il resto funziona senza.",
        "Scansiona una persona solo con il suo consenso. Per i minori serve quello dei genitori.",
      ],
      specs: [
        { k: "Sistema", ios: "iOS e iPadOS 16 o successivi", android: "Android 10 o successivi, 64 bit" },
        { k: "Scansione dal vivo", ios: "Modelli con LiDAR", android: "Telefoni compatibili ARCore" },
        { k: "Esportazione", ios: "GLB, OBJ, STL, PLY", android: "GLB, OBJ, STL, PLY" },
        { k: "Importazione", ios: "GLB, USDZ, OBJ, STL, PLY, SPLAT, SPZ", android: "GLB, USDZ, OBJ, STL, PLY, SPLAT, SPZ" },
        { k: "Lingue", ios: "Italiano, inglese", android: "Italiano, inglese" },
      ],
      privacy: [
        "Scansioni, foto e modelli restano sul telefono finché non li esporti tu.",
        "Nessun account per usare l'app.",
        "I servizi IA esterni sono spenti: li accendi tu e confermi ogni invio.",
        "Nessuna pubblicità e nessun tracciamento.",
      ],
      faq: [
        { q: "Serve il LiDAR per fare una scansione 3D?", a: "Su iPhone la scansione dal vivo richiede un modello con LiDAR. Su Android l'app usa la profondità di ARCore e la completa con una rete neurale, quindi il LiDAR non serve ma servono luce e superfici con un minimo di disegno." },
        { q: "Posso stampare in 3D le scansioni?", a: "Sì. L'app chiude i buchi, controlla spessori e appoggio ed esporta in STL, il formato che tutti i programmi di stampa aprono." },
        { q: "Funziona con Blender?", a: "Sì. Esporta in GLB con texture e, per le persone, con lo scheletro già dentro. Accetta anche OBJ e PLY." },
        { q: "Quanto costa Forma3D?", a: "Si scarica gratis: scansioni senza limite, esportazione GLB e video sono inclusi, senza pubblicità. La versione completa aggiunge stampa 3D, OBJ, PLY, STL, Blender, cubetti, ottimizzazione e miglioramento con l'IA: tre prove gratuite, poi 9,99 euro al lancio, una volta sola, e in seguito 19,99 euro. Niente abbonamento." },
        { q: "Le mie scansioni vengono caricate online?", a: "No. Tutto resta sul telefono. Fa eccezione la creazione da testo o da foto, che è spenta di partenza e chiede conferma a ogni invio." },
        { q: "Che differenza c'è con GhostLidar?", a: "Forma3D crea modelli da guardare, stampare e modificare. GhostLidar sorveglia la casa e disegna la pianta con le misure. Le scansioni passano da una all'altra." },
      ],
      studies: studies(["luetzenburg", "curless", "kerbl", "depthanything"], "it"),
      posts: ["misurare-stanza-lidar-iphone", "visione-notturna-telefono-somma-fotogrammi"],
    },
    en: {
      title: "Forma3D: 3D scanner and print studio",
      description:
        "Scan people, objects, nature and rooms with iPhone and Android, repair the model for 3D printing, export GLB, STL, OBJ and PLY. Free to try, no subscription.",
      h1: "A 3D studio in your phone.",
      lead:
        "Forma3D takes what is in front of you and turns it into a model you can spin, measure, repair, print and open in Blender. Scanning and reconstruction happen on the phone.",
      answer:
        "Forma3D is an app for iPhone, iPad and Android that scans people, objects, nature and rooms in 3D with LiDAR or the camera. It closes holes, checks thickness for 3D printing, builds photorealistic scenes and exports GLB, OBJ, STL and PLY. It is free to try and the full version is paid once, with no subscription.",
      features: [
        { t: "People with a skeleton", d: "One lap for the body, then head, hands and feet. The model comes out with its joints, ready to animate." },
        { t: "Objects and nature", d: "From twenty centimetres to a tree trunk. While you scan, the app paints red and yellow what needs another pass." },
        { t: "Ready to print", d: "Closes holes, removes loose pieces, checks thickness and footing, gives size and estimated material." },
        { t: "Photorealistic scenes", d: "Gaussian splatting is computed on the phone: reflections and leaves an ordinary surface cannot render." },
        { t: "Improve the model", d: "Local neural networks refine textures and depth using the phone's dedicated processors when it has them." },
        { t: "Create from text", d: "Optional: a description or a photo becomes a model through external services, only after you confirm." },
        { t: "Model video", d: "Nine seconds, vertical or square: the model appears as a wireframe, turns to X-ray and takes on colour while it spins." },
        { t: "Block model", d: "Your scan becomes a .schem file for block-building games, through WorldEdit or Litematica, or a .vox file for MagicaVoxel." },
        { t: "Optimise", d: "Removes triangles where the surface is flat and measures the shift: in a test of mine from 360,000 to 3,550, moving 0.15% at most. On-device AI protects the details, and you can turn it off." },
      ],
      shots: [
        { file: "stanza", alt: "3D model of a living room in the Forma3D viewer with a blue sofa, a coffee table and a window", cap: "A room in the viewer" },
        { file: "crea", alt: "Forma3D Create screen with the choices Person, Object, Nature and Room", cap: "Pick what to scan" },
        { file: "manichino", alt: "3D model of a jointed mannequin in the Forma3D viewer", cap: "Demo model of a figure" },
        { file: "vaso", alt: "Rippled vase in Forma3D with controls for 3D printing, improvement and Blender", cap: "From scan to print" },
        { file: "galleria", alt: "Forma3D gallery with five models including a mannequin, a rock, a living room and a mushroom", cap: "The library" },
        { file: "fungo", alt: "3D model of a red mushroom in the Forma3D viewer", cap: "Views, lights and materials" },
      ],
      how: [
        {
          t: "LiDAR and photos do two different jobs",
          d: "LiDAR measures distance but with few samples; a photo has millions of pixels but does not know how far things are. Forma3D uses the first for shape and the second for detail and colour.",
          figure: "sampling",
          caption: "Curve computed for a 69-degree horizontal field of view: a depth map with 256 samples and a 4032-pixel photo. It is the spacing between neighbouring samples, not the measurement error.",
        },
        {
          t: "On phones without LiDAR",
          d: "ARCore gives reliable depth only where there is texture to follow: a plain wall stays empty. A neural network fills the missing areas and the app scales it with the real measurements.",
          figure: "coverage",
          caption: "My own test on simulated images: coverage goes from 17-67% to 52-88%, with a mean error of about 2% of the distance.",
        },
        {
          t: "From a surface to a printable part",
          d: "A scan is a shell with holes. Printing needs a closed volume: the app rebuilds the solid, keeps detail where measurements are good, and points out walls that are too thin and overhangs.",
        },
      ],
      limits: [
        "Glass, mirrors, glossy black surfaces and fine hair come out badly: that is a limit of the sensors, not of the settings.",
        "Below 20 centimetres use photo-scanning, which gives more detail but takes time and a Mac for the final computation.",
        "Measurements are indicative: for a tight fit, print a sample first.",
        "Creating from text or a photo relies on free third-party services that can be slow or not answer. Everything else works without them.",
        "Scan a person only with their consent. For minors you need their parents' consent.",
      ],
      specs: [
        { k: "System", ios: "iOS and iPadOS 16 or later", android: "Android 10 or later, 64-bit" },
        { k: "Live scanning", ios: "Models with LiDAR", android: "ARCore-compatible phones" },
        { k: "Export", ios: "GLB, OBJ, STL, PLY", android: "GLB, OBJ, STL, PLY" },
        { k: "Import", ios: "GLB, USDZ, OBJ, STL, PLY, SPLAT, SPZ", android: "GLB, USDZ, OBJ, STL, PLY, SPLAT, SPZ" },
        { k: "Languages", ios: "Italian, English", android: "Italian, English" },
      ],
      privacy: [
        "Scans, photos and models stay on the phone until you export them.",
        "No account needed to use the app.",
        "External AI services are off: you turn them on and confirm every upload.",
        "No ads and no tracking.",
      ],
      faq: [
        { q: "Do I need LiDAR to make a 3D scan?", a: "On iPhone, live scanning needs a model with LiDAR. On Android the app uses ARCore depth and completes it with a neural network, so LiDAR is not required, but you do need light and surfaces with some texture." },
        { q: "Can I 3D print my scans?", a: "Yes. The app closes holes, checks thickness and footing, and exports STL, the format every slicer opens." },
        { q: "Does it work with Blender?", a: "Yes. It exports GLB with textures and, for people, with the skeleton already inside. OBJ and PLY work too." },
        { q: "How much does Forma3D cost?", a: "It is free to download: unlimited scans, GLB export and videos are included, with no ads. The full version adds 3D printing, OBJ, PLY, STL, Blender, blocks, optimisation and AI enhancement: three free tries, then 9.99 euros at launch, paid once, and 19.99 euros later. No subscription." },
        { q: "Are my scans uploaded?", a: "No. Everything stays on the phone. The exception is creating from text or a photo, which is off by default and asks for confirmation every time." },
        { q: "How is it different from GhostLidar?", a: "Forma3D makes models to look at, print and edit. GhostLidar watches your home and draws a measured floor plan. Scans move from one to the other." },
      ],
      studies: studies(["luetzenburg", "curless", "kerbl", "depthanything"], "en"),
      posts: ["measure-room-iphone-lidar", "phone-night-vision-frame-stacking"],
    },
  },
};
