import { AMAZON_ASSOCIATE_TAG } from '../config'

const TAG = AMAZON_ASSOCIATE_TAG.trim()

export function amazonProductUrl(asin: string): string {
  const url = new URL(`https://www.amazon.com/dp/${encodeURIComponent(asin)}`)
  if (TAG) url.searchParams.set('tag', TAG)
  return url.toString()
}
