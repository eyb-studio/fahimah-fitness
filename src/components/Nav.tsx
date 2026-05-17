"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FahimaLogo } from "./FahimaLogo";
import { cn } from "@/lib/cn";
import type { Dictionary, Locale } from "@/lib/dictionaries";

type Props = {
  lang: Locale;
  dict: Dictionary;
};

export function Nav({ lang, dict }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "";
  const otherLocale: Locale = lang === "en" ? "ar" : "en";

  useEffect(() => {
    const onScroll = () => {
      const y =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setScrolled(y > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock body when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: `/${lang}/packages`, label: dict.nav.packages },
    { href: `/${lang}/supplements`, label: dict.nav.supplements },
    { href: `/${lang}/diet-food`, label: dict.nav.diet },
    { href: `/${lang}/equipment`, label: dict.nav.equipment },
    { href: `/${lang}#coaches`, label: dict.nav.coaches },
    { href: `/${lang}#contact`, label: dict.nav.contact },
  ];

  const otherLocaleHref = pathname
    ? pathname.replace(/^\/(en|ar)/, `/${otherLocale}`)
    : `/${otherLocale}`;

  return (
    <>
      <header
        className={cn(
          "reveal-fade fixed inset-x-0 top-0 z-40 transition-all duration-500",
          scrolled || open
            ? "border-b border-bone/10 bg-ink/80 backdrop-blur-xl"
            : "bg-transparent",
        )}
        style={{ ["--reveal-delay" as string]: "0.1s" }}
      >
        <div className="w-full px-6 py-4 md:px-12">
          <nav className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-6">
            <Link
              href={`/${lang}`}
              className="flex items-center gap-2.5 text-bone"
              aria-label="Fahima Fitness home"
              onClick={() => setOpen(false)}
            >
              <FahimaLogo markOnly className="h-7 w-7" />
              <span className="text-display text-xl leading-none tracking-[0.18em]">
                FAHIMA
              </span>
            </Link>

            <ul className="hidden items-center gap-8 lg:flex">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-mono text-bone/70 transition-colors hover:text-bone"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <Link
                href={otherLocaleHref}
                className="text-mono text-bone/60 transition-colors hover:text-bone"
                aria-label={`Switch language to ${otherLocale.toUpperCase()}`}
              >
                {lang === "en" ? "ع" : "EN"}
              </Link>
              <Link
                href={`/${lang}/packages`}
                className="hidden border border-rose/60 px-5 py-2.5 text-mono text-bone transition-all hover:border-rose hover:bg-rose hover:text-bone sm:inline-block"
              >
                {dict.nav.join}
              </Link>

              {/* Mobile menu button */}
              <button
                type="button"
                aria-label="Toggle menu"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="flex h-10 w-10 items-center justify-center text-bone lg:hidden"
              >
                <span className="relative block h-3 w-5">
                  <span
                    className={cn(
                      "absolute inset-x-0 top-0 h-px bg-current transition-transform",
                      open && "translate-y-[6px] rotate-45",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-px bg-current transition-transform",
                      open && "-translate-y-[6px] -rotate-45",
                    )}
                  />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile menu drawer */}
      <div
        className={cn(
          "fixed inset-0 z-30 bg-ink transition-opacity duration-500 lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col items-start justify-center gap-1 px-8 pt-20">
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-display text-5xl text-bone/90 transition-colors hover:text-bone"
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-10 flex items-center gap-4">
            <a
              href={`tel:${dict.cta.phone.replace(/\s/g, "")}`}
              className="border border-bone bg-bone px-6 py-3 text-mono text-ink"
            >
              {dict.cta.call} · {dict.cta.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
