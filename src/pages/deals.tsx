import { useEffect, useState } from "react";
import {
  useGetDealsSummary,
  useListFragrances,
  getListFragrancesQueryKey,
  getGetDealsSummaryQueryKey,
  useGetFragrance,
  getGetFragranceQueryKey,
  useUniversalFragranceSearch,
  useCreateOrGetShelf,
  useAddShelfItem,
  getGetShelfQueryKey,
} from "@workspace/api-client-react";
import type { Fragrance, ListFragrancesParams } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Search, Plus, ChevronDown, Sparkles, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { StoreButtons, NotePyramid, VaultEmpty, VaultError, Stat, BottleVisual } from "@/components/common";
import { LuxuryCrest } from "@/components/logo";
import { NoteChip } from "@/components/note-decoder";
import { useLang } from "@/lib/i18n";
import { usd, CATEGORIES, useBrandName } from "@/lib/sv";
import { BRAND_CONFIG } from "@/config/brand";
import { useToast } from "@/hooks/use-toast";

export function useAddToShelf() {
  const ensure = useCreateOrGetShelf();
  const add = useAddShelfItem();
  const qc = useQueryClient();
  const { toast } = useToast();
  return (f: Fragrance) => {
    const doAdd = (token: string) =>
      add.mutate(
        { token, data: { fragranceId: f.id, name: f.name, brand: f.brand, category: f.category, concentration: f.concentration, rating: 4 } },
        {
          onSuccess: () => {
            qc.invalidateQueries({ queryKey: getGetShelfQueryKey(token) });
            toast({ title: "Placed on your shelf", description: `${f.brand} ${f.name}` });
          },
          onError: () => toast({ title: "Couldn't add bottle", description: "Please try again." }),
        },
      );
    const t = localStorage.getItem(BRAND_CONFIG.shelfStorageKey);
    if (t) return doAdd(t);
    ensure.mutate({ data: {} }, { onSuccess: (s) => { localStorage.setItem(BRAND_CONFIG.shelfStorageKey, s.token); doAdd(s.token); } });
  };
}

