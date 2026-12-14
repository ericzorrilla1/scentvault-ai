import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useGetAdminSession, getGetAdminSessionQueryKey, useAdminLogin, useAdminLogout,
  useListFragrances, getListFragrancesQueryKey, useCreateFragrance, useUpdateFragrance, useDeleteFragrance,
  useGetSiteSettings, getGetSiteSettingsQueryKey, useUpdateSiteSettings,
  useListReleases, getListReleasesQueryKey, useCreateRelease, useDeleteRelease, getGetDealsSummaryQueryKey,
} from "@workspace/api-client-react";
import type { Fragrance, FragranceInput, ReleaseInput, SiteSettingsUpdate } from "@workspace/api-client-react";
import { Lock, LogOut, Plus, Pencil, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { FlaconMark } from "@/components/logo";
import { VaultError } from "@/components/common";
import { CATEGORIES, HYPE, usd, splitList } from "@/lib/sv";
import { useToast } from "@/hooks/use-toast";

const Label = ({ children }: { children: string }) => <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground block mb-1.5">{children}</span>;

function Gate() {
  const [pw, setPw] = useState("");
  const login = useAdminLogin();
  const qc = useQueryClient();
  return (
    <div className="min-h-[75dvh] flex items-center justify-center">
      <form className="sv-card w-full max-w-sm p-8 md:p-10 text-center rise" onSubmit={(e) => { e.preventDefault(); login.mutate({ data: { password: pw } }, { onSuccess: () => qc.invalidateQueries({ queryKey: getGetAdminSessionQueryKey() }) }); }}>
        <div className="relative inline-block"><div className="absolute inset-0 blur-2xl bg-[hsl(var(--primary)/0.2)] rounded-full" /><FlaconMark size={56} className="relative" /></div>
        <p className="eyebrow mt-6">Curator access</p>
        <h1 className="font-display text-4xl mt-2">The back room.</h1>
        <p className="text-sm text-muted-foreground mt-2">Staff only. Present the house password.</p>
        <div className="relative mt-7">
          <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input type="password" autoFocus className="sv-input !pl-9 text-center tracking-[0.3em]" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••••" data-testid="input-password" />
        </div>
        {login.isError && <p className="text-xs text-[hsl(var(--destructive))] mt-3" data-testid="text-login-error">That key doesn't turn this lock.</p>}
        <button className="sv-btn sv-btn-gold w-full mt-5" disabled={!pw || login.isPending} data-testid="button-login">{login.isPending ? "Unlocking" : "Enter"}</button>
      </form>
    </div>
  );
}

type FForm = Record<"name" | "brand" | "category" | "concentration" | "sizeMl" | "retailPrice" | "fragranceNetPrice" | "jomashopPrice" | "maxAromaPrice" | "fragranceNetUrl" | "jomashopUrl" | "maxAromaUrl" | "mainAccords" | "topNotes" | "middleNotes" | "baseNotes" | "longevity" | "projection" | "releaseYear" | "description", string>;
const emptyF: FForm = { name: "", brand: "", category: "Designer", concentration: "EDP", sizeMl: "100", retailPrice: "", fragranceNetPrice: "", jomashopPrice: "", maxAromaPrice: "", fragranceNetUrl: "", jomashopUrl: "", maxAromaUrl: "", mainAccords: "", topNotes: "", middleNotes: "", baseNotes: "", longevity: "", projection: "", releaseYear: String(new Date().getFullYear()), description: "" };
const toForm = (f: Fragrance): FForm => ({ ...emptyF, ...Object.fromEntries(Object.entries(f).map(([k, v]) => [k, Array.isArray(v) ? v.join(", ") : v == null ? "" : String(v)])) } as FForm);
const toInput = (f: FForm): FragranceInput => {
  const n = (s: string) => (s.trim() === "" ? null : Number(s));
  return { name: f.name, brand: f.brand, category: f.category as FragranceInput["category"], concentration: f.concentration, sizeMl: Number(f.sizeMl) || undefined, retailPrice: Number(f.retailPrice), fragranceNetPrice: n(f.fragranceNetPrice), jomashopPrice: n(f.jomashopPrice), maxAromaPrice: n(f.maxAromaPrice), fragranceNetUrl: f.fragranceNetUrl, jomashopUrl: f.jomashopUrl, maxAromaUrl: f.maxAromaUrl, mainAccords: splitList(f.mainAccords), topNotes: splitList(f.topNotes), middleNotes: splitList(f.middleNotes), baseNotes: splitList(f.baseNotes), longevity: f.longevity, projection: f.projection, releaseYear: Number(f.releaseYear) || undefined, description: f.description };
};

function FragranceDialog({ editing, open, onClose }: { editing: Fragrance | null; open: boolean; onClose: () => void }) {
  const [f, setF] = useState<FForm>(emptyF);
  useEffect(() => { if (open) setF(editing ? toForm(editing) : emptyF); }, [open, editing]);
  const create = useCreateFragrance(); const update = useUpdateFragrance();
  const qc = useQueryClient(); const { toast } = useToast();
  const done = () => { qc.invalidateQueries({ queryKey: getListFragrancesQueryKey() }); qc.invalidateQueries({ queryKey: getGetDealsSummaryQueryKey() }); toast({ title: editing ? "Fragrance updated" : "Fragrance added" }); onClose(); };
  const err = () => toast({ title: "Save failed", description: "Check required fields." });
  const field = (k: keyof FForm, label: string, cls = "") => (
    <label className={cls}><Label>{label}</Label><input className="sv-input" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} data-testid={`input-f-${k}`} /></label>
  );
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-3xl bg-card border-border text-foreground max-h-[92dvh] overflow-y-auto shadow-2xl">
        <DialogTitle className="font-display text-3xl font-normal">{editing ? `Edit ${editing.name}` : "New catalog bottle"}</DialogTitle>
        <form className="grid grid-cols-2 md:grid-cols-4 gap-3" onSubmit={(e) => { e.preventDefault(); const d = toInput(f); if (editing) update.mutate({ id: editing.id, data: d }, { onSuccess: done, onError: err }); else create.mutate({ data: d }, { onSuccess: done, onError: err }); }}>
          {field("name", "Name", "col-span-2")}{field("brand", "House", "col-span-2")}
          <label><Label>Category</Label><select className="sv-input" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
          {field("concentration", "Concentration")}{field("sizeMl", "Size ml")}{field("releaseYear", "Year")}
          {field("retailPrice", "Retail $")}{field("fragranceNetPrice", "FragranceNet $")}{field("jomashopPrice", "Jomashop $")}{field("maxAromaPrice", "MaxAroma $")}
          {field("fragranceNetUrl", "FragranceNet URL", "col-span-2 md:col-span-4")}{field("jomashopUrl", "Jomashop URL", "col-span-2 md:col-span-4")}{field("maxAromaUrl", "MaxAroma URL", "col-span-2 md:col-span-4")}
          {field("mainAccords", "Accords (comma)", "col-span-2 md:col-span-4")}{field("topNotes", "Top notes", "col-span-2")}{field("middleNotes", "Heart notes", "col-span-2")}{field("baseNotes", "Base notes", "col-span-2")}
          {field("longevity", "Longevity")}{field("projection", "Projection")}
          <label className="col-span-2 md:col-span-4"><Label>Description</Label><textarea className="sv-input resize-none min-h-[80px]" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></label>
          <button className="sv-btn sv-btn-gold col-span-2 md:col-span-4" disabled={!f.name || !f.brand || !f.retailPrice || create.isPending || update.isPending} data-testid="button-f-save">Save bottle</button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function CatalogTab() {
  const { data, isLoading, isError, refetch } = useListFragrances({ sort: "name_asc" });
  const del = useDeleteFragrance(); const qc = useQueryClient();
  const [open, setOpen] = useState(false); const [editing, setEditing] = useState<Fragrance | null>(null);
  return (
    <div>
      <div className="flex justify-between items-center mb-4"><p className="text-sm text-muted-foreground">{data?.length ?? 0} bottles in the catalog</p><button className="sv-btn sv-btn-gold" onClick={() => { setEditing(null); setOpen(true); }} data-testid="button-new-fragrance"><Plus className="w-4 h-4" />Add bottle</button></div>
      {isLoading && <div className="skel h-64" />}
      {isError && <VaultError onRetry={() => refetch()} />}
      <div className="sv-card divide-y divide-border">
        {data?.map((f) => (
          <div key={f.id} className="flex items-center gap-4 p-4 hover:bg-[hsl(var(--primary)/0.03)] transition-colors" data-testid={`row-fragrance-${f.id}`}>
            <div className="flex-1 min-w-0"><p className="font-display text-xl truncate">{f.name}</p><p className="text-xs text-muted-foreground">{f.brand} · {f.category}</p></div>
            <div className="hidden sm:block text-right font-mono text-xs"><span className="line-through text-muted-foreground mr-2">{usd(f.retailPrice)}</span><span className="gold-text">{usd(f.bestDiscounterPrice)}</span></div>
            <button className="sv-btn sv-btn-quiet !p-2" onClick={() => { setEditing(f); setOpen(true); }} data-testid={`button-edit-f-${f.id}`}><Pencil className="w-3.5 h-3.5" /></button>
            <button className="sv-btn sv-btn-quiet !p-2 hover:!text-[hsl(var(--destructive))]" onClick={() => confirm(`Delete ${f.name}?`) && del.mutate({ id: f.id }, { onSuccess: () => { qc.invalidateQueries({ queryKey: getListFragrancesQueryKey() }); qc.invalidateQueries({ queryKey: getGetDealsSummaryQueryKey() }); } })} data-testid={`button-delete-f-${f.id}`}><Trash2 className="w-3.5 h-3.5" /></button>
          </div>
        ))}
      </div>
      <FragranceDialog open={open} editing={editing} onClose={() => setOpen(false)} />
    </div>
  );
}

function SettingsTab() {
  const { data, isLoading } = useGetSiteSettings();
  const [s, setS] = useState<SiteSettingsUpdate>({});
  useEffect(() => { if (data) setS({ brandName: data.brandName, fragranceNetAffiliateId: data.fragranceNetAffiliateId, jomashopAffiliateId: data.jomashopAffiliateId, maxAromaAffiliateId: data.maxAromaAffiliateId, fragranceNetTemplate: data.fragranceNetTemplate, jomashopTemplate: data.jomashopTemplate, maxAromaTemplate: data.maxAromaTemplate }); }, [data]);
  const upd = useUpdateSiteSettings(); const qc = useQueryClient(); const { toast } = useToast();
  if (isLoading || !data) return <div className="skel h-80" />;
  const inp = (k: keyof SiteSettingsUpdate, label: string) => <label><Label>{label}</Label><input className="sv-input font-mono !text-xs" value={s[k] ?? ""} onChange={(e) => setS({ ...s, [k]: e.target.value })} data-testid={`input-s-${k}`} /></label>;
  return (
    <form className="grid lg:grid-cols-[1fr_300px] gap-6" onSubmit={(e) => { e.preventDefault(); upd.mutate({ data: s }, { onSuccess: () => { qc.invalidateQueries({ queryKey: getGetSiteSettingsQueryKey() }); toast({ title: "Settings saved" }); }, onError: () => toast({ title: "Save failed" }) }); }}>
      <div className="sv-card p-6 space-y-5">
        <label><Label>Brand name</Label><input className="sv-input font-display !text-2xl" value={s.brandName ?? ""} onChange={(e) => setS({ ...s, brandName: e.target.value })} data-testid="input-s-brandName" /></label>
        <div className="hairline" />
        {(["fragranceNet", "jomashop", "maxAroma"] as const).map((p) => (
          <div key={p} className="grid md:grid-cols-[180px_1fr] gap-3">
            {inp(`${p}AffiliateId` as keyof SiteSettingsUpdate, `${p === "fragranceNet" ? "FragranceNet" : p === "jomashop" ? "Jomashop" : "MaxAroma"} ID`)}
            {inp(`${p}Template` as keyof SiteSettingsUpdate, "URL template")}
          </div>
        ))}
        <button className="sv-btn sv-btn-gold" disabled={upd.isPending} data-testid="button-save-settings">Save settings</button>
      </div>
      <div className="sv-card p-6 h-fit">
        <p className="eyebrow">Telegram alerts</p>
        <div className="flex items-center gap-3 mt-4">
          <span className={`w-2.5 h-2.5 rounded-full ${data.telegramConfigured ? "bg-[hsl(150_40%_50%)] breathe" : "bg-muted-foreground/40"}`} />
          <span className="font-display text-2xl" data-testid="status-telegram">{data.telegramConfigured ? "Connected" : "Not connected"}</span>
        </div>
        <p className="text-xs text-muted-foreground mt-3 leading-relaxed">{data.telegramConfigured ? "Every affiliate click sends a private alert." : "Set the Telegram bot token and chat ID on the server to receive click alerts."}</p>
      </div>
    </form>
  );
}

function ReleasesTab() {
  const { data, isLoading } = useListReleases();
  const create = useCreateRelease(); const del = useDeleteRelease(); const qc = useQueryClient(); const { toast } = useToast();
  const blank = { name: "", brand: "", category: "Designer", releaseYear: String(new Date().getFullYear()), releaseWindow: "", expectedNotes: "", hypeLevel: "Moderate", summary: "", sourceName: "", sourceUrl: "" };
  const [r, setR] = useState(blank);
  const inv = () => qc.invalidateQueries({ queryKey: getListReleasesQueryKey() });
  const submit = () => {
    const d: ReleaseInput = { name: r.name, brand: r.brand, category: r.category as ReleaseInput["category"], releaseYear: Number(r.releaseYear), releaseWindow: r.releaseWindow, expectedNotes: splitList(r.expectedNotes), hypeLevel: r.hypeLevel as ReleaseInput["hypeLevel"], summary: r.summary, sourceName: r.sourceName, sourceUrl: r.sourceUrl || null };
    create.mutate({ data: d }, { onSuccess: () => { inv(); setR(blank); toast({ title: "Release added" }); }, onError: () => toast({ title: "Couldn't add release" }) });
  };
  const i = (k: keyof typeof blank, label: string, cls = "") => <label className={cls}><Label>{label}</Label><input className="sv-input" value={r[k]} onChange={(e) => setR({ ...r, [k]: e.target.value })} data-testid={`input-r-${k}`} /></label>;
  return (
    <div className="grid lg:grid-cols-[380px_1fr] gap-6">
      <form className="sv-card p-6 grid grid-cols-2 gap-3 h-fit" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        {i("name", "Name", "col-span-2")}{i("brand", "House", "col-span-2")}
        <label><Label>Category</Label><select className="sv-input" value={r.category} onChange={(e) => setR({ ...r, category: e.target.value })}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label><Label>Hype</Label><select className="sv-input" value={r.hypeLevel} onChange={(e) => setR({ ...r, hypeLevel: e.target.value })}>{HYPE.map((c) => <option key={c}>{c}</option>)}</select></label>
        {i("releaseYear", "Year")}{i("releaseWindow", "Window")}
        {i("expectedNotes", "Expected notes (comma)", "col-span-2")}
        <label className="col-span-2"><Label>Summary</Label><textarea className="sv-input resize-none min-h-[70px]" value={r.summary} onChange={(e) => setR({ ...r, summary: e.target.value })} /></label>
        {i("sourceName", "Source")}{i("sourceUrl", "Source URL")}
        <button className="sv-btn sv-btn-gold col-span-2" disabled={!r.name || !r.brand || create.isPending} data-testid="button-add-release">Add release</button>
      </form>
      <div className="sv-card divide-y divide-border h-fit">
        {isLoading && <div className="skel h-40 m-4" />}
        {data?.length === 0 && <p className="p-6 text-sm text-muted-foreground">No releases yet.</p>}
        {data?.map((x) => (
          <div key={x.id} className="flex items-center gap-4 p-4" data-testid={`row-release-${x.id}`}>
            <span className="font-display text-2xl gold-text w-14">{x.releaseYear}</span>
            <div className="flex-1 min-w-0"><p className="font-display text-xl truncate">{x.name}</p><p className="text-xs text-muted-foreground">{x.brand} · {x.hypeLevel}</p></div>
            <button className="sv-btn sv-btn-quiet !p-2 hover:!text-[hsl(var(--destructive))]" onClick={() => confirm(`Delete ${x.name}?`) && del.mutate({ id: x.id }, { onSuccess: inv })} data-testid={`button-delete-r-${x.id}`}><Trash2 className="w-3.5 h-3.5" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Admin() {
  const { data, isLoading } = useGetAdminSession();
  const logout = useAdminLogout(); const qc = useQueryClient();
  const [tab, setTab] = useState<"catalog" | "settings" | "releases">("catalog");
  if (isLoading) return <div className="min-h-[60dvh] flex items-center justify-center"><FlaconMark size={56} className="breathe" /></div>;
  if (!data?.authenticated) return <Gate />;
  return (
    <div className="pt-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div><p className="eyebrow">Curator console</p><h1 className="font-display text-5xl md:text-6xl mt-2">The back room.</h1></div>
        <button className="sv-btn sv-btn-quiet" onClick={() => logout.mutate(undefined, { onSuccess: () => qc.invalidateQueries({ queryKey: getGetAdminSessionQueryKey() }) })} data-testid="button-logout"><LogOut className="w-4 h-4" />Sign out</button>
      </div>
      <div className="flex gap-2 mb-6 overflow-x-auto">
        {([["catalog", "Catalog"], ["settings", "Affiliate & Brand"], ["releases", "Releases"]] as const).map(([k, l]) => <button key={k} className="sv-chip" data-active={tab === k} onClick={() => setTab(k)} data-testid={`tab-${k}`}>{l}</button>)}
      </div>
      {tab === "catalog" && <CatalogTab />}
      {tab === "settings" && <SettingsTab />}
      {tab === "releases" && <ReleasesTab />}
    </div>
  );
}
