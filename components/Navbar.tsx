"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "#zallar", label: "Barcha zallar va studiyalar" },
  { href: "#narxlar", label: "Narxlar" },
  { href: "#sharhlar", label: "Sharhlar" },
  { href: "#", label: "Hamkorlik", chevron: true },
  { href: "#faq", label: "Savollar va javoblar" },
  { href: "#jamiyat", label: "Jamiyat" },
  { href: "#blog", label: "Blog" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
        <Link
          href="/"
          className="shrink-0 rounded-xl bg-[#3d5afe] px-3 py-2 text-sm font-bold tracking-tight text-white"
        >
          1FIT
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-6 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-0.5 text-sm font-medium text-slate-800 transition hover:text-[#3d5afe]"
            >
              {item.label}
              {item.chevron ? (
                <ChevronDown className="size-4 text-slate-500" strokeWidth={2} />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <button
            type="button"
            className="flex items-center gap-2 rounded-full px-2 py-1.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
          >
            <span
              className="flex size-6 items-center justify-center rounded-full text-base leading-none"
              aria-hidden
            >
              🇺🇿
            </span>
            Toshkent
            <ChevronDown className="size-4 text-slate-500" />
          </button>
          <button
            type="button"
            className="flex items-center gap-1 rounded-full px-2 py-1.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
          >
            UZ
            <ChevronDown className="size-4 text-slate-500" />
          </button>
          <Link
            href="#yuklab-oling"
            className="rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Yuklab olish
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="#yuklab-oling"
            className="rounded-full bg-black px-4 py-2 text-xs font-semibold text-white"
          >
            Yuklab olish
          </Link>
          <button
            type="button"
            className="rounded-lg p-2 text-slate-800 hover:bg-slate-100"
            aria-expanded={open}
            aria-label={open ? "Menyuni yopish" : "Menyuni ochish"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center justify-between border-b border-slate-50 py-2 text-sm font-medium text-slate-800"
                onClick={() => setOpen(false)}
              >
                {item.label}
                {item.chevron ? <ChevronDown className="size-4" /> : null}
              </Link>
            ))}
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 py-2 text-sm"
              >
                🇺🇿 Toshkent
              </button>
              <button
                type="button"
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm"
              >
                UZ
              </button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
