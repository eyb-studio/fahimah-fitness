import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { PageHero } from "@/components/PageHero";
import { SupplementsShop } from "@/components/sections/SupplementsShop";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { whatsappLink } from "@/lib/whatsapp";

export default async function SupplementsPage({
  params,
}: PageProps<"/[lang]/supplements">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  // Pre-built base — the shop adds the product name as a suffix.
  const whatsappBase = whatsappLink(
    dict.cta.phone,
    lang === "ar"
      ? "السلام عليكم فهيمة فيتنس، أرغب بطلب منتج"
      : "Hi Fahima Fitness — I'd like to order this product",
  );

  return (
    <main>
      <PageHero
        eyebrow={dict.supplements.eyebrow}
        title={dict.supplements.title}
        subtitle={dict.supplements.subtitle}
        image="https://images.unsplash.com/photo-1693996046865-19217d179161?q=80&w=2400&auto=format&fit=crop"
      />
      <SupplementsShop dict={dict} whatsappBase={whatsappBase} />
      <FinalCTA dict={dict} />
    </main>
  );
}
