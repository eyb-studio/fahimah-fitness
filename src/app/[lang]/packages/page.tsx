import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { PageHero } from "@/components/PageHero";
import { Packages } from "@/components/sections/Packages";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { whatsappLink } from "@/lib/whatsapp";

export default async function PackagesPage({
  params,
}: PageProps<"/[lang]/packages">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  const whatsapp = whatsappLink(
    dict.cta.phone,
    lang === "ar"
      ? "السلام عليكم فهيمة فيتنس، أرغب بالاشتراك في باقة."
      : "Hi Fahima Fitness — I'd like to subscribe to a package.",
  );

  return (
    <main>
      <PageHero
        eyebrow={dict.packages.eyebrow}
        title={dict.packages.title}
        subtitle={dict.packages.subtitle}
        image="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2400&auto=format&fit=crop"
      />
      <Packages dict={dict} whatsappHref={whatsapp} />
      <FinalCTA dict={dict} />
    </main>
  );
}
