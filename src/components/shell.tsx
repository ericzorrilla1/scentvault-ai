import { useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { FlaskConical, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { useNoteDecoder } from "@/components/note-decoder";
import { useLang } from "@/lib/i18n";
import { useBrandName } from "@/lib/sv";

export function Shell({ children }: { children: ReactNode }) {
  const [loc] = useLocation();
  const brand = useBrandName();
  const { lang, setLang, t } = useLang();
  const { openExplorer } = useNoteDecoder();
  const [open, setOpen] = useState(false);

  const nav = [
    { href: "/", label: t("navRecommender"), n: "I", testId: "recommender" },
    { href: "/deals", label: t("navDeals"), n: "II", testId: "deal-finder" },
    { href: "/releases", label: t("navReleases"), n: "III", testId: "release-radar" },
    { href: "/shelf", label: t("navShelf"), n: "IV", testId: "my-shelf" },
  ];

  const active = (h: string) => (h === "/" ? loc === "/" : loc.startsWith(h));

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <nav className="sticky top-0 z-40 backdrop-blur-xl bg-[#FAF9F6]/90 border-b border-border">
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-[76px] flex items-center justify-between gap-4">
          <Link href="/" data-testid="link-home">
            <Logo name={brand} caption={t("brandCaption")} />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {nav.map((i) => (
              <Link
                key={i.href}
                href={i.href}
                data-testid={`link-nav-${i.testId}`}
                className={`group relative px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                  active(i.href) ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="font-mono text-[9.5px] mr-1.5 gold-text opacity-85">{i.n}</span>
                {i.label}
                <span
                  className={`absolute left-3.5 right-3.5 -bottom-[19px] h-[2px] bg-[hsl(var(--primary))] transition-transform duration-300 origin-left ${
                    active(i.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                  }`}
                />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openExplorer}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-white text-[11.5px] font-medium text-foreground/85 hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] transition-colors cursor-pointer"
              data-testid="button-notes-explorer"
            >
              <FlaskConical className="w-3.5 h-3.5 gold-text" />
              <span>{t("navNotes")}</span>
            </button>

            {/* EN | ES Bilingual Switcher */}
            <div
              className="inline-flex items-center rounded-full border border-border bg-white p-0.5 text-[11px] font-mono"
              role="group"
              aria-label="Language switcher"
              data-testid="lang-switcher"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                  lang === "en" ? "bg-[#141414] text-white font-semibold" : "text-muted-foreground hover:text-foreground"
                }`}
                data-testid="button-lang-en"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("es")}
                className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                  lang === "es" ? "bg-[#141414] text-white font-semibold" : "text-muted-foreground hover:text-foreground"
                }`}
                data-testid="button-lang-es"
              >
                ES
              </button>
            </div>

            <button
              className="lg:hidden p-2 text-foreground"
              onClick={() => setOpen(!open)}
              data-testid="button-menu"
              aria-label="Toggle navigation"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-border bg-white px-5 py-4 flex flex-col gap-1">
            {nav.map((i) => (
              <Link
                key={i.href}
                href={i.href}
                onClick={() => setOpen(false)}
                className={`py-2.5 font-display text-2xl ${active(i.href) ? "gold-text font-semibold" : "text-foreground/85"}`}
              >
                <span className="font-mono text-[10px] mr-3 opacity-65">{i.n}</span>
                {i.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openExplorer();
              }}
              className="mt-2 py-2.5 flex items-center gap-2 text-sm font-medium gold-text border-t border-border pt-3 text-left"
            >
              <FlaskConical className="w-4 h-4" />
              {t("navNotes")}
            </button>
          </div>
        )}
      </nav>

      <main className="flex-1 w-full max-w-7xl mx-auto px-5 md:px-8 pb-24">{children}</main>

      <footer className="border-t border-border bg-white/75">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-8 space-y-3">
          <div className="flex flex-col md:flex-row gap-3 justify-between text-xs text-muted-foreground">
            <span>
              <strong className="text-foreground font-medium">{brand}</strong> — {t("footerTagline")}
            </span>
            <Link
              href="/admin"
              className="hover:text-foreground font-mono tracking-widest uppercase text-[10px]"
              data-testid="link-admin"
            >
              {t("curatorAccess")}
            </Link>
          </div>
          <p
            className="text-[11.5px] leading-relaxed text-muted-foreground/85 border-t border-border/70 pt-3"
            data-testid="text-affiliate-disclosure"
          >
            {t("affiliateDisclosure")}
          </p>
        </div>
      </footer>
    </div>
  );
}
