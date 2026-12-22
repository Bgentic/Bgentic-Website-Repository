// Light and dark themes (2026-12-22). Light is the default (DEFAULT_THEME, the one place to change it): the server
// always renders <html data-theme="light">, so every page stays static. A visitor's own choice is kept in localStorage, and the
// inline script below (in <head>, app/layout.tsx) puts it on <html> while the page is still being parsed, before the
// first paint, so the wrong theme never flashes. The toggle (components/site/theme-toggle.tsx) switches it.
// Both themes come from the tokens: tokens.css holds the Deal Desk's light and dark sheets, and depth.css re-points
// them onto the brand palette for each theme.

export type Theme = "light" | "dark"
export const THEME_KEY = "theme"
export const DEFAULT_THEME: Theme = "light"

/** the browser's UI colour (the address bar on phones) for each theme: the page's ground */
export const THEME_COLOR: Record<Theme, string> = { dark: "#0f1217", light: "#f8f4ef" }

/** what <head> runs before the first paint: the stored theme, if it's a real one, onto <html> */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`

export function readTheme(): Theme {
  const theme = document.documentElement.getAttribute("data-theme")
  return theme === "light" || theme === "dark" ? theme : DEFAULT_THEME
}

/** keeps the browser's own UI in step: the address bar's colour, and the colour scheme of its controls */
export function syncThemeMeta(theme: Theme) {
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme])
  document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", theme)
}
