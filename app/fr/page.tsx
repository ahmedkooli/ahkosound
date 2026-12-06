import type { Metadata } from "next";
import { ArtistPage } from "@/components/pages/ArtistPage";
import { dict } from "@/content/i18n";

export const metadata: Metadata = {
  title: "Musique",
  description: dict.fr.about,
};

export default function Page() {
  return <ArtistPage lang="fr" />;
}
