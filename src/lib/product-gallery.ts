import colalessNavidenasRosas2XLA from "@/assets/colaless-navidenas-rosas-2xl-a.png.asset.json";
import colalessNavidenasRosas2XLB from "@/assets/colaless-navidenas-rosas-2xl-b.png.asset.json";

// Fotos adicionales por producto (galería). Clave = id del producto.
export const PRODUCT_GALLERY: Record<string, string[]> = {
  // Cola less de algodón (talle 3XL) — 2 fotos
  "924cf1dc-f038-47e7-be99-9a6a309d63f3": [
    "/products/colaless-3xl-a.jpeg",
    "/products/colaless-3xl-b.jpeg",
  ],
  // Medias 3/4 elemento — fotos de los colores
  "11111111-0000-4000-8000-0000000000a5": [
    "/products/medias-34-elemento-1.jpeg",
    "/products/medias-34-elemento-2.jpeg",
    "/products/medias-34-elemento-3.jpeg",
  ],
  // Bóxer de algodón — 7 fotos
  "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e15": [
    "/products/boxer-azul-3xl.png",
    "/products/boxer-negro-3xl.png",
    "/products/boxer-blanco-3xl.png",
    "/products/boxer-azul-l.png",
    "/products/boxer-gris-oscuro-l.png",
    "/products/boxer-rojo-xl.jpeg",
    "/products/boxer-gris-2xl.jpeg",
  ],
  // Bóxer uomo — 2 fotos
  "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e20": [
    "/products/boxer-uomo-azul.jpeg",
    "/products/boxer-uomo-rojo.jpeg",
  ],
  // Slip — 2 fotos
  "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e30": [
    "/products/slip-rojo-2xl.jpeg",
    "/products/slip-negro-2xl.jpeg",
  ],
  // Colaless navideñas rosas 2XL — 2 fotos
  "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b40": [
    colalessNavidenasRosas2XLA.url,
    colalessNavidenasRosas2XLB.url,
  ],
};

export function galleryFor(productId: string, fallback: string): string[] {
  const g = PRODUCT_GALLERY[productId];
  return g && g.length > 0 ? g : [fallback];
}
