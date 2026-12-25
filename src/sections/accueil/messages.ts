// The quote form's messages in the browser, in the page's language (envoi.ts, photos.ts, the form's script).
import { langueDoc } from "../../i18n/client";
import { textes } from "../../i18n/textes";

const s = (n: number, un: string, plusieurs: string) => (n > 1 ? plusieurs : un);

const parLangue = textes({
  fr: {
    champs: {
      services: "Choisissez au moins un service.",
      name: "Indiquez votre nom.",
      joindre: "Indiquez un numéro de téléphone ou une adresse e-mail valable.",
      commune: "Indiquez la commune du logement.",
      date: "Choisissez une date valable.",
      message: "Le message est trop long.",
      photos: "Une photo n'a pas pu être envoyée. Retirez-la ou envoyez-la plus tard par e-mail.",
    } as Record<string, string>,
    vides: {
      name: "Indiquez votre nom.",
      joindre: "Indiquez un téléphone ou un e-mail.",
      commune: "Indiquez la commune du logement.",
    } as Record<string, string>,
    panne:
      "La demande n'est pas partie, à cause d'un problème de notre côté. Réessayez dans un instant, ou appelez-nous.",
    envoi: "Envoi en cours…",
    limite:
      "Nous avons déjà reçu plusieurs demandes de votre part. Pour aller plus vite, appelez-nous ou écrivez-nous sur WhatsApp.",
    merci: (prenom: string) => `Merci ${prenom}, nous revenons vers vous avec votre devis.`,
    photo: (i: number, nom: string) => `Photo ${i}\u00a0: ${nom}`,
    retirer: (i: number, nom: string) => `Retirer la photo ${i} (${nom})`,
    retiree: (n: number) => `Photo retirée. ${n} ${s(n, "photo", "photos")}.`,
    pasPhoto: (n: number) => `${n} ${s(n, "fichier qui n'est", "fichiers qui ne sont")} pas une photo`,
    tropLourdes: (n: number, mo: number) => `${n} ${s(n, "photo", "photos")} de plus de ${mo}\u00a0Mo`,
    auPlus: (max: number) => `${max} photos au plus`,
    ajoutees: (n: number) => `${n} ${s(n, "photo ajoutée", "photos ajoutées")}.`,
    refus: (liste: string) => ` Non ajoutés\u00a0: ${liste}.`,
  },
  nl: {
    champs: {
      services: "Kies minstens één dienst.",
      name: "Vul uw naam in.",
      joindre: "Vul een geldig telefoonnummer of e-mailadres in.",
      commune: "Vul de gemeente van de woning in.",
      date: "Kies een geldige datum.",
      message: "Het bericht is te lang.",
      photos: "Een foto kon niet worden verstuurd. Verwijder ze of stuur ze later per e-mail.",
    } as Record<string, string>,
    vides: {
      name: "Vul uw naam in.",
      joindre: "Vul een telefoonnummer of e-mailadres in.",
      commune: "Vul de gemeente van de woning in.",
    } as Record<string, string>,
    panne: "De aanvraag is niet vertrokken door een probleem bij ons. Probeer het zo meteen opnieuw, of bel ons.",
    envoi: "Bezig met verzenden…",
    limite: "We kregen al meerdere aanvragen van u. Bel ons of stuur een WhatsApp-bericht, dan gaat het sneller.",
    merci: (prenom: string) => `Bedankt ${prenom}, we komen bij u terug met uw offerte.`,
    photo: (i: number, nom: string) => `Foto ${i}: ${nom}`,
    retirer: (i: number, nom: string) => `Foto ${i} verwijderen (${nom})`,
    retiree: (n: number) => `Foto verwijderd. ${n} ${s(n, "foto", "foto's")}.`,
    pasPhoto: (n: number) => `${n} ${s(n, "bestand dat geen foto is", "bestanden die geen foto zijn")}`,
    tropLourdes: (n: number, mo: number) => `${n} ${s(n, "foto", "foto's")} groter dan ${mo} MB`,
    auPlus: (max: number) => `maximaal ${max} foto's`,
    ajoutees: (n: number) => `${n} ${s(n, "foto", "foto's")} toegevoegd.`,
    refus: (liste: string) => ` Niet toegevoegd: ${liste}.`,
  },
  en: {
    champs: {
      services: "Choose at least one service.",
      name: "Please enter your name.",
      joindre: "Please enter a valid phone number or email address.",
      commune: "Please enter the property's municipality.",
      date: "Choose a valid date.",
      message: "The message is too long.",
      photos: "A photo could not be sent. Remove it, or send it to us later by email.",
    } as Record<string, string>,
    vides: {
      name: "Please enter your name.",
      joindre: "Please enter a phone number or an email address.",
      commune: "Please enter the property's municipality.",
    } as Record<string, string>,
    panne:
      "Your request did not go through because of a problem on our side. Try again in a moment, or give us a call.",
    envoi: "Sending…",
    limite:
      "We have already received several requests from you. Call us or send a WhatsApp message, it will be quicker.",
    merci: (prenom: string) => `Thank you ${prenom}, we'll get back to you with your quote.`,
    photo: (i: number, nom: string) => `Photo ${i}: ${nom}`,
    retirer: (i: number, nom: string) => `Remove photo ${i} (${nom})`,
    retiree: (n: number) => `Photo removed. ${n} ${s(n, "photo", "photos")}.`,
    pasPhoto: (n: number) => `${n} ${s(n, "file that is not a photo", "files that are not photos")}`,
    tropLourdes: (n: number, mo: number) => `${n} ${s(n, "photo", "photos")} over ${mo} MB`,
    auPlus: (max: number) => `${max} photos at most`,
    ajoutees: (n: number) => `${n} ${s(n, "photo", "photos")} added.`,
    refus: (liste: string) => ` Not added: ${liste}.`,
  },
});

export const messages = parLangue[langueDoc()];
