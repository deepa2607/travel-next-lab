"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shadow-md">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold"
          onClick={() => setMenuOpen(false)}
        >
          Travel Explorer
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex">

          <Link
            href="/"
            className="transition hover:text-blue-200"
          >
            Home
          </Link>

          <Link
            href="/ssr"
            className="transition hover:text-blue-200"
          >
            SSR Destinations
          </Link>

          <Link
            href="/csr"
            className="transition hover:text-blue-200"
          >
            CSR Destinations
          </Link>

          <Link
            href="/packages"
            className="transition hover:text-blue-200"
          >
            Packages
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl md:hidden"
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>

      </div>


      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-blue-500 px-5 pb-5 pt-4 md:hidden">

          <div className="flex flex-col gap-4">

            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-200"
            >
              Home
            </Link>

            <Link
              href="/ssr"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-200"
            >
              SSR Destinations
            </Link>

            <Link
              href="/csr"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-200"
            >
              CSR Destinations
            </Link>

            <Link
              href="/packages"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-200"
            >
              Packages
            </Link>

          </div>

        </div>
      )}

    </nav>
  );
}