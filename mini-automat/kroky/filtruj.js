// Nechá jen položky, u kterých má zadané pole zadanou hodnotu.
// Nastavení: pole, hodnota

export default function filtruj(polozky, nastaveni) {
  return polozky.filter((polozka) => polozka[nastaveni.pole] === nastaveni.hodnota);
}
