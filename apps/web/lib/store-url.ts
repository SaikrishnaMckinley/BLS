/**
 * Online store checkout destination on your commerce platform (Shopify, etc.).
 * Set NEXT_PUBLIC_STORE_URL — never defaults to bls.org.
 */
export function storeCheckoutUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_STORE_URL?.trim();
  if (fromEnv) return fromEnv;
  return "/contact?topic=store";
}

export function storeCheckoutIsExternal(): boolean {
  const url = storeCheckoutUrl();
  return url.startsWith("http://") || url.startsWith("https://");
}