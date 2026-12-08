import { svaKola } from '@/lib/stats';
import rezultati from '@/data/rezultati.json';
import type { Rezultat } from '@/lib/types';
import Link from 'next/link';

export default function PopisKola() {
  const data = rezultati as Rezultat[];
  const kola = svaKola(data);

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Rezultati po kolima</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {kola.map((k) => (
          <Link
            key={k}
            href={`/kola/${k}`}
            className="block p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-blue-500 transition text-center"
          >
            <span className="block text-3xl font-extrabold text-blue-900">{k}.</span>
            <span className="text-gray-500 font-medium">kolo</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
