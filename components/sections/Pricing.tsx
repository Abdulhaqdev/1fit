import Link from "next/link";
import { Building2, User } from "lucide-react";

type Plan = {
  days: string;
  label: string;
  price: string;
  oldPrice: string;
  gradient: string;
  popular?: boolean;
  guests: string;
  gyms: string;
};

const plans: Plan[] = [
  {
    days: "90",
    label: "3 oylik",
    price: "1 530 000 so'm oyiga",
    oldPrice: "1 800 000",
    gradient: "from-emerald-400 to-teal-500",
    guests: "2 bepul mehmon abonementlari",
    gyms: "537+ zal",
  },
  {
    days: "180",
    label: "6 oylik",
    price: "1 410 000 so'm oyiga",
    oldPrice: "1 650 000",
    gradient: "from-fuchsia-400 to-purple-600",
    guests: "4 bepul mehmon abonementlari",
    gyms: "537+ zal",
  },
  {
    days: "365",
    label: "12 oylik",
    price: "1 290 000 so'm oyiga",
    oldPrice: "1 500 000",
    gradient: "from-blue-500 to-indigo-600",
    popular: true,
    guests: "6 bepul mehmon abonementlari",
    gyms: "537+ zal",
  },
  {
    days: "730",
    label: "24 oylik",
    price: "1 170 000 so'm oyiga",
    oldPrice: "1 350 000",
    gradient: "from-orange-400 to-rose-500",
    guests: "8 bepul mehmon abonementlari",
    gyms: "537+ zal",
  },
];

export function Pricing() {
  return (
    <section id="narxlar" className="bg-[#3d5afe] px-4 py-16 lg:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl text-center text-white">
        <h2 className="text-3xl font-bold sm:text-4xl">
          O&apos;zingizning abonementingizni tanlang
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/85">
          Har bir abonementda do&apos;stlaringiz uchun mehmon abonementi va
          muzlatish kunlari mavjud
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <article
            key={p.label}
            className={`relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-xl ${p.popular ? "pt-5" : ""}`}
          >
            {p.popular ? (
              <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-400 px-4 py-1 text-xs font-bold text-slate-900">
                Eng mashhur
              </div>
            ) : null}
            <div
              className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${p.gradient}`}
            >
              <span className="text-6xl font-black tracking-tighter text-white drop-shadow-lg">
                {p.days}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-bold text-slate-900">{p.label}</h3>
              <p className="mt-2 text-xl font-bold text-slate-900">{p.price}</p>
              <p className="text-sm text-slate-400 line-through">{p.oldPrice}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <User className="size-4 shrink-0 text-[#3d5afe]" />
                  {p.guests}
                </li>
                <li className="flex items-center gap-2">
                  <Building2 className="size-4 shrink-0 text-[#3d5afe]" />
                  {p.gyms}
                </li>
              </ul>
              <Link
                href="#yuklab-oling"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full border-2 border-slate-900 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-900 hover:text-white"
              >
                Ilovani yuklab olish
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
