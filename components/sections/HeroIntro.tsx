const icons = ["🥊", "💧", "🌸", "🏊", "🎵", "🧘", "⚡"];

export function HeroIntro() {
  return (
    <section className="px-4 py-14 text-center lg:px-6 lg:py-20">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
          Hayotingizga sport qo&apos;shishning yangi usuli
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-500">
          Biz ilovamizda bir necha o&apos;nlab mashg&apos;ulotlarni
          to&apos;plaganmiz. Yogadan boshlab krossfitgacha hammasi mavjud
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {icons.map((emoji) => (
            <span
              key={emoji}
              className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 text-2xl shadow-sm ring-1 ring-slate-200/80 sm:size-16 sm:text-3xl"
            >
              {emoji}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
