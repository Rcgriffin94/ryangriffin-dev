"use client";

/**
 * Sets the theme before the page appears, so it never flashes the wrong colors.
 * Uses the visitor's saved choice, or follows their device if they have none.
 */
const script = `(function () {
  var dark = matchMedia("(prefers-color-scheme: dark)");
  function apply() {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (e) {}
    document.documentElement.dataset.theme =
      saved === "light" || saved === "dark" ? saved : dark.matches ? "dark" : "light";
  }
  apply();
  dark.addEventListener("change", apply);
  addEventListener("storage", apply);
})()`;

export function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}
