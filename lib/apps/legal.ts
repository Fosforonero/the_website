// Privacy, terms and support texts for the two apps. Every statement here mirrors
// what the code does; if a data flow changes, change this file in the same release.
import { site, type Locale } from "@/lib/site";
import type { AppId, LegalKind } from "./types";

export const LEGAL_UPDATED = "2026-12-27";
/** `ul` items and `p` paragraphs are plain text; `links` render under the section. */
export type LegalBlock = { h: string; p?: string[]; ul?: string[]; links?: { t: string; url: string }[] };
export type LegalDoc = { title: string; h1: string; description: string; intro: string; blocks: LegalBlock[] };

const GOOGLE = { t: "Google Privacy Policy", url: "https://policies.google.com/privacy" };
const HF = { t: "Hugging Face Privacy Policy", url: "https://huggingface.co/privacy" };
const NTFY = { t: "ntfy Privacy Policy", url: "https://docs.ntfy.sh/privacy/" };
const MAIL = site.email;
const ME = site.author.name;

const arcore = {
  it: "Su Android questa app usa Google Play Services for AR (ARCore), fornito da Google e regolato dalle Norme sulla privacy di Google.",
  en: "On Android this app runs on Google Play Services for AR (ARCore), which is provided by Google and governed by the Google Privacy Policy.",
};

function rights(l: Locale): LegalBlock {
  return l === "it"
    ? { h: "I tuoi diritti", p: [`Puoi chiedere accesso, correzione, cancellazione, limitazione, portabilità e opporti al trattamento, e revocare in ogni momento un consenso. Scrivi a ${MAIL}: rispondo entro 30 giorni.`, "Puoi anche presentare reclamo al Garante per la protezione dei dati personali o all'autorità del tuo Paese."], links: [{ t: "Garante per la protezione dei dati personali", url: "https://www.garanteprivacy.it" }] }
    : { h: "Your rights", p: [`You can ask for access, correction, deletion, restriction and portability, object to processing, and withdraw consent at any time. Write to ${MAIL}: I reply within 30 days.`, "You can also lodge a complaint with the Italian data protection authority or with the authority of your country."], links: [{ t: "Garante per la protezione dei dati personali", url: "https://www.garanteprivacy.it" }] };
}
function owner(l: Locale): LegalBlock {
  return l === "it"
    ? { h: "Titolare del trattamento", p: [`${ME}, sviluppatore indipendente con il nome ${site.name}, ${site.author.city}, Italia. Contatto: ${MAIL}.`] }
    : { h: "Data controller", p: [`${ME}, independent developer trading as ${site.name}, ${site.author.city === "Roma" ? "Rome" : site.author.city}, Italy. Contact: ${MAIL}.`] };
}
function kids(l: Locale): LegalBlock {
  return l === "it"
    ? { h: "Minori", p: ["L'app non è rivolta ai bambini e non raccoglie consapevolmente i loro dati."] }
    : { h: "Children", p: ["The app is not directed at children and does not knowingly collect their data."] };
}
function change(l: Locale): LegalBlock {
  return l === "it"
    ? { h: "Modifiche", p: ["Se cambia il modo in cui l'app usa i dati aggiorno questa pagina e la data in alto prima di pubblicare la nuova versione."] }
    : { h: "Changes", p: ["If the way the app uses data changes, I update this page and the date at the top before releasing the new version."] };
}

