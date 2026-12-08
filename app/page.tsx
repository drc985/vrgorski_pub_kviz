'use client'; // Potrebno za Recharts

import {
  kraljPjesama,
  najboljiDrugiDio,
  ukupnaTablica,
  grafPoretka,
  zadnjeKolo,
} from '@/lib/stats';
import rezultati from '@/data/rezultati.json';
import type { Rezultat } from '@/lib/types';
import Link from 'next/link';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export default function Home() {
  const data = rezultati as Rezultat[];
  const kralj = kraljPjesama(data)[0];
  const abc = najboljiDrugiDio(data)[0];
  const tablica = ukupnaTablica(data);
  const grafData = grafPoretka(data);
  const zadnje = zadnjeKolo(data);

  // Boje za graf (dovoljno za sve ekipe)
  const boje = [
    '#2563eb',
    '#dc2626',
    '#16a34a',
    '#ca8a04',
    '#9333ea',
    '#c2410c',
    '#0891b2',
    '#be185d',
    '#4b5563',
  ];

  return (
    <main className="p-8 font-sans max-w-7xl mx-auto">
      <header className="mb-8 border-b pb-4 flex justify-between items-end">
        <div>
          <h1 className="text-foreground mt-2">Službena statistika i poredak nakon {zadnje}. kola</h1>
        </div>
        <Link href="/zanimljivosti" className="text-blue-600 hover:underline font-medium">
          Zanimljivosti →
        </Link>
      </header>

      {/* Glavna ljestvica s linkovima na profile */}

      {/* DESKTOP TABLICA (skrivena na mobitelu) */}
      <div className="hidden md:block overflow-x-auto rounded-lg mb-8">
        <table className="w-full text-left border-b-table-bg">
          <thead className="bg-table-bg text-table-foreground">
            <tr>
              <th className="p-2">#</th>
              <th className="p-2">Ekipa</th>
              <th className="p-2 text-center">Odigrano kola</th>
              <th className="p-2 text-center">Ukupno osvojenih bodova</th>
              <th className="p-2 text-right">Ligaški bodovi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-bg">
            {tablica.map((e, i) => (
              <tr key={e.ekipa} >
                <td className="p-2 font-bold">{i + 1}</td>
                <td className="p-2 font-semibold">
                  <Link
                    href={`/ekipa/${encodeURIComponent(e.ekipa)}`}
                    className="text-foreground hover:no-underline hover:text-link"
                  >
                    {e.ekipa}
                  </Link>
                </td>
                <td className="p-2 text-center">{e.odigranihKola}</td>
                <td className="p-2 text-center">{e.ukupnoBodova.toFixed(1)}</td>
                <td className="p-2 text-right font-bold text-link">{e.bodoviLiga}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MOBILNE KARTICE (skrivene na desktopu) */}
      <div className="md:hidden flex flex-col gap-3 mb-8">
        {tablica.map((e, i) => (
          <div
            key={e.ekipa}
            className="bg-white p-4 rounded-lg shadow border-l-4 border-gray-100 flex justify-between items-center"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-gray-900">#{i + 1}</span>
                <Link
                  href={`/ekipa/${encodeURIComponent(e.ekipa)}`}
                  className="font-bold text-lg text-blue-900"
                >
                  {e.ekipa}
                </Link>
              </div>
              <div className=" text-gray-700 mt-1">{e.odigranihKola} odigranih kola</div>
            </div>
            <div className="text-right">
              <div className="text-xl font-extrabold text-purple-950">{e.bodoviLiga}</div>
              <div className="text-sm text-gray-700 uppercase tracking-wide">Liga bodovi</div>
              <div className="text-xs text-gray-900 mt-1">{e.ukupnoBodova.toFixed(1)} ukupno</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
