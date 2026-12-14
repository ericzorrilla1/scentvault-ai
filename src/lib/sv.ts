import { useGetSiteSettings, useTrackAffiliateClick } from "@workspace/api-client-react";
import type { AffiliateClickInputStore } from "@workspace/api-client-react";
import { BRAND_CONFIG } from "@/config/brand";
import { useToast } from "@/hooks/use-toast";

export const usd = (n: number | null | undefined) =>
  n == null ? "—" : `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

export function useBrandName() {
  const { data } = useGetSiteSettings();
  return data?.brandName || BRAND_CONFIG.name;
}

export function useAffiliate() {
  const track = useTrackAffiliateClick();
  const { toast } = useToast();
  return (store: AffiliateClickInputStore, fragranceName: string, brand: string, url?: string) => {
    const win = window.open("about:blank", "_blank");
    track.mutate(
      { data: { store, fragranceName, brand, url } },
      {
        onSuccess: (r) => {
          const target = r.redirectUrl || url;
          if (win && target) win.location.href = target;
          else if (target) window.open(target, "_blank", "noopener");
        },
        onError: () => {
          if (win && url) win.location.href = url;
          else { win?.close(); toast({ title: "Store link unavailable", description: "Please try again in a moment." }); }
        },
      },
    );
  };
}

export const CATEGORIES = ["Designer", "Niche", "Middle Eastern"] as const;
export const HYPE = ["Grailed", "High", "Moderate", "Under the Radar"] as const;
export const splitList = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);
