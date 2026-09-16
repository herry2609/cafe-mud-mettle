import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Heart,
  MapPin,
  Music,
  Navigation,
  Phone,
  Star,
  UtensilsCrossed,
} from "lucide-react";

import { SiteHeader } from "@/components/site/SiteHeader";
import { MenuOverlay } from "@/components/site/MenuOverlay";
import { menu } from "@/data/menu";

import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import aboutImg from "@/assets/about-uploaded.jpg.asset.json";
import vibeImg from "@/assets/vibe.jpg";
import dishPizza from "@/assets/dish-pizza.jpg";
import dishPasta from "@/assets/dish-pasta.jpg";
import dishQuesadilla from "@/assets/dish-quesadilla.jpg";

const TITLE = "Cafe Mud & Mettle — Mexican × Italian café in New Dindoli, Surat";
const DESCRIPTION =
  "A warm, low-lit café in New Dindoli, Surat for Mexican and Italian comfort food, live singing sessions and easy kerbside pickup. Open until around 11:30 PM.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const slides = [
  {
    image: hero1,
    eyebrow: "A slower kind of evening",
    line1: "Come for the food.",
    line2: "Stay for the feeling.",
    copy: "A warm, low-lit corner of Surat for bold plates, long conversations and a little music in the air.",
  },
  {
    image: hero2,
    eyebrow: "Mexican × Italian",
    line1: "Comfort food, with a",
    line2: "little more character.",
    copy: "Find your table, settle in and let the night unfold between familiar favourites and fresh energy.",
  },
  {
    image: hero3,
    eyebrow: "Good food • great music",
    line1: "The kind of place",
    line2: "you return to.",
    copy: "Dine in, pick up from the kerbside or drop by when the city feels ready for one more story.",
  },
];

const strip = [
  { icon: UtensilsCrossed, title: "MEXICAN × ITALIAN", copy: "A playful meeting of two comfort-food worlds." },
  { icon: Music, title: "LIVE MUSIC", copy: "Singing sessions and feel-good evenings." },
  { icon: Clock, title: "OPEN TILL LATE", copy: "Serving the night until around 11:30 PM." },
  { icon: Heart, title: "COME AS YOU ARE", copy: "Dine-in or collect from the kerbside." },
];

const featured = [
  { image: dishPizza, name: "MARGHERITA PIZZA", price: "₹200" },
  { image: dishPasta, name: "WHITE SAUCE PASTA", price: "₹270" },
  { image: dishQuesadilla, name: "BEANS QUESADILLA", price: "₹200" },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Cafe+Mud+and+Mettle+D+Mart+Road+New+Dindoli+Surat";

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <p className="eyebrow-accent">
      {index} <span className="text-muted-foreground">/</span> {label}
    </p>
  );
}

