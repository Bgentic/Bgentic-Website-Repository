"use client"

import { useEffect, useRef, type ReactNode } from "react"

// The team grid's one piece of script (components/about/team-section.tsx renders everything inside it on the server,
// the profiles included, so the bios are in the page's HTML). It listens on the grid rather than on each card:
// - A card's button (`data-profile="<dialog id>"`) opens that profile as a modal <dialog> and puts focus on its close
//   button. The dialog keeps focus inside; Esc, its close button and a click on the backdrop close it, and closing
//   hands focus back to the card. CSS stops the page scrolling behind it.
// - How it moves, the macOS Dock's way: the profile grows out of the card it belongs to, from the card's own place and
//   size, on a soft spring that runs a touch past and settles (SPRING), while the backdrop fades in behind it; closing
//   shrinks it back into the same card. Where the browser has view transitions, the card's photo and the profile's
//   are one picture that travels and grows ("team-photo"), the card's frame becoming the panel ("team-panel"); the
//   card stays empty while its profile is open. Elsewhere the panel is measured and moved with transforms (FLIP). On
//   phones the profile is a sheet that rises from the foot of the screen on the same spring and drops back. Under
//   reduced motion it only fades, in 150ms. Each close waits for its animation, then closes the dialog.
// - Arriving at a card's anchor (/about#bayan, from a blog byline or the story's founder chips) lights that card for
//   1.5s (`data-flash`). It runs on load and on a change of hash, so a client-side move from the blog lights it too.
//   It waits until the card has arrived (in view and no longer moving: the page glides to an anchor), so the light
//   isn't spent on the way there.
// Styles: "about: the team" in styles/about.css for the grid; the profiles' own in styles/team-profile.css, which
// isn't in the stylesheet every page waits for: it loads here, once the page has loaded and is idle, or as soon as a
// card is pointed at or focused, and opening a profile waits for it (STYLES_WAIT_MS at most). A profile never opens
// without it: if it hasn't come in by then, the click does nothing (it's still loading; the next click opens it), and
// if it can't be had at all (a tab left open across a new release, whose old stylesheet is gone), the page reloads at
// the card, so the next click works.
const FLASH_MS = 1500
/** frames the card must hold still before it lights, and the longest wait before it lights anyway */
const STILL_FRAMES = 3
const MAX_WAIT_MS = 3000

/** the Dock's spring: quick off the mark, a little past, then back */
const SPRING = "cubic-bezier(0.2, 0.9, 0.25, 1.12)"
const GROW_MS = 440
const SHRINK_MS = 380
const RISE_MS = 460
const DROP_MS = 360
const FADE_MS = 150
/** the longest a click waits for the profile's photo to be ready, so it never opens on an empty frame */
const PHOTO_WAIT_MS = 120
/** the longest a click waits for the profiles' stylesheet (it's normally in long before: this is for a stalled network) */
const STYLES_WAIT_MS = 4000

/** the profiles' stylesheet, loaded once (tried again if it failed): resolves to whether it's in */
let profileStyles: Promise<boolean> | null = null
const loadProfileStyles = () =>
  (profileStyles ??= import("./team-profile-styles").then(
    () => true,
    () => {
      profileStyles = null
      return false
    },
  ))

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms))

type Motion = "fade" | "sheet" | "morph" | "flip"

const motion = (): Motion => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "fade"
  if (window.matchMedia("(max-width: 639px)").matches) return "sheet"
  return "startViewTransition" in document ? "morph" : "flip"
}

/** the transform that lays an element whose own box is `own` over `box`, from its top left corner */
const over = (box: DOMRect, own: DOMRect) =>
  `translate(${box.left - own.left}px, ${box.top - own.top}px) scale(${box.width / own.width}, ${box.height / own.height})`

/** the profile's photo is the grid's (the same file at the same sizes): load and decode it before the profile shows.
    Hovering or focusing a card starts this early; a click waits for it at most PHOTO_WAIT_MS. */
const warm = (dialog: HTMLDialogElement) => {
  const img = dialog.querySelector<HTMLImageElement>(".team-profile-photo img")
  if (!img) return Promise.resolve()
  if (img.loading !== "eager") img.loading = "eager"
  return img.decode().catch(() => undefined)
}

