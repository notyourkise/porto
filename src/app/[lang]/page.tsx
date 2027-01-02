import {
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  BrowserIcon,
  CertificateIcon,
  DownloadSimpleIcon,
  HardDrivesIcon,
  MapPinIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react/dist/ssr";
import { notFound } from "next/navigation";
import { ContactLinks } from "@/components/contact-links";
import { InfraShowcase } from "@/components/infra-showcase";
import { PhotoCarousel } from "@/components/photo-carousel";
import { PointerFx } from "@/components/pointer-fx";
import { ProjectFan } from "@/components/project-fan";
import { SiteHeader } from "@/components/site-header";
import { buttonVariants } from "@/components/ui/button";
import { dictionaries, isLocale, site } from "@/content/profile";
import { cn } from "@/lib/utils";

const container = "mx-auto w-full max-w-[112rem] px-5 sm:px-8 lg:px-12";
const section = cn(container, "scroll-mt-28 py-16 md:py-24");
const heading = "text-3xl font-semibold tracking-tighter sm:text-4xl md:text-5xl";
const cta = "h-12 rounded-xl px-6 text-base";
const serviceIcons = [BrowserIcon, HardDrivesIcon, ShieldCheckIcon];

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaries[lang];
  const other = lang === "id" ? "en" : "id";

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-xl focus:bg-primary focus:px-4 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg"
      >
        {t.skipToContent}
      </a>

      <PointerFx />
      <div aria-hidden="true" className="backdrop" />

      <div id="top" className="sr-only" />

      <SiteHeader
        shortName={site.shortName}
        cv={site.cv}
        lang={lang}
        other={other}
        navLabel={t.navLabel}
        menuLabel={t.menuLabel}
        switchLabel={t.switchLabel}
        themeLabel={t.themeLabel}
        nav={t.nav}
      />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <section
          className={cn(
            container,
            "relative grid items-center gap-14 py-12 md:min-h-[calc(100dvh-6.5rem)] md:grid-cols-2 md:py-8",
          )}
        >
          <div className="hero-enter">
            <p className="text-lg font-medium text-muted-foreground">{site.name}</p>
            <h1 className="mt-4 text-4xl leading-[1.06] font-bold tracking-tighter text-balance sm:text-5xl lg:text-[3.5rem] 2xl:text-7xl">
              {t.hero.role.split(" & ")[0]} &amp;{" "}
              <span className="sr-only">{t.hero.role.split(" & ")[1]}</span>
              <span aria-hidden="true" className="accent-text role-rotator pb-1">
                {t.hero.roles.map((role) => (
                  <span key={role}>{role} Engineer</span>
                ))}
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {t.hero.summary}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className={cn(buttonVariants(), cta, "glow-button")}>
                {t.hero.primary} <ArrowRightIcon aria-hidden="true" />
              </a>
              <a href="#contact" className={cn(buttonVariants({ variant: "outline" }), cta, "surface")}>
                {t.hero.secondary}
              </a>
              {site.cv && (
                <a
                  href={site.cv}
                  download="CV-Muhammad-Fikri-Haikal-Ariadma.pdf"
                  className={cn(buttonVariants({ variant: "outline" }), cta, "surface")}
                >
                  <DownloadSimpleIcon aria-hidden="true" /> {t.nav.cv}
                </a>
              )}
            </div>
          </div>

          <div className="hero-photo mx-auto w-full max-w-md md:mr-0">
            <PhotoCarousel
              labels={t.carousel}
              photos={site.photos.map((photo) => ({ ...photo, alt: photo.alt[lang] }))}
            />
          </div>
        </section>

        {/* Pita teknologi inti. Salinan kedua hanya untuk putaran tanpa sambungan. */}
        <section aria-label={t.marqueeLabel} className="marquee border-y bg-card/50 py-4">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-3 pr-3">
                {site.marqueeTools.map((tool) => (
                  <li
                    key={tool}
                    className="surface rounded-xl bg-card px-4 py-2 font-mono text-sm whitespace-nowrap"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        <section id="projects" className={section}>
          <h2 className={heading}>{t.projects.title}</h2>
          <ProjectFan
            projects={t.projects.items}
            flowLabel={t.projects.flow}
            tabs={t.projects.tabs}
            scrollHint={t.projects.scrollHint}
          />
        </section>

        <section className={section}>
          <h2 className={heading}>{t.others.title}</h2>
          <InfraShowcase
            items={t.others.items}
            labels={{
              repoLabel: t.others.repoLabel,
              liveLabel: t.others.liveLabel,
            }}
          />
        </section>

        <section className={section}>
          <h2 className={heading}>{t.services.title}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {t.services.items.map((item, i) => {
              const Icon = serviceIcons[i];
              return (
                <div
                  key={item.name}
                  data-spot
                  className="surface spot lift rounded-3xl bg-card p-7"
                >
                  <span className="icon-tile" aria-hidden="true">
                    <Icon weight="duotone" className="size-7" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold">{item.name}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{item.summary}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="experience" className={cn(section, "grid items-start gap-12 lg:grid-cols-[1fr_2fr]")}>
          <h2 className={cn(heading, "lg:sticky lg:top-28")}>{t.experience.title}</h2>
          <ol className="rail space-y-5 pl-8">
            {t.experience.items.map((item) => (
              <li
                key={item.place}
                data-spot
                className={cn(
                  "rail-item surface spot rounded-2xl bg-card p-6",
                  item.photo && "grid gap-5 sm:grid-cols-[1fr_10rem] sm:items-start",
                )}
              >
                <div>
                  <h3 className="text-lg font-semibold">{item.place}</h3>
                  <p className="mt-0.5 text-sm font-medium text-primary tabular-nums">
                    {[item.role, item.period].filter(Boolean).join(" · ")}
                  </p>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.summary}</p>
                </div>
                {item.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.photo.src}
                    alt={item.photo.alt}
                    loading="lazy"
                    decoding="async"
                    width={720}
                    height={960}
                    className="-order-1 aspect-[4/3] w-full rounded-xl border object-cover object-[50%_35%] sm:order-none sm:aspect-[3/4]"
                  />
                )}
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className={cn(section, "grid items-start gap-12 lg:grid-cols-2 lg:gap-14")}>
          <div>
            <h2 className={heading}>{t.about.title}</h2>
            {t.about.body.map((paragraph) => (
              <p key={paragraph} className="mt-5 max-w-[65ch] text-lg leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}

            <div className="mt-10">
              <h3 className="text-xl font-semibold tracking-tight">{t.about.educationTitle}</h3>
              <ul className="mt-4 space-y-3">
                {t.about.education.map((edu) => (
                  <li key={edu.school} className="surface rounded-2xl bg-card px-5 py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-semibold">{edu.school}</span>
                      <span className="font-mono text-xs text-primary tabular-nums">{edu.period}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{edu.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9">
              <h3 className="text-lg font-semibold">{t.beyond.title}</h3>
              <p className="mt-2 max-w-[65ch] leading-relaxed text-muted-foreground">{t.beyond.body}</p>
            </div>
          </div>

          <div className="space-y-6 self-start">
            <div className="surface rounded-3xl bg-card p-7 md:p-8">
              <h3 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
                <CertificateIcon aria-hidden="true" weight="duotone" className="size-6 text-primary" />
                {t.about.certificationsTitle}
              </h3>
              <ul className="mt-5 divide-y">
                {t.about.certifications.map((cert) => (
                  <li key={cert.name} className="py-3.5 first:pt-0 last:pb-0">
                    {cert.href ? (
                      <a
                        href={cert.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-start gap-1.5 font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline"
                      >
                        <span>{cert.name}</span>
                        <ArrowUpRightIcon
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    ) : (
                      <p className="font-semibold">{cert.name}</p>
                    )}
                    <p className="mt-0.5 text-sm text-muted-foreground">{cert.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface rounded-3xl bg-card p-7 md:p-8">
              <h3 className="text-xl font-semibold tracking-tight">{t.about.skillsTitle}</h3>
              <dl className="mt-5 space-y-5">
                {t.about.skills.map((skill) => (
                  <div key={skill.group}>
                    <dt className="text-sm font-semibold">{skill.group}</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {skill.items.map((name) => (
                        <span
                          key={name}
                          className="rounded-lg border bg-muted px-3 py-1 font-mono text-xs"
                        >
                          {name}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="contact" className={cn(container, "scroll-mt-24 pt-8 pb-16")}>
          <div data-spot className="contact-panel spot rounded-[2rem] px-6 py-14 text-center md:px-10 md:py-20">
            <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              {t.contact.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/90">{t.contact.body}</p>
            <p className="mx-auto mt-3 inline-flex items-center gap-1.5 text-sm text-white/75">
              <MapPinIcon aria-hidden="true" className="size-4 shrink-0" />
              {t.contact.availability}
            </p>
            <ContactLinks
              email={site.email}
              github={site.github}
              linkedin={site.linkedin}
              labels={{
                copyEmail: t.contact.copyEmail,
                copied: t.contact.copied,
                sendEmail: t.contact.sendEmail,
              }}
            />
          </div>
        </section>
      </main>

      <footer className={cn(container, "border-t py-8 text-sm text-muted-foreground")}>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-medium text-foreground">{site.name}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{site.location[lang]}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {site.cv && (
              <a
                href={site.cv}
                download="CV-Muhammad-Fikri-Haikal-Ariadma.pdf"
                className="inline-flex min-h-11 items-center hover:text-foreground"
              >
                {t.nav.cv}
              </a>
            )}
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 min-w-11 items-center justify-center px-1.5 hover:text-foreground"
            >
              GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 min-w-11 items-center justify-center px-1.5 hover:text-foreground"
            >
              LinkedIn
            </a>
            <a
              href="#top"
              className="inline-flex min-h-11 items-center gap-1 font-medium text-foreground hover:text-primary"
            >
              {t.footer.backToTop} <ArrowUpIcon aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
