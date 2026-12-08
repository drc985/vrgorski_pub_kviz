# 🍻 Vrgorski pub kviz — Službena statistika lige

Dobrodošli u digitalni dom Vrgorskog pub kviza! Ova web aplikacija služi kao centralno mjesto za praćenje rezultata, ljestvice i svih zanimljivih statistika naše kvizaške lige.

Stranica se automatski osvježava svaki put kad se u bazu doda novo kolo.

## Značajke

- **Glavna ljestvica:** Trenutni poredak svih ekipa s kumulativnim bodovima i kretanjem poretka kroz kola (interaktivni graf).
- **Rezultati po kolima:** Detaljan pregled svakog odigranog kola, uključujući najbolje ekipe u pjesmama i pitanjima za to specifično kolo.
- **Alternativne tablice:** Što bi bilo da se boduje samo znanje ili samo prepoznavanje pjesama? Saznajte ovdje.
- **Zanimljivosti:** Statistički biseri poput "Kralja pjesama", najstabilnijih ekipa i onih koje najviše ovise o glazbi.
- **Profili ekipa:** Povijest rezultata svake ekipe po pojedinim kolima.

## Tehnologije

Projekt je rađen s fokusom na brzinu, jednostavnost i automatsko ažuriranje:

- **Next.js (App Router)** – React okvir za brzinu i SEO.
- **TypeScript** – Za sigurnost tipova podataka.
- **Tailwind CSS** – Za moderno i responzivno sučelje.
- **Recharts** – Za interaktivne grafove.
- **Vercel** – Za automatski deployment (CI/CD).

## Kako ažurirati podatke?

Cijela liga se temelji na jednoj jedinoj datoteci: `data/rezultati.json`.

Kada se odigra novo kolo, dovoljno je otvoriti taj JSON, dodati nove rezultate na dno (pazeći na strukturu i zareze) i napraviti `git push`. Vercel će u roku od minute automatski izgraditi i objaviti novu verziju stranice.

### Format podataka (primjer jednog zapisa):

```json
{
  "kolo": 6,
  "ekipa": "GRADAC BLUES",
  "prviDioPitanja": 7,
  "pjesme1": 8,
  "drugiDioPitanja": 12,
  "pjesme2": 15,
  "treciDioPitanja": 11,
  "pjesme3": 12,
  "ukupno": 85.5,
  "bodoviLiga": 100
}
```

## Lokalno pokretanje

1. Kloniraj repozitorij

```bash
git clone https://github.com/drc985/vrgorski_pub_kviz
```

2. Instaliraj pakete

```bash
npm install
```

3. Pokreni lokalni server

```bash
npm run dev
```

4. Otvori http://localhost:3000 u svom pregledniku
