import Image from "next/image";
import Link from "next/link";

export function ShowcaseTriple() {
  return (
    <section className="px-4 pb-16 lg:px-6">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3 md:gap-5">
        <article className="flex min-h-[420px] flex-col overflow-hidden rounded-[2rem] bg-gradient-to-b from-sky-100/90 to-white p-6 shadow-sm ring-1 ring-slate-100">
          <div className="relative flex-1">
            <div className="absolute left-4 top-6 z-10 w-[78%] rotate-[-6deg] rounded-2xl bg-slate-900/90 p-4 text-white shadow-xl">
              <p className="text-xs text-white/60">Yoga</p>
              <p className="text-sm font-semibold">Ertaga 19:30</p>
              <div className="mt-3 h-24 overflow-hidden rounded-lg">
                <Image
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80"
                  alt=""
                  width={280}
                  height={160}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="absolute bottom-8 right-2 z-0 w-[72%] rotate-[4deg] rounded-2xl bg-slate-800/95 p-4 text-white shadow-lg">
              <p className="text-xs text-white/60">HIIT</p>
              <p className="text-sm font-semibold">Ertaga 19:00</p>
            </div>
          </div>
        </article>

        <article className="flex min-h-[420px] items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-b from-indigo-50 to-white p-8 shadow-sm ring-1 ring-slate-100">
          <div className="grid rotate-[-12deg] grid-cols-2 gap-3 perspective-[800px]">
            {[
              "from-slate-300 to-slate-100",
              "from-amber-200 to-yellow-100",
              "from-slate-800 to-slate-600",
              "from-amber-700 to-amber-900",
            ].map((g, i) => (
              <div
                key={i}
                className={`h-28 w-40 rounded-xl bg-gradient-to-br ${g} shadow-xl ring-1 ring-black/10`}
                style={{ transform: `translateZ(${i * 4}px)` }}
              >
                <div className="flex h-full flex-col justify-between p-2">
                  <span className="text-[10px] opacity-60">1Fit</span>
                  <span className="self-end rounded-full bg-white/20 px-2 py-0.5 text-[10px]">
                    S
                  </span>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="relative flex min-h-[420px] items-end justify-center overflow-hidden rounded-[2rem] bg-gradient-to-b from-violet-50 to-white p-6 shadow-sm ring-1 ring-slate-100">
          <div className="absolute left-6 top-8 flex gap-2">
            <span className="flex size-10 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md">
              ⌂
            </span>
            <span className="flex size-10 items-center justify-center rounded-full bg-violet-500 text-white shadow-md">
              💼
            </span>
            <span className="flex size-10 items-center justify-center rounded-full bg-[#3d5afe] text-white shadow-md">
              →
            </span>
          </div>
          <div className="relative mb-4 w-[220px] rounded-[2rem] border-[8px] border-slate-800 bg-slate-900 shadow-2xl">
            <div className="aspect-[9/18] overflow-hidden rounded-[1.25rem] bg-slate-800">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,#334155_0%,#0f172a_70%)]" />
              {[
                { t: "30%", l: "40%" },
                { t: "55%", l: "25%" },
                { t: "45%", l: "60%" },
              ].map((p, i) => (
                <span
                  key={i}
                  className="absolute size-3 rounded-full bg-[#3d5afe] ring-2 ring-white"
                  style={{ top: p.t, left: p.l }}
                />
              ))}
            </div>
          </div>
        </article>
      </div>

      <div
        id="jamiyat"
        className="mx-auto mt-12 max-w-7xl rounded-[2.5rem] bg-slate-100/80 px-6 py-14 text-center lg:px-16 lg:py-20"
      >
        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          Barcha sport turlarini to&apos;pladik
        </h2>
        <p className="mt-3 text-lg text-slate-500">
          Va har oy biz yangisidan qo&apos;shamiz
        </p>
        <Link
          href="#yuklab-oling"
          className="mt-8 inline-flex rounded-full bg-[#3d5afe] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#2d4bff]"
        >
          Ilovani yuklab olish
        </Link>
      </div>
    </section>
  );
}
