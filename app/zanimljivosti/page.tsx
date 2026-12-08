import {
  najboljiPrviDio,
  najboljiDrugiDio,
  najboljiTreciDio,
  najstabilniji,
  tablicaSamoPitanja,
  ovisnostOPjesmama,
  pobjede,
  zadnjeKolo,
} from '@/lib/stats';
import rezultati from '@/data/rezultati.json';
import type { Rezultat } from '@/lib/types';

// Pomoćna komponenta za medalje
const Medalja = ({ index }: { index: number }) => {
  if (index === 0) return <span className="text-yellow-500">🥇</span>;
  if (index === 1) return <span className="text-gray-400">🥈</span>;
  if (index === 2) return <span className="text-amber-600">🥉</span>;
  return <span className="text-gray-300 font-mono text-sm">{index + 1}.</span>;
};

export default function Zanimljivosti() {
  const data = rezultati as Rezultat[];

  const prvi = najboljiPrviDio(data).slice(0, 5);
  const drugi = najboljiDrugiDio(data).slice(0, 5);
  const treci = najboljiTreciDio(data).slice(0, 5);
  const stabilni = najstabilniji(data).slice(0, 5);
  const pitanja = tablicaSamoPitanja(data).slice(0, 5);
  const ovisnost = ovisnostOPjesmama(data).slice(0, 5);
  const pobjedeData = pobjede(data).slice(0, 5);
  const zadnje = zadnjeKolo(data);
  return (
    <main className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-10 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-2">
          Zanimljivosti iz lige
        </h1>
        <p className="text-foreground">
          Statistički biseri i zanimljivosti dosadašnjih {zadnje} kola
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Najbolji 1. dio */}
        <section className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition">
          <div className="bg-gray-100 p-4 border-b border-gray-200 rounded-t-xl">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              Najbolji u 1. dijelu
            </h2>
          </div>
          <ul className="p-4 space-y-3 text-gray-700">
            {prvi.map((e, i) => (
              <li key={e.ekipa} className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <Medalja index={i} />
                  <span className={i === 0 ? 'font-bold text-background' : 'text-gray-900'}>
                    {e.ekipa}
                  </span>
                </span>
                <span className="text-gray-900 font-bold">{e.bodovi}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Najbolji 2. dio */}
        <section className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition">
          <div className="bg-gray-100 p-4 border-b border-gray-200 rounded-t-xl">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              Najbolji u 2. dijelu (ABC)
            </h2>
          </div>
          <ul className="p-4 space-y-3">
            {drugi.map((e, i) => (
              <li key={e.ekipa} className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <Medalja index={i} />
                  <span className={i === 0 ? 'font-bold text-background' : 'text-gray-900'}>
                    {e.ekipa}
                  </span>
                </span>
                <span className="text-gray-900 font-bold">{e.bodovi}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Najbolji 3. dio */}
        <section className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition">
          <div className="bg-gray-100 p-4 border-b border-gray-200 rounded-t-xl">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              Najbolji u 3. dijelu
            </h2>
          </div>
          <ul className="p-4 space-y-3">
            {treci.map((e, i) => (
              <li key={e.ekipa} className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <Medalja index={i} />
                  <span className={i === 0 ? 'font-bold text-background' : 'text-gray-900'}>
                    {e.ekipa}
                  </span>
                </span>
                <span className="text-gray-900 font-bold">{e.bodovi}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Najstabilniji */}
        <section className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition">
          <div className="bg-gray-100 p-4 border-b border-gray-200 rounded-t-xl">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              Najstabilniji (varijacija)
            </h2>
          </div>
          <ul className="p-4 space-y-3">
            {stabilni.map((e, i) => (
              <li key={e.ekipa} className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <Medalja index={i} />
                  <span className={i === 0 ? 'font-bold text-background' : 'text-gray-900'}>
                    {e.ekipa}
                  </span>
                </span>
                <span className="text-gray-900 font-bold">{e.varijanca.toFixed(1)}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Ovisnost o pjesmama */}
        <section className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition">
          <div className="bg-gray-100 p-4 border-b border-gray-200 rounded-t-xl">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              Ovisnost o pjesmama
            </h2>
          </div>
          <ul className="p-4 space-y-3">
            {ovisnost.map((e, i) => (
              <li key={e.ekipa} className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <Medalja index={i} />
                  <span className={i === 0 ? 'font-bold text-background' : 'text-gray-900'}>
                    {e.ekipa}
                  </span>
                </span>
                <span className="text-gray-900 font-bold">{e.udio.toFixed(1)}%</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Pobjede */}
        <section className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition">
          <div className="bg-gray-100 p-4 border-b border-gray-200 rounded-t-xl">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              Pobjede po kolima
            </h2>
          </div>
          <ul className="p-4 space-y-3">
            {pobjedeData.map((e, i) => (
              <li key={e.ekipa} className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <Medalja index={i} />
                  <span className={i === 0 ? 'font-bold text-background' : 'text-gray-900'}>
                    {e.ekipa}
                  </span>
                </span>
                <span className="text-gray-900 font-bold">{e.broj}x</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
