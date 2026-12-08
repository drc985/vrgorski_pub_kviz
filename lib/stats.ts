import type { Rezultat } from './types';

/* ---------- Pomoćne funkcije ---------- */

/** Zbraja sve brojeve u nizu
 * @param {number[]} xs - Niz brojeva
 * @returns {number} Zbroj svih elemenata
 */
export const suma = (xs: number[]): number => xs.reduce((a, b) => a + b, 0);

/** Računa ukupne bodove ekipe u prvom dijelu
 * Formula: (točna pitanja * 2) + (točne pjesme * 0.5)
 * @param {Rezultat} r - Objekt s rezultatom ekipe za jedno kolo
 * @returns {number} Ukupni bodovi ekipe u prvom dijelu
 */
export const bodoviPrviDio = (r: Rezultat) => r.prviDioPitanja * 2 + r.prviDioPjesme * 0.5;

/** Računa ukupne bodove ekipe u drugom dijelu
 * Formula: (točna pitanja * 2) + (točne pjesme * 0.5)
 * @param {Rezultat} r - Objekt s rezultatom ekipe za jedno kolo
 * @returns {number} Ukupni bodovi ekipe u drugom dijelu
 */
export const bodoviDrugiDio = (r: Rezultat) => r.drugiDioPitanja * 2 + r.drugiDioPjesme * 0.5;

/** Računa ukupne bodove ekipe u trećem dijelu
 * Formula: (točna pitanja * 3) + (točne pjesme * 0.5)
 * @param {Rezultat} r - Objekt s rezultatom ekipe za jedno kolo
 * @returns {number} Ukupni bodovi ekipe u trećem dijelu
 */
export const bodoviTreciDio = (r: Rezultat) => r.treciDioPitanja * 3 + r.treciDioPjesme * 0.5;

/** Zbrajanje svih pogođenih izvođača u svim dijelovima
 * @param {Rezultat} r - Objekt s rezultatom ekipe za jedno kolo
 * @returns {number} Ukupan broj pogođenih izvođača
 */
export const pjesmeUkupno = (r: Rezultat) => r.prviDioPjesme + r.drugiDioPjesme + r.treciDioPjesme;

/** Zbrajanje svih pitanja u svim dijelovima
 * @param {Rezultat} r - Objekt s rezultatom ekipe za jedno kolo
 * @returns {number} Ukupan broj pitanja
 */
export const pitanjaUkupno = (r: Rezultat) =>
  r.prviDioPitanja + r.drugiDioPitanja + r.treciDioPitanja;

/**Grupiranje svih rezultata po nazivu ekipe
 * @param {Rezultat[]} data - Niz rezultata iz JSON datoteke
 * @returns {Map<string, Rezultat[]>} Mapa gdje je ključ naziv ekipe, a vrijednost niz rezultata te ekipe
 */
export const poEkipi = (data: Rezultat[]) => {
  const m = new Map<string, Rezultat[]>();
  for (const r of data) {
    if (!m.has(r.ekipa)) m.set(r.ekipa, []);
    m.get(r.ekipa)!.push(r);
  }
  return m;
};

export const svaKola = (data: Rezultat[]): number[] => {
  return [...new Set(data.map((r) => r.kolo))].sort((a, b) => a - b);
};

export const zadnjeKolo = (data: Rezultat[]): number => {
  const kola = svaKola(data);
  return kola.length > 0 ? kola[kola.length - 1] : 0;
};

/* ---------- Filteri ---------- */
// Vraća samo ekipe koje su odigrale minimalno 50% ukupnih kola
export const filtrirajEkipe = (data: Rezultat[]): Rezultat[] => {
  const ukupnoKola = new Set(data.map((r) => r.kolo)).size;
  const minKola = Math.ceil(ukupnoKola * 0.5);

  const brojKolaPoEkipi = new Map<string, number>();
  for (const r of data) {
    brojKolaPoEkipi.set(r.ekipa, (brojKolaPoEkipi.get(r.ekipa) || 0) + 1);
  }

  return data.filter((r) => (brojKolaPoEkipi.get(r.ekipa) || 0) >= minKola);
};

/* ---------- Zanimljivosti ---------- */

