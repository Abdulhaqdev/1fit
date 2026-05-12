import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Category = {
  title: string;
  count: string;
  gradient: string;
  image: string;
  arrow?: boolean;
};

const categories: Category[] = [
  {
    title: "Sportzal",
    count: "168 zal",
    gradient: "from-violet-600 via-purple-600 to-purple-800",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa326afe?w=600&q=80",
  },
  {
    title: "Suv mashg'ulotlari",
    count: "24 zal",
    gradient: "from-sky-400 to-cyan-300",
    image:
      "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=80",
  },
  {
    title: "Stretching va Pilates",
    count: "89 zal",
    gradient: "from-fuchsia-500 via-violet-500 to-sky-400",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80",
  },
  {
    title: "Yoga",
    count: "112 zal",
    gradient: "from-pink-400 to-rose-200",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
  },
  {
    title: "Intensiv darslar",
    count: "76 zal",
    gradient: "from-orange-500 to-red-500",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80",
    arrow: true,
  },
  {
    title: "Jang san'ati",
    count: "31 zal",
    gradient: "from-stone-600 to-lime-900/80",
    image:
      "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&q=80",
  },
];

export function SportsGrid() {
  return (
    <section id="zallar" className="bg-slate-50 px-4 py-6 lg:px-6 lg:py-10">
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <article
            key={cat.title}
            className={`group relative flex min-h-[280px] overflow-hidden rounded-3xl bg-gradient-to-br ${cat.gradient} shadow-md`}
          >
            <div className="relative z-10 flex flex-col p-6 pb-32 text-white">
              <h3 className="text-2xl font-bold drop-shadow-sm">{cat.title}</h3>
              <p className="mt-1 text-sm font-medium text-white/90">
                {cat.count}
              </p>
            </div>
            <div className="absolute bottom-0 right-0 h-[85%] w-[70%] max-w-[280px] relative">
              <Image
                src={cat.image}
                alt=""
                fill
                className="object-contain object-bottom"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            {cat.arrow ? (
              <Link
                href="#"
                className="absolute bottom-4 left-4 z-20 flex size-11 items-center justify-center rounded-full bg-white text-[#3d5afe] shadow-lg transition hover:scale-105"
                aria-label="Keyingi"
              >
                <ChevronRight className="size-6" strokeWidth={2.5} />
              </Link>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
