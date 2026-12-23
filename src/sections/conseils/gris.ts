import { getCollection, type CollectionEntry } from "astro:content";
import { services, type ServiceId } from "../accueil/services";

export type Article = {
  id: string;
  data: CollectionEntry<"posts">["data"];
  entree: CollectionEntry<"posts">;
  minutes: number;
  service?: (typeof services)[number];
  date: string;
};

export async function articles(): Promise<Article[]> {
  const tous = await getCollection("posts", (p) => p.id.startsWith("fr/"));
  return tous
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((p) => ({
      id: p.id.slice(3),
      data: p.data,
      entree: p,
      minutes: Math.max(2, Math.round((p.body ?? "").split(/\s+/).length / 200)),
      service: services.find((s) => s.id === (p.data.service as ServiceId)),
      date: p.data.date.toLocaleDateString("fr-BE", { day: "numeric", month: "long", year: "numeric" }),
    }));
}

// Grey mockup only: which situation of /services each article answers.
export const situations = [
  {
    id: "succession",
    nom: "Une succession",
    phrase: "Le logement d'un proche à vider, souvent pour la première fois.",
    articles: ["vider-logement-proche-decede", "cave-grenier-trier"],
  },
  {
    id: "fin-de-bail",
    nom: "Une fin de bail",
    phrase: "Rendre les clés sans perdre sa garantie locative.",
    articles: ["fin-de-bail-etat-des-lieux", "petites-reparations-avant-rendre-cles"],
  },
  {
    id: "vente",
    nom: "Une vente ou une location",
    phrase: "Un logement qui donne envie dès la première visite.",
    articles: ["jardin-avant-visites"],
  },
];