// 1. Kralj pjesama
export const kraljPjesama = (data: Rezultat[]) => {
  const filtrirano = filtrirajEkipe(data);
  return [...poEkipi(filtrirano).entries()]
    .map(([ekipa, redovi]) => ({
      ekipa,
      pjesme: suma(redovi.map(pjesmeUkupno)),
    }))
    .sort((a, b) => b.pjesme - a.pjesme);
};

// 2. Najbolji u 2. dijelu (A/B/C)
export const najboljiDrugiDio = (data: Rezultat[]) => {
  const filtrirano = filtrirajEkipe(data);
  return [...poEkipi(filtrirano).entries()]
    .map(([ekipa, redovi]) => {
      const bodovi = suma(redovi.map(bodoviDrugiDio));
      const max = redovi.length * 50;
      return { ekipa, bodovi, postotak: (bodovi / max) * 100 };
    })
    .sort((a, b) => b.bodovi - a.bodovi);
};

// 3. Najbolji u 3. dijelu
export const najboljiTreciDio = (data: Rezultat[]) => {
  const filtrirano = filtrirajEkipe(data);
  return [...poEkipi(filtrirano).entries()]
    .map(([ekipa, redovi]) => ({
      ekipa,
      bodovi: suma(redovi.map(bodoviTreciDio)),
    }))
    .sort((a, b) => b.bodovi - a.bodovi);
};

// 4. Najbolji u 1. dijelu
export const najboljiPrviDio = (data: Rezultat[]) => {
  const filtrirano = filtrirajEkipe(data);
  return [...poEkipi(filtrirano).entries()]
    .map(([ekipa, redovi]) => ({
      ekipa,
      bodovi: suma(redovi.map(bodoviPrviDio)),
    }))
    .sort((a, b) => b.bodovi - a.bodovi);
};

// 5. Najstabilniji (najmanja varijanca ukupnih bodova)
export const najstabilniji = (data: Rezultat[]) => {
  const filtrirano = filtrirajEkipe(data);
  const var_ = (xs: number[]) => {
    const m = suma(xs) / xs.length;
    return suma(xs.map((x) => (x - m) ** 2)) / xs.length;
  };
  return [...poEkipi(filtrirano).entries()]
    .map(([ekipa, redovi]) => ({
      ekipa,
      varijanca: var_(redovi.map((r) => r.ukupno)),
    }))
    .sort((a, b) => a.varijanca - b.varijanca);
};

// 6. Tablica samo pjesme
export const tablicaSamoPjesme = (data: Rezultat[]) => {
  const filtrirano = filtrirajEkipe(data); // koristimo onaj dinamički filter od 50%
  return [...poEkipi(filtrirano).entries()]
    .map(([ekipa, redovi]) => ({
      ekipa,
      bodovi: suma(redovi.map((r) => pjesmeUkupno(r) * 0.5)), // 0.5 boda po pjesmi
    }))
    .sort((a, b) => b.bodovi - a.bodovi)
    .map((r, i) => ({ mjesto: i + 1, ...r }));
};

// 7. Tablica samo pitanja
export const tablicaSamoPitanja = (data: Rezultat[]) => {
  const filtrirano = filtrirajEkipe(data);
  return [...poEkipi(filtrirano).entries()]
    .map(([ekipa, redovi]) => ({
      ekipa,
      bodovi: suma(
        redovi.map((r) => r.prviDioPitanja * 2 + r.drugiDioPitanja * 2 + r.treciDioPitanja * 3),
      ),
    }))
    .sort((a, b) => b.bodovi - a.bodovi)
    .map((r, i) => ({ mjesto: i + 1, ...r }));
};

// 8. Ovisnost o pjesmama
export const ovisnostOPjesmama = (data: Rezultat[]) => {
  const filtrirano = filtrirajEkipe(data);
  return [...poEkipi(filtrirano).entries()]
    .map(([ekipa, redovi]) => {
      const p = suma(redovi.map((r) => pjesmeUkupno(r) * 0.5));
      const u = suma(redovi.map((r) => r.ukupno));
      return { ekipa, udio: (p / u) * 100 };
    })
    .sort((a, b) => b.udio - a.udio);
};

