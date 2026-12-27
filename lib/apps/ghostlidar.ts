import type { AppInfo } from "./types";
import { studies } from "./studies";

export const ghostlidar: AppInfo = {
  id: "ghostlidar",
  name: "GhostLidar",
  category: "UtilitiesApplication",
  updated: "2026-12-27",
  price: { launch: 4.99, later: 9.99 },
  stores: {},
  copy: {
    it: {
      title: "GhostLidar: sorveglianza e visione notturna",
      description:
        "Un telefono di riserva sorveglia casa di notte, vede quasi al buio e spiega cosa si è mosso. Pianta con m² e m³, sonar sperimentale, zero abbonamenti.",
      h1: "La casa di notte, spiegata dal telefono.",
      lead:
        "GhostLidar trasforma un telefono fermo in una guardia che non registra e basta: guarda, ascolta, confronta e al mattino ti dice cosa è successo, con la causa più probabile e quanto fidarsi.",
      answer:
        "GhostLidar è un'app per iPhone, iPad e Android che sorveglia una stanza con fotocamera, microfono e, dove c'è, LiDAR. Riconosce persone, animali, fari e suoni, disegna la pianta della casa con le misure e segue i movimenti da una stanza all'altra. L'analisi avviene sul telefono e non richiede abbonamento.",
      features: [
        { t: "Guardia notturna", d: "Ogni evento ha orario, durata, foto e una spiegazione: gatto, fari di un'auto, tenda, persona. Ciò che non si spiega resta segnato da rivedere." },
        { t: "Visore al buio", d: "Somma decine di fotogrammi, compensa la mano che trema ed evidenzia ciò che si muove. Con il LiDAR vede anche nel buio completo." },
        { t: "Pianta con le misure", d: "Lati, altezza, metri quadri, metri cubi, perimetro e superficie delle pareti, su più piani, con scale e arredi." },
        { t: "Più telefoni, una casa", d: "I dispositivi si scambiano solo gli avvisi sul Wi-Fi di casa. Sulla pianta vedi il percorso di chi si è spostato." },
        { t: "Sonar sperimentale", d: "Altoparlante e microfoni sentono se qualcosa si muove, a che distanza e da che lato, fino a circa 4 metri." },
        { t: "Sensori Raspberry", d: "Un Raspberry Pi con sensore di movimento, contatto porta o radar entra nella rete come un altro telefono." },
      ],
      shots: [
        { file: "visore", alt: "Visore notturno di GhostLidar: un gatto in salotto evidenziato da un contorno arancione su immagine verde", cap: "Visore, con bersaglio in movimento" },
        { file: "riepilogo", alt: "Riepilogo della notte in GhostLidar con tre eventi, uno dei quali da rivedere", cap: "Riepilogo del mattino" },
        { file: "percorso", alt: "Pianta della casa in GhostLidar con il percorso del movimento da ingresso a salotto a cucina", cap: "Il percorso, stanza per stanza" },
        { file: "pianta", alt: "Modifica della pianta in GhostLidar con lati, altezza, metri quadri, metri cubi e perimetro del salotto", cap: "Misure di ogni stanza" },
        { file: "casa3d", alt: "Vista tridimensionale della casa in GhostLidar con stanze, arredi e dispositivi", cap: "La casa in 3D" },
        { file: "sonar", alt: "Schermata del sonar di GhostLidar con un arco a ventaglio e un movimento a 2,4 metri", cap: "Sonar, funzione sperimentale" },
      ],
      how: [
        {
          t: "Come fa a vedere quasi al buio",
          d: "Un fotogramma al buio è quasi solo rumore. Il rumore cambia ogni volta, la stanza no: sommando n fotogrammi allineati il segnale cresce di n e il rumore di √n. Il guadagno si ferma quando resta solo la parte di rumore che il sensore ripete sempre uguale.",
          figure: "stacking",
          caption: "Curva calcolata: guadagno = 1/√((1−f)/n + f), con f = 1,2% di rumore fisso, il valore da cui parte l'app prima di misurare il sensore vero.",
        },
        {
          t: "Quanto migliora davvero",
          d: "Ho misurato la somiglianza strutturale (SSIM) tra il risultato e la stessa scena senza rumore. Con il telefono in mano il salto è più grande, perché l'app deve prima riallineare ogni fotogramma.",
          figure: "night",
          caption: "Misure mie su scene simulate con rumore di sensore e tremolio della mano; 1 significa identica. Su una stanza vera il risultato dipende dal telefono e da quanta luce c'è.",
        },
        {
          t: "Riconoscere i suoni senza registrarli",
          d: "Il microfono ascolta a pezzi di qualche secondo e una rete neurale li classifica sul telefono: vetro, passi, porta, pianto, cane. Se sente parlare annota solo \"voce\". Nessun file audio viene salvato.",
          figure: "sounds",
          caption: "Test mio su 294 clip della raccolta pubblica ESC-50. Le categorie sono state messe a punto sulle stesse clip: su suoni mai sentiti aspettati qualcosa in meno.",
        },
        {
          t: "Un sonar con ciò che hai in tasca",
          d: "L'altoparlante emette cinguettii tra 17,5 e 21,5 kHz, 23 volte al secondo, e i microfoni misurano il ritardo dell'eco. Più la banda è larga, più due echi vicini si distinguono.",
          figure: "sonar",
          caption: "Curva calcolata: c/2B con velocità del suono 343 m/s. La direzione è molto meno precisa della distanza: in simulazione sbaglia in media di 15-20 gradi.",
        },
      ],
      limits: [
        "Non è un rilevatore di fantasmi. Se qualcosa resta senza spiegazione, l'app dice \"senza spiegazione\", non \"presenza\".",
        "Non è un dispositivo medico né un sistema di soccorso. L'avviso di caduta e il respiro sono funzioni sperimentali e possono sbagliare in entrambi i sensi.",
        "Non sostituisce un antifurto certificato: un telefono si scarica, si blocca o perde il Wi-Fi.",
        "Senza LiDAR, al buio completo una fotocamera non vede: serve almeno una luce tenue.",
        "Le misure sono indicative e non valgono per il catasto o per una perizia.",
        "Usala in casa tua. Riprendere altre persone senza che lo sappiano può essere un reato.",
      ],
      specs: [
        { k: "Sistema", ios: "iOS e iPadOS 16 o successivi", android: "Android 10 o successivi, 64 bit" },
        { k: "Visione al buio completo", ios: "Con LiDAR (modelli Pro)", android: "Serve una luce tenue" },
        { k: "Scansione delle stanze", ios: "iOS 17 e LiDAR", android: "Telefoni compatibili ARCore" },
        { k: "Tablet e pieghevoli", ios: "iPad", android: "Tablet e pieghevoli" },
        { k: "Lingue", ios: "Italiano, inglese", android: "Italiano, inglese" },
      ],
      privacy: [
        "Immagini e suoni si analizzano sul telefono e non vengono caricati.",
        "Tra i telefoni viaggiano solo gli avvisi: testo, nome del dispositivo, batteria.",
        "L'account serve solo per gli avvisi fuori casa ed è facoltativo.",
        "Nessuna pubblicità e nessun tracciamento.",
      ],
      faq: [
        { q: "GhostLidar trova i fantasmi?", a: "No, e non lo promette. Cerca spiegazioni normali per ciò che si muove o fa rumore di notte: animali, fari, correnti d'aria, persone. Quello che non riesce a spiegare lo segnala come da rivedere, con foto e orario." },
        { q: "Serve un iPhone con LiDAR?", a: "No. Guardia, visore, riepilogo e rete tra telefoni funzionano con la sola fotocamera, anche su Android. Il LiDAR aggiunge la visione nel buio completo e la scansione guidata delle stanze su iPhone." },
        { q: "Le riprese finiscono su internet?", a: "No. Foto e analisi restano sul telefono che sorveglia. Agli altri dispositivi arriva solo l'avviso testuale." },
        { q: "Quanto costa GhostLidar?", a: "Il prezzo di lancio previsto è 4,99 euro, una volta sola, poi 9,99 euro. Non ci sono abbonamenti né acquisti nell'app." },
        { q: "Quanto sono precise le misure delle stanze?", a: "Dipende dal telefono e da come scansioni. Uno studio indipendente sul LiDAR dell'iPhone 12 Pro riporta circa 1 centimetro su oggetti oltre i 10 centimetri. Per una stanza intera aspettati qualche centimetro e controlla con un metro ciò che conta." },
        { q: "Quanta batteria consuma una notte?", a: "Il telefono va tenuto collegato alla corrente: la fotocamera resta accesa per ore e l'app è pensata per lavorare così." },
      ],
      studies: studies(["hasinoff", "liba", "tandy", "french", "nandakumar", "dinkel", "luetzenburg"], "it"),
      posts: ["fantasmi-infrasuoni-sensori-telefono", "visione-notturna-telefono-somma-fotogrammi", "sonar-telefono-ultrasuoni", "misurare-stanza-lidar-iphone"],
    },
    en: {
      title: "GhostLidar: home watch and night vision",
      description:
        "A spare phone watches your home at night, sees in near darkness and explains what moved. Floor plan with m² and m³, experimental sonar, no subscription.",
      h1: "Your home at night, explained by your phone.",
      lead:
        "GhostLidar turns a phone on a stand into a guard that does more than record: it watches, listens, compares, and in the morning tells you what happened, with the likeliest cause and how far to trust it.",
      answer:
        "GhostLidar is an app for iPhone, iPad and Android that watches a room with the camera, the microphone and, where available, LiDAR. It recognises people, animals, headlights and sounds, draws a measured floor plan and follows movement from room to room. Analysis runs on the phone and needs no subscription.",
      features: [
        { t: "Night guard", d: "Every event has a time, a duration, a photo and an explanation: cat, headlights, curtain, person. Whatever stays unexplained is marked for review." },
        { t: "Dark visor", d: "Stacks dozens of frames, corrects a shaky hand and outlines whatever moves. With LiDAR it also sees in total darkness." },
        { t: "Measured floor plan", d: "Sides, height, square metres, cubic metres, perimeter and wall surface, over several floors, with stairs and furniture." },
        { t: "Several phones, one home", d: "Devices exchange alerts only, over your home Wi-Fi. The plan shows the path of whoever moved." },
        { t: "Experimental sonar", d: "Speaker and microphones feel whether something moves, how far away and on which side, up to about 4 metres." },
        { t: "Raspberry sensors", d: "A Raspberry Pi with a motion sensor, a door contact or a radar joins the network like another phone." },
      ],
      shots: [
        { file: "visore", alt: "GhostLidar night visor: a cat in a living room outlined in orange on a green image", cap: "Visor with a moving target" },
        { file: "riepilogo", alt: "GhostLidar summary of the night with three events, one of them marked for review", cap: "Morning summary" },
        { file: "percorso", alt: "GhostLidar floor plan with a movement path from the entrance to the living room to the kitchen", cap: "The path, room by room" },
        { file: "pianta", alt: "Editing the plan in GhostLidar with sides, height, square and cubic metres and perimeter of the living room", cap: "Measures of every room" },
        { file: "casa3d", alt: "Three-dimensional view of the home in GhostLidar with rooms, furniture and devices", cap: "The home in 3D" },
        { file: "sonar", alt: "GhostLidar sonar screen with a fan-shaped arc and a movement at 2.4 metres", cap: "Sonar, an experimental feature" },
      ],
      how: [
        {
          t: "How it sees in near darkness",
          d: "A frame taken in the dark is mostly noise. The noise changes every time, the room does not: when you add n aligned frames the signal grows by n and the noise by √n. The gain stops once only the noise the sensor always repeats is left.",
          figure: "stacking",
          caption: "Computed curve: gain = 1/√((1−f)/n + f), with f = 1.2% fixed noise, the value the app starts from before measuring the real sensor.",
        },
        {
          t: "How much better it really gets",
          d: "I measured the structural similarity (SSIM) between the result and the same scene without noise. The jump is larger for a handheld phone, because the app first has to realign every frame.",
          figure: "night",
          caption: "My own measurements on simulated scenes with sensor noise and hand shake; 1 means identical. In a real room the result depends on the phone and on the light.",
        },
        {
          t: "Recognising sounds without recording them",
          d: "The microphone listens in chunks of a few seconds and a neural network labels them on the phone: glass, footsteps, door, crying, dog. When it hears speech it only notes \"voice\". No audio file is saved.",
          figure: "sounds",
          caption: "My own test on 294 clips from the public ESC-50 set. The categories were tuned on the same clips: expect somewhat less on sounds it has never heard.",
        },
        {
          t: "A sonar out of what is in your pocket",
          d: "The speaker plays chirps between 17.5 and 21.5 kHz, 23 times a second, and the microphones measure the delay of the echo. The wider the band, the closer two echoes can be and still be told apart.",
          figure: "sonar",
          caption: "Computed curve: c/2B with a speed of sound of 343 m/s. Direction is far less accurate than distance: in simulation it is off by 15 to 20 degrees on average.",
        },
      ],
      limits: [
        "It is not a ghost detector. If something stays unexplained, the app says \"unexplained\", not \"presence\".",
        "It is not a medical device or a rescue system. Fall alerts and breathing are experimental and can be wrong both ways.",
        "It does not replace a certified alarm: a phone can run flat, freeze or lose Wi-Fi.",
        "Without LiDAR a camera sees nothing in total darkness: leave at least a dim light on.",
        "Measurements are indicative and not valid for land registry or survey purposes.",
        "Use it in your own home. Filming other people without their knowledge can be a crime.",
      ],
      specs: [
        { k: "System", ios: "iOS and iPadOS 16 or later", android: "Android 10 or later, 64-bit" },
        { k: "Total darkness", ios: "With LiDAR (Pro models)", android: "Needs a dim light" },
        { k: "Room scanning", ios: "iOS 17 and LiDAR", android: "ARCore-compatible phones" },
        { k: "Tablets and foldables", ios: "iPad", android: "Tablets and foldables" },
        { k: "Languages", ios: "Italian, English", android: "Italian, English" },
      ],
      privacy: [
        "Pictures and sounds are analysed on the phone and never uploaded.",
        "Only alerts travel between phones: text, device name, battery level.",
        "An account is only for alerts away from home, and it is optional.",
        "No ads and no tracking.",
      ],
      faq: [
        { q: "Does GhostLidar find ghosts?", a: "No, and it does not claim to. It looks for ordinary explanations of what moves or makes noise at night: animals, headlights, draughts, people. Whatever it cannot explain is marked for review, with a photo and a time." },
        { q: "Do I need an iPhone with LiDAR?", a: "No. Guard, visor, summary and the phone network work with the camera alone, on Android too. LiDAR adds vision in total darkness and guided room scanning on iPhone." },
        { q: "Does footage end up on the internet?", a: "No. Photos and analysis stay on the phone that is watching. Other devices only receive the text alert." },
        { q: "How much does GhostLidar cost?", a: "The planned launch price is 4.99 euros, paid once, then 9.99 euros. There are no subscriptions and no in-app purchases." },
        { q: "How accurate are the room measurements?", a: "It depends on the phone and on how you scan. An independent study of the iPhone 12 Pro LiDAR reports about 1 centimetre on objects larger than 10 centimetres. For a whole room expect a few centimetres and check what matters with a tape." },
        { q: "How much battery does a night take?", a: "Keep the phone plugged in: the camera stays on for hours and the app is designed to work that way." },
      ],
      studies: studies(["hasinoff", "liba", "tandy", "french", "nandakumar", "dinkel", "luetzenburg"], "en"),
      posts: ["ghosts-infrasound-phone-sensors", "phone-night-vision-frame-stacking", "phone-ultrasound-sonar", "measure-room-iphone-lidar"],
    },
  },
};
