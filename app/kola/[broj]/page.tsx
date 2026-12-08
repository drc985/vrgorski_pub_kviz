import { rezultatiKola, svaKola, najboljiPjesmeKolo, najboljiPitanjaKolo } from '@/lib/stats';
import rezultati from '@/data/rezultati.json';
import type { Rezultat } from '@/lib/types';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  const data = rezultati as unknown as Rezultat[];
  return svaKola(data).map((kolo) => ({
    broj: kolo.toString(),
  }));
}

export default async function PojedinacnoKolo({ params }: { params: Promise<{ broj: string }> }) {
  const resolvedParams = await params;
  const brojKola = parseInt(resolvedParams.broj, 10);

  const data = rezultati as unknown as Rezultat[];
  const tabela = rezultatiKola(data, brojKola);
  const topPjesme = najboljiPjesmeKolo(data, brojKola).slice(0, 3);
  const topPitanja = najboljiPitanjaKolo(data, brojKola).slice(0, 3);

  if (!tabela.length) notFound();

  return (
    <main className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8 border-b pb-4">
        <Link href="/kola" className="text-sm text-foreground hover:underline mb-2 inline-block">
          ← Sva kola
        </Link>
        <h1 className="text-3xl font-bold text-foreground">{brojKola}. kolo</h1>
      </div>

      {/* Mini ljestvice za ovo kolo */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
          <h3 className="font-bold text-orange-900 mb-3">Najbolji u pjesmama (ovo kolo)</h3>
          <ul className="space-y-2">
            {topPjesme.map((e, i) => (
              <li key={e.ekipa} className="flex justify-between text-sm">
                <span className="text-background">
                  {i + 1}. {e.ekipa}
                </span>
                <span className="font-bold">{e.bodovi}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <h3 className="font-bold text-blue-900 mb-3">Najbolji u pitanjima (ovo kolo)</h3>
          <ul className="space-y-2">
            {topPitanja.map((e, i) => (
              <li key={e.ekipa} className="flex justify-between text-sm">
                <span className="text-background">
                  {i + 1}. {e.ekipa}
                </span>
                <span className="font-bold">{e.bodovi}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Glavna tablica */}
      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Ekipa</th>
              <th className="p-3 text-center">1. dio</th>
              <th className="p-3 text-center">2. dio</th>
              <th className="p-3 text-center">3. dio</th>
              <th className="p-3 text-right">Ukupno</th>
              <th className="p-3 text-right">Liga bodovi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {tabela.map((r, i) => (
              <tr key={r.ekipa} className={i === 0 ? 'bg-yellow-50' : 'hover:bg-gray-50'}>
                <td className="p-3 font-bold text-gray-500">{i + 1}</td>
                <td className="p-3 font-semibold">
                  <Link
                    href={`/ekipa/${encodeURIComponent(r.ekipa)}`}
                    className="text-blue-700 hover:underline"
                  >
                    {r.ekipa}
                  </Link>
                </td>
                <td className="p-3 text-center text-gray-600">
                  {(r.prviDioPitanja * 2 + r.prviDioPjesme * 0.5).toFixed(1)}
                </td>
                <td className="p-3 text-center text-gray-600">
                  {(r.drugiDioPitanja * 2 + r.drugiDioPjesme * 0.5).toFixed(1)}
                </td>
                <td className="p-3 text-center text-gray-600">
                  {(r.treciDioPitanja * 3 + r.treciDioPjesme * 0.5).toFixed(1)}
                </td>
                <td className="p-3 text-right font-bold text-gray-900">{r.ukupno.toFixed(1)}</td>
                <td className="p-3 text-right font-bold text-blue-700">{r.bodoviLiga}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
