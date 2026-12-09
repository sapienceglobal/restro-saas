"use client";
/* Navigate to another storefront page in the same theme (replaces the old data-go). */
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

export const pageHref = (theme, page) => `/storefront/${theme}/${page}`;

export default function Go({ to, as = "a", children, onClick, ...rest }) {
  const params = useParams();
  const router = useRouter();
  const href = params?.tenant ? `/site/${params.tenant}/${to}` : pageHref(params?.theme || "masala", to);
  if (as === "a") return <Link href={href} onClick={onClick} {...rest}>{children}</Link>;
  const El = as;
  const go = (e) => { onClick?.(e); router.push(href); };
  return (
    <El
      {...rest}
      role={El === "button" ? undefined : "link"}
      tabIndex={El === "button" ? undefined : 0}
      onClick={go}
      onKeyDown={El === "button" ? undefined : (e) => e.key === "Enter" && go(e)}
      style={{ cursor: "pointer", ...rest.style }}
    >
      {children}
    </El>
  );
}
