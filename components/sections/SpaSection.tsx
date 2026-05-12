import Image from "next/image";

export function SpaSection() {
  return (
    <section className="bg-slate-50 px-4 py-16 lg:px-6 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Hammomda yaxshi dam oling
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            Bu sport bilan shug&apos;ullanishingizga yaxshi bonus.
            Mushaklaringizni bo&apos;shashtirasiz va hammomda dam oling
          </p>
          <p className="mt-4 text-sm text-slate-400">
            Tiklanish va SPA — hammom va sauna
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-100 to-sky-100 shadow-inner">
          <Image
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80"
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
