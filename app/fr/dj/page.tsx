import type { Metadata } from "next";
import { DjPage } from "@/components/pages/DjPage";
import { dict } from "@/content/i18n";

export const metadata: Metadata = {
  title: "DJ",
  description: dict.fr.dj.metaDescription,
  openGraph: {
    title: "Ahko — DJ · Paris",
    description: dict.fr.dj.metaDescription,
    images: ["/dj/portrait.jpg"],
    locale: "fr_FR",
  },
  alternates: { languages: { fr: "/fr/dj", en: "/dj" } },
};

export default function Page() {
  return <DjPage lang="fr" />;
}
