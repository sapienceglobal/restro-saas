"use client";
/* Smooth-scroll to an element on the same page (used by "Get a quote" links). */
export default function ScrollTo({ target, className = "", children }) {
  return (
    <a
      role="button"
      tabIndex={0}
      className={className}
      style={{ cursor: "pointer" }}
      onClick={() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" })}
      onKeyDown={(e) => e.key === "Enter" && document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" })}
    >
      {children}
    </a>
  );
}