const PRIVACY: Record<AppId, Record<Locale, LegalDoc>> = {
  ghostlidar: {
    it: {
      title: "GhostLidar: informativa privacy",
      h1: "Privacy di GhostLidar",
      description: "Quali dati usa GhostLidar, cosa resta sul telefono, cosa viaggia tra i dispositivi, i servizi facoltativi e come cancellare tutto. Informativa GDPR.",
      intro: "In breve: immagini, suoni e scansioni restano sul tuo telefono. Fuori vanno solo gli avvisi di testo, e solo se attivi tu le funzioni che li inviano. Niente pubblicità, niente statistiche d'uso, niente tracciamento.",
      blocks: [
        owner("it"),
        { h: "Dati che restano sul telefono", p: ["Vengono elaborati e salvati solo sul dispositivo. Io non li ricevo e non posso vederli."], ul: ["Immagini della fotocamera, foto e video degli eventi, scatti notturni.", "Dati di profondità del LiDAR o di ARCore, piante e scansioni.", "Audio del microfono, solo se attivi i suoni: resta il nome del rumore riconosciuto con un breve clip. Il parlato viene annotato come \"voce\" e il suo audio non viene salvato.", "Riepiloghi, impostazioni e nomi che dai a stanze e dispositivi."] },
        { h: "Avvisi sul Wi-Fi di casa", p: ["Se inserisci lo stesso codice su più dispositivi, questi si scambiano direttamente sulla rete locale il testo dell'avviso, il nome del dispositivo, lo stato della guardia e la batteria. I messaggi sono firmati con il codice di casa e non passano da internet."] },
        { h: "Conservazione e cancellazione", p: ["I dati si cancellano dall'app o disinstallandola. L'archivio tiene al massimo 14 notti: quando ne arriva una nuova la più vecchia viene eliminata. Non esiste un account e io non ho copie da cancellare."] },
        { h: "Acquisto della versione completa", p: ["Pagamento e rimborso li gestiscono Apple o Google con il tuo account dello store. Io vedo solo dati di vendita aggregati e, per gli ordini Google Play, i dettagli che Google mostra allo sviluppatore. La libreria di pagamento di Google può inviarle dati tecnici sul funzionamento."], links: [GOOGLE] },
        { h: "Notifiche tramite ntfy, facoltative", p: ["Se le attivi, il testo dell'avviso passa da ntfy.sh, un servizio di terzi. Chi conosce il nome del canale può leggerlo: trattalo come una password."], links: [NTFY] },
        { h: "Fotocamera, microfono e altri permessi", ul: ["Fotocamera: guardia, visore e scansione.", "Microfono: suoni durante la guardia e sonar, solo se li attivi.", "Notifiche: avvisi e lavoro in corso.", "Rete locale: collegamento con gli altri dispositivi."] },
        { h: "ARCore", p: [arcore.it], links: [GOOGLE] },
        { h: "Basi giuridiche", p: ["L'esecuzione del servizio che chiedi per le funzioni dell'app; il tuo consenso per permessi e servizi facoltativi, che puoi revocare spegnendoli."] },
        { h: "Le altre persone in casa", p: ["Chi installa l'app decide dove puntarla ed è responsabile delle riprese. Avvisa chi vive o entra in casa, e non riprendere spazi altrui o pubblici."] },
        rights("it"), kids("it"), change("it"),
      ],
    },
    en: {
      title: "GhostLidar: app privacy policy",
      h1: "GhostLidar privacy",
      description: "What data GhostLidar uses, what stays on the phone, what travels between devices, the optional services and how to delete everything. GDPR notice.",
      intro: "In short: pictures, sounds and scans stay on your phone. Only text alerts leave it, and only if you turn on the features that send them. No ads, no usage analytics, no tracking.",
      blocks: [
        owner("en"),
        { h: "Data that stays on the phone", p: ["It is processed and stored on the device only. I do not receive it and cannot see it."], ul: ["Camera images, event photos and videos, night shots.", "Depth data from LiDAR or ARCore, floor plans and scans.", "Microphone audio, only if you turn sounds on: the name of the recognised noise is kept with a short clip. Speech is noted as \"voice\" and its audio is not saved.", "Summaries, settings and the names you give to rooms and devices."] },
        { h: "Alerts over your home Wi-Fi", p: ["If you enter the same code on several devices, they exchange the alert text, the device name, the guard status and the battery level directly over the local network. Messages are signed with the home code and do not go through the internet."] },
        { h: "Retention and deletion", p: ["Data is deleted from the app or by uninstalling it. The archive keeps 14 nights at most: when a new one arrives the oldest is removed. There is no account and I hold no copies to delete."] },
        { h: "Buying the full version", p: ["Payment and refunds are handled by Apple or Google with your store account. I only see aggregated sales data and, for Google Play orders, the details Google shows to developers. Google's billing library may send it technical data about how it works."], links: [GOOGLE] },
        { h: "Notifications through ntfy, optional", p: ["If you turn them on, the alert text goes through ntfy.sh, a third-party service. Anyone who knows the channel name can read it: treat it like a password."], links: [NTFY] },
        { h: "Camera, microphone and other permissions", ul: ["Camera: guard, visor and scanning.", "Microphone: sounds during the guard and sonar, only if you turn them on.", "Notifications: alerts and work in progress.", "Local network: connection with your other devices."] },
        { h: "ARCore", p: [arcore.en], links: [GOOGLE] },
        { h: "Legal bases", p: ["Providing the service you ask for, for the features of the app; your consent for permissions and optional services, which you can withdraw by turning them off."] },
        { h: "Other people in your home", p: ["Whoever installs the app decides where to point it and is responsible for the footage. Tell the people who live in or enter your home, and do not film public spaces or other people's property."] },
        rights("en"), kids("en"), change("en"),
      ],
    },
  },
  forma3d: {
    it: {
      title: "Forma3D: informativa privacy",
      h1: "Privacy di Forma3D",
      description: "Quali dati usa Forma3D, cosa resta sul telefono, cosa succede con i servizi IA facoltativi e come cancellare le scansioni. Informativa GDPR completa.",
      intro: "In breve: foto, scansioni e modelli restano sul telefono e non serve un account. L'unica eccezione è la creazione con IA esterna, spenta di partenza, che chiede conferma prima di ogni invio.",
      blocks: [
        owner("it"),
        { h: "Dati che restano sul telefono", p: ["Vengono elaborati e salvati solo sul dispositivo. Io non li ricevo e non posso vederli."], ul: ["Foto e dati di profondità raccolti durante la scansione.", "Modelli, texture, scheletri, scene fotorealistiche e note.", "Impostazioni e, se lo inserisci, il tuo token Hugging Face."] },
        { h: "Creazione con IA esterna, facoltativa", p: ["Se la accendi, la descrizione che scrivi o la foto che scegli viene inviata a servizi gratuiti ospitati da Hugging Face, che restituiscono il modello. L'app chiede conferma ogni volta e mostra cosa parte.", "Quei servizi sono gestiti da terzi, possono trovarsi fuori dall'Unione europea e hanno regole proprie. Non inviare foto di persone senza il loro consenso né immagini riservate."], links: [HF] },
        { h: "Scansioni di persone", p: ["Il modello di una persona è un suo dato personale. L'app non riconosce l'identità di nessuno e non confronta volti. Scansiona solo chi è d'accordo; per un minore serve il consenso di chi ne ha la responsabilità."] },
        { h: "Condivisione ed esportazione", p: ["Un file esce dall'app solo quando lo esporti o lo condividi tu, verso la destinazione che scegli."] },
        { h: "Permessi", ul: ["Fotocamera: scansione e foto.", "Notifiche: avanzamento dei lavori lunghi.", "Internet: solo per i servizi IA che accendi e per scaricare ciò che chiedi."] },
        { h: "ARCore", p: [arcore.it], links: [GOOGLE] },
        { h: "Acquisto della versione completa", p: ["Pagamento e rimborso li gestiscono Apple o Google con il tuo account dello store. Io vedo solo dati di vendita aggregati e, per gli ordini Google Play, i dettagli che Google mostra allo sviluppatore. La libreria di pagamento di Google può inviarle dati tecnici sul funzionamento."], links: [GOOGLE] },
        { h: "Conservazione e cancellazione", p: ["Elimini una scansione dalla galleria, o tutto disinstallando l'app. Non ho copie da cancellare."] },
        { h: "Basi giuridiche", p: ["L'esecuzione del servizio che chiedi per le funzioni dell'app; il tuo consenso per permessi e servizi esterni, che puoi revocare spegnendoli."] },
        rights("it"), kids("it"), change("it"),
      ],
    },
    en: {
      title: "Forma3D: app privacy policy",
      h1: "Forma3D privacy",
      description: "What data Forma3D uses, what stays on the phone, what happens with the optional AI services and how to delete your scans. Complete GDPR notice.",
      intro: "In short: photos, scans and models stay on the phone and no account is needed. The only exception is creation with external AI, off by default, which asks for confirmation before every upload.",
      blocks: [
        owner("en"),
        { h: "Data that stays on the phone", p: ["It is processed and stored on the device only. I do not receive it and cannot see it."], ul: ["Photos and depth data collected while scanning.", "Models, textures, skeletons, photorealistic scenes and notes.", "Settings and, if you enter it, your Hugging Face token."] },
        { h: "Creation with external AI, optional", p: ["If you turn it on, the description you write or the photo you pick is sent to free services hosted by Hugging Face, which return the model. The app asks for confirmation every time and shows what is being sent.", "Those services are run by third parties, may be located outside the European Union and have their own rules. Do not send photos of people without their consent or confidential images."], links: [HF] },
        { h: "Scans of people", p: ["A model of a person is that person's personal data. The app does not identify anyone and does not compare faces. Scan only people who agree; for a minor you need the consent of whoever is responsible for them."] },
        { h: "Sharing and export", p: ["A file leaves the app only when you export or share it, to the destination you choose."] },
        { h: "Permissions", ul: ["Camera: scanning and photos.", "Notifications: progress of long jobs.", "Internet: only for the AI services you turn on and to download what you ask for."] },
        { h: "ARCore", p: [arcore.en], links: [GOOGLE] },
        { h: "Buying the full version", p: ["Payment and refunds are handled by Apple or Google with your store account. I only see aggregated sales data and, for Google Play orders, the details Google shows to developers. Google's billing library may send it technical data about how it works."], links: [GOOGLE] },
        { h: "Retention and deletion", p: ["Delete a scan from the gallery, or everything by uninstalling the app. I hold no copies to delete."] },
        { h: "Legal bases", p: ["Providing the service you ask for, for the features of the app; your consent for permissions and external services, which you can withdraw by turning them off."] },
        rights("en"), kids("en"), change("en"),
      ],
    },
  },
};

