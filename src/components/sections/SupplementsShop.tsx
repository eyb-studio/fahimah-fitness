"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/dictionaries";

type Props = { dict: Dictionary; whatsappBase: string };

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`;

export function SupplementsShop({ dict, whatsappBase }: Props) {
  const { categories, products, in_stock, size_label, buy_cta, currency } =
    dict.supplements;
  const [active, setActive] = useState(categories[0]);

  const filtered = useMemo(() => {
    if (active === categories[0]) return products;
    return products.filter((p) => p.category === active);
  }, [active, categories, products]);

  return (
    <section className="relative bg-coal py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        {/* Category filter */}
        <Reveal delay={0} fromY={20}>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                className={cn(
                  "border px-4 py-2 text-mono transition-all",
                  active === c
                    ? "border-rose bg-rose text-bone"
                    : "border-bone/20 text-bone/70 hover:border-rose/60 hover:text-bone",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p, i) => {
            const buyHref = `${whatsappBase}${encodeURIComponent(
              ` — ${p.brand} ${p.name} (${p.size})`,
            )}`;
            return (
              <Reveal key={`${active}-${p.name}`} delay={(i % 4) * 0.06} fromY={30}>
                <article className="group flex h-full flex-col border border-bone/15 bg-ink transition-all hover:border-bone/40">
                  <div className="relative aspect-square overflow-hidden bg-coal">
                    <div
                      className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-cinema)] group-hover:scale-105"
                      style={{
                        backgroundImage: `url('${unsplash(p.image)}')`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        filter: "grayscale(1) contrast(1.05) brightness(0.95)",
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                    <div className="absolute left-4 top-4 border border-rose/70 bg-ink/40 px-2.5 py-1 backdrop-blur-sm">
                      <span className="text-mono text-rose">{p.tag}</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <p className="text-mono text-bone/40">{p.brand}</p>
                    <h3 className="mt-1.5 text-display text-xl text-bone md:text-2xl">
                      {p.name}
                    </h3>

                    <p className="mt-3 text-sm text-bone/55">
                      <span className="text-bone/40">{size_label}: </span>
                      {p.size}
                    </p>

                    <div className="mt-auto flex items-end justify-between pt-6">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-display text-3xl text-bone">
                          {p.price}
                        </span>
                        <span className="text-mono text-bone/40">{currency}</span>
                      </div>
                      <span className="text-mono text-bone/40">{in_stock}</span>
                    </div>

                    <a
                      href={buyHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center justify-center border border-bone/40 px-4 py-2.5 text-mono text-bone transition-all hover:border-bone hover:bg-bone hover:text-ink"
                    >
                      {buy_cta}
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
