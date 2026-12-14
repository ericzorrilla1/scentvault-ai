import { useEffect, useState, type ReactNode } from "react";
import { ExternalLink, FlaskConical } from "lucide-react";
import { useAffiliate } from "@/lib/sv";
import { FlaconMark } from "@/components/logo";
import { NoteChip } from "@/components/note-decoder";
import { useLang } from "@/lib/i18n";

const BOTTLE_SIZES = {
  sm: { box: "w-20 h-24 sm:w-24 sm:h-28", flacon: 48 },
  md: { box: "w-24 h-28 sm:w-28 sm:h-36", flacon: 58 },
  lg: { box: "w-28 h-36 sm:w-32 sm:h-40", flacon: 68 },
} as const;

export function BottleVisual({
  brand,
  name,
  size = "md",
  className = "",
}: {
  brand: string;
  name: string;
  size?: keyof typeof BOTTLE_SIZES;
  className?: string;
}) {
  const [status, setStatus] = useState<"loading" | "loaded" | "fallback">("loading");
  const base = import.meta.env.BASE_URL || "/";
  const src = `${base}api/bottle-image?brand=${encodeURIComponent(brand)}&name=${encodeURIComponent(name)}`;

  useEffect(() => {
    setStatus("loading");
  }, [src]);

  const { box, flacon } = BOTTLE_SIZES[size];
  const shortHouse = brand.replace(/\s*\([^)]*\)/g, "").trim();

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-lg border border-[#E5E2DC] bg-white flex items-center justify-center select-none shadow-[inset_0_0_0_1px_rgba(197,160,89,0.12)] ${box} ${className}`}
      data-testid="bottle-visual"
    >
      {status !== "fallback" && (
        <div
          className={`absolute inset-1 rounded-md bg-white flex items-center justify-center p-2 transition-opacity duration-500 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={src}
            alt={`${brand} ${name} bottle`}
            decoding="async"
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("fallback")}
            className="w-full h-full object-contain drop-shadow-[0_6px_12px_rgba(20,20,20,0.12)]"
          />
        </div>
      )}

      {status === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#FAF9F6]">
          <div className="absolute inset-0 skel opacity-60" />
          <FlaconMark size={Math.round(flacon * 0.72)} shimmer={false} className="opacity-35 breathe" />
        </div>
      )}

      {status === "fallback" && (
        <div className="relative w-full h-full flex flex-col items-center justify-center p-2 text-center bg-[radial-gradient(circle_at_50%_40%,#FFFDF8_0%,#F4EFE4_100%)]">
          <div className="pointer-events-none absolute inset-1.5 rounded-md border border-[rgba(197,160,89,0.35)]" />
          <div className="pointer-events-none absolute w-20 h-20 rounded-full bg-[radial-gradient(circle,rgba(197,160,89,0.22)_0%,transparent_70%)]" />
          <FlaconMark size={flacon} className="relative" />
          <span className="relative mt-1 max-w-full truncate font-mono text-[8px] uppercase tracking-[0.18em] text-[#8A6D2F] px-1">
            {shortHouse}
          </span>
        </div>
      )}
    </div>
  );
}

export function PageHeader({ eyebrow, title, italic, children }: { eyebrow: string; title: string; italic?: string; children?: ReactNode }) {
  return (
    <header className="pt-10 md:pt-14 pb-8 md:pb-10">
      <p className="eyebrow rise">{eyebrow}</p>
      <h1 className="font-display text-[44px] md:text-[72px] leading-[0.95] mt-4 text-foreground rise" style={{ animationDelay: "80ms" }}>
        {title} {italic && <em className="gold-text">{italic}</em>}
      </h1>
      {children && <div className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground rise" style={{ animationDelay: "160ms" }}>{children}</div>}
    </header>
  );
}

export function StoreButtons({ name, brand, urls, prices, size = "md" }: { name: string; brand: string; urls: { FragranceNet: string; Jomashop: string; MaxAroma: string }; prices?: Partial<Record<"FragranceNet" | "Jomashop" | "MaxAroma", number | null>>; size?: "sm" | "md" }) {
  const go = useAffiliate();
  const { t } = useLang();
  const stores = ["FragranceNet", "Jomashop", "MaxAroma"] as const;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
      {stores.map((s) => (
        <button key={s} type="button" onClick={() => go(s, name, brand, urls[s])} className={`sv-btn sv-btn-ghost ${size === "sm" ? "!py-2 !px-3 !text-[10.5px]" : ""}`} data-testid={`button-store-${s.toLowerCase()}`}>
          {t("checkStore")} {s}
          {prices?.[s] != null && <span className="font-mono normal-case tracking-normal opacity-85">${prices[s]}</span>}
          <ExternalLink className="w-3 h-3" />
        </button>
      ))}
    </div>
  );
}

export function VaultEmpty({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <div className="sv-card py-16 px-6 text-center flex flex-col items-center rise" data-testid="state-empty">
      <div className="relative mb-6">
        <div className="absolute inset-0 blur-2xl bg-[rgba(197,160,89,0.2)] rounded-full" />
        <FlaconMark size={64} className="relative breathe" />
      </div>
      <h3 className="font-display text-3xl text-foreground">{title}</h3>
      <p className="text-muted-foreground mt-2 max-w-md text-sm leading-relaxed">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function VaultError({ onRetry, message }: { onRetry?: () => void; message?: string }) {
  const { t } = useLang();
  return (
    <div className="sv-card py-14 px-6 text-center rise" data-testid="state-error">
      <p className="eyebrow !text-[hsl(var(--destructive))]">{t("errorEyebrow")}</p>
      <h3 className="font-display text-3xl mt-3 text-foreground">{t("errorTitle")}</h3>
      <p className="text-muted-foreground text-sm mt-2">{message || t("errorBody")}</p>
      {onRetry && <button className="sv-btn sv-btn-ghost mt-6" onClick={onRetry} data-testid="button-retry">{t("tryAgain")}</button>}
    </div>
  );
}

export function NotePyramid({ top, middle, base }: { top: string[]; middle: string[]; base: string[] }) {
  const { t } = useLang();
  const rows: [string, string[]][] = [[t("topLabel"), top], [t("heartLabel"), middle], [t("baseLabel"), base]];
  return (
    <div className="space-y-2.5">
      {rows.map(([l, notes]) => (
        <div key={l} className="grid grid-cols-[62px_1fr] gap-3 items-start">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground pt-1">{l}</span>
          <div className="flex flex-wrap gap-1.5">
            {notes.length ? notes.map((n) => <NoteChip key={n} note={n} variant="inline" />) : <span className="text-sm text-muted-foreground">—</span>}
          </div>
        </div>
      ))}
      <p className="text-[11px] text-muted-foreground/85 flex items-center gap-1.5 pt-1">
        <FlaskConical className="w-3 h-3 gold-text shrink-0" />
        <span>{t("tapNoteHint")}</span>
      </p>
    </div>
  );
}

export function Stat({ label, value, sub }: { label: string; value: ReactNode; sub?: ReactNode }) {
  return (
    <div className="py-5 px-5 border-l border-border first:border-l-0">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{label}</p>
      <p className="font-display text-4xl mt-1.5 gold-text">{value}</p>
      {sub && <p className="text-xs text-muted-foreground mt-1 truncate">{sub}</p>}
    </div>
  );
}
