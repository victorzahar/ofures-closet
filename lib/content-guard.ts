/**
 * The never rule in one place. Product descriptions and customer quotes must
 * not add a price, a size-availability claim or a stock label to the site.
 */
const blockedClaims = [
  /\bin stock\b/i,
  /\bsold out\b/i,
  /\bavailable in size\b/i,
  /\bwe have (?:it|this|that)\b/i,
  /₦/,
  /\bprice\b/i,
]

export function containsBlockedShopClaim(value: string) {
  return blockedClaims.some((pattern) => pattern.test(value))
}