// 9. Postolja (top 3 po kolu)
export const postolja = (data: Rezultat[]) => {
  const poKolu = new Map<number, Rezultat[]>();
  for (const r of data) {
    if (!poKolu.has(r.kolo)) poKolu.set(r.kolo, []);
    poKolu.get(r.kolo)!.push(r);
  }
  const brojac = new Map<string, number>();
  for (const redovi of poKolu.values()) {
    redovi
      .sort((a, b) => b.ukupno - a.ukupno)
      .slice(0, 3)
      .forEach((r) => brojac.set(r.ekipa, (brojac.get(r.ekipa) ?? 0) + 1));
  }
  return [...brojac.entries()]
    .map(([ekipa, broj]) => ({ ekipa, broj }))
    .sort((a, b) => b.broj - a.broj);
};

// 10. Pobjede
export const pobjede = (data: Rezultat[]) => {
  const poKolu = new Map<number, Rezultat[]>();
  for (const r of data) {
    if (!poKolu.has(r.kolo)) poKolu.set(r.kolo, []);
    poKolu.get(r.kolo)!.push(r);
  }
  const brojac = new Map<string, number>();
  for (const redovi of poKolu.values()) {
    const pobjednik = [...redovi].sort((a, b) => b.ukupno - a.ukupno)[0];
    brojac.set(pobjednik.ekipa, (brojac.get(pobjednik.ekipa) ?? 0) + 1);
  }
  return [...brojac.entries()]
    .map(([ekipa, broj]) => ({ ekipa, broj }))
    .sort((a, b) => b.broj - a.broj);
};

// 11. Kumulativna ljestvica
export const kumulativnaLjestvica = (data: Rezultat[]) => {
  const ekipe = [...poEkipi(data).keys()];
  const kola = [...new Set(data.map((r) => r.kolo))].sort((a, b) => a - b);
  return ekipe.map((ekipa) => {
    let zbroj = 0;
    const tocke = kola.map((kolo) => {
      const r = data.find((x) => x.ekipa === ekipa && x.kolo === kolo);
      zbroj += r?.ukupno ?? 0;
      return { kolo, kumulativno: zbroj };
    });
    return { ekipa, tocke };
  });
};

export const ukupnaTablica = (data: Rezultat[]) => {
  return [...poEkipi(data).entries()]
    .map(([ekipa, redovi]) => ({
      ekipa,
      ukupnoBodova: suma(redovi.map((r) => r.ukupno)),
      bodoviLiga: suma(redovi.map((r) => r.bodoviLiga)),
      odigranihKola: redovi.length,
    }))
    .sort((a, b) => b.bodoviLiga - a.bodoviLiga);
};

export const povijestEkipe = (data: Rezultat[], ekipa: string) => {
  return data.filter((r) => r.ekipa === ekipa).sort((a, b) => a.kolo - b.kolo);
};

export const sveEkipe = (data: Rezultat[]) => {
  return [...new Set(data.map((r) => r.ekipa))].sort();
};

export const grafPoretka = (data: Rezultat[]) => {
  const kola = [...new Set(data.map((r) => r.kolo))].sort((a, b) => a - b);

  return kola.map((kolo) => {
    const doKola = data.filter((r) => r.kolo <= kolo);
    const tablica = ukupnaTablica(doKola);
    const red: Record<string, number | string> = { kolo };
    tablica.forEach((e) => {
      red[e.ekipa] = e.bodoviLiga;
    });
    return red;
  });
};

export const rezultatiKola = (data: Rezultat[], kolo: number) => {
  return data.filter((r) => r.kolo === kolo).sort((a, b) => b.ukupno - a.ukupno);
};

// 20. Najbolji u pjesmama za specifično kolo
export const najboljiPjesmeKolo = (data: Rezultat[], kolo: number) => {
  return data
    .filter((r) => r.kolo === kolo)
    .map((r) => ({ ekipa: r.ekipa, bodovi: pjesmeUkupno(r) * 0.5 }))
    .sort((a, b) => b.bodovi - a.bodovi);
};

// 21. Najbolji u pitanjima za specifično kolo
export const najboljiPitanjaKolo = (data: Rezultat[], kolo: number) => {
  return data
    .filter((r) => r.kolo === kolo)
    .map((r) => ({
      ekipa: r.ekipa,
      bodovi: r.prviDioPitanja * 2 + r.drugiDioPitanja * 2 + r.treciDioPitanja * 3,
    }))
    .sort((a, b) => b.bodovi - a.bodovi);
};
