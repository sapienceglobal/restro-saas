import { ICONS } from "@/lib/icons-data";

/** 24px stroke icon from the design system's icon set. */
export default function Icon({ name, size = 18, className = "" }) {
  return (
    <svg
      className={`ic ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] || ICONS.dot }}
    />
  );
}
