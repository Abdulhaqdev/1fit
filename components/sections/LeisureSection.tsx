import Image from "next/image";

const horse =
  "https://images.unsplash.com/photo-1553284965-83fde4cbb8ca?w=500&q=80";
const tennis =
  "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=400&q=80";
const band =
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80";

export function LeisureSection() {
  return (
    <section className="px-4 py-16 lg:px-6 lg:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
          Bo&apos;sh vaqtingizni qiziqarli o&apos;tkazing
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
          Otga mining. Kamondan oting. Do&apos;stlaringiz bilan tennis
          o&apos;ynang. Toqqa chiqish mashg&apos;ulotida qatnashing
        </p>
      </div>

      <div className="relative mx-auto mt-14 flex max-w-3xl justify-center">
        <div className="relative h-[340px] w-full max-w-[640px] sm:h-[400px]">
          <div className="absolute left-0 top-[20%] z-10 w-[32%] max-w-[180px] -rotate-6">
            <div className="rounded-[2rem] bg-sky-400 p-1 [clip-path:polygon(0_8%,8%_0,92%_0,100%_8%,100%_92%,92%_100%,8%_100%,0_92%)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.6rem]">
                <Image src={tennis} alt="" fill className="object-cover" sizes="180px" />
              </div>
            </div>
          </div>

          <div className="absolute left-1/2 top-0 z-20 w-[42%] max-w-[220px] -translate-x-1/2">
            <div className="rounded-[2rem] bg-pink-400 p-1 [clip-path:polygon(5%_0,95%_0,100%_15%,100%_100%,0_100%,0_15%)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                <Image src={horse} alt="" fill className="object-cover" sizes="220px" />
              </div>
            </div>
          </div>

          <div className="absolute right-0 top-[22%] z-10 w-[32%] max-w-[180px] rotate-6">
            <div className="rounded-[2rem] bg-violet-500 p-1 [clip-path:polygon(8%_0,100%_0,100%_92%,92%_100%,8%_100%,0_92%,0_8%)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.6rem]">
                <Image src={band} alt="" fill className="object-cover" sizes="180px" />
              </div>
            </div>
          </div>

          <div className="absolute right-[8%] top-[5%] z-30 rounded-xl bg-[#3d5afe] px-2.5 py-1.5 text-xs font-bold text-white shadow-lg">
            1F
          </div>
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-xl text-center text-sm text-slate-500">
        Faol dam olish — tennis, toqqa chiqish, kamondan otish
      </p>
    </section>
  );
}