export function TeamProfiles({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const html = document.documentElement
    /** the elements named for the view transition under way: renamed for each state, cleared after */
    const named = new Set<HTMLElement>()
    const warmed = new WeakSet<HTMLDialogElement>()
    let opener: HTMLElement | null = null
    let pending: HTMLDialogElement | null = null
    let closing: HTMLDialogElement | null = null
    let pressedOnBackdrop = false
    let transitionId = 0
    let flashTimer: number | undefined
    let arrivalFrame = 0
    let flashed: HTMLElement | null = null
    /** set when the page goes: an open() still waiting then stops */
    let disposed = false

    const dialogFor = (trigger: HTMLElement) => {
      const dialog = document.getElementById(trigger.dataset.profile ?? "")
      return dialog instanceof HTMLDialogElement ? dialog : null
    }
    const cardFor = (dialog: HTMLDialogElement) =>
      root
        .querySelector<HTMLElement>(`button[data-profile="${CSS.escape(dialog.id)}"]`)
        ?.closest<HTMLElement>("[data-team-card]") ?? null
    /** the card back at rest once its profile has closed */
    const settle = (card: HTMLElement | null) => {
      card?.removeAttribute("data-lift")
      card?.removeAttribute("data-away")
    }
    const stopMoving = (dialog: HTMLDialogElement) => {
      for (const a of dialog.getAnimations()) a.cancel()
      dialog.style.removeProperty("transform-origin")
    }
    const name = (el: HTMLElement | null, value: "team-panel" | "team-photo") => {
      if (!el) return
      el.style.setProperty("view-transition-name", value)
      named.add(el)
    }
    const unname = () => {
      for (const el of named) el.style.removeProperty("view-transition-name")
      named.clear()
    }

    /** a view transition between the card and its profile, marked on <html> for its styles (the rest of the page holds
        still). `before` names the old state, `update` changes the page and names the new one. A newer transition
        takes over from one under way (the browser skips the old one): only the latest tidies up after itself. */
    const transition = (kind: "grow" | "shrink", before: () => void, update: () => void, done: () => void) => {
      const id = ++transitionId
      unname()
      before()
      html.setAttribute("data-team-vt", kind)
      const t = document.startViewTransition(() => {
        unname()
        update()
      })
      const end = () => {
        if (id !== transitionId) return
        unname()
        html.removeAttribute("data-team-vt")
        done()
      }
      t.finished.then(end, end)
    }

    const show = (dialog: HTMLDialogElement, entering: boolean) => {
      if (entering) dialog.setAttribute("data-entering", "")
      dialog.showModal()
      dialog.querySelector<HTMLElement>("[data-close]")?.focus()
    }
    const shown = (dialog: HTMLDialogElement) => {
      dialog.removeAttribute("data-entering")
      dialog.style.removeProperty("transform-origin")
    }

    const open = async (trigger: HTMLButtonElement) => {
      const dialog = dialogFor(trigger)
      if (!dialog || dialog.open || pending) return
      pending = dialog
      opener = trigger
      const [styled] = await Promise.all([
        Promise.race([loadProfileStyles(), wait(STYLES_WAIT_MS).then(() => null)]),
        Promise.race([warm(dialog), wait(PHOTO_WAIT_MS)]),
      ])
      pending = null
      if (disposed || dialog.open) return
      const card = trigger.closest<HTMLElement>("[data-team-card]")
      // never open it unstyled: still loading, the click does nothing; gone for good, reload here at the card
      if (!styled) {
        opener = null
        if (styled === false && navigator.onLine) {
          if (card?.id) window.location.hash = card.id
          window.location.reload()
        }
        return
      }
      const how = card ? motion() : "fade"

      if (how === "morph" && card) {
        transition(
          "grow",
          () => {
            // any other card still on its way back settles; this one is captured at rest (no hover shade)
            for (const other of root.querySelectorAll<HTMLElement>("[data-lift], [data-away]"))
              if (other !== card) settle(other)
            card.setAttribute("data-lift", "")
            name(card, "team-panel")
            name(card.querySelector<HTMLElement>(".team-photo"), "team-photo")
          },
          () => {
            // the card becomes the panel, its photo the profile's; its place stays empty while the profile is open
            card.setAttribute("data-away", "")
            name(dialog, "team-panel")
            name(dialog.querySelector<HTMLElement>(".team-profile-photo"), "team-photo")
            show(dialog, true)
          },
          () => shown(dialog),
        )
        return
      }

      if (how === "flip" && card) {
        const from = card.getBoundingClientRect()
        show(dialog, true)
        dialog.style.transformOrigin = "0 0"
        const grow = dialog.animate([{ transform: over(from, dialog.getBoundingClientRect()) }, { transform: "none" }], {
          duration: GROW_MS,
          easing: SPRING,
        })
        dialog.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: "linear" })
        grow.finished.then(() => shown(dialog), () => undefined)
        return
      }

      if (how === "sheet") {
        show(dialog, true)
        const rise = dialog.animate([{ transform: "translateY(100%)" }, { transform: "none" }], {
          duration: RISE_MS,
          easing: SPRING,
        })
        rise.finished.then(() => shown(dialog), () => undefined)
        return
      }

      show(dialog, false)
      dialog.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE_MS, easing: "linear" })
    }

    const close = (dialog: HTMLDialogElement) => {
      if (!dialog.open || closing === dialog) return
      closing = dialog
      stopMoving(dialog)
      dialog.removeAttribute("data-entering")
      const card = cardFor(dialog)
      const how = card ? motion() : "fade"

      if (how === "morph" && card) {
        transition(
          "shrink",
          () => {
            name(dialog, "team-panel")
            name(dialog.querySelector<HTMLElement>(".team-profile-photo"), "team-photo")
          },
          () => {
            card.removeAttribute("data-away")
            name(card, "team-panel")
            name(card.querySelector<HTMLElement>(".team-photo"), "team-photo")
            dialog.close()
          },
          () => settle(card),
        )
        return
      }

      // the others animate the open dialog, hold the last frame, then close it
      dialog.setAttribute("data-closing", "")
      const fill = "forwards" as const
      let last: Animation
      if (how === "flip" && card) {
        dialog.style.transformOrigin = "0 0"
        const to = over(card.getBoundingClientRect(), dialog.getBoundingClientRect())
        last = dialog.animate([{ transform: "none" }, { transform: to }], { duration: SHRINK_MS, easing: SPRING, fill })
        dialog.animate([{ opacity: 1 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], { duration: SHRINK_MS, fill })
      } else if (how === "sheet") {
        last = dialog.animate([{ transform: "none" }, { transform: "translateY(100%)" }], {
          duration: DROP_MS,
          easing: SPRING,
          fill,
        })
      } else {
        last = dialog.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_MS, easing: "linear", fill })
      }
      last.finished.then(
        () => {
          dialog.close()
          stopMoving(dialog)
          settle(card)
        },
        () => undefined,
      )
    }

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element
      const trigger = target.closest<HTMLButtonElement>("button[data-profile]")
      if (trigger) {
        void open(trigger)
        return
      }
      // a click on the backdrop lands on the <dialog> itself (its content fills it); only when the press started there
      // too, so a text selection dragged out of the panel doesn't close it
      if (target instanceof HTMLDialogElement && target.open && pressedOnBackdrop) close(target)
    }
    const onPointerDown = (e: PointerEvent) => {
      pressedOnBackdrop = e.target instanceof HTMLDialogElement
    }
    // the photo (and the profiles' stylesheet, if it isn't in yet) starts loading as soon as a card is pointed at or
    // focused
    const onWarm = (e: Event) => {
      if (!(e.target instanceof Element)) return
      void loadProfileStyles()
      const trigger = e.target.closest<HTMLButtonElement>("button[data-profile]")
      const dialog = trigger ? dialogFor(trigger) : null
      if (!dialog || warmed.has(dialog)) return
      warmed.add(dialog)
      void warm(dialog)
    }
    // Esc: closed by the same animation, where the browser lets the page hold it (it doesn't always: then it closes
    // at once, and onClose tidies up)
    const onCancel = (e: Event) => {
      if (!(e.target instanceof HTMLDialogElement) || !e.cancelable) return
      e.preventDefault()
      close(e.target)
    }
    // the close button submits its `method="dialog"` form, which would close the dialog at once
    const onSubmit = (e: SubmitEvent) => {
      const form = e.target
      if (!(form instanceof HTMLFormElement) || form.method !== "dialog") return
      const dialog = form.closest("dialog")
      if (!dialog) return
      e.preventDefault()
      close(dialog)
    }
    // `cancel` and `close` don't bubble: catch them on the way down
    const onClose = (e: Event) => {
      const dialog = e.target
      if (!(dialog instanceof HTMLDialogElement)) return
      const ours = closing === dialog
      closing = null
      dialog.removeAttribute("data-closing")
      dialog.removeAttribute("data-entering")
      if (!ours) {
        stopMoving(dialog)
        settle(cardFor(dialog))
      }
      opener?.focus({ preventScroll: true })
      opener = null
    }

    const flash = () => {
      let id = ""
      try {
        id = decodeURIComponent(window.location.hash.slice(1))
      } catch {
        return
      }
      const card = id ? root.querySelector<HTMLElement>(`[data-team-card][id="${CSS.escape(id)}"]`) : null
      if (!card) return
      const light = () => {
        flashed?.removeAttribute("data-flash")
        window.clearTimeout(flashTimer)
        card.setAttribute("data-flash", "")
        flashed = card
        flashTimer = window.setTimeout(() => {
          card.removeAttribute("data-flash")
          flashed = null
        }, FLASH_MS)
      }
      // wait for the card to arrive: on screen, and in the same place for a few frames running
      window.cancelAnimationFrame(arrivalFrame)
      const start = performance.now()
      let lastTop = Number.NaN
      let still = 0
      const waitForArrival = () => {
        const r = card.getBoundingClientRect()
        still = r.top === lastTop ? still + 1 : 0
        lastTop = r.top
        const inView = r.bottom > 0 && r.top < window.innerHeight
        if ((inView && still >= STILL_FRAMES) || performance.now() - start > MAX_WAIT_MS) light()
        else arrivalFrame = window.requestAnimationFrame(waitForArrival)
      }
      arrivalFrame = window.requestAnimationFrame(waitForArrival)
    }

    root.addEventListener("click", onClick)
    root.addEventListener("pointerdown", onPointerDown)
    root.addEventListener("pointerover", onWarm)
    root.addEventListener("focusin", onWarm)
    root.addEventListener("cancel", onCancel, true)
    root.addEventListener("submit", onSubmit)
    root.addEventListener("close", onClose, true)
    window.addEventListener("hashchange", flash)
    flash()

    // the profiles' stylesheet comes in once the page has loaded and the browser is idle, so it never holds up the page
    // (Safari has no requestIdleCallback: a short timer instead)
    let idleCallback = 0
    let idleTimer = 0
    const whenIdle = () => {
      if (typeof window.requestIdleCallback === "function")
        idleCallback = window.requestIdleCallback(() => void loadProfileStyles(), { timeout: 2000 })
      else idleTimer = window.setTimeout(() => void loadProfileStyles(), 200)
    }
    if (document.readyState === "complete") whenIdle()
    else window.addEventListener("load", whenIdle, { once: true })

    return () => {
      disposed = true
      window.removeEventListener("load", whenIdle)
      if (idleCallback) window.cancelIdleCallback(idleCallback)
      window.clearTimeout(idleTimer)
      root.removeEventListener("click", onClick)
      root.removeEventListener("pointerdown", onPointerDown)
      root.removeEventListener("pointerover", onWarm)
      root.removeEventListener("focusin", onWarm)
      root.removeEventListener("cancel", onCancel, true)
      root.removeEventListener("submit", onSubmit)
      root.removeEventListener("close", onClose, true)
      window.removeEventListener("hashchange", flash)
      window.cancelAnimationFrame(arrivalFrame)
      window.clearTimeout(flashTimer)
    }
  }, [])

  return (
    <div ref={ref} className="team-people">
      {children}
    </div>
  )
}
