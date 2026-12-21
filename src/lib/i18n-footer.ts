import type { Dict } from "./i18n-types";
import { CONSULTANT } from "@/config/consultant";

const L = CONSULTANT.legal;

// Footer-specific translations, kept in a focused module.
export const FOOTER_DICT: Dict = {
  "footer.legal": { fr: "Mentions légales", en: "Legal notices", br: "Avisos legais" },
  "footer.legal.title": { fr: "Mentions légales", en: "Legal notices", br: "Avisos legais" },
  "footer.legal.body": {
    fr: `${L.companyName}, dont le siège social est situé au ${L.address}, immatriculée sous le numéro ${L.registration}. Contact : ${CONSULTANT.email}.`,
    en: `${L.companyName}, whose registered office is located at ${L.address}, registered under number ${L.registration}. Contact: ${CONSULTANT.email}.`,
    br: `${L.companyName}, com sede social localizada em ${L.address}, registrada sob o número ${L.registration}. Contato: ${CONSULTANT.email}.`,
  },
};
