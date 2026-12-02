import { ETSY_CHECKOUT } from "@lib/util/purchase-channel"
import EtsyBuyLink from "@modules/common/components/etsy-buy-link"
import { getProductsById } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import ProductActions from "@modules/products/components/product-actions"

/**
 * Fetches real time pricing for a product and renders the product actions component.
 */
export default async function ProductActionsWrapper({
  id,
  region,
  hideMobileActions,
  initialVariantSku,
}: {
  id: string
  region: HttpTypes.StoreRegion
  hideMobileActions?: boolean
  initialVariantSku?: string
}) {
  if (ETSY_CHECKOUT) return <EtsyBuyLink className="studio-button w-full" />

  const [product] = await getProductsById({
    ids: [id],
    regionId: region.id,
  })

  if (!product) {
    return null
  }

  return (
    <ProductActions
      product={product}
      region={region}
      hideMobileActions={hideMobileActions}
      initialVariantSku={initialVariantSku}
    />
  )
}
