import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import type { Dictionary, Locale } from "@/lib/dictionaries";

type Props = { dict: Dictionary; lang: Locale };

const TEASER_IMAGES = {
  // Packages — women in studio class
  packages:
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1600&auto=format&fit=crop",
  // Wellness shop — supplements + beauty
  supplements:
    "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1600&auto=format&fit=crop",
  // Nutrition — healthy bowl
  diet:
    "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1600&auto=format&fit=crop",
};

export function ShopTeasers({ dict, lang }: Props) {
  const teasers = [
    {
      href: `/${lang}/packages`,
      eyebrow: dict.packages.eyebrow,
      title: dict.packages.title,
      desc: dict.packages.subtitle,
      image: TEASER_IMAGES.packages,
    },
    {
      href: `/${lang}/supplements`,
      eyebrow: dict.supplements.eyebrow,
      title: dict.supplements.title,
      desc: dict.supplements.subtitle,
      image: TEASER_IMAGES.supplements,
    },
    {
      href: `/${lang}/diet-food`,
      eyebrow: dict.diet.eyebrow,
      title: dict.diet.title,
      desc: dict.diet.subtitle,
      image: TEASER_IMAGES.diet,
    },
  ];

  return (
    <section className="relative bg-coal py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <SectionHeader
          eyebrow={lang === "ar" ? "كل شيء في مكان واحد" : "Everything you need"}
          title={lang === "ar" ? "تدرّبي. تغذّي. تألّقي." : "Train. Fuel. Glow."}
        />

        <div className="mt-16 grid grid-cols-1 gap-px bg-bone/10 md:grid-cols-3">
          {teasers.map((t, i) => (
            <Reveal key={t.href} delay={i * 0.1} fromY={40}>
              <Link
                href={t.href}
                className="group relative flex h-full flex-col overflow-hidden bg-ink"
              >
                <div className="relative aspect-[4/5] overflow-hidden md:aspect-[4/5]">
                  <div
                    className="absolute inset-0 transition-transform duration-1000 ease-[var(--ease-cinema)] group-hover:scale-110"
                    style={{
                      backgroundImage: `url('${t.image}')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      filter: "grayscale(1) contrast(1.1) brightness(0.6)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />

                  <div className="absolute inset-x-6 bottom-6 md:inset-x-8 md:bottom-8">
                    <p className="text-mono text-bone/60">{t.eyebrow}</p>
                    <h3 className="mt-2 text-display text-3xl text-bone md:text-4xl">
                      {t.title}
                    </h3>
                    <p className="mt-3 line-clamp-2 text-bone/65 md:text-base">
                      {t.desc}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-mono text-bone/80 transition-colors group-hover:text-bone">
                      {lang === "ar" ? "اكتشف ←" : "Explore →"}
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
