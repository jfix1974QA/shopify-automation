import type { BrowserContext } from '@playwright/test';
import { config } from '../config';

/**
 * Shopify's official way for a store owner to approve their own automated traffic.
 * The owner creates a signature in Online Store > Preferences > Crawler access and the tests send it as
 * three headers, so Shopify recognises them instead of showing a bot-protection challenge.
 * https://help.shopify.com/en/manual/promoting-marketing/seo/crawling-your-store
 *
 * Signatures are tied to one domain and last at most 90 days. They cannot be renewed: create a new one and
 * update SHOPIFY_SIGNATURE_INPUT and SHOPIFY_SIGNATURE (.env locally, repository secrets in CI).
 */
export const hasCrawlerAccess = () => Boolean(config.crawler.signatureInput && config.crawler.signature);

/** Send the signature with requests to the store only, never to third-party hosts such as CDNs or analytics. */
export async function attachCrawlerAccess(context: BrowserContext) {
  if (!hasCrawlerAccess()) return;
  const store = new URL(config.storeUrl).origin;
  await context.route(
    (url) => url.origin === store,
    (route) =>
      route.continue({
        headers: {
          ...route.request().headers(),
          'Signature-Input': config.crawler.signatureInput,
          Signature: config.crawler.signature,
          'Signature-Agent': '"https://shopify.com"',
        },
      }),
  );
}

/** Days until the signature expires, read from its `expires=` parameter. Undefined if there is none. */
export function crawlerAccessDaysLeft(now = Date.now()) {
  const expires = config.crawler.signatureInput.match(/expires=(\d+)/)?.[1];
  return expires ? (Number(expires) * 1000 - now) / 86_400_000 : undefined;
}

/** A plain message for the run log, so an expired signature is not mistaken for a store problem. */
export function crawlerAccessStatus(): { ok: boolean; message: string } {
  if (!hasCrawlerAccess())
    return { ok: false, message: 'No crawler access signature set: Shopify bot protection may block API and cart tests. See README > Getting started.' };
  const days = crawlerAccessDaysLeft();
  if (days !== undefined && days <= 0)
    return { ok: false, message: 'The Shopify crawler access signature has expired. Create a new one and update SHOPIFY_SIGNATURE_INPUT and SHOPIFY_SIGNATURE.' };
  if (days !== undefined && days <= 14)
    return { ok: false, message: `The Shopify crawler access signature expires in ${Math.ceil(days)} day(s). Create a new one soon.` };
  return { ok: true, message: `Crawler access signature in use${days === undefined ? '' : ` (${Math.floor(days)} days left)`}.` };
}
