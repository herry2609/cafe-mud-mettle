import { X } from "lucide-react";
import { useEffect } from "react";
import { menu } from "@/data/menu";

export function MenuOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-background/97 backdrop-blur-md">
      <div className="shell py-16">
        <div className="flex items-start justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="display-lg">The Mud &amp; Mettle menu</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              All menu names and prices below are transcribed from the supplied menu pages.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2 text-[0.7rem] tracking-[0.18em] transition-colors hover:border-primary/60 hover:text-primary"
          >
            <X className="size-3.5" /> CLOSE
          </button>
        </div>

        <div className="mt-14 grid gap-x-14 gap-y-12 md:grid-cols-2">
          {menu.map((cat) => (
            <section key={cat.title}>
              <header className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
                <h3 className="font-display text-xl tracking-wide">{cat.title}</h3>
                <span className="eyebrow shrink-0">{cat.items.length} items</span>
              </header>
              <ul className="mt-4 space-y-3">
                {cat.items.map((item, i) => (
                  <li key={`${cat.title}-${item.name}-${i}`} className="flex items-baseline gap-3">
                    <span className="text-sm text-foreground/90">{item.name}</span>
                    <span className="h-px flex-1 translate-y-[-2px] bg-border" />
                    <span className="text-sm text-primary">{item.price}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
