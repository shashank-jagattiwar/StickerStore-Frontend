/*
 * ─── Backend contract (do NOT change) ──────────────────────────────────────
 *
 *  Controller:  ProductController.java
 *  Endpoint:    GET http://localhost:8080/api/v1/products
 *  Returns:     a plain JSON ARRAY  (no wrapper object)
 *
 *  Each element has these fields (from Product.java + Jackson camelCase):
 *    id          Long
 *    name        String
 *    description String
 *    price       BigDecimal  → comes as a number  e.g. 5.00
 *    popularity  Integer     → 0-100
 *    imageUrl    String      → "/stickers/developer.png"
 *    createdAt   Instant     → ISO-8601 string
 *    createdBy   String
 *    updatedAt   Instant | null
 *    updatedBy   String | null
 *
 *  Images are served as Spring Boot static resources:
 *    http://localhost:8080  +  product.imageUrl
 *    e.g. http://localhost:8080/stickers/developer.png
 *
 *  CORS:  CorsConfig.java already whitelists http://localhost:5173
 *         → direct fetch, no Vite proxy needed
 * ───────────────────────────────────────────────────────────────────────────
 */

export const BACKEND = 'http://localhost:8080'

export async function fetchAllProducts() {
  const res = await fetch(`${BACKEND}/api/v1/products`)
  if (!res.ok) throw new Error(`HTTP ${res.status} — ${res.statusText}`)
  // Response is a plain array, not wrapped in { data: [...] }
  const data = await res.json()
  return data  // Product[]
}
