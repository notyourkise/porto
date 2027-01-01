import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BrowserIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  HardDrivesIcon,
  LinkedinLogoIcon,
  RocketLaunchIcon,
} from "@phosphor-icons/react/dist/ssr";
import { notFound } from "next/navigation";
import { FloatingIcons } from "@/components/hero-extras";
import { ProjectFan } from "@/components/project-fan";
import { PhotoCarousel } from "@/components/photo-carousel";
import { PointerFx } from "@/components/pointer-fx";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { dictionaries, isLocale, site } from "@/content/profile";
import { cn } from "@/lib/utils";

const container = "mx-auto w-full max-w-[112rem] px-5 sm:px-8 lg:px-12";
const section = cn(container, "scroll-mt-28 py-20 md:py-28");
const heading = "text-4xl font-semibold tracking-tighter md:text-5xl";
const cta = "h-12 rounded-xl px-6 text-base";
const serviceIcons = [BrowserIcon, HardDrivesIcon, RocketLaunchIcon];

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaries[lang];
  const other = lang === "id" ? "en" : "id";

  const contacts = [
    { label: "Email", href: site.email && `mailto:${site.email}`, Icon: EnvelopeSimpleIcon },
    { label: "GitHub", href: site.github, Icon: GithubLogoIcon },
    { label: "LinkedIn", href: site.linkedin, Icon: LinkedinLogoIcon },
  ].filter((item) => item.href);

  const tools = [...new Set(t.projects.items.flatMap((project) => [...project.flow, ...project.stack]))];

  return (
    <>
      <PointerFx />
      <div aria-hidden className="backdrop" />

      <header className="sticky top-5 z-20 mt-5 px-3 md:top-8 md:mt-8">
        <div className="glass mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 rounded-2xl pr-3 pl-5 md:h-[4.5rem] md:pr-4 md:pl-7">
          <a href="#top" className="text-lg font-semibold whitespace-nowrap md:text-2xl">{site.shortName}</a>
          <div className="flex items-center gap-1">
            <nav className="mr-3 hidden gap-1 text-base text-muted-foreground md:flex">
              <a className="nav-link" href="#projects">{t.nav.projects}</a>
              <a className="nav-link" href="#experience">{t.nav.experience}</a>
              <a className="nav-link" href="#about">{t.nav.about}</a>
              <a className="nav-link" href="#contact">{t.nav.contact}</a>
            </nav>
            {site.cv && (
              <a
                href={site.cv}
                download="CV-Muhammad-Fikri-Haikal-Ariadma.pdf"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "hidden h-11 sm:inline-flex")}
              >
                {t.nav.cv}
              </a>
            )}
            {/* Muat ulang penuh agar atribut lang dan tema diterapkan dari awal. */}
            <a href={`/${other}/`} hrefLang={other} aria-label={t.switchLabel} className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "h-11 min-w-11 font-mono text-base uppercase")}>
              {other}
            </a>
            <ThemeToggle label={t.themeLabel} />
          </div>
        </div>
      </header>

      <main id="top">
        <section className={cn(container, "relative grid items-center gap-16 py-16 md:min-h-[calc(100dvh-7rem)] md:grid-cols-2 md:py-8")}>
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000 motion-reduce:animate-none">
            <p className="text-lg text-muted-foreground">{site.name}</p>
            <h1 className="mt-4 text-4xl leading-[1.05] font-bold tracking-tighter sm:text-5xl lg:text-[3.5rem] 2xl:text-7xl">
              {/* Baris pertama teks biasa, sisanya diberi warna aksen. */}
              {t.hero.role.split(" & ")[0]} &amp;
              <span className="accent-text sr-only">{t.hero.role.split(" & ")[1]}</span>
              <span aria-hidden className="accent-text role-rotator pb-1">
                {["Infrastructure", "DevOps", "Security"].map((role) => (
                  <span key={role}>{role} Engineer</span>
                ))}
              </span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">{t.hero.summary}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className={cn(buttonVariants(), cta, "glow-button")}>
                {t.hero.primary} <ArrowRightIcon />
              </a>
              <a href="#contact" className={cn(buttonVariants({ variant: "outline" }), cta, "surface")}>{t.hero.secondary}</a>
              {site.cv && (
                <a
                  href={site.cv}
                  download="CV-Muhammad-Fikri-Haikal-Ariadma.pdf"
                  className={cn(buttonVariants({ variant: "outline" }), cta, "surface")}
                >
                  <DownloadSimpleIcon /> {t.nav.cv}
                </a>
              )}
            </div>
          </div>

          <div className="hero-photo mx-auto w-full max-w-lg md:mr-0">
            <PhotoCarousel labels={t.carousel} photos={site.photos.map((photo) => ({ ...photo, alt: photo.alt[lang] }))} />
          </div>
          <FloatingIcons />
        </section>

        {/* Pita teknologi. Salinan kedua hanya untuk putaran tanpa sambungan. */}
        <div className="marquee border-y bg-card/50 py-4">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-3 pr-3">
                {tools.map((tool) => (
                  <li key={tool} className="surface rounded-xl bg-card px-4 py-2 font-mono text-sm whitespace-nowrap">{tool}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <section id="projects" className={section}>
          <h2 className={heading}>{t.projects.title}</h2>
          <ProjectFan projects={t.projects.items} flowLabel={t.projects.flow} />
        </section>

        <section className={cn(section, "reveal")}>
          <h2 className={heading}>{t.others.title}</h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {t.others.items.map((item, index) => (
              <li key={item.name} data-spot className={cn("surface spot lift rounded-3xl p-7", index === 0 ? cn("tinted", t.others.items.length > 2 && "md:row-span-2 md:flex md:flex-col md:justify-end") : "bg-card")}>
                <h3 className={cn("font-semibold tracking-tight", index === 0 ? "text-3xl" : "text-xl")}>{item.name}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={cn(section, "reveal")}>
          <h2 className={heading}>{t.services.title}</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {t.services.items.map((item, i) => {
              const Icon = serviceIcons[i];
              return (
                <div key={item.name} data-spot className={cn("surface spot lift rounded-3xl bg-card p-7", i === 1 && "md:-translate-y-6")}>
                  <span className="icon-tile">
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
          <h2 className={cn(heading, "lg:sticky lg:top-32")}>{t.experience.title}</h2>
          <ol className="rail space-y-5 pl-8">
            {t.experience.items.map((item) => (
              <li
                key={item.place}
                data-spot
                className={cn("rail-item surface spot rounded-2xl bg-card p-6", "photo" in item && "grid gap-5 sm:grid-cols-[1fr_10rem] sm:items-start")}
              >
                <div>
                  <h3 className="text-lg font-semibold">{item.place}</h3>
                  <p className="text-sm text-primary">{[item.role, item.period].filter(Boolean).join(", ")}</p>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.summary}</p>
                </div>
                {"photo" in item && item.photo && (
                  // Di HP foto tampil di atas teks, di layar lebar pindah ke kanan.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.photo.src}
                    alt={item.photo.alt}
                    loading="lazy"
                    width={720}
                    height={960}
                    className="-order-1 aspect-[4/3] w-full rounded-xl border object-cover object-[50%_35%] sm:order-none sm:aspect-[3/4]"
                  />
                )}
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className={cn(section, "reveal grid gap-14 md:grid-cols-2")}>
          <div>
            <h2 className={heading}>{t.about.title}</h2>
            {t.about.body.map((paragraph) => (
              <p key={paragraph} className="mt-6 text-lg leading-relaxed text-muted-foreground">{paragraph}</p>
            ))}
            <h3 className="mt-10 text-lg font-semibold">{t.beyond.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{t.beyond.body}</p>
          </div>
          <dl className="surface space-y-6 rounded-3xl bg-card p-7 md:p-9">
            {t.about.skills.map((skill) => (
              <div key={skill.group}>
                <dt className="font-semibold">{skill.group}</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {skill.items.split(", ").map((name) => (
                    <span key={name} className="rounded-lg border bg-muted px-3 py-1 font-mono text-xs">{name}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className={cn(container, "scroll-mt-24 pt-10 pb-20")}>
          <div data-spot className="contact-panel spot rounded-[2rem] px-7 py-16 text-center md:py-24">
            <h2 className="text-5xl font-bold tracking-tighter md:text-7xl">{t.contact.title}</h2>
            <p className="mx-auto mt-5 max-w-md text-lg">{t.contact.body}</p>
            {contacts.length > 0 ? (
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                {contacts.map(({ label, href, Icon }) => (
                  <a key={label} href={href} className="contact-link">
                    <Icon className="size-5" /> {label} <ArrowUpRightIcon />
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-sm">{t.contact.pending}</p>
            )}
          </div>
        </section>
      </main>

      <footer className={cn(container, "pb-10 text-sm text-muted-foreground")}>{site.name}</footer>
    </>
  );
}
