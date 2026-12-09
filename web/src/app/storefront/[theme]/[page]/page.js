import { notFound } from "next/navigation";
import Frame from "@/components/storefront/Frame";
import { PAGES, getPage } from "@/components/storefront/pages";
import { THEMES, getTheme } from "@/lib/themes";

/* Pre-build every theme × page combination (30 × 36). */
export function generateStaticParams() {
  return THEMES.flatMap((t) => PAGES.map((p) => ({ theme: t.id, page: p.id })));
}

export async function generateMetadata({ params }) {
  const { theme, page } = await params;
  const t = getTheme(theme), p = getPage(page);
  if (!t || !p) return {};
  return { title: `${p.label} · ${t.name}` };
}

export default async function StorefrontPage({ params }) {
  const { theme, page } = await params;
  const t = getTheme(theme), p = getPage(page);
  if (!t || !p) notFound();
  const C = p.C;
  return (
    <Frame t={t} page={p.id}>
      {C ? <C t={t} /> : <section className="sf-page"><div className="sf-in"><div className="card"><div className="card-b">This page is being converted.</div></div></div></section>}
    </Frame>
  );
}