const NAME: Record<AppId, string> = { ghostlidar: "GhostLidar", forma3d: "Forma3D" };

function terms(id: AppId, l: Locale): LegalDoc {
  const n = NAME[id];
  const ghost = id === "ghostlidar";
  return l === "it"
    ? {
        title: `${n}: termini d'uso dell'app`,
        h1: `Termini d'uso di ${n}`,
        description: `Condizioni per usare ${n}: licenza, uso consentito, limiti di sicurezza e misure, pagamenti e rimborsi degli store, responsabilità e legge applicabile.`,
        intro: `Usando ${n} accetti queste condizioni. Sono scritte per essere lette: se qualcosa non è chiaro, scrivi a ${MAIL}.`,
        blocks: [
          { h: "Chi fornisce l'app", p: [`${n} è realizzata da ${ME}, sviluppatore indipendente con il nome ${site.name}, ${site.author.city}, Italia.`] },
          { h: "Licenza", p: ["Ricevi una licenza personale, non esclusiva e non trasferibile per usare l'app sui tuoi dispositivi, nei limiti previsti dallo store da cui l'hai scaricata. Ciò che crei con l'app resta tuo."] },
          ghost
            ? { h: "Uso consentito", ul: ["Usa l'app in casa tua o dove hai il diritto di riprendere.", "Informa le persone che possono essere riprese.", "Non usarla per spiare, seguire o molestare qualcuno: è vietato da queste condizioni e può essere un reato."] }
            : { h: "Uso consentito", ul: ["Scansiona persone solo con il loro consenso.", "Rispetta diritti d'autore e di design degli oggetti che scansioni, stampi o vendi.", "Non usare l'app per creare immagini di qualcuno a sua insaputa o per ingannare."] },
          ghost
            ? { h: "Non è un sistema di sicurezza o di soccorso", p: ["GhostLidar non è un antifurto certificato, un dispositivo medico, un monitor per neonati o un servizio di emergenza. Avvisi, riconoscimento di cadute, respiro e sonar possono mancare un evento o segnalarne uno inesistente. Non affidarle la sicurezza o la salute di nessuno. In caso di emergenza chiama il 112."] }
            : { h: "Stampa 3D e misure", p: ["Misure, spessori, volume, peso e materiale sono stime. Verifica sempre prima di costruire, vendere o affidare un carico a un pezzo stampato. Non usare i modelli per scopi medici."] },
          ghost
            ? { h: "Misure", p: ["Lati, metri quadri e metri cubi sono indicativi e non sostituiscono un rilievo tecnico, una perizia o una visura catastale."] }
            : { h: "Servizi di terzi", p: ["La creazione con IA usa servizi gratuiti di terzi, soggetti alle loro condizioni. Possono cambiare, rallentare o chiudere. Non fanno parte di ciò che paghi con l'app."] },
          { h: "Prezzo, pagamenti e rimborsi", p: ["L'app si scarica gratis. La versione completa è un acquisto unico facoltativo, valido sui dispositivi collegati allo stesso account dello store. Il pagamento e i rimborsi sono gestiti da Apple o da Google secondo le loro regole. Restano fermi i diritti che la legge ti dà come consumatore, compresa la garanzia legale di conformità."] },
          { h: "Responsabilità", p: ["Curo l'app con attenzione ma non posso garantire che sia priva di errori o sempre disponibile. Nei limiti consentiti dalla legge non rispondo dei danni indiretti derivanti dall'uso. Nulla di quanto scritto qui limita la responsabilità per dolo, colpa grave o danni alla persona, né i diritti inderogabili dei consumatori."] },
          { h: "Componenti di terzi", p: ["L'app contiene software libero, elencato con le relative licenze al suo interno. " + arcore.it] },
          { h: "Legge applicabile", p: ["Si applica la legge italiana. Se sei un consumatore, valgono anche le tutele del Paese in cui vivi e la competenza del giudice del tuo luogo di residenza."] },
          { h: "Modifiche", p: ["Se cambio queste condizioni aggiorno la data in alto. Le modifiche importanti vengono segnalate nell'app o nelle note di versione."] },
        ],
      }
    : {
        title: `${n}: app terms of use`,
        h1: `${n} terms of use`,
        description: `Conditions for using ${n}: licence, permitted use, safety and measurement limits, store payments and refunds, liability and governing law.`,
        intro: `By using ${n} you accept these conditions. They are written to be read: if something is unclear, write to ${MAIL}.`,
        blocks: [
          { h: "Who provides the app", p: [`${n} is made by ${ME}, independent developer trading as ${site.name}, Rome, Italy.`] },
          { h: "Licence", p: ["You receive a personal, non-exclusive, non-transferable licence to use the app on your devices, within the limits set by the store you downloaded it from. What you create with the app remains yours."] },
          ghost
            ? { h: "Permitted use", ul: ["Use the app in your own home or where you have the right to film.", "Tell the people who may be filmed.", "Do not use it to spy on, follow or harass anyone: these terms forbid it and it can be a crime."] }
            : { h: "Permitted use", ul: ["Scan people only with their consent.", "Respect the copyright and design rights of the objects you scan, print or sell.", "Do not use the app to create images of someone without their knowledge or to deceive."] },
          ghost
            ? { h: "Not a security or rescue system", p: ["GhostLidar is not a certified alarm, a medical device, a baby monitor or an emergency service. Alerts, fall detection, breathing and sonar can miss an event or report one that never happened. Do not rely on it for anyone's safety or health. In an emergency call 112 or your local emergency number."] }
            : { h: "3D printing and measurements", p: ["Size, thickness, volume, weight and material are estimates. Always check before you build, sell or put a load on a printed part. Do not use the models for medical purposes."] },
          ghost
            ? { h: "Measurements", p: ["Sides, square metres and cubic metres are indicative and do not replace a technical survey, an appraisal or land registry records."] }
            : { h: "Third-party services", p: ["Creation with AI uses free third-party services, subject to their own terms. They may change, slow down or close. They are not part of what you pay for with the app."] },
          { h: "Price, payments and refunds", p: ["The app is free to download. The full version is an optional one-time purchase, valid on devices signed in to the same store account. Payment and refunds are handled by Apple or Google under their rules. Your statutory rights as a consumer remain unaffected, including the legal guarantee of conformity."] },
          { h: "Liability", p: ["I look after the app with care but cannot guarantee that it is free of errors or always available. To the extent permitted by law I am not liable for indirect damage arising from its use. Nothing here limits liability for wilful misconduct, gross negligence or personal injury, or mandatory consumer rights."] },
          { h: "Third-party components", p: ["The app contains open-source software, listed with its licences inside the app. " + arcore.en] },
          { h: "Governing law", p: ["Italian law applies. If you are a consumer, the protections of the country you live in and the jurisdiction of your local courts apply as well."] },
          { h: "Changes", p: ["If I change these terms I update the date at the top. Important changes are announced in the app or in the release notes."] },
        ],
      };
}

