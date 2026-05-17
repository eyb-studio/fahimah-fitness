import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/dictionaries";

type Props = { dict: Dictionary; whatsappHref: string };

export function Packages({ dict, whatsappHref }: Props) {
  return (
    <section id="packages" className="relative bg-coal py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <SectionHeader
          eyebrow={dict.packages.eyebrow}
          title={dict.packages.title}
          subtitle={dict.packages.subtitle}
        />

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dict.packages.plans.map((plan, i) => (
            <Reveal key={i} delay={(i % 3) * 0.1} fromY={40}>
              <div
                className={cn(
                  "group relative flex h-full flex-col border p-8 transition-all md:p-10",
                  plan.highlight
                    ? "border-rose bg-rose text-bone"
                    : "border-bone/15 bg-ink hover:border-rose/40",
                )}
              >
                {plan.highlight && (
                  <div className="absolute -top-px left-0 right-0 mx-auto w-fit -translate-y-1/2 border border-rose bg-coal px-4 py-1">
                    <span className="text-mono text-rose">★ Best Value</span>
                  </div>
                )}

                <p
                  className={cn(
                    "text-mono",
                    plan.highlight ? "text-bone/80" : "text-bone/50",
                  )}
                >
                  {plan.name}
                </p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span
                    className={cn(
                      "text-display text-6xl md:text-7xl",
                      plan.highlight ? "text-bone" : "text-bone",
                    )}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={cn(
                      "text-mono",
                      plan.highlight ? "text-bone/70" : "text-bone/40",
                    )}
                  >
                    {dict.packages.currency}
                  </span>
                </div>
                <p
                  className={cn(
                    "mt-1 text-sm",
                    plan.highlight ? "text-bone/80" : "text-bone/50",
                  )}
                >
                  {plan.period}
                </p>

                <ul className="mt-8 flex flex-1 flex-col gap-3">
                  {plan.perks.map((perk, j) => (
                    <li
                      key={j}
                      className={cn(
                        "flex items-start gap-3 text-sm",
                        plan.highlight ? "text-bone/90" : "text-bone/70",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-2 inline-block h-px w-3 flex-shrink-0",
                          plan.highlight ? "bg-bone/80" : "bg-rose/60",
                        )}
                      />
                      {perk}
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "mt-10 inline-flex items-center justify-center border px-6 py-3 text-mono transition-all",
                    plan.highlight
                      ? "border-bone bg-bone text-rose hover:bg-transparent hover:text-bone"
                      : "border-rose/50 text-bone hover:border-rose hover:bg-rose hover:text-bone",
                  )}
                >
                  {dict.packages.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Personal training add-on */}
        <Reveal delay={0.1} fromY={40} className="mt-12">
          <div className="flex flex-col items-start justify-between gap-6 border border-bone/20 bg-ink p-8 md:flex-row md:items-center md:p-10">
            <div>
              <p className="text-mono text-bone/40">
                {dict.packages.addon.label}
              </p>
              <h3 className="mt-2 text-display text-3xl text-bone md:text-4xl">
                {dict.packages.addon.name}
              </h3>
              <p className="mt-3 max-w-md text-bone/65">
                {dict.packages.addon.desc}
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 md:items-end">
              <div className="flex items-baseline gap-2">
                <span className="text-display text-5xl text-bone md:text-6xl">
                  {dict.packages.addon.price}
                </span>
                <span className="text-mono text-bone/40">
                  {dict.packages.currency}
                </span>
              </div>
              <span className="text-mono text-bone/50">
                {dict.packages.addon.period}
              </span>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-rose bg-rose px-6 py-3 text-mono text-bone transition-all hover:bg-transparent hover:text-rose"
              >
                {dict.packages.cta}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
