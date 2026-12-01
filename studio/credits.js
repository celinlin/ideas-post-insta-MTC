/* Crédits photo courts, affichés sur les visuels. Détail complet (lien, licence) : assets/photos/credits.json */
window.CREDITS_FR = {
  tmi: "Three Mile Island · Domaine public, via Wikimedia Commons",
  tmi2: "Département de l'Énergie des États-Unis · Domaine public",
  altman: "Village Global · CC BY 2.0",
  altman_cut: "Village Global · CC BY 2.0",
  altman2: "TechCrunch · CC BY 2.0",
  nyse: "Thomas J. O'Halloran, Library of Congress · Domaine public",
  rack: "Derrick Coetzee · CC0",
  tech: "Derrick Coetzee · CC0",
  lv: "Fred Romero · CC BY 2.0",
  arnault: "Jérémy Barande / École polytechnique · CC BY-SA 2.0",
  applepark: "Nils Huenerfuerst · CC0",
  eccles: "Federal Reserve · Domaine public",
  intel: "Coolcaesar · CC BY-SA 4.0",
  terrasse: "Paul Géniaux, vers 1900, Paris Musées · CC0",
  terrasse2: "Le Monde illustré, Paris Musées · CC0",
  walker: "Addison N. Scurlock · Domaine public",
  coffee: "Shixart1985 · CC BY 2.0", coffee2: "Shixart1985 · CC BY 2.0", coffee3: "Shixart1985 · CC BY 2.0",
  julien2: "Bouillon Julien · CC0", julien3: "Bouillon Julien · CC0",
  bourse: "Léon Auguste, Paris Musées · CC0",
  news: "Babak Farrokhi · CC BY 2.0",
  h100: "Geekerwan · CC BY 3.0",
  pylons: "Kkiefuik · CC BY 4.0",
};
window.CREDITS_EN = Object.fromEntries(Object.entries(window.CREDITS_FR).map(([k, v]) => [k, v
  .replace('Domaine public, via Wikimedia Commons', 'Public domain, via Wikimedia Commons')
  .replace('Domaine public', 'Public domain').replace("Département de l'Énergie des États-Unis", 'U.S. Department of Energy')
  .replace('vers 1900', 'c. 1900')]));
