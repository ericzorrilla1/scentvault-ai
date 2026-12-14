import { Link } from "wouter";
import { FlaconMark } from "@/components/logo";

export default function NotFound() {
  return (
    <div className="min-h-[70dvh] flex flex-col items-center justify-center text-center">
      <FlaconMark size={72} className="breathe" />
      <p className="eyebrow mt-8">Error 404</p>
      <h1 className="font-display text-5xl md:text-7xl mt-3">This drawer is <em className="gold-text">empty.</em></h1>
      <p className="text-muted-foreground mt-4 max-w-md">The page you were looking for has evaporated — like a citrus top note after twenty minutes.</p>
      <Link href="/" className="sv-btn sv-btn-gold mt-8" data-testid="link-return">Return to the vault</Link>
    </div>
  );
}
