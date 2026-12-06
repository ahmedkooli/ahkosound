/**
 * SITE TEXT IN ENGLISH AND FRENCH.
 *
 * English lives at `/` and `/dj`, French at `/fr` and `/fr/dj`.
 * Every string shown on the site comes from here, so both languages stay in sync.
 */

export type Lang = "en" | "fr";

export const langs: Lang[] = ["en", "fr"];

export function langFromPath(pathname: string | null): Lang {
  return pathname === "/fr" || pathname?.startsWith("/fr/") ? "fr" : "en";
}

/** Path of the same page in the other language. */
export function switchLangPath(pathname: string | null, to: Lang): string {
  const base = (pathname ?? "/").replace(/^\/fr(?=\/|$)/, "") || "/";
  if (to === "en") return base;
  return base === "/" ? "/fr" : `/fr${base}`;
}

/** Prefix an English path with the language. */
export function localPath(lang: Lang, path: string): string {
  if (lang === "en") return path;
  return path === "/" ? "/fr" : `/fr${path}`;
}

export const dict = {
  en: {
    nav: { music: "Music", dj: "DJ", book: "Book me" },
    about:
      "Synth-led electronic — disco grooves, funk basslines, late-night textures. Built for rooms that stay open late.",
    music: {
      sections: { intro: "Intro", releases: "Releases" },
      releases: "Releases",
    },
    dj: {
      metaDescription:
        "Ahko — Paris-based DJ and producer. House, UKG, disco and electro sets built for the dancefloor.",
      eyebrow: "DJ · Paris",
      genres: "House · UKG · Disco · Electro",
      bio: [
        "As much a producer as a DJ, Ahko builds his sets as journeys through electronic music: house, disco, UKG, electro… Labels matter less than the groove and the urge to dance.",
        "His sets move freely between styles with one guiding line: keep the dancefloor moving from the first track to the last.",
      ],
      listen: "Listen",
      sections: {
        intro: "Intro",
        sets: "Sets",
        videos: "Videos",
        photos: "Photos",
        producer: "Producer",
        booking: "Booking",
        song: "On repeat",
      },
      setsEyebrow: "Recorded",
      setsTitle: "Sets",
      open: "Open",
      videosEyebrow: "Live",
      videosTitle: "Behind the decks",
      photosEyebrow: "Gallery",
      photosTitle: "Photos",
      producerEyebrow: "Also",
      producerTitle: "Producer",
      producerText:
        "Ahko has been producing electronic music for years: Cycle, a modern French house album built from micro-samples and funky basslines, then Soft Mechanica, a more synth-driven and experimental EP. That studio work shapes his selection: tracks with groove, texture and a story.",
      producerLink: "Hear the releases",
      bookingEyebrow: "Bookings",
      bookingTitle: "Book a set",
      bookingText:
        "Based in Paris. Available for bars, clubs, warm-ups, afterworks and private events. Open sets, warm-ups and short slots are all welcome.",
      dm: "DM on Instagram",
      email: "Send an email",
      songEyebrow: "On repeat",
      songTitle: "Song of the moment",
    },
    dialog: {
      eyebrow: "Bookings",
      title: "Book a set",
      text: "Available for DJ gigs in Paris — bars, clubs, warm-ups, private events. Reach out with dates, venue, and a quick vibe check.",
      dm: "DM on Instagram",
      email: "Send me an email",
      emailSubject: "Booking request — Ahko",
      close: "Close",
    },
    footer: { motto: "Music from the past to the future" },
  },
  fr: {
    nav: { music: "Musique", dj: "DJ", book: "Booker" },
    about:
      "Électro à base de synthés — grooves disco, basses funk, textures de fin de nuit. Pensé pour les soirées qui finissent tard.",
    music: {
      sections: { intro: "Intro", releases: "Sorties" },
      releases: "Sorties",
    },
    dj: {
      metaDescription:
        "Ahko — DJ et producteur basé à Paris. Des sets house, UKG, disco et electro pensés pour le dancefloor.",
      eyebrow: "DJ · Paris",
      genres: "House · UKG · Disco · Electro",
      bio: [
        "DJ autant que producteur, Ahko conçoit ses sets comme des voyages à travers les esthétiques électroniques : house, disco, UKG, electro… Peu importe l'étiquette, ce qui compte, c'est le groove et l'envie de faire danser.",
        "Ses sets naviguent librement entre les styles, avec une même ligne directrice : faire vibrer le dancefloor du début à la fin.",
      ],
      listen: "Écouter",
      sections: {
        intro: "Intro",
        sets: "Sets",
        videos: "Vidéos",
        photos: "Photos",
        producer: "Producteur",
        booking: "Booking",
        song: "En boucle",
      },
      setsEyebrow: "Enregistrés",
      setsTitle: "Sets",
      open: "Ouvrir",
      videosEyebrow: "Live",
      videosTitle: "Derrière les platines",
      photosEyebrow: "Galerie",
      photosTitle: "Photos",
      producerEyebrow: "Aussi",
      producerTitle: "Producteur",
      producerText:
        "Ahko produit de la musique électronique depuis des années : Cycle, un album de french house moderne construit à partir de micro-samples et de basses funky, puis Soft Mechanica, un EP plus électronique et expérimental, porté par les synthés. Ce travail de studio nourrit sa sélection : des morceaux qui groovent, avec de la texture et une histoire.",
      producerLink: "Écouter les sorties",
      bookingEyebrow: "Booking",
      bookingTitle: "Booker un set",
      bookingText:
        "Basé à Paris. Disponible pour bars, clubs, warm-up, afterworks et soirées privées. Open decks, warm-up et créneaux courts bienvenus.",
      dm: "Écrire sur Instagram",
      email: "Envoyer un mail",
      songEyebrow: "En boucle",
      songTitle: "Le son du moment",
    },
    dialog: {
      eyebrow: "Booking",
      title: "Booker un set",
      text: "Disponible pour jouer à Paris : bars, clubs, warm-up, soirées privées. Écris-moi avec la date, le lieu et l'ambiance recherchée.",
      dm: "Écrire sur Instagram",
      email: "M'envoyer un mail",
      emailSubject: "Demande de booking — Ahko",
      close: "Fermer",
    },
    footer: { motto: "Music from the past to the future" },
  },
} as const;

export type Dict = (typeof dict)[Lang];
