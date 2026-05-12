import Image from "next/image";
import Link from "next/link";

const swimmer =
  "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=80";
const stretch =
  "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80";
const lift =
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&q=80";

export function HeroSubscription() {
  return (
    <section className="px-4 pb-6 pt-2 lg:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#3b82f6] via-[#5b6bff] to-[#7c3aed] px-6 py-10 shadow-xl sm:px-10 sm:py-14 lg:rounded-[2.5rem] lg:px-14 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-6">
          <div className="relative z-10 max-w-xl">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-[3.25rem]">
              Barcha sport turlari uchun abonement
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
              Yoga, suzish, fitnes, raqs va boshqa o&apos;nlab mashg&apos;ulotlar
              bitta ilovada
            </p>
            <Link
              href="#yuklab-oling"
              className="mt-8 inline-flex rounded-full bg-white px-8 py-3 text-sm font-semibold text-black transition hover:bg-slate-100"
            >
              Yuklab olish
            </Link>
            <div className="mt-10 flex items-center gap-2 text-sm font-medium text-white/95">
              <span className="text-amber-300" aria-hidden>
                ★
              </span>
              <span className="text-amber-300" aria-hidden>
                ★
              </span>
              <span>Forbes Top-30 mobil ilovalari</span>
            </div>
          </div>

          <div className="relative mx-auto h-[min(420px,70vw)] w-full max-w-md lg:mx-0 lg:h-[440px] lg:max-w-none">
            <div
              className="absolute left-1/2 top-1/2 z-[1] w-[min(220px,55vw)] -translate-x-[42%] -translate-y-1/2"
              style={{ filter: "drop-shadow(0 25px 50px rgb(0 0 0 / 0.25))" }}
            >
              <div className="relative aspect-[9/19] rounded-[2rem] border-[10px] border-slate-900 bg-slate-900 shadow-2xl">
                <div className="absolute inset-x-3 top-2 h-5 rounded-full bg-slate-900" />
                <div className="relative h-full overflow-hidden rounded-[1.35rem] bg-slate-800">
                  <Image
                    src={swimmer}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 55vw, 280px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <p className="text-xs text-white/70">Today</p>
                    <p className="text-lg font-semibold">Suzish</p>
                    <p className="text-sm text-white/80">12:00 · 60 min</p>
                    <div className="mt-3 flex gap-2 overflow-hidden pb-1">
                      {["19:00", "20:00", "21:00", "22:00"].map((t) => (
                        <span
                          key={t}
                          className="shrink-0 rounded-lg bg-white/10 px-3 py-1 text-xs"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-2 h-1 rounded-full bg-white/20">
                      <div className="h-full w-2/5 rounded-full bg-[#3d5afe]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute left-0 top-[8%] z-0 w-[38%] max-w-[160px] rotate-[-8deg]">
              <div className="rounded-[2rem] bg-emerald-400/90 p-2 [clip-path:polygon(8%_0,92%_0,100%_12%,100%_88%,92%_100%,8%_100%,0_88%,0_12%)]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={stretch}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
              </div>
            </div>

            <div className="absolute right-0 bottom-[5%] z-0 w-[40%] max-w-[170px] rotate-[6deg]">
              <div className="rounded-[2rem] bg-pink-400/90 p-2 [clip-path:polygon(0_10%,10%_0,90%_0,100%_10%,100%_90%,90%_100%,10%_100%,0_90%)]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={lift}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="170px"
                  />
                </div>
              </div>
            </div>

            <div className="absolute right-[8%] top-[12%] z-20 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-amber-500 text-lg font-bold text-amber-950 shadow-lg">
              ★
            </div>
            <div className="absolute left-[5%] bottom-[18%] z-20 rounded-xl bg-gradient-to-br from-emerald-400 to-lime-300 px-3 py-2 text-lg font-black text-emerald-950 shadow-lg">
              90
            </div>
            <div className="absolute right-[2%] top-[40%] z-20 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 px-2 py-1.5 text-sm font-black text-white shadow-lg">
              365
            </div>
            <div className="absolute left-[28%] top-[2%] z-20 flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-slate-200 to-slate-400 text-sm font-bold text-slate-700 shadow-md ring-2 ring-white/50">
              3
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
