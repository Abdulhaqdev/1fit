import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Star } from "lucide-react";

const reviews = [
  {
    user: "NADEJDA_",
    meta: "Toshkent, Aprel, 2026",
    tag: "1Fit haqida sharh",
    text: "Ajoyib ilova! Barcha zallarni bir joyda ko'rish juda qulay. Obuna narxlari ham tushunarli.",
    gym: null as null | { name: string; score: string; cat: string; img: string },
  },
  {
    user: "Alexey K.",
    meta: "Toshkent, Mart, 2026",
    tag: "Zal haqida sharh",
    text: "Zal juda toza va jihozlar yangi. 1Fit orqali kirish tez va muammosiz bo'ldi.",
    gym: {
      name: "Power Gym Tashkent",
      score: "9.9",
      cat: "Sportzal",
      img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=120&q=80",
    },
  },
  {
    user: "Dilnoza M.",
    meta: "Toshkent, Fevral, 2026",
    tag: "1Fit haqida sharh",
    text: "Mehmon abonementi bilan boshladim — juda yoqdi. Keyin o'zim sotib oldim.",
    gym: {
      name: "Yoga Studio 17",
      score: "9.7",
      cat: "Yoga",
      img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=120&q=80",
    },
  },
];

export function Reviews() {
  return (
    <section id="sharhlar" className="px-4 py-16 lg:px-6 lg:py-20">
      <div className="mx-auto mb-2 h-2 w-full max-w-7xl rounded-full bg-[#3d5afe]/90 lg:h-2.5" />
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 pt-10 sm:flex-row sm:items-end">
        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Sharhlar</h2>
        <Link
          href="#"
          className="inline-flex w-fit items-center gap-1 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-[#3d5afe] transition hover:border-[#3d5afe]/30 hover:bg-slate-50"
        >
          Barchasini ko&apos;rish
          <ChevronRight className="size-4" />
        </Link>
      </div>

      <div className="mx-auto mt-10 grid max-w-7xl gap-6 md:grid-cols-3">
        {reviews.map((r) => (
          <article
            key={r.user}
            className="flex flex-col rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-100"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex gap-3">
                <div className="relative size-11 shrink-0 overflow-hidden rounded-full bg-slate-200">
                  <Image
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(r.user)}`}
                    alt=""
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div>
                  <p className="font-bold text-slate-900">{r.user}</p>
                  <p className="text-xs text-slate-500">{r.meta}</p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-600">
                {r.tag}
              </span>
            </div>
            <div className="mt-3 flex gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" strokeWidth={0} />
              ))}
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
              {r.text}{" "}
              <Link href="#" className="font-medium text-[#3d5afe] hover:underline">
                Batafsil o&apos;qish
              </Link>
            </p>
            {r.gym ? (
              <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-lg">
                  <Image src={r.gym.img} alt="" fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {r.gym.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {r.gym.score} · {r.gym.cat}
                  </p>
                </div>
                <ChevronRight className="size-5 shrink-0 text-slate-400" />
              </div>
            ) : null}
          </article>
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl items-center justify-between">
        <div className="flex gap-2">
          <span className="size-2.5 rounded-full bg-[#3d5afe]" />
          <span className="size-2.5 rounded-full bg-slate-200" />
          <span className="size-2.5 rounded-full bg-slate-200" />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
            aria-label="Oldingi"
          >
            <ChevronRight className="size-5 rotate-180" />
          </button>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full border-2 border-slate-800 text-slate-800 hover:bg-slate-50"
            aria-label="Keyingi"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
