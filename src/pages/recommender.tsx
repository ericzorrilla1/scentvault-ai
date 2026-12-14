import { useState } from "react";
import { useGetAiRecommendations } from "@workspace/api-client-react";
import type { RecommendationInput, RecommendedFragrance } from "@workspace/api-client-react";
import { Sparkles } from "lucide-react";
import { PageHeader, StoreButtons, NotePyramid, VaultError, BottleVisual } from "@/components/common";
import { FlaconMark } from "@/components/logo";
import { useLang } from "@/lib/i18n";
import { usd } from "@/lib/sv";

const GENDERS = ["Men", "Women", "Unisex", "All"] as const;
const SEASONS = ["Deep Winter / Cold", "Summer / Hot", "Spring / Fall", "All-Year"] as const;
const OCCASIONS = ["Office / Daily", "Date Night", "Club / Party", "Formal / Black Tie"] as const;
const PROFILES = [
  "Citrus / Fresh",
  "Woody / Earthy",
  "Vanilla / Sweet",
  "Incense / Smoky",
  "Iris / Powdery",
  "Boozy / Spicy",
  "Marine / Aquatic",
  "Leather / Suede",
  "Oud / Resinous",
  "Fruity / Tropical",
  "Aromatic / Fougere",
] as const;

function Chips<T extends string,>({
  label,
  options,
  value,
  onChange,
  id,
  trOption,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  id: string;
  trOption: (v: string) => string;
}) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-3">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            className="sv-chip"
            data-active={value === o}
            onClick={() => onChange(o)}
            data-testid={`chip-${id}-${o.replace(/\W+/g, "-").toLowerCase()}`}
          >
            {trOption(o)}
          </button>
        ))}
      </div>
    </div>
  );
}

function RecCard({ r, i }: { r: RecommendedFragrance; i: number }) {
  const { t, trOption } = useLang();
  const save = r.estimatedRetailPrice > 0 ? Math.round((1 - r.estimatedDiscounterPrice / r.estimatedRetailPrice) * 100) : 0;
  return (
    <article
      className="sv-card sv-card-hover p-6 md:p-8 rise grid md:grid-cols-[140px_1fr_250px] gap-6 items-start"
      style={{ animationDelay: `${i * 110}ms` }}
      data-testid={`card-recommendation-${i}`}
    >
      <div className="flex md:flex-col items-center gap-4 md:gap-3">
        <BottleVisual brand={r.brand} name={r.name} size="lg" />
        <span className="font-display text-2xl gold-text leading-none font-medium">
          {t("pick")} {["I", "II", "III"][i] ?? i + 1}
        </span>
      </div>
      <div>
        <p className="eyebrow">
          {r.brand} · {trOption(r.category)}
        </p>
        <h3 className="font-display text-3xl md:text-4xl mt-2 text-foreground">{r.name}</h3>
        <p className="text-xs text-muted-foreground mt-1">
          {r.concentration} · {t("longevity")} {r.longevity} · {t("projection")} {r.projection}
        </p>
        <div className="mt-5">
          <NotePyramid top={r.topNotes} middle={r.middleNotes} base={r.baseNotes} />
        </div>
        <blockquote className="mt-6 border-l-2 border-[hsl(var(--primary)/0.55)] pl-4 font-display italic text-lg leading-snug text-foreground/85">
          {r.collectorReasoning}
        </blockquote>
      </div>
      <div className="flex flex-col gap-4">
        <div className="rounded-md border border-border p-4 bg-[#FAF9F6]">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{t("estRetail")}</span>
            <span className="line-through font-mono">{usd(r.estimatedRetailPrice)}</span>
          </div>
          <div className="flex justify-between items-end mt-2">
            <span className="text-xs text-muted-foreground">{t("discounter")}</span>
            <span className="font-display text-4xl gold-text font-medium">{usd(r.estimatedDiscounterPrice)}</span>
          </div>
          {save > 0 && (
            <p className="mt-2 text-right font-mono text-[11px] font-medium text-[#1F7A4C]">
              {t("save")} {save}%
            </p>
          )}
        </div>
        <div className="[&>div]:!grid-cols-1">
          <StoreButtons
            size="sm"
            name={r.name}
            brand={r.brand}
            urls={{ FragranceNet: r.fragranceNetUrl, Jomashop: r.jomashopUrl, MaxAroma: r.maxAromaUrl }}
          />
        </div>
      </div>
    </article>
  );
}