function Detail({ id, onClose }: { id: number | null; onClose: () => void }) {
  const { t, trOption } = useLang();
  const { data: f, isLoading, isError, refetch } = useGetFragrance(id ?? 0, {
    query: { enabled: !!id, queryKey: getGetFragranceQueryKey(id ?? 0) },
  });
  const addToShelf = useAddToShelf();
  return (
    <Dialog open={!!id} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl bg-card border-border text-foreground max-h-[90dvh] overflow-y-auto shadow-2xl">
        <DialogTitle className="sr-only">Fragrance detail</DialogTitle>
        {isLoading && (
          <div className="space-y-3">
            <div className="skel h-10 w-2/3" />
            <div className="skel h-40" />
          </div>
        )}
        {isError && <VaultError onRetry={() => refetch()} />}
        {f && (
          <div data-testid="dialog-fragrance">
            <div className="flex items-start gap-5">
              <BottleVisual brand={f.brand} name={f.name} size="md" />
              <div className="min-w-0 flex-1">
                <p className="eyebrow">
                  {f.brand} · {trOption(f.category)} · {f.releaseYear}
                </p>
                <h2 className="font-display text-4xl mt-1.5 leading-tight text-foreground">{f.name}</h2>
                <p className="text-xs text-muted-foreground mt-1">
                  {f.concentration} · {f.sizeMl}ml · {t("longevity")} {f.longevity} · {t("projection")} {f.projection}
                </p>
              </div>
            </div>
            <p className="text-sm text-foreground/85 mt-4 leading-relaxed">{f.description}</p>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {f.mainAccords.map((a) => (
                <NoteChip key={a} note={a} />
              ))}
            </div>
            <div className="hairline my-6" />
            <NotePyramid top={f.topNotes} middle={f.middleNotes} base={f.baseNotes} />
            <div className="hairline my-6" />
            <div className="grid grid-cols-3 gap-2 text-center mb-4">
              {(
                [
                  ["FragranceNet", f.fragranceNetPrice],
                  ["Jomashop", f.jomashopPrice],
                  ["MaxAroma", f.maxAromaPrice],
                ] as const
              ).map(([s, p]) => (
                <div
                  key={s}
                  className={`rounded-md border p-3 bg-[#FAF9F6] ${
                    f.bestDiscounter === s ? "border-[hsl(var(--primary))] ring-1 ring-[hsl(var(--primary)/0.25)]" : "border-border"
                  }`}
                >
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{s}</p>
                  <p className="font-display text-2xl mt-1 text-foreground">{usd(p)}</p>
                </div>
              ))}
            </div>
            <StoreButtons
              size="sm"
              name={f.name}
              brand={f.brand}
              urls={{ FragranceNet: f.fragranceNetUrl, Jomashop: f.jomashopUrl, MaxAroma: f.maxAromaUrl }}
            />
            <button
              className="sv-btn sv-btn-quiet w-full mt-3"
              onClick={() => addToShelf(f)}
              data-testid="button-add-shelf-detail"
            >
              <Plus className="w-4 h-4" />
              {t("addToMyShelf")}
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function DealCard({
  f,
  index,
  onDetail,
  onAddShelf,
  badgeLabel,
}: {
  f: Fragrance;
  index: number;
  onDetail: (id: number) => void;
  onAddShelf: (f: Fragrance) => void;
  badgeLabel?: string;
}) {
  const { t, trOption } = useLang();
  return (
    <article
      className={`sv-card sv-card-hover p-6 rise flex flex-col ${
        badgeLabel ? "border-[hsl(var(--primary))] ring-1 ring-[hsl(var(--primary)/0.2)]" : ""
      }`}
      style={{ animationDelay: `${Math.min(index, 10) * 50}ms` }}
      data-testid={`card-fragrance-${f.id}`}
    >
      {badgeLabel && (
        <div className="mb-3 flex items-center justify-between gap-2 pb-2.5 border-b border-border">
          <span className="eyebrow flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            {badgeLabel}
          </span>
          <span className="text-[11px] text-muted-foreground">{t("universalCachedHint")}</span>
        </div>
      )}
      <div className="flex gap-4 sm:gap-5 items-start">
        <BottleVisual brand={f.brand} name={f.name} size="md" />
        <div className="min-w-0 flex-1">
          <div className="flex justify-between gap-2 items-start">
            <div className="min-w-0">
              <p className="eyebrow truncate">
                {f.brand} · {trOption(f.category)}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl mt-1 leading-tight text-foreground">{f.name}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {f.concentration} · {f.sizeMl}ml
              </p>
            </div>
            <span
              className="shrink-0 self-start font-mono text-[10.5px] font-semibold tracking-wider px-2.5 py-1 rounded-full bg-[#141414] text-white"
              data-testid={`badge-save-${f.id}`}
            >
              {t("save")} {Math.round(f.savingsPct)}%
            </span>
          </div>
          <div className="flex items-end gap-5 mt-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{t("retail")}</p>
              <p className="font-mono text-base sm:text-lg line-through text-muted-foreground">{usd(f.retailPrice)}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {t("best")} · {f.bestDiscounter}
              </p>
              <p className="font-display text-3xl sm:text-4xl gold-text font-medium leading-none mt-1">
                {usd(f.bestDiscounterPrice)}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-4">
        {f.mainAccords.slice(0, 5).map((a) => (
          <NoteChip key={a} note={a} />
        ))}
      </div>
      <div className="mt-auto pt-5 space-y-2">
        <StoreButtons
          size="sm"
          name={f.name}
          brand={f.brand}
          urls={{ FragranceNet: f.fragranceNetUrl, Jomashop: f.jomashopUrl, MaxAroma: f.maxAromaUrl }}
          prices={{ FragranceNet: f.fragranceNetPrice, Jomashop: f.jomashopPrice, MaxAroma: f.maxAromaPrice }}
        />
        <div className="grid grid-cols-2 gap-2">
          <button
            className="sv-btn sv-btn-quiet !py-2"
            onClick={() => onDetail(f.id)}
            data-testid={`button-detail-${f.id}`}
          >
            <ChevronDown className="w-3.5 h-3.5" />
            {t("notePyramid")}
          </button>
          <button
            className="sv-btn sv-btn-quiet !py-2"
            onClick={() => onAddShelf(f)}
            data-testid={`button-add-shelf-${f.id}`}
          >
            <Plus className="w-3.5 h-3.5" />
            {t("addToShelf")}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Deals() {
  const { t, trOption } = useLang();
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState<string>("");
  const [sort, setSort] = useState<NonNullable<ListFragrancesParams["sort"]>>("savings_desc");
  const [openId, setOpenId] = useState<number | null>(null);
  const [universalHit, setUniversalHit] = useState<Fragrance | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setQ(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const qc = useQueryClient();
  const { toast } = useToast();
  const summary = useGetDealsSummary();
  const params: ListFragrancesParams = {
    sort,
    ...(q ? { search: q } : {}),
    ...(brand ? { brand } : {}),
    ...(category ? { category: category as ListFragrancesParams["category"] } : {}),
  };
  const list = useListFragrances(params);
  const universal = useUniversalFragranceSearch();
  const addToShelf = useAddToShelf();
  const brandName = useBrandName();
  const s = summary.data;
  const houses = s ? [...s.supportedHouses.designer, ...s.supportedHouses.niche, ...s.supportedHouses.middleEastern].sort() : [];

  const runUniversalSearch = (term?: string) => {
    const query = (term ?? search).trim();
    if (query.length < 2) return;
    universal.mutate(
      { data: { query } },
      {
        onSuccess: (found) => {
          setUniversalHit(found);
          qc.invalidateQueries({ queryKey: getListFragrancesQueryKey() });
          qc.invalidateQueries({ queryKey: getGetDealsSummaryQueryKey() });
        },
        onError: () => {
          toast({ title: "Lookup unavailable", description: "Please try another fragrance name." });
        },
      },
    );
  };

  return (
    <div>
      <header className="pt-10 md:pt-14 pb-8 md:pb-10 text-center flex flex-col items-center">
        <LuxuryCrest name={brandName} />
        <p className="eyebrow rise" style={{ animationDelay: "60ms" }}>
          {t("dealsEyebrow")}
        </p>
        <h1
          className="font-display text-[44px] md:text-[72px] leading-[0.96] mt-4 max-w-4xl text-foreground rise"
          style={{ animationDelay: "120ms" }}
        >
          {t("dealsTitle")} <em className="gold-text">{t("dealsItalic")}</em>
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground rise" style={{ animationDelay: "180ms" }}>
          {t("dealsSub")}
        </p>
      </header>

      <div className="sv-card grid grid-cols-2 md:grid-cols-4 mb-8 rise" style={{ animationDelay: "200ms" }}>
        {summary.isLoading ? (
          [0, 1, 2, 3].map((i) => (
            <div key={i} className="p-5">
              <div className="skel h-14" />
            </div>
          ))
        ) : s ? (
          <>
            <Stat
              label={t("statBottles")}
              value={s.totalFragrances}
              sub={`${s.designerCount} ${trOption("Designer")} · ${s.nicheCount} ${trOption("Niche")} · ${s.middleEasternCount} ME`}
            />
            <Stat label={t("statAvgSaving")} value={`${s.averageSavingsPct.toFixed(1)}%`} />
            <Stat label={t("statDeepestCut")} value={`${s.maxSavingsPct.toFixed(0)}%`} sub={s.maxSavingsFragrance} />
            <Stat label={t("statHouses")} value={houses.length} sub="Designer, Niche, Middle Eastern" />
          </>
        ) : (
          <div className="col-span-4 p-5 text-sm text-muted-foreground">Summary unavailable.</div>
        )}
      </div>

      {/* Search + Universal Lookup Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runUniversalSearch();
        }}
        className="flex flex-col lg:flex-row gap-3 mb-8 sticky top-[76px] z-30 py-3 bg-[#FAF9F6]/92 backdrop-blur-md border-b border-border/60"
      >
        <div className="relative flex-1 flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              className="sv-input !pl-9"
              placeholder={t("searchPlaceholder")}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (!e.target.value.trim()) setUniversalHit(null);
              }}
              data-testid="input-search"
            />
          </div>
          <button
            type="submit"
            disabled={search.trim().length < 2 || universal.isPending}
            className="sv-btn sv-btn-gold shrink-0"
            data-testid="button-universal-search"
          >
            {universal.isPending ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                {t("searchingWorld")}
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                {t("btnSearchWorld")}
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-3 lg:flex gap-2">
          <select className="sv-input lg:w-44" value={brand} onChange={(e) => setBrand(e.target.value)} data-testid="select-brand">
            <option value="">{t("allHouses")}</option>
            {houses.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
          <select className="sv-input lg:w-40" value={category} onChange={(e) => setCategory(e.target.value)} data-testid="select-category">
            <option value="">{t("allCategories")}</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {trOption(c)}
              </option>
            ))}
          </select>
          <select
            className="sv-input lg:w-44"
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            data-testid="select-sort"
          >
            <option value="savings_desc">{t("sortSavings")}</option>
            <option value="price_asc">{t("sortPriceAsc")}</option>
            <option value="price_desc">{t("sortPriceDesc")}</option>
            <option value="name_asc">{t("sortNameAsc")}</option>
          </select>
        </div>
      </form>

      {/* Highlighted Universal Search Result */}
      {universalHit && (
        <div className="mb-8" data-testid="universal-search-result">
          <DealCard
            f={universalHit}
            index={0}
            onDetail={setOpenId}
            onAddShelf={addToShelf}
            badgeLabel={t("universalResultLabel")}
          />
        </div>
      )}

      {list.isLoading && (
        <div className="grid md:grid-cols-2 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="skel h-72" />
          ))}
        </div>
      )}
      {list.isError && <VaultError onRetry={() => list.refetch()} />}
      {list.data && list.data.length === 0 && !universalHit && (
        <VaultEmpty
          title={search.trim() ? `${t("universalEmptyCta")} "${search.trim()}"` : "Nothing on this shelf."}
          body={
            search.trim()
              ? "Fetch its complete fragrance profile, bottle photo, interactive notes, and live discounter links right now."
              : "No bottles match those filters. Loosen the search or try another house."
          }
          action={
            <div className="flex flex-wrap gap-2 justify-center">
              {search.trim().length >= 2 && (
                <button
                  type="button"
                  className="sv-btn sv-btn-gold"
                  disabled={universal.isPending}
                  onClick={() => runUniversalSearch(search)}
                  data-testid="button-universal-empty-cta"
                >
                  <Sparkles className="w-4 h-4" />
                  {universal.isPending ? t("searchingWorld") : `${t("btnSearchWorld")}: ${search.trim()}`}
                </button>
              )}
              <button
                type="button"
                className="sv-btn sv-btn-ghost"
                onClick={() => {
                  setSearch("");
                  setBrand("");
                  setCategory("");
                  setUniversalHit(null);
                }}
              >
                {t("clearFilters")}
              </button>
            </div>
          }
        />
      )}
      {list.data && list.data.length > 0 && (
        <div className="grid md:grid-cols-2 gap-4">
          {list.data
            .filter((f) => !universalHit || f.id !== universalHit.id)
            .map((f, i) => (
              <DealCard key={f.id} f={f} index={i} onDetail={setOpenId} onAddShelf={addToShelf} />
            ))}
        </div>
      )}
      <Detail id={openId} onClose={() => setOpenId(null)} />
    </div>
  );
}
