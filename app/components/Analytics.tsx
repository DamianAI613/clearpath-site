'use client'

import Script from 'next/script'

/* Google Ads conversion tracking.
 *
 * The tag loads in production only, so local builds and preview deploys never
 * send anything to Google. The measurement ID and conversion label are not
 * secrets - they ship in the page source by design, which is why they sit in
 * the repo rather than in an env var.
 *
 * Installing this makes the "no analytics or advertising trackers" line in
 * app/privacy/page.tsx false, so that page changes in the same commit. */

export const ADS_ID = 'AW-18362341983'
const CONTACT_CONVERSION = ADS_ID + '/1PcTCO78is4dEN-07kNE'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

/** Fire only after a contact POST has actually succeeded.
 *  Never throws: an ad blocker must not break the form's success state. */
export function trackContactSubmission(): void {
  try {
    window.gtag?.('event', 'conversion', { send_to: CONTACT_CONVERSION })
  } catch {
    /* blocked, offline, or tag never loaded - the lead still arrived by email */
  }
}

export default function Analytics() {
  if (process.env.NODE_ENV !== 'production') return null
  return (
    <>
      <Script
        id="gtag-src"
        strategy="afterInteractive"
        src={'https://www.googletagmanager.com/gtag/js?id=' + ADS_ID}
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {"window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments)}gtag('js',new Date());gtag('config','" + ADS_ID + "');"}
      </Script>
    </>
  )
}
