const MAX = 8;
const MAX_MO = 10;

for (const racine of document.querySelectorAll<HTMLElement>("[data-photos]")) {
  const champ = racine.querySelector<HTMLInputElement>('input[type="file"]')!;
  const depot = racine.querySelector<HTMLElement>("[data-depot]")!;
  const grille = racine.querySelector<HTMLUListElement>("[data-miniatures]")!;
  const ajouter = racine.querySelector<HTMLElement>("[data-ajouter]")!.closest("li")!;
  const etat = racine.querySelector<HTMLElement>("[data-etat]")!;
  let photos: File[] = [];
  const urls = new Map<File, string>();

  // The input carries the chosen files, so the form sends exactly what the grid shows.
  function synchroniser() {
    const dt = new DataTransfer();
    photos.forEach((f) => dt.items.add(f));
    champ.files = dt.files;
  }

  function dessiner() {
    const vide = photos.length === 0;
    depot.hidden = !vide;
    grille.hidden = vide;
    ajouter.hidden = photos.length >= MAX;
    grille.querySelectorAll("li:not(:has([data-ajouter]))").forEach((li) => li.remove());
    photos.forEach((f, i) => {
      if (!urls.has(f)) urls.set(f, URL.createObjectURL(f));
      const li = document.createElement("li");
      const img = document.createElement("img");
      img.src = urls.get(f)!;
      img.alt = `Photo ${i + 1} : ${f.name}`;
      const retirer = document.createElement("button");
      retirer.type = "button";
      retirer.className = "retirer";
      retirer.setAttribute("aria-label", `Retirer la photo ${i + 1} (${f.name})`);
      retirer.innerHTML =
        '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
      retirer.addEventListener("click", () => {
        URL.revokeObjectURL(urls.get(f)!);
        urls.delete(f);
        photos = photos.filter((p) => p !== f);
        synchroniser();
        dessiner();
        etat.classList.add("hors-ecran");
        etat.textContent = `Photo retirée. ${photos.length} photo${photos.length > 1 ? "s" : ""}.`;
        (grille.querySelector<HTMLButtonElement>(".retirer") ?? champ).focus();
      });
      li.append(img, retirer);
      grille.insertBefore(li, ajouter);
    });
  }

  const cle = (f: File) => `${f.name}|${f.size}|${f.lastModified}`;

  function recevoir(fichiers: FileList | File[]) {
    const dejaLa = new Set(photos.map(cle));
    const recus = [...fichiers].filter((f) => !dejaLa.has(cle(f)));
    const images = recus.filter((f) => f.type.startsWith("image/"));
    const autres = recus.length - images.length;
    const tropLourdes = images.filter((f) => f.size > MAX_MO * 1024 * 1024);
    const nouvelles = images.filter((f) => !tropLourdes.includes(f));
    const place = MAX - photos.length;
    photos = [...photos, ...nouvelles.slice(0, place)];
    synchroniser();
    dessiner();
    const refus = [
      autres && `${autres} fichier${autres > 1 ? "s" : ""} qui ne ${autres > 1 ? "sont" : "est"} pas une photo`,
      tropLourdes.length && `${tropLourdes.length} photo${tropLourdes.length > 1 ? "s" : ""} de plus de ${MAX_MO} Mo`,
      nouvelles.length > place && `${MAX} photos au plus`,
    ].filter(Boolean);
    etat.textContent =
      `${photos.length} photo${photos.length > 1 ? "s" : ""} ajoutée${photos.length > 1 ? "s" : ""}.` +
      (refus.length ? ` Non ajoutés : ${refus.join(", ")}.` : "");
    etat.classList.toggle("hors-ecran", refus.length === 0);
  }

  // The input is replaced by our own list on every change, so a second pick adds to the first instead of replacing it.
  champ.addEventListener("change", () => {
    recevoir(champ.files ?? []);
  });
  racine.addEventListener("dragover", (e) => {
    e.preventDefault();
    racine.classList.add("survol");
  });
  racine.addEventListener("dragleave", (e) => {
    if (!racine.contains(e.relatedTarget as Node | null)) racine.classList.remove("survol");
  });
  racine.addEventListener("drop", (e) => {
    e.preventDefault();
    racine.classList.remove("survol");
    if (e.dataTransfer?.files.length) recevoir(e.dataTransfer.files);
  });
  dessiner();
}
