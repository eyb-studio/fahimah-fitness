import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/dictionaries";

type Props = { dict: Dictionary; whatsappHref: string };

export function DietPlans({ dict, whatsappHref }: Props) {
  return (
    <section className="relative bg-coal py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="flex flex-wrap gap-3">
          {dict.diet.tags.map((tag, i) => (
            <Reveal key={i} delay={i * 0.08} fromY={10}>
              <span className="frame-thin inline-block px-4 py-2 text-mono text-bone/80">
                {tag}
              </span>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {dict.diet.plans.map((plan, i) => (
            <Reveal key={i} delay={i * 0.08} fromY={30}>
              <div
                className={cn(
                  "relative flex h-full flex-col border p-8 transition-all",
                  plan.popular
                    ? "border-rose bg-rose text-bone"
                    : "border-bone/15 bg-ink hover:border-rose/40",
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-px left-0 right-0 mx-auto w-fit -translate-y-1/2 border border-rose bg-coal px-4 py-1">
                    <span className="text-mono text-rose">★ Most Popular</span>
                  </div>
                )}

                <div className="flex items-baseline gap-3">
                  <span
                    className={cn(
                      "text-display text-6xl",
                      plan.popular ? "text-bone" : "text-bone",
                    )}
                  >
                    {plan.meals}
                  </span>
                  <span
                    className={cn(
                      "text-mono",
                      plan.popular ? "text-bone/80" : "text-bone/50",
                    )}
                  >
                    {plan.label}
                  </span>
                </div>

                <div className="mt-8 flex items-baseline gap-2">
                  <span
                    className={cn(
                      "text-display text-4xl",
                      plan.popular ? "text-bone" : "text-bone",
                    )}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={cn(
                      "text-mono",
                      plan.popular ? "text-bone/80" : "text-bone/40",
                    )}
                  >
                    {plan.currency} / mo
                  </span>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "mt-10 inline-flex items-center justify-center border px-6 py-3 text-mono transition-all",
                    plan.popular
                      ? "border-bone bg-bone text-rose hover:bg-transparent hover:text-bone"
                      : "border-rose/50 text-bone hover:border-rose hover:bg-rose hover:text-bone",
                  )}
                >
                  {dict.diet.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-mono text-bone/40">{dict.diet.footnote}</p>
      </div>
    </section>
  );
}
