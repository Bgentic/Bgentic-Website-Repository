"use client"
// The navigation: a sheet of clear glass the full width of the screen, stuck to the top, to the measurements of
// thefoundryengine.com's (depth.css, "navigation: a glass bar"): the logo and Contact on the edges of the page's
// content column, the six links centred in small spaced capitals, and on the right the theme switch (a small round
// button, a sun or a moon), Log in, and Contact, the bar's one filled button in a soft tint of the brand blue.
// At the top of a page a link is muted until you point at it or are on its page; once the page has moved under the
// bar they're all at full strength, to stay readable over anything. A thin line under the word marks the link you're
// pointing at and the page you're on, at any scroll. Clicking one lights it at once, before the new page has
// arrived (the page then lifts in: app/template.tsx). Every link is a plain link (Services goes straight to the one
// /services page, no menu).
// Below 1024px the bar opens a sheet with the same items in the same order: the links, the theme switch, Log in, and
// Contact, which sits in the bar itself from 640px and at the foot of the sheet below that (where the bar shows it too
// once the page has moved). While the sheet is open the page behind it is inert and holds still, and closing it with
// Escape or a tap on the dimmed page puts focus back on the menu button.
import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LogIn, Menu, X } from "lucide-react"
import { BgenticLogo } from "@/components/site/logo"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { buttonVariants } from "@/components/ui/button-variants"
import { LOGIN_HREF, NAV, NAV_CTA } from "@/content/site"
import { farDown, scrollToTop } from "@/lib/scroll-to-top"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = React.useState(false)
  const [sheet, setSheet] = React.useState(false)
  const shellRef = React.useRef<HTMLDivElement>(null)
  const menuRef = React.useRef<HTMLButtonElement>(null)
  const sheetId = React.useId()
  // the item just clicked, ahead of its page arriving, so its link lights the moment you click
  const [target, setTarget] = React.useState<string | null>(null)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // close the sheet on navigation
  const [lastPath, setLastPath] = React.useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setSheet(false)
    // the click is answered once its own page is the one that arrived (a page passed through on the way, after a
    // second click, leaves the latest one lit)
    if (target && (pathname === target || pathname.startsWith(target + "/"))) setTarget(null)
  }

  const closeSheet = () => {
    setSheet(false)
    menuRef.current?.focus()
  }
  // While the sheet is open: Escape closes it; the page behind it (the skip link, the page, the footer) is inert, so
  // Tab stays in the bar and its sheet, and holds still (depth.css); widening past 1024px, where the sheet isn't
  // shown, closes it.
  React.useEffect(() => {
    if (!sheet) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setSheet(false)
      menuRef.current?.focus()
    }
    const wide = matchMedia("(min-width: 1024px)")
    const onWide = () => wide.matches && setSheet(false)
    const shell = shellRef.current
    const behind = shell?.parentElement
      ? Array.from(shell.parentElement.children).filter(
          (el): el is HTMLElement => el !== shell && el instanceof HTMLElement && !el.inert && el.tagName !== "SCRIPT",
        )
      : []
    for (const el of behind) el.inert = true
    document.documentElement.setAttribute("data-nav-open", "")
    window.addEventListener("keydown", onKey)
    wide.addEventListener("change", onWide)
    return () => {
      for (const el of behind) el.inert = false
      document.documentElement.removeAttribute("data-nav-open")
      window.removeEventListener("keydown", onKey)
      wide.removeEventListener("change", onWide)
    }
  }, [sheet])

  const current = (href: string) => (pathname === href || pathname.startsWith(href + "/") ? "page" : undefined)

  // the lit link: the one just clicked while its page is on the way, then the current page's; none on the home page
  const activeHref = target ?? NAV.find((item) => current(item.href))?.href ?? null
  // if the page never arrives (offline, or the navigation was cancelled), the light goes back to where you are
  React.useEffect(() => {
    if (!target) return
    const t = window.setTimeout(() => setTarget(null), 5000)
    return () => window.clearTimeout(t)
  }, [target])
  // A click on a page's link in the bar. The page you're already on: back to its top in the same one movement as the
  // logo (the glide from far down, a smooth scroll nearer the top, lib/scroll-to-top), rather than asking for the page
  // again, which would snap. Another page: its link lights at once. A modified click opens a new tab.
  const choose = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if (pathname === href) {
      e.preventDefault()
      setSheet(false)
      scrollToTop()
      return
    }
    if (!current(href)) setTarget(href)
  }

  // The logo. Far down any page (past a screen and a half), it takes you back to that page's top in one fluid
  // movement, the same glide on every page (lib/scroll-to-top; at once under reduced motion). Nearer the top it's the
  // way home: from another page the link does that itself (the home page slides up as a sheet); on the home page it
  // scrolls smoothly back up to the hero. It closes the phone menu either way. A modified click still opens a new tab.
  const toHero = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if (pathname !== "/" && !farDown()) return
    e.preventDefault()
    setSheet(false)
    scrollToTop()
  }

  return (
    <div ref={shellRef} className="nav-shell" data-scrolled={scrolled || undefined} data-open={sheet || undefined}>
      {/* behind the phone sheet: the page dims, and a tap on it closes the sheet (Escape and the button do too) */}
      {sheet && <div className="nav-scrim lg:hidden" aria-hidden="true" onClick={closeSheet} />}
      <header className="nav-bar">
        <Link href="/" onClick={toHero} className="nav-home" aria-label="Bgentic home">
          <BgenticLogo className="nav-logo" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="nav-list">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="nav-item"
                  aria-current={current(item.href)}
                  data-active={activeHref === item.href || undefined}
                  onClick={choose(item.href)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-end">
          <ThemeToggle className="hidden lg:inline-flex" />
          <a href={LOGIN_HREF} className="nav-item hidden lg:inline-flex">
            Log in
          </a>
          <Link
            href={NAV_CTA.href}
            onClick={choose(NAV_CTA.href)}
            aria-current={current(NAV_CTA.href)}
            className={cn("btn-spring nav-cta", (!scrolled || sheet) && "hidden sm:inline-flex")}
          >
            {NAV_CTA.label}
          </Link>
          <button
            ref={menuRef}
            type="button"
            className="nav-quiet size-11 lg:hidden"
            aria-expanded={sheet}
            aria-controls={sheetId}
            aria-label={sheet ? "Close menu" : "Open menu"}
            onClick={() => setSheet((o) => !o)}
          >
            {sheet ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>

        {/* Phone and tablet sheet: the same items as the bar, in the same order */}
        {sheet && (
          <div id={sheetId} className="nav-sheet lg:hidden">
            <ul className="grid">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={choose(item.href)} aria-current={current(item.href)} className="nav-row">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="nav-sheet-foot grid">
              <li>
                <ThemeToggle variant="row" />
              </li>
              <li>
                <a href={LOGIN_HREF} className="nav-row">
                  <LogIn aria-hidden="true" className="size-[1.125rem]" />
                  Log in
                </a>
              </li>
            </ul>
            <Link
              href={NAV_CTA.href}
              onClick={choose(NAV_CTA.href)}
              aria-current={current(NAV_CTA.href)}
              className={cn(buttonVariants({ variant: "primary", size: "lg" }), "nav-sheet-cta w-full text-xs font-semibold tracking-[0.1em] uppercase sm:hidden")}
            >
              {NAV_CTA.label}
            </Link>
          </div>
        )}
      </header>
    </div>
  )
}
