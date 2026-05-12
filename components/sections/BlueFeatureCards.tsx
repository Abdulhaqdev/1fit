import Image from "next/image";

const cards = [
  {
    title: "Har xil",
    body: "Hatto hamma narsani sinab ko'rganlar uchun ham sport turi topiladi",
    caption: "Yuzlab fitnes-studiyalarga cheksiz kirish imkoniyati",
    gradient: "from-[#4f6fff] to-[#3d5afe]",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
  },
  {
    title: "Bo'lib to'lash",
    body: "Bu fitnes obunasi kabi. Darhol emas, bo'lib-bo'lib to'lasangiz bo'ladi",
    caption: "Yoga, suzish, krossfit — qo'shimcha to'lovlarsiz",
    gradient: "from-[#5b7cff] to-[#4a68ff]",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80",
  },
  {
    title: "Qulaylik",
    body: "Shaharda istagan joyingizda zallar mavjud. Uyingizga yoki ishingizga yaqin",
    caption: "Uyga, ishga yoki siz uchun qulay bo'lgan istalgan joyda mashq qiling",
    gradient: "from-[#6b8aff] to-[#556fff]",
    image:
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80",
  },
];

export function BlueFeatureCards() {
  return (
    <section className="px-4 pb-16 lg:px-6">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {cards.map((c) => (
          <article
            key={c.title}
            className={`flex flex-col overflow-hidden rounded-3xl bg-gradient-to-b ${c.gradient} text-white shadow-lg`}
          >
            <div className="flex flex-1 flex-col p-8 pb-4 text-center">
              <h3 className="text-xl font-bold">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/90">{c.body}</p>
              <p className="mt-4 text-xs text-white/75">{c.caption}</p>
            </div>
            <div className="relative mt-auto h-48 w-full">
              <Image
                src={c.image}
                alt=""
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3d5afe]/80 to-transparent" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
