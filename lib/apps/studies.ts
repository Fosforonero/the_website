import type { Locale } from "@/lib/site";
import type { Study } from "./types";

// Papers cited by the app pages. `note` says what we take from each one, not more.
const S = {
  hasinoff: {
    ref: "Hasinoff et al., Burst photography for high dynamic range and low-light imaging on mobile cameras, ACM Transactions on Graphics 35(6), 2016",
    url: "https://doi.org/10.1145/2980179.2980254",
    it: "Il principio del visore: allineare e sommare tanti scatti brevi invece di uno lungo.",
    en: "The principle behind the visor: align and merge many short exposures instead of a long one.",
  },
  liba: {
    ref: "Liba et al., Handheld Mobile Photography in Very Low Light, ACM Transactions on Graphics 38(6), 2019",
    url: "https://doi.org/10.1145/3355089.3356508",
    it: "Mostra che un telefono tenuto in mano arriva a circa 0,3 lux.",
    en: "Shows a handheld phone working down to about 0.3 lux.",
  },
  tandy: {
    ref: "Tandy & Lawrence, The Ghost in the Machine, Journal of the Society for Psychical Research 62(851), 1998",
    url: "https://en.wikipedia.org/wiki/Vic_Tandy",
    it: "Un'onda stazionaria a circa 19 Hz, prodotta da un ventilatore, dietro un'apparizione in laboratorio. Il link porta a una scheda riassuntiva.",
    en: "A standing wave near 19 Hz, produced by a fan, behind an apparition in a laboratory. The link goes to a summary page.",
  },
  french: {
    ref: "French et al., The \"Haunt\" project, Cortex 45(5), 2009",
    url: "https://doi.org/10.1016/j.cortex.2007.10.011",
    it: "Una stanza con infrasuoni e campi magnetici artificiali: le sensazioni strane non seguivano gli stimoli, la suggestione spiegava meglio i dati.",
    en: "A room with artificial infrasound and magnetic fields: odd sensations did not follow the stimuli, suggestibility explained the data better.",
  },
  nandakumar: {
    ref: "Nandakumar, Gollakota & Watson, Contactless Sleep Apnea Detection on Smartphones, MobiSys 2015",
    url: "https://doi.org/10.1145/2742647.2742674",
    it: "Un telefono usato come sonar per seguire il movimento del torace. Il loro è uno studio clinico, la mia funzione no.",
    en: "A phone used as a sonar to follow chest motion. Theirs is a clinical study, my feature is not.",
  },
  dinkel: {
    ref: "Dinkel et al., CED: Consistent ensemble distillation for audio tagging, 2023",
    url: "https://arxiv.org/abs/2308.11957",
    it: "La rete che riconosce i suoni, nella versione più piccola.",
    en: "The network that recognises sounds, in its smallest version.",
  },
  luetzenburg: {
    ref: "Luetzenburg, Kroon & Bjørk, Evaluation of the Apple iPhone 12 Pro LiDAR for an Application in Geosciences, Scientific Reports 11, 22221, 2021",
    url: "https://doi.org/10.1038/s41598-021-01763-9",
    it: "Accuratezza di circa ±1 cm su oggetti con lati oltre 10 cm.",
    en: "Accuracy of about ±1 cm on objects with sides longer than 10 cm.",
  },
  curless: {
    ref: "Curless & Levoy, A volumetric method for building complex models from range images, SIGGRAPH 1996",
    url: "https://doi.org/10.1145/237170.237269",
    it: "La fusione di molte mappe di profondità in una superficie sola.",
    en: "Merging many depth maps into a single surface.",
  },
  kerbl: {
    ref: "Kerbl et al., 3D Gaussian Splatting for Real-Time Radiance Field Rendering, ACM Transactions on Graphics 42(4), 2023",
    url: "https://doi.org/10.1145/3592433",
    it: "Le scene fotorealistiche fatte di milioni di macchie di colore.",
    en: "Photorealistic scenes made of millions of blurry colour blobs.",
  },
  depthanything: {
    ref: "Yang et al., Depth Anything V2, NeurIPS 2024",
    url: "https://arxiv.org/abs/2406.09414",
    it: "La rete che stima la profondità dalle foto dove manca il LiDAR.",
    en: "The network that estimates depth from photos where there is no LiDAR.",
  },
} as const;

export function studies(ids: (keyof typeof S)[], locale: Locale): Study[] {
  return ids.map((id) => ({ ref: S[id].ref, url: S[id].url, note: S[id][locale] }));
}
