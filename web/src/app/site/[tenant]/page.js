import { Suspense } from "react";
import { redirect } from "next/navigation";

async function RedirectToHome({ params }) {
  const { tenant } = await params;
  redirect(`/site/${tenant}/homepage`);
}

export default function TenantRootPage({ params }) {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading storefront…</div>}>
      <RedirectToHome params={params} />
    </Suspense>
  );
}
