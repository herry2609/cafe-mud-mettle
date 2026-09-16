import { Coffee, Phone, ArrowDownRight, Menu as MenuIcon, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "MENU", href: "#menu" },
  { label: "REVIEWS", href: "#reviews" },
  { label: "CONTACT", href: "#contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-4">
      <div className="shell">
        <nav
          className={`flex items-center justify-between gap-4 rounded-full border border-border px-4 py-3 backdrop-blur-xl transition-colors sm:px-6 ${
            scrolled ? "bg-background/85" : "bg-background/55"
          }`}
        >
          <a href="#home" className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-full border border-primary/50 text-primary">
              <Coffee className="size-4" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg">Mud &amp; Mettle</span>
              <span className="eyebrow-accent block text-[0.6rem]">Surat · Gujarat</span>
            </span>
          </a>

          <ul className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="text-[0.7rem] tracking-[0.2em] text-foreground/80 transition-colors hover:text-primary"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="tel:+919879804431"
              className="hidden items-center gap-2 rounded-full border border-border px-4 py-2 text-[0.7rem] tracking-[0.18em] transition-colors hover:border-primary/60 hover:text-primary sm:flex"
            >
              <Phone className="size-3.5" />
              CALL NOW
            </a>
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-[0.7rem] font-medium tracking-[0.18em] text-primary-foreground transition-opacity hover:opacity-90 sm:flex"
            >
              VISIT US
              <ArrowDownRight className="size-3.5" />
            </a>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setOpen((v) => !v)}
              className="flex size-9 items-center justify-center rounded-full border border-border lg:hidden"
            >
              {open ? <X className="size-4" /> : <MenuIcon className="size-4" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="mt-2 rounded-3xl border border-border bg-background/95 p-5 backdrop-blur-xl lg:hidden">
            <ul className="grid gap-4">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="text-sm tracking-[0.2em] text-foreground/85"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href="tel:+919879804431"
                className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-[0.7rem] tracking-[0.18em]"
              >
                <Phone className="size-3.5" /> CALL NOW
              </a>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-[0.7rem] tracking-[0.18em] text-primary-foreground"
              >
                VISIT US <ArrowDownRight className="size-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
