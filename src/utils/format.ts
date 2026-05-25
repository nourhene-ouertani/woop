// Devise tunisienne : Dinar Tunisien (DT)
// Format tunisien : 3 décimales pour les millimes (ex: 17,900 DT)
// Pour l'UI on affiche de façon lisible : 17,9 DT (sans les zéros inutiles)
export const CURRENCY = "DT";

export function formatPrice(price: number): string {
  // On arrondit à 3 décimales (millimes) puis on retire les zéros inutiles
  const fixed = price.toFixed(3).replace(/\.?0+$/, "");
  // Remplace le point par une virgule pour le format français
  return fixed.replace(".", ",") + " " + CURRENCY;
}
