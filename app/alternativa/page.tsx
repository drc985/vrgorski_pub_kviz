import { tablicaSamoPjesme, tablicaSamoPitanja } from '@/lib/stats';
import rezultati from '@/data/rezultati.json';
import type { Rezultat } from '@/lib/types';
import Link from 'next/link';

export default function AlternativneTablice() {
  const data = rezultati as Rezultat[];
  const pjesme = tablicaSamoPjesme(data);
  const pitanja = tablicaSamoPitanja(data);

  return (
    <main className="p-8 max-w-7xl mx-auto">
      <div className="mb-8 pb-4">
        <h1 className="text-3xl font-bold text-foreground">Alternativne tablice</h1>
        <p className="text-foreground mt-2">
          Što bi bilo da se boduje samo glazba ili samo znanje?
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Tablica - SAMO PJESME */}
        <section>
          <div className="bg-orange-100 border-l-4 border-orange-500 p-4 mb-4 rounded-r-lg">
            <h2 className="text-xl font-bold text-orange-900">Samo pjesme</h2>
          </div>
          <div className="overflow-hidden shadow-md rounded-lg border border-gray-200">
            <table className="w-full text-left border-collapse bg-white">
              <thead className="bg-orange-500 text-background">
                <tr>
                  <th className="p-3 w-16 text-center">#</th>
                  <th className="p-3">Ekipa</th>
                  <th className="p-3 text-right">Bodovi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {pjesme.map((e) => (
                  <tr key={e.ekipa} className="hover:bg-orange-50">
                    <td className="p-3 text-center font-bold text-background">{e.mjesto}</td>
                    <td className="p-3 font-medium">
                      <Link
                        href={`/ekipa/${encodeURIComponent(e.ekipa)}`}
                        className="hover:underline text-gray-900"
                      >
                        {e.ekipa}
                      </Link>
                    </td>
                    <td className="p-3 text-right font-bold text-orange-700">
                      {e.bodovi.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Tablica - SAMO PITANJA */}
        <section>
          <div className="bg-blue-100 border-l-4 border-blue-500 p-4 mb-4 rounded-r-lg">
            <h2 className="text-xl font-bold text-background">Samo pitanja</h2>
          </div>
          <div className="overflow-hidden shadow-md rounded-lg border border-gray-200">
            <table className="w-full text-left border-collapse bg-white">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-3 w-16 text-center">#</th>
                  <th className="p-3">Ekipa</th>
                  <th className="p-3 text-right">Bodovi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {pitanja.map((e) => (
                  <tr key={e.ekipa} className="hover:bg-blue-50">
                    <td className="p-3 text-center font-bold text-background">{e.mjesto}</td>
                    <td className="p-3 font-medium">
                      <Link
                        href={`/ekipa/${encodeURIComponent(e.ekipa)}`}
                        className="hover:underline text-background"
                      >
                        {e.ekipa}
                      </Link>
                    </td>
                    <td className="p-3 text-right font-bold text-blue-700">
                      {e.bodovi.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
