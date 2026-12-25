// Sends the quote form to the `devis` action. Photos are shrunk in the browser first: a phone photo of 4 to 8 MB
// becomes a JPEG of a few hundred KB, enough to judge the work, and the request stays small.
import { actions, isInputError } from "astro:actions";

const COTE_MAX = 1600;
const QUALITE = 0.8;
const OCTETS_MAX = 3 * 1024 * 1024;

async function reduire(photo: File): Promise<Blob | null> {
  try {
    const image = await createImageBitmap(photo, { imageOrientation: "from-image" });
    const echelle = Math.min(1, COTE_MAX / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * echelle);
    canvas.height = Math.round(image.height * echelle);
    canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
    image.close();
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", QUALITE));
    if (blob) return blob;
  } catch {
    // A format the browser cannot draw: the original goes if it is small enough.
  }
  return photo.size <= OCTETS_MAX ? photo : null;
}

const messages: Record<string, string> = {
  services: "Choisissez au moins un service.",
  name: "Indiquez votre nom.",
  joindre: "Indiquez un numéro de téléphone ou une adresse e-mail valable.",
  commune: "Indiquez la commune du logement.",
  date: "Choisissez une date valable.",
  message: "Le message est trop long.",
  photos: "Une photo n'a pas pu être envoyée. Retirez-la ou envoyez-la plus tard par e-mail.",
};

/** Sends the form. Returns null when it went through, otherwise the message to show and the field to focus. */
export async function envoyer(form: HTMLFormElement): Promise<{ texte: string; champ?: string } | null> {
  const donnees = new FormData(form);
  const photos = donnees.getAll("photos").filter((p): p is File => p instanceof File && p.size > 0);
  donnees.delete("photos");
  for (const [i, photo] of photos.entries()) {
    const reduite = await reduire(photo);
    if (!reduite) return { texte: messages.photos };
    donnees.append("photos", reduite, `photo-${i + 1}.jpg`);
  }

  const { error } = await actions.devis(donnees);
  if (!error) return null;
  if (isInputError(error)) {
    const champ = Object.keys(error.fields)[0];
    return { texte: messages[champ] ?? messages.joindre, champ };
  }
  return {
    texte:
      "La demande n'est pas partie, à cause d'un problème de notre côté. Réessayez dans un instant, ou appelez-nous.",
  };
}
