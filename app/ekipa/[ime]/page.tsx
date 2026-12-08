import { povijestEkipe, sveEkipe, ukupnaTablica } from '@/lib/stats';
import rezultati from '@/data/rezultati.json';
import type { Rezultat } from '@/lib/types';
import Link from 'next/link';

export async function generateStaticParams() {
  const data = rezultati as Rezultat[];
  const ekipe = sveEkipe(data);

  return ekipe.map((ekipa) => ({
    ime: ekipa,
  }));
}

export default async function ProfilEkipe({ params }: { params: Promise<{ ime: string }> }) {
  const resolvedParams = await params;
  const imeEkipe = decodeURIComponent(resolvedParams.ime);

  const data = rezultati as Rezultat[];
  const povijest = povijestEkipe(data, imeEkipe);
  const tablica = ukupnaTablica(data);
  const pozicija = tablica.findIndex((e) => e.ekipa === imeEkipe) + 1;
  const ekipaStat = tablica.find((e) => e.ekipa === imeEkipe);

  if (!povijest.length) {
    return (
      <main className="p-8 max-w-4xl mx-auto text-center">
        <h1 className="text-2xl font-bold mb-4">Ekipa nije pronađena</h1>
        <Link href="/" className="text-blue-600 hover:underline">
          Natrag na početnu
        </Link>
      </main>
    );
  }

  return (
    <main className="p-8 font-sans max-w-4xl mx-auto">
      <Link href="/" className="text-sm text-blue-600 hover:underline mb-4 inline-block">
        ← Natrag na ljestvicu
      </Link>

      <header className="mb-8 border-b pb-4">
        <h1 className="text-4xl font-extrabold text-foreground">{imeEkipe}</h1>
        <div className="flex gap-6 mt-2 text-gray-100">
          <p>
            🏅 Trenutno mjesto: <strong>{pozicija}.</strong>
          </p>
          <p>
            ⭐ Ligaški bodovi: <strong>{ekipaStat?.bodoviLiga}</strong>
          </p>
          <p>
            🎯 Ukupno bodova: <strong>{ekipaStat?.ukupnoBodova.toFixed(1)}</strong>
          </p>
        </div>
      </header>

      <h2 className="text-2xl font-bold mb-4">Rezultati po kolima</h2>
      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="p-3">Kolo</th>
              <th className="p-3 text-right">1. dio</th>
              <th className="p-3 text-right">2. dio</th>
              <th className="p-3 text-right">3. dio</th>
              <th className="p-3 text-right">Ukupno</th>
              <th className="p-3 text-right">Liga bodovi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {povijest.map((r) => (
              <tr key={r.kolo} className="bg-white hover:bg-gray-50 text-background">
                <td className="p-3 font-bold">{r.kolo}</td>
                <td className="p-3 text-right">{r.prviDioPitanja * 2 + r.prviDioPjesme * 0.5}</td>
                <td className="p-3 text-right">{r.drugiDioPitanja * 2 + r.drugiDioPjesme * 0.5}</td>
                <td className="p-3 text-right">{r.treciDioPitanja * 3 + r.treciDioPjesme * 0.5}</td>
                <td className="p-3 text-right font-bold">{r.ukupno}</td>
                <td className="p-3 text-right text-blue-700 font-bold">{r.bodoviLiga}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
