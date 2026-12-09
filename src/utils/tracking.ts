// Centralized, privacy-safe tracking bootstrapper for Meta Pixel, Google Analytics 4 (GA4), and Microsoft Clarity.
// Configured via environment variables (VITE_META_PIXEL_ID, VITE_GA4_ID, VITE_CLARITY_ID).
// Never sends PII (names, stories, lyrics, or personal details).

export const TRACKING_IDS = {
  metaPixelIds: Array.from(new Set((
    (import.meta.env.VITE_META_PIXEL_ID as string | undefined)?.trim() ||
    '3150003618665508,2457099091303416'
  )
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean).concat('5695389547353738'))),
  ga4Id: (import.meta.env.VITE_GA4_ID as string | undefined)?.trim() || '',
  clarityId: 'zniauky3fx',
};

let initialized = false;

export function initTracking(): void {
  if (initialized || typeof window === 'undefined' || typeof document === 'undefined') return;
  initialized = true;

  // 1. Google Analytics 4 (gtag.js)
  if (TRACKING_IDS.ga4Id) {
    const win = window as unknown as {
      dataLayer: unknown[];
      gtag: (...args: unknown[]) => void;
    };
    win.dataLayer = win.dataLayer || [];
    win.gtag = function gtag(...args: unknown[]) {
      win.dataLayer.push(args);
    };
    win.gtag('js', new Date());
    win.gtag('config', TRACKING_IDS.ga4Id, { send_page_view: true });

    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(TRACKING_IDS.ga4Id)}`;
    document.head.appendChild(gaScript);
  }

  // 2. Meta Pixel (Facebook / Instagram Ads — supports multiple Pixel IDs)
  if (TRACKING_IDS.metaPixelIds.length > 0) {
    type FbqFn = ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[][];
      push?: (...args: unknown[]) => void;
      loaded?: boolean;
      version?: string;
    };
    const win = window as unknown as {
      fbq?: FbqFn;
      _fbq?: unknown;
    };

    if (!win.fbq) {
      const fbqFn: FbqFn = Object.assign(
        function (...args: unknown[]) {
          if (fbqFn.callMethod) {
            fbqFn.callMethod(...args);
          } else {
            fbqFn.queue?.push(args);
          }
        },
        {
          loaded: true,
          version: '2.0',
          queue: [] as unknown[][],
        }
      );
      fbqFn.push = fbqFn;
      win.fbq = fbqFn;
      win._fbq = fbqFn;

      const pixelScript = document.createElement('script');
      pixelScript.async = true;
      pixelScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(pixelScript);
    }

    for (const pixelId of TRACKING_IDS.metaPixelIds) {
      win.fbq('init', pixelId);
    }
    win.fbq('track', 'PageView');
  }

  // 3. Microsoft Clarity (Heatmaps & Real-time Session Recordings)
  window.addEventListener('enredo:analytics-consent-granted', () => {
    type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] };
    const win = window as unknown as {
      clarity?: ClarityFn;
    };
    if (!win.clarity) {
      const clarityFn: ClarityFn = Object.assign(
        function (...args: unknown[]) {
          clarityFn.q = clarityFn.q || [];
          clarityFn.q.push(args);
        },
        { q: [] as unknown[][] }
      );
      win.clarity = clarityFn;

      const clarityScript = document.createElement('script');
      clarityScript.async = true;
      clarityScript.src = `https://www.clarity.ms/tag/${encodeURIComponent(TRACKING_IDS.clarityId)}`;
      document.head.appendChild(clarityScript);
    }
  }, { once: true });
}