export default function Recommender() {
  const { t, trOption } = useLang();
  const [gender, setGender] = useState<NonNullable<RecommendationInput["gender"]>>("Men");
  const [season, setSeason] = useState<RecommendationInput["season"]>("All-Year");
  const [occasion, setOccasion] = useState<RecommendationInput["occasion"]>("Date Night");
  const [profile, setProfile] = useState<RecommendationInput["scentProfile"]>("Woody / Earthy");
  const [budget, setBudget] = useState(180);
  const [notes, setNotes] = useState("");
  const rec = useGetAiRecommendations();
  const submit = () =>
    rec.mutate({
      data: { gender, season, occasion, scentProfile: profile, maxBudget: budget, notes: notes || undefined },
    });

  return (
    <div>
      <PageHeader eyebrow={t("recEyebrow")} title={t("recTitle")} italic={t("recItalic")}>
        {t("recSub")}
      </PageHeader>
      <div className="grid lg:grid-cols-[1fr_340px] gap-6">
        <section className="sv-card p-6 md:p-8 space-y-7 rise" style={{ animationDelay: "180ms" }}>
          <Chips
            id="gender"
            label={t("labelGender")}
            options={GENDERS as readonly NonNullable<RecommendationInput["gender"]>[]}
            value={gender}
            onChange={(v) => setGender(v)}
            trOption={trOption}
          />
          <Chips
            id="season"
            label={t("labelSeason")}
            options={SEASONS as readonly RecommendationInput["season"][]}
            value={season}
            onChange={(v) => setSeason(v)}
            trOption={trOption}
          />
          <Chips
            id="occasion"
            label={t("labelOccasion")}
            options={OCCASIONS as readonly RecommendationInput["occasion"][]}
            value={occasion}
            onChange={(v) => setOccasion(v)}
            trOption={trOption}
          />
          <Chips
            id="profile"
            label={t("labelProfile")}
            options={PROFILES as readonly RecommendationInput["scentProfile"][]}
            value={profile}
            onChange={(v) => setProfile(v)}
            trOption={trOption}
          />
        </section>
        <aside className="sv-card p-6 md:p-8 flex flex-col gap-6 rise" style={{ animationDelay: "240ms" }}>
          <div>
            <div className="flex justify-between items-baseline">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{t("labelMaxBudget")}</p>
              <p className="font-display text-4xl gold-text font-medium" data-testid="text-budget">
                ${budget}
                {budget >= 400 ? "+" : ""}
              </p>
            </div>
            <input
              type="range"
              min={30}
              max={500}
              step={5}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="sv-range mt-3"
              data-testid="input-budget"
            />
            <div className="flex justify-between font-mono text-[10px] text-muted-foreground mt-1">
              <span>$30</span>
              <span>$500</span>
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
              {t("labelCollectorNotes")}
            </p>
            <textarea
              className="sv-input min-h-[104px] resize-none"
              placeholder={t("notesPlaceholder")}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              data-testid="input-notes"
            />
          </div>
          <button className="sv-btn sv-btn-gold w-full !py-4 mt-auto" onClick={submit} disabled={rec.isPending} data-testid="button-find">
            <Sparkles className="w-4 h-4" />
            {rec.isPending ? t("btnConsulting") : t("btnFind")}
          </button>
        </aside>
      </div>

      <section className="mt-14">
        {rec.isPending && (
          <div className="space-y-5 rise" data-testid="recommender-loading">
            <div className="sv-card p-6 flex items-center gap-5 border-[hsl(var(--primary)/0.45)]">
              <div className="relative flex items-center justify-center shrink-0">
                <span className="absolute inset-0 rounded-full bg-[rgba(197,160,89,0.28)] blur-md animate-pulse" />
                <FlaconMark size={48} className="relative breathe" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="eyebrow">{t("recLoadingEyebrow")}</p>
                <p className="font-display italic text-xl text-foreground mt-0.5">
                  {t("recLoadingSub")} {trOption(gender)} · {trOption(profile)} (${budget})…
                </p>
                <div className="mt-2.5 h-1 w-full max-w-xs overflow-hidden rounded-full bg-border">
                  <div className="h-full w-1/2 rounded-full bg-[linear-gradient(90deg,transparent,#B8860B,transparent)] animate-pulse" />
                </div>
              </div>
            </div>
            {[0, 1, 2].map((i) => (
              <div key={i} className="skel h-56" />
            ))}
          </div>
        )}
        {rec.isError && <VaultError message={t("recError")} onRetry={submit} />}
        {rec.data && !rec.isPending && (
          <div className="space-y-5">
            <div className="hairline mb-8" />
            <p className="font-display italic text-xl text-foreground/85 max-w-3xl rise" data-testid="text-summary">
              {rec.data.querySummary}
            </p>
            {rec.data.recommendations.map((r, i) => (
              <RecCard key={r.name + i} r={r} i={i} />
            ))}
          </div>
        )}
        {!rec.data && !rec.isPending && !rec.isError && (
          <div className="text-center py-10 text-muted-foreground font-display italic text-xl">{t("recEmpty")}</div>
        )}
      </section>
    </div>
  );
}
