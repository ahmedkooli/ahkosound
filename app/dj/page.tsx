import type { Metadata } from "next";
import { DjPage } from "@/components/pages/DjPage";
import { dict } from "@/content/i18n";

export const metadata: Metadata = {
  title: "DJ",
  description: dict.en.dj.metaDescription,
  alternates: { languages: { fr: "/fr/dj", en: "/dj" } },
};

export default function Page() {
  return <DjPage lang="en" />;
}
