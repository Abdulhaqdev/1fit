import Image from "next/image";
import Link from "next/link";

export function DownloadCta() {
  return (
    <section
      id="yuklab-oling"
      className="border-t border-slate-100 bg-white px-4 py-16 lg:px-6 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 overflow-hidden rounded-[2.5rem] bg-sky-50/80 px-6 py-12 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-14 lg:py-16">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Ilovani yuklab oling va mashq qilishni boshlang
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            Bugun — sportni boshlash uchun eng yaxshi vaqt
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#"
              className="inline-flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white"
            >
              Shu yerda mavjud · App Store
            </Link>
            <Link
              href="#"
              className="inline-flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white"
            >
              Shu yerda mavjud · Google Play
            </Link>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:justify-end">
          <div className="relative w-[220px] shrink-0">
            <div className="relative aspect-[9/17] overflow-hidden rounded-[2rem] border-[8px] border-slate-900 bg-slate-900 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=400&q=80"
                alt=""
                fill
                className="object-cover"
                sizes="220px"
              />
            </div>
          </div>
          <div className="rounded-2xl bg-white p-4 shadow-md ring-1 ring-slate-100">
            <p className="mb-2 text-center text-xs font-medium text-slate-500">
              1Fit ilovasini yuklash uchun QR-kod
            </p>
            <div className="mx-auto flex size-40 items-center justify-center bg-white">
              <svg viewBox="0 0 100 100" className="size-full text-slate-900" aria-hidden>
                <rect width="100" height="100" fill="white" />
                <rect x="8" y="8" width="28" height="28" fill="currentColor" />
                <rect x="44" y="8" width="12" height="12" fill="currentColor" />
                <rect x="64" y="8" width="28" height="28" fill="currentColor" />
                <rect x="8" y="44" width="12" height="12" fill="currentColor" />
                <rect x="32" y="44" width="8" height="8" fill="currentColor" />
                <rect x="8" y="64" width="28" height="28" fill="currentColor" />
                <rect x="44" y="64" width="12" height="12" fill="currentColor" />
                <rect x="64" y="44" width="12" height="12" fill="currentColor" />
                <rect x="80" y="44" width="12" height="12" fill="currentColor" />
                <rect x="44" y="80" width="48" height="12" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer id="blog" className="border-t border-slate-100 bg-white px-4 py-14 lg:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/"
          className="w-fit rounded-xl bg-[#3d5afe] px-3 py-2 text-sm font-bold text-white"
        >
          1FIT
        </Link>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm"
          >
            🇺🇿 Toshkent
          </button>
          <button
            type="button"
            className="rounded-full border border-slate-200 px-4 py-2 text-sm"
          >
            UZ
          </button>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="font-bold text-slate-900">Hamkorlik</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>
              <Link href="#" className="hover:text-[#3d5afe]">
                Korporativ mijozlarga
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-[#3d5afe]">
                Bizning hamkorimizga aylanish
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-[#3d5afe]">
                Zallar va studiyalar
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-[#3d5afe]">
                Savollar va javoblar
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-slate-900">Hujjatlar</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>
              <Link href="#" className="hover:text-[#3d5afe]">
                Foydalanish qoidalari
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-[#3d5afe]">
                Maxfiylik siyosati
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-[#3d5afe]">
                Jamiyat qoidalari
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-slate-900">Kontaktlar</h3>
          <p className="mt-4 text-sm text-slate-600">
            <a href="tel:+998781138399" className="font-medium hover:text-[#3d5afe]">
              +998 78 113 83 99
            </a>
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Toshkent, Amir Temur shoh ko&apos;chasi
          </p>
          <div className="mt-4 flex gap-3 text-slate-600">
            <Link href="#" aria-label="Instagram" className="hover:text-[#3d5afe]">
              <span className="text-sm font-semibold">IG</span>
            </Link>
            <Link href="#" aria-label="Telegram" className="text-sm hover:text-[#3d5afe]">
              TG
            </Link>
            <Link href="#" aria-label="TikTok" className="text-sm hover:text-[#3d5afe]">
              TT
            </Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-slate-900">Ilovalar</h3>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              href="#"
              className="rounded-xl bg-black px-4 py-2.5 text-center text-xs font-semibold text-white"
            >
              App Store
            </Link>
            <Link
              href="#"
              className="rounded-xl bg-black px-4 py-2.5 text-center text-xs font-semibold text-white"
            >
              Google Play
            </Link>
            <Link
              href="#"
              className="rounded-xl bg-black px-4 py-2.5 text-center text-xs font-semibold text-white"
            >
              AppGallery
            </Link>
          </div>
        </div>
      </div>

      <p className="mx-auto mt-14 max-w-7xl border-t border-slate-100 pt-8 text-center text-xs text-slate-400">
        Copyright © 1Fit, 2026. Barcha huquqlar himoyalangan.
      </p>
    </footer>
  );
}
