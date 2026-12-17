"use client"
import { useEffect } from "react"

// A link to a heading on this page (/referral#terms, from the form or an email) should open the page at that heading.
// Safari's engine sometimes drops that scroll: when the form's own page (the CRM's, in its iframe) finishes loading
// before the scroll has begun, it leaves the page at the top. So on the page's first load, each time the form or the
// page finishes loading, this looks again: if the address names a heading, the page is still at the very top, and
// nobody has scrolled, tapped or pressed a key, it goes to the heading. It goes in one step: while the form is still
// loading, that engine drops a smooth scroll just as it dropped its own. Where the browser got there itself, the page
// isn't at the top, and this does nothing.
export function HashLanding() {
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    // only the page's own first load: arriving from another page of the site, the router takes it to the heading
    if (!id || document.readyState === "complete") return

    let timer = 0
    const inputs = ["wheel", "touchstart", "pointerdown", "keydown"] as const
    const stop = () => {
      window.clearTimeout(timer)
      for (const type of inputs) removeEventListener(type, stop)
      removeEventListener("load", onLoad, true)
    }
    // a beat after a load, so a scroll the browser is about to start isn't doubled
    const onLoad = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        if (scrollY === 0) document.getElementById(id)?.scrollIntoView({ behavior: "instant" })
      }, 250)
    }
    for (const type of inputs) addEventListener(type, stop, { passive: true })
    // the iframe's load and the page's both reach the window on the way down
    addEventListener("load", onLoad, true)
    return stop
  }, [])
  return null
}
