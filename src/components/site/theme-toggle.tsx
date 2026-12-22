"use client"
// The light and dark switch (2026-12-22), in the menu bar from 1024px and as a row in the phone sheet below that.
// Light is the default. The server renders every page light; the stored choice is already on <html> before the first
// paint (lib/theme.ts, the script in app/layout.tsx), so this only reads it, switches it and remembers it.
// The button in the bar is an icon for the theme you're in, a moon or a sun. Both are in the markup, each with its own
// label for screen readers, and CSS shows the right one (.theme-is-dark and .theme-is-light in theme-light.css), so
// nothing changes when the page wakes up; the row's checked state follows once it has (useSyncExternalStore starts
// from the server's default and moves to the real theme straight after hydration, without a mismatch).
import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { DEFAULT_THEME, THEME_KEY, readTheme, syncThemeMeta, type Theme } from "@/lib/theme"
import { cn } from "@/lib/utils"

const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

function setTheme(next: Theme) {
  const root = document.documentElement
  // every colour changes at once: transitions are held off for the frame of the switch (depth.css), so nothing
  // fades through a half-way colour
  root.setAttribute("data-theme-switching", "")
  root.setAttribute("data-theme", next)
  try {
    localStorage.setItem(THEME_KEY, next)
  } catch {
    // private browsing with storage off: the choice holds for this page only
  }
  syncThemeMeta(next)
  listeners.forEach((fn) => fn())
  requestAnimationFrame(() => requestAnimationFrame(() => root.removeAttribute("data-theme-switching")))
}

export function useTheme(): Theme {
  return React.useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME)
}

/** `icon`: the small round button in the menu bar. `row`: a full-width row in the phone sheet, with its words. */
export function ThemeToggle({ variant = "icon", className }: { variant?: "icon" | "row"; className?: string }) {
  const theme = useTheme()
  const light = theme === "light"

  // In development, React's Strict Mode remounts the root once and resets <html> to the attributes in the JSX
  // (the default theme), dropping the one the script set; put the stored theme back before paint. In production this
  // finds the attribute already right and changes nothing.
  React.useLayoutEffect(() => {
    let stored: string | null = null
    try {
      stored = localStorage.getItem(THEME_KEY)
    } catch {}
    if ((stored === "light" || stored === "dark") && stored !== readTheme()) {
      document.documentElement.setAttribute("data-theme", stored)
      listeners.forEach((fn) => fn())
    }
    syncThemeMeta(readTheme())
  }, [])

  const toggle = () => setTheme(light ? "dark" : "light")

  // the row names the setting ("Light theme", a sun) and its switch shows whether it's on; the icon shows the theme
  // you're in, and its label (and tooltip) says what pressing it does
  if (variant === "row") {
    return (
      <button type="button" role="switch" aria-checked={light} onClick={toggle} className={cn("nav-row w-full", className)}>
        <Sun aria-hidden="true" className="size-[1.125rem]" />
        <span className="flex-1">Light theme</span>
        <span className="theme-track" aria-hidden="true">
          <span className="theme-knob" />
        </span>
      </button>
    )
  }

  return (
    <button
      type="button"
      title={light ? "Switch to the dark theme" : "Switch to the light theme"}
      onClick={toggle}
      className={cn("nav-toggle", className)}
    >
      <span className="theme-is-dark">
        <Moon aria-hidden="true" className="size-4" />
        <span className="sr-only">Switch to the light theme</span>
      </span>
      <span className="theme-is-light">
        <Sun aria-hidden="true" className="size-4" />
        <span className="sr-only">Switch to the dark theme</span>
      </span>
    </button>
  )
}
