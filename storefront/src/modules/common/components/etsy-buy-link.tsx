import { ETSY_SHOP_URL } from "@lib/util/purchase-channel"

export default function EtsyBuyLink({ className = "studio-button" }: { className?: string }) {
  return <a href={ETSY_SHOP_URL} className={className}>Buy on Etsy</a>
}
