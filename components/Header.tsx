'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-navbar-bg text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo / Naziv */}
        <Link href="/" className="text-xl font-bold tracking-wider">
          Vrgorski Pub Kviz
        </Link>

        {/* Desktop Navigacija */}
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-blue-300 transition">
            Ljestvica
          </Link>
          <Link href="/kola" className="hover:text-blue-300 transition">
            Rezultati po kolima
          </Link>
          <Link href="/alternativa" className="hover:text-blue-300 transition">
            Alternativne tablice
          </Link>
          <Link href="/zanimljivosti" className="hover:text-blue-300 transition">
            Zanimljivosti
          </Link>
        </nav>

        {/* Hamburger gumb (samo na mobitelu) */}
        <button
          className="md:hidden p-2 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Otvori izbornik"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobilna Navigacija (padajući izbornik) */}
      {isOpen && (
        <nav className="md:hidden bg-navbar-bg px-4 pt-2 pb-4 flex flex-col gap-4 text-sm font-medium">
          <Link href="/" onClick={() => setIsOpen(false)} className="hover:text-blue-300">
            Ljestvica
          </Link>
          <Link href="/kola" onClick={() => setIsOpen(false)} className="hover:text-blue-300">
            Rezultati po kolima
          </Link>
          <Link
            href="/alternativa"
            onClick={() => setIsOpen(false)}
            className="hover:text-blue-300"
          >
            Alternativne tablice
          </Link>
          <Link
            href="/zanimljivosti"
            onClick={() => setIsOpen(false)}
            className="hover:text-blue-300"
          >
            Zanimljivosti
          </Link>
        </nav>
      )}
    </header>
  );
}
