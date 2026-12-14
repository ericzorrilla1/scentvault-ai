import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "wouter";
import { useQueryClient } from "@tanstack/react-query";
import { useCreateOrGetShelf, useGetShelf, getGetShelfQueryKey, useAddShelfItem, useUpdateShelfItem, useRemoveShelfItem, useShareShelf, useListFragrances } from "@workspace/api-client-react";
import type { DigitalShelf, ShelfItem, ShelfItemInput } from "@workspace/api-client-react";
import { Star, Crown, Trash2, Pencil, Plus, Share2, Download, Copy, Search } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { PageHeader, VaultEmpty, VaultError, BottleVisual } from "@/components/common";
import { useLang } from "@/lib/i18n";
import { BRAND_CONFIG } from "@/config/brand";
import { CATEGORIES, useBrandName } from "@/lib/sv";
import { useToast } from "@/hooks/use-toast";

const SEASONS = ["All-Year", "Deep Winter / Cold", "Spring / Fall", "Summer / Hot"];

function Stars({ value, onChange, id }: { value: number; onChange?: (n: number) => void; id: string }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" disabled={!onChange} onClick={() => onChange?.(n)} className="p-0.5 transition-transform hover:scale-110 disabled:hover:scale-100 disabled:cursor-default" data-testid={`star-${id}-${n}`}>
          <Star className={`w-4 h-4 ${n <= value ? "fill-[hsl(var(--primary))] text-[hsl(var(--primary))]" : "text-muted-foreground/40"}`} />
        </button>
      ))}
    </div>
  );
}

