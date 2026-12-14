import { describe, expect, it } from "vitest";
import { PRODUCTS, totalStock } from "./products";

function productById(id: string) {
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) throw new Error(`Producto no encontrado: ${id}`);
  return product;
}

describe("stock del catálogo", () => {
  it("no ofrece los bóxer capicúa azul ni gris oscuro talle L", () => {
    const product = productById("5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e15");
    expect(product.variants.map((variant) => variant.color)).not.toContain("Azul · L");
    expect(product.variants.map((variant) => variant.color)).not.toContain("Gris oscuro · L");
    expect(totalStock(product)).toBe(5);
  });

  it("deja una unidad de cada color de las colaless regulables animal print", () => {
    const product = productById("5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b90");
    expect(Object.fromEntries(product.variants.map((variant) => [variant.color, variant.stock]))).toEqual({
      "Animal print con negro": 1,
      "Animal print con beige": 1,
      "Animal print con blanco": 1,
    });
  });

  it("deja cuatro colaless rosas navideñas XL", () => {
    const product = productById("5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b10");
    expect(product.variants).toHaveLength(1);
    expect(product.variants[0]?.color).toBe("Rosa · XL");
    expect(totalStock(product)).toBe(4);
  });

  it("ofrece una maya verde talle 100 a $19.000", () => {
    const product = productById("5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8c40");
    expect(product.category).toBe("mallas");
    expect(product.price).toBe(19000);
    expect(product.active).toBe(true);
    expect(product.variants[0]?.color).toBe("Verde · 100");
    expect(totalStock(product)).toBe(1);
  });
});