function support(id: AppId, l: Locale): LegalDoc {
  const n = NAME[id];
  const ghost = id === "ghostlidar";
  const it = l === "it";
  return {
    title: it ? `${n}: assistenza e contatti` : `${n}: support and contact`,
    h1: it ? `Assistenza ${n}` : `${n} support`,
    description: it
      ? `Problemi con ${n}? Le soluzioni ai casi più comuni, cosa scrivere per ricevere aiuto in fretta e come contattare direttamente chi ha creato l'app.`
      : `Trouble with ${n}? Fixes for the most common cases, what to write to get help quickly, and how to reach the person who made the app directly.`,
    intro: it ? `Scrivi a ${MAIL}. Risponde chi ha scritto l'app.` : `Write to ${MAIL}. The person who wrote the app answers.`,
    blocks: [
      it
        ? { h: "Cosa scrivere", ul: ["Modello del telefono e versione del sistema.", "Versione dell'app.", "Cosa stavi facendo e cosa è successo, meglio con una schermata.", "Il messaggio di errore, parola per parola."] }
        : { h: "What to write", ul: ["Phone model and system version.", "App version.", "What you were doing and what happened, ideally with a screenshot.", "The error message, word for word."] },
      ...(ghost
        ? it
          ? [
              { h: "Il visore è tutto nero", p: ["Senza LiDAR serve almeno una luce tenue: un LED di un elettrodomestico può bastare. Appoggia il telefono, attendi qualche secondo e controlla che la lente sia pulita."] },
              { h: "La scansione della stanza va a scatti", p: ["Chiudi le altre app, lascia raffreddare il telefono e accendi le luci. Se il telefono fatica, l'app mette in pausa la mappa colorata e continua con le pareti."] },
              { h: "I telefoni non si vedono tra loro", p: ["Controlla che siano sullo stesso Wi-Fi, con lo stesso codice di casa, e che il permesso di rete locale sia attivo. Alcune reti per ospiti isolano i dispositivi."] },
              { h: "Troppi avvisi", p: ["Alza la soglia di allarme, evita di inquadrare finestre e tende, e lascia la stessa luce per tutta la notte."] },
            ]
          : [
              { h: "The visor is completely black", p: ["Without LiDAR you need at least a dim light: the LED of an appliance can be enough. Rest the phone on something, wait a few seconds and check that the lens is clean."] },
              { h: "Room scanning stutters", p: ["Close other apps, let the phone cool down and turn on the lights. If the phone is struggling, the app pauses the coloured map and carries on with the walls."] },
              { h: "The phones do not see each other", p: ["Check that they are on the same Wi-Fi, with the same home code, and that local network permission is on. Some guest networks isolate devices."] },
              { h: "Too many alerts", p: ["Raise the alarm threshold, avoid framing windows and curtains, and keep the same light on all night."] },
            ]
        : it
          ? [
              { h: "La scansione perde il riferimento", p: ["Muoviti piano, tieni in vista zone con disegno o oggetti e accendi le luci. Se succede, torna su un punto già scansionato."] },
              { h: "Il modello ha buchi", p: ["Ripassa le zone rosse e gialle. Vetro, specchi e nero lucido non si misurano: un velo di spray opaco per scansione risolve."] },
              { h: "La stampa viene debole o staccata", p: ["Apri Usa, poi Stampa 3D, e guarda gli avvisi su spessore e appoggio. Aumentare la scala spesso basta."] },
              { h: "La creazione con IA non risponde", p: ["Usa servizi gratuiti di terzi con code e limiti giornalieri. Riprova più tardi e verifica il token nelle Impostazioni."] },
            ]
          : [
              { h: "Scanning loses its bearings", p: ["Move slowly, keep textured areas or objects in view and turn on the lights. If it happens, go back to a spot you have already scanned."] },
              { h: "The model has holes", p: ["Go over the red and yellow areas again. Glass, mirrors and glossy black cannot be measured: a thin coat of matt scanning spray fixes it."] },
              { h: "The print is weak or comes loose", p: ["Open Use, then 3D printing, and read the warnings about thickness and footing. Scaling the model up is often enough."] },
              { h: "AI creation does not answer", p: ["It relies on free third-party services with queues and daily limits. Try again later and check the token in Settings."] },
            ]),
      it
        ? { h: "Rimborsi", p: ["Gli acquisti passano dallo store: la richiesta va fatta ad Apple o a Google. Se qualcosa non funziona scrivimi comunque, spesso si risolve."], links: [{ t: "Rimborsi Apple", url: "https://reportaproblem.apple.com" }, { t: "Rimborsi Google Play", url: "https://support.google.com/googleplay/answer/2479637" }] }
        : { h: "Refunds", p: ["Purchases go through the store: ask Apple or Google. If something does not work write to me anyway, it can often be fixed."], links: [{ t: "Apple refunds", url: "https://reportaproblem.apple.com" }, { t: "Google Play refunds", url: "https://support.google.com/googleplay/answer/2479637" }] },
    ],
  };
}

export function legalDoc(id: AppId, kind: LegalKind, l: Locale): LegalDoc {
  return kind === "privacy" ? PRIVACY[id][l] : kind === "terms" ? terms(id, l) : support(id, l);
}
