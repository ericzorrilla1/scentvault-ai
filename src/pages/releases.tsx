import { useState } from "react";
import { useListReleases } from "@workspace/api-client-react";
import type { ListReleasesParams } from "@workspace/api-client-react";
import { ArrowUpRight } from "lucide-react";
import { PageHeader, VaultEmpty, VaultError, BottleVisual } from "@/components/common";
import { NoteChip } from "@/components/note-decoder";
import { useLang } from "@/lib/i18n";
import { CATEGORIES, HYPE } from "@/lib/sv";

const hypeStyle: Record<string, string> = {
  Grailed: "bg-[#141414] text-white border-transparent",
  High: "bg-[rgba(184,134,11,0.12)] border-[rgba(184,134,11,0.45)] text-[#9A6F09]",
  Moderate: "bg-[#FAF9F6] border-border text-foreground/80",
  "Under the Radar": "bg-white border-dashed border-border text-muted-foreground",
};

export default function Releases() {
  const { t, trOption } = useLang();
  const [category, setCategory] = useState("");
  const [hype, setHype] = useState("");
  const params: ListReleasesParams = {
    ...(category ? { category: category as ListReleasesParams["category"] } : {}),
    ...(hype ? { hypeLevel: hype as ListReleasesParams["hypeLevel"] } : {}),
  };
  const { data, isLoading, isError, refetch } = useListReleases(params);
  return (
    <div>
      <PageHeader eyebrow={t("relEyebrow")} title={t("relTitle")} italic={t("relItalic")}>
        {t("relSub")}
      </PageHeader>
      <div className="flex flex-wrap gap-2 mb-3">
        <button className="sv-chip" data-active={!category} onClick={() => setCategory("")}>
          {t("allHousesChip")}
        </button>
        {CATEGORIES.map((c) => (
          <button key={c} className="sv-chip" data-active={category === c} onClick={() => setCategory(c)} data-testid={`chip-cat-${c}`}>
            {trOption(c)}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-10">
        <button className="sv-chip" data-active={!hype} onClick={() => setHype("")}>
          {t("anyHypeChip")}
        </button>
        {HYPE.map((h) => (
          <button key={h} className="sv-chip" data-active={hype === h} onClick={() => setHype(h)} data-testid={`chip-hype-${h}`}>
            {trOption(h)}
          </button>
        ))}
      </div>
      {isLoading && (
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skel h-40" />
          ))}
        </div>
      )}
      {isError && <VaultError onRetry={() => refetch()} />}
      {data && data.length === 0 && <VaultEmpty title={t("relEmptyTitle")} body={t("relEmptyBody")} />}
      {data && data.length > 0 && (
        <ol className="relative border-l border-border ml-2 md:ml-4">
          {data.map((r, i) => (
            <li
              key={r.id}
              className="pl-6 md:pl-10 pb-8 relative rise"
              style={{ animationDelay: `${Math.min(i, 10) * 70}ms` }}
              data-testid={`card-release-${r.id}`}
            >
              <span className="absolute -left-[5px] top-2 w-[9px] h-[9px] rotate-45 bg-[hsl(var(--primary))]" />
              <div className="sv-card sv-card-hover p-6 md:p-7 grid sm:grid-cols-[120px_1fr] md:grid-cols-[136px_124px_1fr] gap-5 items-start">
                <div>
                  <p className="font-display text-5xl gold-text leading-none font-medium">{r.releaseYear}</p>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mt-2">{r.releaseWindow}</p>
                </div>
                <BottleVisual brand={r.brand} name={r.name} size="md" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="eyebrow">
                      {r.brand} · {trOption(r.category)}
                    </p>
                    <span className={`text-[10.5px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${hypeStyle[r.hypeLevel]}`}>
                      {trOption(r.hypeLevel)}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl mt-2 text-foreground">{r.name}</h3>
                  <p className="text-sm text-foreground/85 mt-2 leading-relaxed">{r.summary}</p>
                  {r.expectedNotes.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {r.expectedNotes.map((n) => (
                        <NoteChip key={n} note={n} />
                      ))}
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground mt-4">
                    {t("source")}:{" "}
                    {r.sourceUrl ? (
                      <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="gold-text inline-flex items-center gap-0.5 hover:underline font-medium">
                        {r.sourceName}
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ) : (
                      r.sourceName
                    )}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
