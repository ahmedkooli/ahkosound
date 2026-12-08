import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionTracker } from "@/components/SectionTracker";
import { SoundCloudEmbed } from "@/components/SoundCloudEmbed";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { BookButton } from "@/components/BookButton";
import { LoopVideo } from "@/components/LoopVideo";
import {
  djPhotos,
  djPortrait,
  djVideos,
  releases,
  sets,
  site,
  songOfTheMoment,
} from "@/content";
import { dict, localPath, type Lang } from "@/content/i18n";

const outlineLink =
  "inline-flex items-center gap-2 rounded-full border border-line px-5 py-2 text-xs font-medium uppercase tracking-widest2 text-fg transition-colors hover:border-accent hover:text-accent";

export function DjPage({ lang }: { lang: Lang }) {
  const t = dict[lang].dj;
  const producerReleases = releases.filter((r) => r.kind !== "single");

  const sections = [
    { id: "intro", label: t.sections.intro },
    { id: "sets", label: t.sections.sets },
    ...(djVideos.length > 0
      ? [{ id: "videos", label: t.sections.videos }]
      : []),
    { id: "photos", label: t.sections.photos },
    { id: "producer", label: t.sections.producer },
    { id: "booking", label: t.sections.booking },
    { id: "song", label: t.sections.song },
  ];

  return (
    <>
      <SectionTracker sections={sections} />

      <section
        id="intro"
        className="relative overflow-hidden px-6 pb-20 pt-6 md:px-10 md:pb-28"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <div className="order-2 md:order-1">
            <p className="font-display text-xs uppercase tracking-widest2 text-accent">
              {t.eyebrow}
            </p>
            <h1 className="mt-6 font-display text-6xl font-semibold leading-[0.95] tracking-tight text-fg md:text-8xl">
              {site.artistName}
            </h1>
            <p className="mt-6 font-display text-sm uppercase tracking-widest2 text-fg">
              {t.genres}
            </p>
            {t.bio.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg"
              >
                {paragraph}
              </p>
            ))}
            <div className="mt-10 flex flex-wrap gap-3">
              <BookButton variant="primary">{dict[lang].nav.book}</BookButton>
              <a href="#sets" className={outlineLink}>
                {t.listen}
                <span aria-hidden>↓</span>
              </a>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="grain glow relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-sm bg-elev">
              <Image
                src={djPortrait.src}
                alt={djPortrait.alt}
                fill
                priority
                sizes="(min-width: 768px) 420px, 90vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section id="sets" className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow={t.setsEyebrow} title={t.setsTitle} />
          <div className="grid grid-cols-1 gap-12">
            {sets.map((set) => (
              <article key={set.url} className="flex flex-col gap-4">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-medium text-fg md:text-2xl">
                      {set.title}
                    </h3>
                    {set.subtitle ? (
                      <p className="mt-1 font-display text-xs uppercase tracking-widest2 text-muted">
                        {set.subtitle}
                      </p>
                    ) : null}
                  </div>
                  <a
                    href={set.url}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 font-display text-xs uppercase tracking-widest2 text-muted hover:text-accent transition-colors"
                  >
                    {t.open} ↗
                  </a>
                </div>
                {set.platform === "soundcloud" ? (
                  <SoundCloudEmbed url={set.url} title={set.title} />
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {djVideos.length > 0 ? (
        <section id="videos" className="px-6 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow={t.videosEyebrow} title={t.videosTitle} />
            <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0">
              {djVideos.map((video) => (
                <div
                  key={video.src}
                  className="relative aspect-[3/4] w-[72%] shrink-0 snap-center overflow-hidden rounded-sm bg-elev sm:w-auto"
                >
                  <LoopVideo {...video} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section id="photos" className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow={t.photosEyebrow} title={t.photosTitle} />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {djPhotos.map((photo) => (
              <div
                key={photo.src}
                className="relative aspect-[3/4] overflow-hidden rounded-sm bg-elev"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 90vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="producer" className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow={t.producerEyebrow} title={t.producerTitle} />
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-16">
            <p className="max-w-xl text-base leading-relaxed text-muted md:text-lg">
              {t.producerText}
            </p>
            <div className="flex flex-col gap-6">
              <ul className="flex gap-4">
                {producerReleases.map((release) => (
                  <li key={release.title} className="w-32">
                    <div className="relative aspect-square overflow-hidden rounded-sm bg-elev">
                      {release.coverUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={release.coverUrl}
                          alt={release.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </div>
                    <p className="mt-2 font-display text-sm text-fg">
                      {release.title}
                    </p>
                    <p className="font-display text-[10px] uppercase tracking-widest2 text-muted">
                      {release.kind.toUpperCase()} · {release.year}
                    </p>
                  </li>
                ))}
              </ul>
              <Link href={localPath(lang, "/")} className={outlineLink}>
                {t.producerLink}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="booking" className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow={t.bookingEyebrow} title={t.bookingTitle} />
          <p className="max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {t.bookingText}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${site.bookingEmail}?subject=${encodeURIComponent(dict[lang].dialog.emailSubject)}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-xs font-medium uppercase tracking-widest2 text-bg transition-colors hover:bg-accent-bright"
            >
              {t.email}
            </a>
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className={outlineLink}
            >
              {t.dm}
            </a>
          </div>
          <p className="mt-6 font-display text-xs tracking-widest2 text-muted">
            {site.bookingEmail}
          </p>
        </div>
      </section>

      <section id="song" className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow={t.songEyebrow} title={t.songTitle} />
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
            <div className="w-full md:w-[420px] md:shrink-0">
              <YouTubeEmbed
                videoId={songOfTheMoment.youtubeId}
                title={`${songOfTheMoment.title} — ${songOfTheMoment.artist}`}
              />
            </div>
            <div className="md:flex-1">
              <h3 className="font-display text-xl font-medium text-fg md:text-2xl">
                {songOfTheMoment.title}
              </h3>
              <p className="mt-2 font-display text-xs uppercase tracking-widest2 text-muted">
                {songOfTheMoment.artist}
              </p>
              {songOfTheMoment.note ? (
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                  {songOfTheMoment.note}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
