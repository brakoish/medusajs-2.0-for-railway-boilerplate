import { ETSY_LISTING_URL } from "@lib/util/purchase-channel"

export default function EtsyBuyLink({ className = "studio-button" }: { className?: string }) {
  return <a href={ETSY_LISTING_URL} className={className}>Buy on Etsy</a>
}
