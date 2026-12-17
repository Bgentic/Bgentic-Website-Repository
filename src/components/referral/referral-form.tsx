"use client"
import { useEffect, useRef } from "react"
import Script from "next/script"

// The referral form: the CRM's own form, embedded the standard inline way (the iframe with the attributes the CRM's
// embed code gives it, then its form_embed.js). The script listens for the form's "loaded" message and sizes the
// iframe to the form, and again whenever the form changes height (an error under a field, the thank-you card). It
// also picks up a form that arrives after it has loaded, on a visit from another page. Everything inside the iframe
// is the form's own: its header, its fields (both phones default to Australia, +61, set by a script in its header)
// and its thank-you card. Nothing here styles it.
//
// Two corrections, both made outside the iframe (measured 2026-12-17 at 320 to 1440px; if the form's design changes
// in the CRM, check /referral for an inner scrollbar and for the page jumping as the form loads):
// - The script measures the form's body, and the form's card has a margin above and below that falls outside the
//   body (12px and 24px while the form is 620px wide or under, which the frame keeps it), so the height it sets is
//   31px short and the iframe scrolls inside itself. Each height it writes is copied, with FORM_MARGIN added, to
//   --referral-h, which styles/referral.css applies over it.
// - While it sets the form up, the script lifts the iframe out of the page (position: absolute, 9999px off to the
//   left) for about half a second, which would collapse the frame and pull everything under it up by the form's
//   height, then push it back: the page jumps, and a link to /referral#terms lands in the wrong place. So
//   --referral-h is set on the frame, which holds that height whatever happens to the iframe inside it.
// The script also wraps the iframe in two divs of its own (…-div and …-wrapper), inside the frame.
const FORM = {
  id: "p7Oae2fULBPZADwdyPCK",
  src: "https://api.leadconnectorhq.com/widget/form/p7Oae2fULBPZADwdyPCK",
  script: "https://link.msgsndr.com/js/form_embed.js",
}
/** the form card's margins the script leaves out (12 + 24), less the 5px it adds, plus 1px for rounding */
const FORM_MARGIN = 32

export function ReferralForm({ title }: { title: string }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const frame = frameRef.current
    const iframe = iframeRef.current
    if (!frame || !iframe) return
    // the script writes `height` inline on the iframe; this reads it and never writes it, so the two can't overwrite
    // each other
    const fit = () => {
      const set = parseFloat(iframe.style.height)
      const want = Number.isFinite(set) && set > 0 ? `${set + FORM_MARGIN}px` : ""
      if (frame.style.getPropertyValue("--referral-h") !== want) frame.style.setProperty("--referral-h", want)
    }
    const watch = new MutationObserver(fit)
    watch.observe(iframe, { attributes: true, attributeFilter: ["style"] })
    fit()
    return () => watch.disconnect()
  }, [])

  return (
    <>
      <div ref={frameRef} className="booking-frame referral-frame">
        <iframe
          ref={iframeRef}
          src={FORM.src}
          id={`inline-${FORM.id}`}
          title={title}
          className="referral-iframe"
          data-layout="{'id':'INLINE'}"
          data-trigger-type="alwaysShow"
          data-trigger-value=""
          data-activation-type="alwaysActivated"
          data-activation-value=""
          data-deactivation-type="neverDeactivate"
          data-deactivation-value=""
          data-form-name="Referral"
          data-layout-iframe-id={`inline-${FORM.id}`}
          data-form-id={FORM.id}
        />
      </div>
      <Script src={FORM.script} strategy="afterInteractive" />
    </>
  )
}