function AddDialog({ open, onClose, token }: { open: boolean; onClose: () => void; token: string }) {
  const [mode, setMode] = useState<"catalog" | "custom">("catalog");
  const [q, setQ] = useState("");
  const [form, setForm] = useState<ShelfItemInput>({ name: "", brand: "", category: "Designer", concentration: "EDP", rating: 4, wearSeason: "All-Year", personalNote: "" });
  const catalog = useListFragrances(q ? { search: q } : undefined);
  const add = useAddShelfItem();
  const qc = useQueryClient();
  const { toast } = useToast();
  const submit = (data: ShelfItemInput) =>
    add.mutate({ token, data }, {
      onSuccess: () => { qc.invalidateQueries({ queryKey: getGetShelfQueryKey(token) }); toast({ title: "Placed on your shelf", description: `${data.brand} ${data.name}` }); onClose(); setForm({ ...form, name: "", brand: "", personalNote: "" }); },
      onError: () => toast({ title: "Couldn't add bottle" }),
    });
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-xl bg-card border-border text-foreground max-h-[90dvh] overflow-y-auto shadow-2xl">
        <DialogTitle className="font-display text-3xl font-normal">Add a bottle</DialogTitle>
        <div className="flex gap-2">
          <button className="sv-chip" data-active={mode === "catalog"} onClick={() => setMode("catalog")} data-testid="tab-catalog">From catalog</button>
          <button className="sv-chip" data-active={mode === "custom"} onClick={() => setMode("custom")} data-testid="tab-custom">Custom bottle</button>
        </div>
        {mode === "catalog" ? (
          <div>
            <div className="relative"><Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" /><input className="sv-input !pl-9" placeholder="Search the catalog" value={q} onChange={(e) => setQ(e.target.value)} data-testid="input-catalog-search" /></div>
            <div className="mt-3 max-h-80 overflow-y-auto divide-y divide-border">
              {catalog.isLoading && [0, 1, 2].map((i) => <div key={i} className="skel h-12 my-2" />)}
              {catalog.data?.length === 0 && <p className="text-sm text-muted-foreground py-6 text-center">No match — try a custom bottle.</p>}
              {catalog.data?.map((f) => (
                <button key={f.id} disabled={add.isPending} className="w-full flex items-center justify-between py-3 px-1 text-left hover:bg-[hsl(var(--primary)/0.05)] transition-colors" onClick={() => submit({ fragranceId: f.id, name: f.name, brand: f.brand, category: f.category, concentration: f.concentration, rating: 4, wearSeason: "All-Year" })} data-testid={`button-pick-${f.id}`}>
                  <span><span className="block font-display text-xl">{f.name}</span><span className="text-xs text-muted-foreground">{f.brand} · {f.category}</span></span>
                  <Plus className="w-4 h-4 gold-text" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <form className="grid grid-cols-2 gap-3" onSubmit={(e) => { e.preventDefault(); if (form.name && form.brand) submit(form); }}>
            <input className="sv-input col-span-2" placeholder="Fragrance name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required data-testid="input-custom-name" />
            <input className="sv-input" placeholder="House" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} required data-testid="input-custom-brand" />
            <select className="sv-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as ShelfItemInput["category"] })} data-testid="select-custom-category">{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
            <input className="sv-input" placeholder="Concentration" value={form.concentration} onChange={(e) => setForm({ ...form, concentration: e.target.value })} />
            <select className="sv-input" value={form.wearSeason} onChange={(e) => setForm({ ...form, wearSeason: e.target.value })}>{SEASONS.map((s) => <option key={s}>{s}</option>)}</select>
            <textarea className="sv-input col-span-2 resize-none" placeholder="Personal note" value={form.personalNote} onChange={(e) => setForm({ ...form, personalNote: e.target.value })} />
            <div className="col-span-2 flex items-center justify-between"><Stars id="custom" value={form.rating} onChange={(n) => setForm({ ...form, rating: n })} /><button className="sv-btn sv-btn-gold" disabled={add.isPending} data-testid="button-custom-submit">Add bottle</button></div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

function EditDialog({ item, token, onClose }: { item: ShelfItem | null; token: string; onClose: () => void }) {
  const [season, setSeason] = useState("All-Year");
  const [note, setNote] = useState("");
  useEffect(() => { if (item) { setSeason(item.wearSeason || "All-Year"); setNote(item.personalNote); } }, [item]);
  const upd = useUpdateShelfItem();
  const qc = useQueryClient();
  return (
    <Dialog open={!!item} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md bg-card border-border text-foreground shadow-2xl">
        <DialogTitle className="font-display text-3xl font-normal">{item?.name}</DialogTitle>
        <select className="sv-input" value={season} onChange={(e) => setSeason(e.target.value)} data-testid="select-edit-season">{SEASONS.map((s) => <option key={s}>{s}</option>)}</select>
        <textarea className="sv-input min-h-[110px] resize-none" placeholder="When do you reach for it?" value={note} onChange={(e) => setNote(e.target.value)} data-testid="input-edit-note" />
        <button className="sv-btn sv-btn-gold" disabled={upd.isPending} data-testid="button-edit-save" onClick={() => item && upd.mutate({ token, itemId: item.id, data: { wearSeason: season, personalNote: note } }, { onSuccess: () => { qc.invalidateQueries({ queryKey: getGetShelfQueryKey(token) }); onClose(); } })}>Save</button>
      </DialogContent>
    </Dialog>
  );
}

function drawCard(shelf: DigitalShelf, owner: string, brand: string): string {
  const W = 1080, H = 1350, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d")!;
  const bg = x.createRadialGradient(W * 0.8, 0, 50, W * 0.5, H * 0.5, H);
  bg.addColorStop(0, "#2a2114"); bg.addColorStop(0.5, "#110e0b"); bg.addColorStop(1, "#0a0907");
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  const gold = x.createLinearGradient(0, 0, 0, H); gold.addColorStop(0, "#ecd08f"); gold.addColorStop(1, "#b48a45");
  x.strokeStyle = "rgba(212,174,106,.45)"; x.lineWidth = 2; x.strokeRect(40, 40, W - 80, H - 80);
  x.strokeStyle = "rgba(212,174,106,.18)"; x.strokeRect(54, 54, W - 108, H - 108);
  // flacon
  x.save(); x.translate(W / 2 - 64, 110); x.scale(2, 2);
  const g2 = x.createLinearGradient(0, 0, 0, 64); g2.addColorStop(0, "#ecd08f"); g2.addColorStop(1, "#b48a45");
  x.fillStyle = g2; x.strokeStyle = g2;
  x.fillRect(28, 6, 8, 7); x.fillRect(24.5, 13, 15, 5);
  x.lineWidth = 2.2; x.beginPath(); x.moveTo(19, 22); x.lineTo(45, 22); x.lineTo(48.5, 28.5); x.lineTo(48.5, 52); x.quadraticCurveTo(48.5, 57, 43.5, 57); x.lineTo(20.5, 57); x.quadraticCurveTo(15.5, 57, 15.5, 52); x.lineTo(15.5, 28.5); x.closePath(); x.stroke();
  x.beginPath(); x.moveTo(32, 29); x.lineTo(37.5, 38.5); x.lineTo(32, 48); x.lineTo(26.5, 38.5); x.closePath(); x.fill();
  x.restore();
  x.textAlign = "center";
  x.fillStyle = "#f3ead8"; x.font = "500 44px 'Cormorant Garamond', Georgia, serif"; x.fillText(brand, W / 2, 280);
  x.fillStyle = "#d4ae6a"; x.font = "500 18px 'JetBrains Mono', monospace"; x.fillText("THE  DIGITAL  SHELF  OF", W / 2, 370);
  x.fillStyle = "#f3ead8"; x.font = "italic 500 86px 'Cormorant Garamond', Georgia, serif"; x.fillText(owner || "A Private Collector", W / 2, 460, W - 160);
  const items = shelf.items; const avg = items.length ? items.reduce((a, b) => a + b.rating, 0) / items.length : 0;
  const stats: [string, string][] = [[String(items.length), "BOTTLES"], [avg.toFixed(1), "AVG RATING"], [String(items.filter((i) => i.isSignature).length), "SIGNATURES"]];
  stats.forEach(([v, l], i) => {
    const cx = W / 2 + (i - 1) * 290;
    x.fillStyle = gold; x.font = "500 96px 'Cormorant Garamond', Georgia, serif"; x.fillText(v, cx, 640);
    x.fillStyle = "#8f846f"; x.font = "500 16px 'JetBrains Mono', monospace"; x.fillText(l, cx, 680);
  });
  const lg = x.createLinearGradient(140, 0, W - 140, 0); lg.addColorStop(0, "rgba(212,174,106,0)"); lg.addColorStop(0.5, "rgba(212,174,106,.6)"); lg.addColorStop(1, "rgba(212,174,106,0)");
  x.fillStyle = lg; x.fillRect(140, 740, W - 280, 1);
  x.fillStyle = "#d4ae6a"; x.font = "500 16px 'JetBrains Mono', monospace"; x.fillText("TOP  RATED", W / 2, 800);
  const top = [...items].sort((a, b) => Number(b.isSignature) - Number(a.isSignature) || b.rating - a.rating).slice(0, 5);
  x.textAlign = "left";
  top.forEach((it, i) => {
    const y = 870 + i * 76;
    x.fillStyle = "#d4ae6a"; x.font = "italic 40px 'Cormorant Garamond', Georgia, serif"; x.fillText(["I", "II", "III", "IV", "V"][i], 150, y);
    x.fillStyle = "#f3ead8"; x.font = "500 38px 'Cormorant Garamond', Georgia, serif"; x.fillText(it.name, 240, y, 520);
    x.fillStyle = "#8f846f"; x.font = "400 18px Manrope, sans-serif"; x.fillText(it.brand.toUpperCase() + (it.isSignature ? "  ·  SIGNATURE" : ""), 240, y + 28, 520);
    x.textAlign = "right"; x.fillStyle = "#d4ae6a"; x.font = "26px serif"; x.fillText("★".repeat(it.rating) + "☆".repeat(5 - it.rating), W - 150, y); x.textAlign = "left";
  });
  x.textAlign = "center"; x.fillStyle = "#6f6656"; x.font = "500 15px 'JetBrains Mono', monospace";
  x.fillText(BRAND_CONFIG.tagline.toUpperCase(), W / 2, H - 90);
  return c.toDataURL("image/png");
}

function ShareDialog({ open, onClose, shelf }: { open: boolean; onClose: () => void; shelf: DigitalShelf }) {
  const brand = useBrandName();
  const share = useShareShelf();
  const [owner, setOwner] = useState(shelf.ownerName);
  const [img, setImg] = useState("");
  const { toast } = useToast();
  const shareRef = useRef(share.mutate); shareRef.current = share.mutate;
  useEffect(() => {
    if (!open) return;
    shareRef.current({ token: shelf.token, data: { ownerName: owner || undefined, bottleCount: shelf.items.length } });
    document.fonts?.ready.then(() => setImg(drawCard(shelf, owner, brand)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  useEffect(() => { if (open) setImg(drawCard(shelf, owner, brand)); }, [owner, brand, shelf, open]);
  const url = share.data?.shareUrl || `${window.location.origin}${import.meta.env.BASE_URL.replace(/\/$/, "")}/shelf/${shelf.token}`;
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-3xl bg-card border-border text-foreground max-h-[92dvh] overflow-y-auto shadow-2xl">
        <DialogTitle className="font-display text-3xl font-normal">Share your shelf</DialogTitle>
        <div className="grid md:grid-cols-[1fr_1fr] gap-6">
          {img ? <img src={img} alt="Shelf card" className="w-full rounded-md border border-border" data-testid="img-share-card" /> : <div className="skel aspect-[4/5]" />}
          <div className="flex flex-col gap-4">
            <div><p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-2">Collector name on card</p><input className="sv-input" value={owner} onChange={(e) => setOwner(e.target.value)} placeholder="Your name" data-testid="input-owner" /></div>
            <a href={img} download={`scentvault-shelf-${shelf.token.slice(0, 6)}.png`} className="sv-btn sv-btn-gold" data-testid="button-download"><Download className="w-4 h-4" />Download PNG</a>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-2">Share link</p>
              <div className="flex gap-2">
                <input readOnly className="sv-input font-mono !text-xs" value={share.isPending ? "Sealing link…" : url} data-testid="input-share-url" />
                <button className="sv-btn sv-btn-ghost !px-3" onClick={() => { navigator.clipboard.writeText(url); toast({ title: "Link copied" }); }} data-testid="button-copy"><Copy className="w-4 h-4" /></button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">Anyone with the link can view your shelf. Only this browser can edit it.</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Shelf() {
  const { t, trOption } = useLang();
  const params = useParams<{ token?: string }>();
  const [myToken, setMyToken] = useState<string | null>(() => localStorage.getItem(BRAND_CONFIG.shelfStorageKey));
  const create = useCreateOrGetShelf();
  const createRef = useRef(create.mutate); createRef.current = create.mutate;
  const started = useRef(false);
  useEffect(() => {
    if (params.token || myToken || started.current) return;
    started.current = true;
    createRef.current({ data: {} }, { onSuccess: (s) => { localStorage.setItem(BRAND_CONFIG.shelfStorageKey, s.token); setMyToken(s.token); } });
  }, [params.token, myToken]);
  const token = params.token || myToken || "";
  const editable = !params.token || params.token === myToken;
  const { data: shelf, isLoading, isError, refetch } = useGetShelf(token, { query: { enabled: !!token, queryKey: getGetShelfQueryKey(token) } });
  const upd = useUpdateShelfItem();
  const rm = useRemoveShelfItem();
  const qc = useQueryClient();
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<ShelfItem | null>(null);
  const [sharing, setSharing] = useState(false);
  const refresh = () => qc.invalidateQueries({ queryKey: getGetShelfQueryKey(token) });
  const items = shelf?.items ?? [];
  const avg = items.length ? items.reduce((a, b) => a + b.rating, 0) / items.length : 0;
  const sorted = [...items].sort((a, b) => Number(b.isSignature) - Number(a.isSignature) || b.rating - a.rating);

  return (
    <div>
      <PageHeader eyebrow={editable ? t("shelfEyebrow") : t("shelfSharedEyebrow")} title={editable ? t("shelfTitle") : `${shelf?.ownerName || "A collector"}'s`} italic={editable ? t("shelfItalic") : "shelf."}>
        {editable ? t("shelfSub") : t("shelfSharedSub")}
      </PageHeader>
      {(isLoading || create.isPending || (!token && !create.isError)) && <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{[0, 1, 2].map((i) => <div key={i} className="skel h-56" />)}</div>}
      {(isError || create.isError) && <VaultError message="We couldn't open this shelf." onRetry={() => (create.isError ? (started.current = false, create.reset(), setMyToken(null)) : refetch())} />}
      {shelf && (
        <>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="flex gap-10">
              <div><p className="font-display text-5xl gold-text font-medium" data-testid="text-bottle-count">{items.length}</p><p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{t("bottles")}</p></div>
              <div><p className="font-display text-5xl gold-text font-medium" data-testid="text-avg-rating">{avg.toFixed(1)}</p><p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{t("avgRating")}</p></div>
            </div>
            {editable ? (
              <div className="flex gap-2">
                <button className="sv-btn sv-btn-ghost" onClick={() => setAdding(true)} data-testid="button-add-bottle"><Plus className="w-4 h-4" />{t("addBottle")}</button>
                <button className="sv-btn sv-btn-gold" onClick={() => setSharing(true)} disabled={!items.length} data-testid="button-share"><Share2 className="w-4 h-4" />{t("shareShelf")}</button>
              </div>
            ) : <Link href="/shelf" className="sv-btn sv-btn-gold" data-testid="link-own-shelf">{t("startOwnShelf")}</Link>}
          </div>
          {items.length === 0 ? (
            <VaultEmpty title={t("shelfEmptyTitle")} body={t("shelfEmptyBody")} action={editable && <button className="sv-btn sv-btn-gold" onClick={() => setAdding(true)}>{t("placeFirstBottle")}</button>} />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sorted.map((it, i) => (
                <article key={it.id} className={`sv-card sv-card-hover p-6 rise flex flex-col ${it.isSignature ? "!border-[hsl(var(--primary))]" : ""}`} style={{ animationDelay: `${Math.min(i, 9) * 60}ms` }} data-testid={`card-shelf-${it.id}`}>
                  <div className="flex gap-4 items-start">
                    <BottleVisual brand={it.brand} name={it.name} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between items-start gap-2">
                        <p className="eyebrow truncate">{it.brand}</p>
                        {it.isSignature && <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-widest gold-text flex items-center gap-1"><Crown className="w-3 h-3" />{t("signature")}</span>}
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl mt-1 leading-tight text-foreground">{it.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{trOption(it.category)} · {it.concentration}{it.wearSeason ? ` · ${trOption(it.wearSeason)}` : ""}</p>
                      <div className="mt-2.5"><Stars id={String(it.id)} value={it.rating} onChange={editable ? (n) => upd.mutate({ token, itemId: it.id, data: { rating: n } }, { onSuccess: refresh }) : undefined} /></div>
                    </div>
                  </div>
                  {it.personalNote && <p className="font-display italic text-lg text-foreground/80 mt-4 leading-snug">"{it.personalNote}"</p>}
                  {editable && (
                    <div className="mt-auto pt-5 flex gap-2">
                      <button className={`sv-btn !py-2 !px-3 flex-1 ${it.isSignature ? "sv-btn-gold" : "sv-btn-quiet"}`} onClick={() => upd.mutate({ token, itemId: it.id, data: { isSignature: !it.isSignature } }, { onSuccess: refresh })} data-testid={`button-signature-${it.id}`}><Crown className="w-3.5 h-3.5" />{it.isSignature ? t("signature") : t("markSignature")}</button>
                      <button className="sv-btn sv-btn-quiet !py-2 !px-3" onClick={() => setEditing(it)} data-testid={`button-edit-${it.id}`}><Pencil className="w-3.5 h-3.5" /></button>
                      <button className="sv-btn sv-btn-quiet !py-2 !px-3 hover:!text-[hsl(var(--destructive))]" onClick={() => { if (confirm(`Remove ${it.name} from your shelf?`)) rm.mutate({ token, itemId: it.id }, { onSuccess: refresh }); }} data-testid={`button-remove-${it.id}`}><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
          {editable && <AddDialog open={adding} onClose={() => setAdding(false)} token={token} />}
          {editable && <EditDialog item={editing} token={token} onClose={() => setEditing(null)} />}
          {editable && sharing && <ShareDialog open={sharing} onClose={() => setSharing(false)} shelf={shelf} />}
        </>
      )}
    </div>
  );
}
