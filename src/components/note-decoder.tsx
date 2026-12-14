import { createContext, useContext, useState, type ReactNode } from "react";
import { FlaskConical, Search, Sparkles, BookOpen } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { SCENT_NOTES, resolveScentNote, type ScentNoteInfo } from "@/lib/notesData";
import { useLang } from "@/lib/i18n";

interface NoteDecoderContextValue {
  openNote: (noteName: string) => void;
  openExplorer: () => void;
}

const NoteDecoderContext = createContext<NoteDecoderContextValue>({
  openNote: () => {},
  openExplorer: () => {},
});

export function useNoteDecoder() {
  return useContext(NoteDecoderContext);
}

export function NoteChip({
  note,
  variant = "tag",
  className = "",
}: {
  note: string;
  variant?: "tag" | "inline";
  className?: string;
}) {
  const { openNote } = useNoteDecoder();
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        openNote(note);
      }}
      className={
        variant === "inline"
          ? `inline-flex items-center gap-1 rounded-full border border-border bg-secondary/70 px-2.5 py-0.5 text-[12px] text-foreground/90 hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary)/0.08)] transition-colors cursor-pointer ${className}`
          : `tag hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary)/0.08)] transition-colors cursor-pointer ${className}`
      }
      title="Tap to decode this note"
      data-testid={`note-chip-${note.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
    >
      {note}
    </button>
  );
}

export function NoteDecoderProvider({ children }: { children: ReactNode }) {
  const { lang, t } = useLang();
  const [activeNote, setActiveNote] = useState<ScentNoteInfo | null>(null);
  const [explorerOpen, setExplorerOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | "Top" | "Heart" | "Base" | "molecules">("all");

  const openNote = (noteName: string) => {
    setActiveNote(resolveScentNote(noteName));
  };

  const openExplorer = () => {
    setExplorerOpen(true);
  };

  const filteredNotes = SCENT_NOTES.filter((n) => {
    if (roleFilter === "molecules" && !n.isMolecule) return false;
    if ((roleFilter === "Top" || roleFilter === "Heart" || roleFilter === "Base") && n.role !== roleFilter) {
      return false;
    }
    if (!query.trim()) return true;
    const q = query.trim().toLowerCase();
    return (
      n.name.toLowerCase().includes(q) ||
      n.nameEs.toLowerCase().includes(q) ||
      n.familyEn.toLowerCase().includes(q) ||
      n.familyEs.toLowerCase().includes(q) ||
      n.smellsLikeEn.toLowerCase().includes(q) ||
      n.smellsLikeEs.toLowerCase().includes(q) ||
      (n.aliases?.some((a) => a.toLowerCase().includes(q)) ?? false)
    );
  });

  const roleLabel = (role: "Top" | "Heart" | "Base") => {
    if (role === "Top") return t("topLabel");
    if (role === "Heart") return t("heartLabel");
    return t("baseLabel");
  };

  return (
    <NoteDecoderContext.Provider value={{ openNote, openExplorer }}>
      {children}

      {/* Individual Note & Molecule Decoder Modal */}
      <Dialog open={!!activeNote} onOpenChange={(o) => !o && setActiveNote(null)}>
        <DialogContent
          className="max-w-lg bg-card border-border text-foreground max-h-[90dvh] overflow-y-auto shadow-2xl"
          data-testid="dialog-note-decoder"
        >
          <DialogTitle className="sr-only">{activeNote?.name || "Scent Note Decoder"}</DialogTitle>
          {activeNote && (
            <div className="space-y-5">
              <div>
                <p className="eyebrow flex items-center gap-1.5">
                  <FlaskConical className="w-3.5 h-3.5" />
                  {t("decoderEyebrow")}
                </p>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mt-2">
                  <h2 className="font-display text-4xl leading-tight text-foreground">
                    {lang === "es" ? activeNote.nameEs : activeNote.name}
                  </h2>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[hsl(var(--primary)/0.12)] text-[hsl(var(--primary))] border border-[hsl(var(--primary)/0.3)]">
                      {roleLabel(activeNote.role)}
                    </span>
                    {activeNote.isMolecule && (
                      <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-secondary text-foreground/80 border border-border">
                        {lang === "es" ? "Molécula" : "Molecule"}
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {lang === "es" ? activeNote.familyEs : activeNote.familyEn}
                  {activeNote.name !== activeNote.nameEs && (
                    <span className="ml-2 opacity-75">
                      · {lang === "es" ? activeNote.name : activeNote.nameEs}
                    </span>
                  )}
                </p>
              </div>

              <div className="rounded-lg border border-[hsl(var(--primary)/0.28)] bg-[hsl(43_45%_96%)] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--primary))] flex items-center gap-1.5 mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  {t("whatDoesItSmellLike")}
                </p>
                <p className="text-[15px] leading-relaxed text-foreground">
                  {lang === "es" ? activeNote.smellsLikeEs : activeNote.smellsLikeEn}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground mt-3 pt-2.5 border-t border-[hsl(var(--primary)/0.16)] italic">
                  {lang === "es" ? activeNote.smellsLikeEn : activeNote.smellsLikeEs}
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1.5">
                  {t("roleInFragrance")}
                </p>
                <p className="text-sm text-foreground/85 leading-relaxed">
                  {lang === "es" ? activeNote.roleNoteEs : activeNote.roleNoteEn}
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  {t("famousPerfumes")}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeNote.famousPerfumes.map((p) => (
                    <span
                      key={p}
                      className="text-xs px-2.5 py-1 rounded-full bg-secondary border border-border text-foreground/90"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-border flex justify-end">
                <button
                  type="button"
                  className="sv-btn sv-btn-ghost !py-2 !px-3.5 !text-[10.5px]"
                  onClick={() => {
                    setActiveNote(null);
                    setExplorerOpen(true);
                  }}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  {t("openExplorer")}
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Scent Notes & Molecules Quick-Explorer Modal */}
      <Dialog open={explorerOpen} onOpenChange={setExplorerOpen}>
        <DialogContent
          className="max-w-3xl bg-card border-border text-foreground max-h-[88dvh] flex flex-col overflow-hidden shadow-2xl"
          data-testid="dialog-notes-explorer"
        >
          <DialogTitle className="font-display text-3xl md:text-4xl font-normal text-foreground">
            {t("explorerTitle")}
          </DialogTitle>
          <p className="text-sm text-muted-foreground -mt-1">{t("explorerSub")}</p>

          <div className="relative mt-2">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              className="sv-input !pl-9"
              placeholder={t("explorerSearch")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              data-testid="input-explorer-search"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 mt-1">
            {(
              [
                ["all", t("filterAll")],
                ["Top", t("filterTop")],
                ["Heart", t("filterHeart")],
                ["Base", t("filterBase")],
                ["molecules", t("filterMolecules")],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                className="sv-chip !py-1.5 !px-3 !text-xs"
                data-active={roleFilter === k}
                onClick={() => setRoleFilter(k)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-2 overflow-y-auto pr-1 grid sm:grid-cols-2 gap-3 flex-1">
            {filteredNotes.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => {
                  setExplorerOpen(false);
                  setActiveNote(n);
                }}
                className="text-left p-4 rounded-lg border border-border bg-background/70 hover:border-[hsl(var(--primary))] hover:bg-[hsl(43_45%_96%)] transition-all cursor-pointer group"
                data-testid={`explorer-note-${n.id}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl text-foreground group-hover:text-[hsl(var(--primary))] transition-colors">
                    {lang === "es" ? n.nameEs : n.name}
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-widest px-2 py-0.5 rounded-full border border-border text-muted-foreground">
                    {n.isMolecule ? (lang === "es" ? "Molécula" : "Molecule") : roleLabel(n.role)}
                  </span>
                </div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[hsl(var(--primary))] mt-0.5">
                  {lang === "es" ? n.familyEs : n.familyEn}
                </p>
                <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
                  {lang === "es" ? n.smellsLikeEs : n.smellsLikeEn}
                </p>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </NoteDecoderContext.Provider>
  );
}
