import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    title: "Ilovani yuklab oling",
    body: "Abonement sotib oling yoki do'stingizdan bepul mehmon abonementini oling",
    cta: "Ilovani yuklab oling",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80",
    tint: "from-violet-600/20 to-indigo-600/30",
  },
  {
    title: "Qaerga borishni tanlang",
    body: "Uyingiz yoki ish joyingizga yaqin zalni toping",
    cta: "Qaerga borishni tanlang",
    image:
      "https://images.unsplash.com/photo-1551650975-87de944944cd?w=500&q=80",
    tint: "from-slate-800/40 to-slate-900/50",
  },
  {
    title: "Mashg'ulotga keling",
    body: "Sport zaliga kiraverishda QR kodini skanerlang va mashq qiling",
    cta: "Mashg'ulotga keling",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80",
    tint: "from-emerald-500/20 to-teal-600/30",
  },
];

export function HowItWorks() {
  return (
    <section id="faq" className="bg-slate-50 px-4 py-16 lg:px-6 lg:py-24">
      <h2 className="mx-auto max-w-3xl text-center text-3xl font-bold text-slate-900 sm:text-4xl">
        Birinchi 1Fit mashg&apos;ulotiga qanday qatnashish mumkin?
      </h2>
      <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-3">
        {steps.map((s) => (
          <article
            key={s.title}
            className="flex flex-col overflow-hidden rounded-[2rem] bg-white p-8 pb-0 shadow-sm ring-1 ring-slate-100"
          >
            <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.body}</p>
            <Link
              href="#yuklab-oling"
              className="mt-4 text-sm font-semibold text-[#3d5afe] hover:underline"
            >
              {s.cta}
            </Link>
            <div className="relative mt-8 h-64 w-full">
              <div
                className={`absolute inset-x-4 bottom-0 top-8 rounded-t-[2rem] bg-gradient-to-b ${s.tint} ring-1 ring-slate-200/80`}
              />
              <div className="absolute inset-x-8 bottom-0 mx-auto w-[200px]">
                <div className="relative aspect-[9/17] overflow-hidden rounded-[1.75rem] border-[6px] border-slate-800 bg-slate-900 shadow-xl">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    className="object-cover object-top"
                    sizes="200px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
