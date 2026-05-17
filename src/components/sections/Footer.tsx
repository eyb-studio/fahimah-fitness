import { FahimaLogo } from "@/components/FahimaLogo";
import type { Dictionary, Locale } from "@/lib/dictionaries";
import Link from "next/link";

type Props = { dict: Dictionary; lang: Locale };

export function Footer({ dict, lang }: Props) {
  const gymLinks = [
    { href: `/${lang}/packages`, label: dict.nav.packages },
    { href: `/${lang}/equipment`, label: dict.nav.equipment },
    { href: `/${lang}#coaches`, label: dict.nav.coaches },
    { href: `/${lang}#contact`, label: dict.nav.contact },
  ];

  const shopLinks = [
    { href: `/${lang}/supplements`, label: dict.nav.supplements },
    { href: `/${lang}/diet-food`, label: dict.nav.diet },
  ];

  return (
    <footer className="relative border-t border-bone/10 bg-ink pb-10 pt-20">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Logo + tagline */}
          <div className="md:col-span-4">
            <Link
              href={`/${lang}`}
              className="inline-flex items-center gap-3 text-bone"
              aria-label="Fahima Fitness home"
            >
              <FahimaLogo markOnly className="h-10 w-10" />
              <span className="text-display text-2xl tracking-wider">
                FAHIMA <span className="text-rose">FITNESS</span>
              </span>
            </Link>
            <p className="mt-6 max-w-xs text-bone/50">
              {dict.footer.tagline_small}
            </p>
          </div>

          {/* Gym links */}
          <div className="md:col-span-2">
            <p className="text-mono text-bone/40">{dict.footer.gym_label}</p>
            <ul className="mt-3 space-y-2">
              {gymLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-bone/80 transition-colors hover:text-bone"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop links */}
          <div className="md:col-span-2">
            <p className="text-mono text-bone/40">{dict.footer.shop_label}</p>
            <ul className="mt-3 space-y-2">
              {shopLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-bone/80 transition-colors hover:text-bone"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Address + Phone */}
          <div className="md:col-span-4">
            <p className="text-mono text-bone/40">{dict.footer.hours_label}</p>
            <p className="mt-3 text-bone/80">{dict.footer.hours_value}</p>

            <p className="mt-6 text-mono text-bone/40">
              {dict.footer.phone_label}
            </p>
            <a
              href={`tel:${dict.cta.phone.replace(/\s/g, "")}`}
              className="mt-2 inline-block text-display text-2xl text-bone hover:underline"
            >
              {dict.cta.phone}
            </a>

            <address className="mt-6 not-italic leading-relaxed text-bone/70">
              {dict.footer.address_line_1}
              <br />
              {dict.footer.address_line_2}
            </address>

            <p className="mt-6 text-mono text-bone/40">
              {dict.footer.rating_label}
            </p>
            <p className="mt-2 text-bone/80">{dict.footer.rating_value}</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-bone/10 pt-8 md:flex-row md:items-center">
          <p className="text-mono text-bone/40">{dict.footer.rights}</p>
          <Link
            href={`/${lang === "en" ? "ar" : "en"}`}
            className="text-mono text-bone/40 transition-colors hover:text-bone"
          >
            {lang === "en" ? "العربية" : "English"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