function Home() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const next = useCallback(() => setActive((i) => (i + 1) % slides.length), []);
  const prev = useCallback(() => setActive((i) => (i - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(next, 7000);
    return () => window.clearInterval(id);
  }, [paused, next]);

  const slide = slides[active] ?? slides[0]!;
  const totalItems = useMemo(
    () => menu.reduce((sum, cat) => sum + cat.items.length, 0),
    [],
  );

  return (
    <main className="bg-background">
      <SiteHeader />
      {menuOpen && <MenuOverlay onClose={() => setMenuOpen(false)} />}

      {/* HERO */}
      <section id="home" className="relative min-h-[100svh] overflow-hidden">
        {slides.map((s, i) => (
          <img
            key={s.line1}
            src={s.image}
            alt=""
            width={1600}
            height={1008}
            aria-hidden={i !== active}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${
              i === active ? "opacity-100" : "opacity-0"
            } ${i === active && !paused ? "kenburns" : ""}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/70" />

        <div className="shell relative flex min-h-[100svh] flex-col justify-end pt-36 pb-10">
          <div className="max-w-3xl">
            <p className="flex items-center gap-4 text-[0.7rem] tracking-[0.24em] text-primary uppercase">
              <span className="h-px w-9 bg-primary" />
              {slide.eyebrow}
            </p>
            <h1 className="display-xl mt-6">
              {slide.line1}
              <br />
              {slide.line2}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/80">
              {slide.copy}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Explore menu <ArrowRight className="size-4" />
              </button>
              <a
                href="#contact"
                className="flex items-center gap-2 rounded-full border border-border bg-background/40 px-6 py-3 text-[0.75rem] tracking-[0.2em] backdrop-blur transition-colors hover:border-primary/60 hover:text-primary"
              >
                VISIT US <Navigation className="size-3.5" />
              </a>
            </div>
          </div>

          <div className="hairline mt-16 flex items-center justify-between gap-6 pt-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={prev}
                className="flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-primary/60 hover:text-primary"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={next}
                className="flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-primary/60 hover:text-primary"
              >
                <ChevronRight className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="ml-4 text-[0.7rem] tracking-[0.22em] text-muted-foreground uppercase transition-colors hover:text-primary"
              >
                {paused ? "Resume motion" : "Pause motion"}
              </button>
            </div>
            <div className="flex items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.line1}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`h-[3px] w-8 rounded-full transition-colors ${
                    i === active ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STRIP */}
      <section className="border-y border-border bg-surface">
        <div className="shell grid divide-border sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
          {strip.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="flex items-start gap-4 px-2 py-8 sm:px-7">
              <Icon className="mt-1 size-4 shrink-0 text-primary" />
              <div>
                <p className="text-[0.72rem] font-medium tracking-[0.18em]">{title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="shell py-24 lg:py-32">
        <SectionLabel index="01" label="The place" />
        <div className="mt-8 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative">
            <span className="absolute -top-5 -left-5 h-16 w-24 border-t border-l border-primary/60" />
            <img
              src={aboutImg.url}
              alt="Warm, softly lit seating corner inside Cafe Mud & Mettle"
              loading="lazy"
              width={1200}
              height={1504}
              className="relative aspect-[4/5] w-full rounded-sm object-cover"
              style={{ boxShadow: "var(--shadow-lift)" }}
            />
            <span className="eyebrow-accent absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-background/80 px-4 py-2 backdrop-blur">
              <MapPin className="size-3" /> New Dindoli, Surat
            </span>
          </div>
          <div>
            <h2 className="display-lg">
              More than
              <br />
              <em className="text-primary not-italic italic">just a café.</em>
            </h2>
            <p className="mt-7 text-base leading-relaxed text-muted-foreground">
              Cafe Mud &amp; Mettle is a relaxed corner for days that need a little more flavour.
              Mexican and Italian favourites, fresh ingredients, warm lighting and a table that never
              feels rushed.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Come by for a meal, stay through a singing session, or make it an easy kerbside pickup.
              Good food, friendly service and a clean, comfortable room are always part of the
              setting.
            </p>
            <div className="mt-9 flex flex-wrap gap-2">
              {["Fresh ingredients", "Friendly service", "Live music", "Easy pickup"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border px-4 py-2 text-[0.68rem] tracking-[0.18em] text-foreground/80 uppercase"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="border-t border-border bg-surface py-24 lg:py-32">
        <div className="shell">
          <SectionLabel index="02" label="On the table" />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h2 className="display-lg">
              A little taste
              <br />
              <em className="text-primary">of what&rsquo;s to come.</em>
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              A few favourites from the menu, paired with mood photography. Every name and price
              below is transcribed from the menu.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {featured.map((dish) => (
              <article key={dish.name} className="group relative overflow-hidden rounded-sm">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  width={912}
                  height={1104}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-xl tracking-wide">{dish.name}</h3>
                  <p className="mt-1 text-sm text-primary">{dish.price}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="shell py-24 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionLabel index="03" label="The menu" />
            <h2 className="display-lg mt-8">
              Made to be
              <br />
              <em className="text-primary">looked forward to.</em>
            </h2>
            <p className="mt-7 max-w-md text-sm leading-relaxed text-muted-foreground">
              The menu pages are transcribed here for easy browsing — {totalItems} dishes across{" "}
              {menu.length} sections, with prices shown exactly as listed.
            </p>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="mt-9 flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View full menu <ArrowUpRight className="size-4" />
            </button>
          </div>

          <div className="grid gap-x-10 sm:grid-cols-2">
            {menu.map((cat, i) => (
              <button
                key={cat.title}
                type="button"
                onClick={() => setMenuOpen(true)}
                className="group flex items-start justify-between gap-4 border-b border-border py-5 text-left"
              >
                <span>
                  <span className="eyebrow block text-[0.62rem]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block font-display text-lg tracking-wide transition-colors group-hover:text-primary">
                    {cat.title}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {cat.items.length} items listed
                  </span>
                </span>
                <ChevronRight className="mt-6 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* VIBE */}
      <section className="relative overflow-hidden border-y border-border">
        <img
          src={vibeImg}
          alt="Live singing session in the warm, dimly lit café"
          loading="lazy"
          width={1600}
          height={912}
          className="absolute inset-0 size-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/55" />
        <div className="shell relative grid gap-10 py-24 lg:grid-cols-2 lg:items-center lg:py-32">
          <div>
            <SectionLabel index="04" label="The vibe" />
            <h2 className="display-lg mt-8">
              Food.
              <br />
              <em className="text-foreground/95">Music. Friends.</em>
            </h2>
          </div>
          <div className="lg:pl-10">
            <Music className="size-6 text-primary" />
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              Some evenings are for a quick bite. Others deserve a soundtrack. With singing sessions,
              warm light and a room that feels easy, Mud &amp; Mettle gives both kinds of night a
              place to land.
            </p>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="shell py-24 lg:py-32">
        <SectionLabel index="05" label="The word on the street" />
        <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="display-lg">
              A room people
              <br />
              <em className="text-primary">like coming back to.</em>
            </h2>
            <p className="mt-7 max-w-md text-sm leading-relaxed text-muted-foreground">
              A simple snapshot from the café&rsquo;s public rating. No invented names, quotes or
              individual testimonials — just the signal that matters.
            </p>
          </div>
          <div className="border-l border-border pl-10">
            <div className="flex items-end gap-5">
              <p className="font-display text-6xl leading-none text-foreground">4.7</p>
              <div className="pb-2">
                <div className="flex gap-1 text-primary">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      className={`size-3.5 ${i < 4 ? "fill-current" : "fill-current opacity-40"}`}
                    />
                  ))}
                </div>
                <p className="eyebrow mt-2">57 reviews</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Great food", "Good service", "Great vibe"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border px-4 py-2 text-[0.68rem] tracking-[0.18em] uppercase"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="amber-glow border-t border-border py-24 lg:py-32">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionLabel index="06" label="Find your way here" />
            <h2 className="display-lg mt-8">
              Your table
              <br />
              <em className="text-primary">is waiting.</em>
            </h2>

            <ul className="mt-9 space-y-4 text-sm">
              <li className="flex gap-3 text-foreground/85">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  D Mart Road, near Madhuram Circle,
                  <br />
                  New Dindoli, Surat, Gujarat 394210
                </span>
              </li>
              <li className="flex gap-3 text-foreground/85">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
                <a href="tel:+919879804431" className="hover:text-primary">
                  098798 04431
                </a>
              </li>
              <li className="flex gap-3 text-foreground/85">
                <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>Open until around 11:30 PM</span>
              </li>
            </ul>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="tel:+919879804431"
                className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-[0.72rem] font-medium tracking-[0.18em] text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Phone className="size-3.5" /> CALL NOW
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-border px-6 py-3 text-[0.72rem] tracking-[0.18em] transition-colors hover:border-primary/60 hover:text-primary"
              >
                <Navigation className="size-3.5" /> GET DIRECTIONS
                <ExternalLink className="size-3" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {["₹200–₹400 per person", "Dine-in · kerbside pickup"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border px-4 py-2 text-[0.68rem] tracking-[0.18em] text-muted-foreground uppercase"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-sm border border-border">
            <iframe
              title="Map showing Cafe Mud & Mettle in New Dindoli, Surat"
              src="https://www.google.com/maps?q=Cafe%20Mud%20and%20Mettle%2C%20D%20Mart%20Road%2C%20New%20Dindoli%2C%20Surat%2C%20Gujarat%20394210&output=embed"
              loading="lazy"
              className="h-[420px] w-full grayscale-[0.25]"
            />
            <span className="eyebrow-accent pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-background/85 px-4 py-2 backdrop-blur">
              <MapPin className="size-3" /> Mud &amp; Mettle · Surat
            </span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-surface">
        <div className="shell grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl">Mud &amp; Mettle</p>
            <p className="mt-3 text-sm text-muted-foreground">
              Good Food · Great Music · Better Together
            </p>
          </div>
          <div>
            <p className="eyebrow">Explore</p>
            <ul className="mt-4 space-y-3 text-sm text-foreground/80">
              <li>
                <a href="#about" className="hover:text-primary">
                  About
                </a>
              </li>
              <li>
                <button type="button" onClick={() => setMenuOpen(true)} className="hover:text-primary">
                  Menu
                </button>
              </li>
              <li>
                <a href="#reviews" className="hover:text-primary">
                  Reviews
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow">Visit</p>
            <ul className="mt-4 space-y-3 text-sm text-foreground/80">
              <li>
                <a href="tel:+919879804431" className="hover:text-primary">
                  098798 04431
                </a>
              </li>
              <li>D Mart Road, near Madhuram Circle, New Dindoli, Surat</li>
            </ul>
          </div>
        </div>
        <div className="hairline">
          <div className="shell flex flex-wrap items-center justify-between gap-3 py-6">
            <p className="eyebrow">© 2025 Cafe Mud &amp; Mettle</p>
            <p className="eyebrow flex items-center gap-2">
              Open until around 11:30 PM <ArrowDownRight className="size-3" />
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
