/**
 * Lista local de productos — Fashion Intimate
 *
 * Editá acá el stock de cada color y pedime "sincronizá el stock" para
 * aplicar los cambios en la base de datos de la tienda.
 * Los `id` son los identificadores reales en la base: no los cambies.
 */

import colalessRosasNavidenasXL from "@/assets/colaless-rosas-navidenas-xl.png.asset.json";
import colalessDolly from "@/assets/colaless-dolly.png.asset.json";
import culottesLuna from "@/assets/culottes-luna.png.asset.json";
import colalessNavidenasRosas2XLA from "@/assets/colaless-navidenas-rosas-2xl-a.png.asset.json";
import colalessRegularesTiraAncha from "@/assets/colaless-regulares-tira-ancha.png.asset.json";
import soquetesAltoMax from "@/assets/soquetes-alto-max.png.asset.json";
import mediasFloyd from "@/assets/medias-floyd.png.asset.json";

export type ProductVariantData = {
  id: string;
  color: string;
  colorHex: string | null;
  /** Unidades disponibles de este color */
  stock: number;
  active: boolean;
};

export type ProductData = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string | null;
  featured: boolean;
  active: boolean;
  variants: ProductVariantData[];
};

export const PRODUCTS: ProductData[] = [
  {
    id: "ba5709b3-76a3-480a-90b5-c95ff522fb0f",
    name: "Conjunto armado beige (talle 100)",
    category: "lenceria",
    price: 10500,
    image: "/products/lenceria-beige-100.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "226768ed-707a-477c-b0cb-43db2d02355b", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "53e53100-344b-4f96-8753-ed5b6c513429",
    name: "Conjunto armado blanco (talle 100)",
    category: "lenceria",
    price: 10500,
    image: "/products/lenceria-blanco-100.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "8c2b15b7-79cd-4252-ba7c-6aba0adb2bc1", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "6b6046b4-2443-4820-8bef-67a09fda3719",
    name: "Conjunto armado gris (talle 100)",
    category: "lenceria",
    price: 10500,
    image: "/products/lenceria-gris-100.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "d81559b7-f671-44f5-a467-9a35854b98f9", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "6f9e0137-42db-40e9-9616-8050b43c0419",
    name: "Conjunto armado gris (talle 90)",
    category: "lenceria",
    price: 14500,
    image: "/products/lenceria-gris-90.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "9fb1b32a-cbdd-4395-bd0f-15cda38beaee", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "3ba6bd16-e9ea-4962-ba22-5c5eba133332",
    name: "Conjunto armado negro (talle 100)",
    category: "lenceria",
    price: 10500,
    image: "/products/lenceria-negro-100.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "349a6527-15f1-481f-8cba-db041ccd8973", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "93662d11-6c6d-4315-9c4b-bc295c07bd37",
    name: "Conjunto armado negro (talle 95)",
    category: "lenceria",
    price: 10500,
    image: "/products/lenceria-negro-95.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "0f0cbca9-1875-4d24-98d0-be0347eec6ff", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "cab37912-133c-40fd-af3a-9d66e3757345",
    name: "Conjunto blanco (talle L)",
    category: "lenceria",
    price: 10000,
    image: "/products/lenceria-blanco-l.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "0a2cad09-bcae-44ea-88e6-873f7730aa61", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "1420f72c-ae3d-447c-a5db-5bb7a5be9fc6",
    name: "Conjunto con aro blanco (talle 100)",
    category: "lenceria",
    price: 13500,
    image: "/products/lenceria-blanco-aro-100.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "06574fe1-6f30-4e80-a628-9faab0ee1d48", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "f78129c1-d676-41f7-864e-900d88f54e6e",
    name: "Conjunto con aro lila (talle 90)",
    category: "lenceria",
    price: 13500,
    image: "/products/lenceria-lila-90.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "dff1280d-9a33-470d-8282-85cfac4cd69d", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "21f3611e-17db-4a49-9ecc-4c8c0c9b22a1",
    name: "Conjunto con aro y encaje (color beige, talle 85-95)",
    category: "lenceria",
    price: 11000,
    image: "/products/lenceria-aro-encaje-beige-v2.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "be672341-353a-42d1-9473-d272753ec2fb", color: "Único", colorHex: null, stock: 9, active: true },
    ],
  },
  {
    id: "7ebf5278-fe10-4f98-9149-43dea3ed0091",
    name: "Conjunto con estrellitas blanco (algodón con encaje, talle 2XL)",
    category: "lenceria",
    price: 10000,
    image: "/products/lenceria-estrellitas-blanco-2xl.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "f218ea85-caf5-47b2-a788-000b56cf7e4e", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "a0cd6d9f-7c01-4c1e-8b6e-e9003deb56e4",
    name: "Conjunto con tiritas blanco (talle 85 y 95)",
    category: "lenceria",
    price: 9000,
    image: "/products/lenceria-tiritas-blanco-85-95.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "1f269308-6c5f-4413-b4ce-1a0fc97206de", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "dc4a90bb-2fc0-4714-9d85-a0557f3d497b",
    name: "Conjunto de algodón (color gris, talle 90)",
    category: "lenceria",
    price: 12500,
    image: "/products/lenceria-algodon-gris-90.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "d595e3ce-46bb-45d2-a0cc-0bfc88229b85", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "90eac9d8-a8d3-4c8a-9148-c1321816b8fd",
    name: "Conjunto de lycra con encaje blanco (talle 100)",
    category: "lenceria",
    price: 8000,
    image: "/products/lenceria-lycra-encaje-blanco-100.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "1a44ba54-ad1c-482b-9658-ac162d776dca", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "44ba1b58-815c-46ed-91cf-4306da27ec5e",
    name: "Conjunto de morley negro (talle 90)",
    category: "lenceria",
    price: 10000,
    image: "/products/lenceria-morley-negro-90.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "39c8abf4-73dc-4e3a-804e-4919a42fdf27", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "1ce2ae7a-c705-4091-9743-a5119e4458bc",
    name: "Conjunto gris con encaje (talle 95)",
    category: "lenceria",
    price: 10000,
    image: "/products/lenceria-gris-encaje-95.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "c084b6da-0f47-4f34-ba36-9f6b5aaf4b15", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "c46a3523-2bfe-471c-a0b8-89a543d26ce5",
    name: "Conjunto gris topo (talle 100/XL)",
    category: "lenceria",
    price: 10000,
    image: "/products/lenceria-gris-topo-100.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "bf499259-36ee-47ce-8976-9253d2416b65", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "f7fe6e5b-0a78-4c6d-911c-58f8f319d4f6",
    name: "Conjunto negro (talle 100)",
    category: "lenceria",
    price: 10000,
    image: "/products/lenceria-negro-100-v2.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "18be0f4a-c633-4236-917a-7ba88683ca8f", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "205f5476-f5c5-4b5a-bf6a-e2f5cbacd591",
    name: "Conjunto negro (talle L)",
    category: "lenceria",
    price: 10000,
    image: "/products/lenceria-negro-l.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "4ae1775f-0961-45ec-b8fa-6192bc069ec8", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "bfd8fbea-a5e6-4182-85ef-66494dad779e",
    name: "Cola less (talle XL)",
    category: "bombachas",
    price: 3300,
    image: "/products/colaless-xl-roja.jpeg",
    featured: false,
    active: false,
    variants: [
      { id: "6e225fc7-a81a-4f16-9004-ec7ae061ca42", color: "Rojo", colorHex: null, stock: 2, active: true },
    ],
  },
  {
    id: "924cf1dc-f038-47e7-be99-9a6a309d63f3",
    name: "Cola less de algodón (talle 3XL)",
    category: "bombachas",
    price: 4800,
    image: "/products/colaless-3xl-a.jpeg",
    featured: false,
    active: false,
    variants: [
      { id: "c331f6c5-2e91-42c2-8dbd-6e9ec704486a", color: "Beige", colorHex: null, stock: 1, active: true },
      { id: "dbf076fd-0a9b-4794-a32f-31a93864c6de", color: "Blanco", colorHex: null, stock: 1, active: true },
      { id: "a99b8ff9-93f8-4c2e-a8e0-0f3487d1631b", color: "Chocolate", colorHex: null, stock: 1, active: true },
      { id: "2cff760c-6ef8-4688-85eb-94be0ff96431", color: "Natural", colorHex: null, stock: 1, active: true },
      { id: "3bf6c747-71fa-4711-b848-e24ad345a0fc", color: "Negro", colorHex: null, stock: 1, active: true },
    ],
  },
  {
    id: "b7f21c9a-3e58-4d6b-9a41-2c8e5f07d163",
    name: "Cola less de algodón tira ancha",
    category: "bombachas",
    price: 3800,
    image: "/products/colaless-tira-ancha.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "e0a51f2c-8b3d-4c7a-9e65-1d2f4a6b8c09", color: "Beige", colorHex: "#E3D5C3", stock: 2, active: true },
      { id: "f6b39c7d-2a48-4e51-8d90-3c5e7a1f9b24", color: "Blanco", colorHex: "#FFFFFF", stock: 2, active: true },
      { id: "a4e18b6f-9c52-4d37-b6e1-5f8a2c4d7e10", color: "Natural", colorHex: "#EFE6DA", stock: 2, active: true },
      { id: "d9c27e4b-6f13-4a85-9c2e-8b1d3f5a7e96", color: "Negro", colorHex: "#111111", stock: 2, active: true },
      { id: "c2d84e1a-5f96-4b3c-a718-7e9d0b2f4a63", color: "Rojo", colorHex: "#C1121F", stock: 2, active: true },
    ],
  },
  {
    id: "23dfc53f-a979-4a51-bb30-ac163ff84a7e",
    name: "Cola less de algodón tira fina",
    category: "bombachas",
    price: 3300,
    image: "/products/colaless-algodon-tira-fina.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "b0c39333-5cc0-42b3-b9a9-ca79eaebaacf", color: "Blanco", colorHex: null, stock: 2, active: true },
      { id: "c200cc93-f3cc-44c9-945f-aa403dee94ca", color: "Gris", colorHex: null, stock: 2, active: true },
      { id: "9ce74695-7adc-4081-a01b-3ffdfefb3053", color: "Negro", colorHex: null, stock: 2, active: true },
      { id: "5113cd3c-5c6e-4a79-ba8e-17e9ca374cf7", color: "Rojo", colorHex: null, stock: 2, active: true },
    ],
  },
  {
    id: "527186e5-3e88-4a30-8af2-1bd39b14f9ce",
    name: "Cola less de moño blanca de lycra",
    category: "bombachas",
    price: 3000,
    image: "/products/colaless-mono-blanca.jpeg",
    featured: false,
    active: false,
    variants: [
      { id: "1643f4d2-c401-477d-a669-e0cf41505eff", color: "Blanco", colorHex: null, stock: 2, active: true },
    ],
  },
  {
    id: "d2ef1c98-c600-4d0e-bcc6-17e6e9aa1398",
    name: "Cola less de morley",
    category: "bombachas",
    price: 3300,
    image: "/products/colaless-morley-nueva.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "fc83cdc9-b928-49b1-8129-c199c24c65cf", color: "Blanco", colorHex: null, stock: 2, active: true },
      { id: "992c0da4-4855-4b34-a718-daef902b94c5", color: "Gris", colorHex: null, stock: 2, active: true },
      { id: "4f1d3147-127c-470b-a75f-129c6cf65993", color: "Negro", colorHex: null, stock: 2, active: true },
    ],
  },
  {
    id: "3c9d93cf-2375-4019-8ad5-3cb5becb716d",
    name: "Cola less estampadas de lycra",
    category: "bombachas",
    price: 3000,
    image: "/products/colaless-estampadas-lycra-nueva.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "e8e41db4-223e-4c55-af27-2bd0963fdb1a", color: "Blanco", colorHex: null, stock: 2, active: true },
      { id: "fc0a0885-4e07-47db-80f8-ad566700ca32", color: "Cebra", colorHex: null, stock: 2, active: true },
      { id: "74f6fb18-4c63-46f0-9c4e-d58a7a9714a4", color: "Celeste", colorHex: null, stock: 2, active: true },
      { id: "46f99f16-d65c-4b4f-9cb9-3ff6d5e85d58", color: "Rosa", colorHex: null, stock: 2, active: true },
    ],
  },
  {
    id: "8bff7687-5e24-495a-8805-5b13002eaddf",
    name: "Vedetina de lycra",
    category: "bombachas",
    price: 3700,
    image: "/products/vedetina-lycra.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "6f7aff37-569b-4496-a78d-298459d063e7", color: "Único", colorHex: null, stock: 1, active: true },
    ],
  },
  {
    id: "6ba065ff-99be-4724-8823-369ad54ab829",
    name: "Vedetinas (talle 2XL)",
    category: "bombachas",
    price: 4800,
    image: "/products/vedetinas-2xl.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "75a9ed5a-4e6a-4e55-9a00-ac87509b29d3", color: "Blanco", colorHex: null, stock: 2, active: true },
      { id: "759523af-cc89-47a0-84f2-e4e4710a7ca6", color: "Rojo", colorHex: null, stock: 2, active: true },
    ],
  },
  {
    id: "3eca2556-ec59-4faf-bb36-10128de91cd0",
    name: "Vedetinas (talle XL)",
    category: "bombachas",
    price: 4800,
    image: "/products/vedetinas-xl.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "d90d73b3-5aa9-40c0-b83d-63e1d46c94b8", color: "Blanco", colorHex: null, stock: 2, active: true },
      { id: "b748d22c-5b0e-4dbc-80e1-25b3525f5df4", color: "Natural", colorHex: null, stock: 2, active: true },
    ],
  },
  {
    id: "11111111-0000-4000-8000-0000000000a4",
    name: "Media 3/4 blanca",
    category: "medias",
    price: 3000,
    image: "/products/media-34-blanca-altomax.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "22222222-0000-4000-8000-00000000000a", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "11111111-0000-4000-8000-0000000000a5",
    name: "Medias 3/4 elemento",
    category: "medias",
    price: 4400,
    image: "/products/medias-34-elemento-1.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "22222222-0000-4000-8000-00000000000c", color: "Blanca", colorHex: "#FFFFFF", stock: 3, active: true },
      { id: "615a434c-0f55-4471-bc53-11201fce1635", color: "Gris", colorHex: null, stock: 2, active: true },
      { id: "22222222-0000-4000-8000-00000000000b", color: "Lila", colorHex: "#C4A7D7", stock: 1, active: true },
      { id: "14d055e0-eddb-4c38-a9fe-b2cf0641ba2e", color: "Rosa", colorHex: null, stock: 1, active: true },
    ],
  },
  {
    id: "a56ed4fb-5b33-420f-a383-6e76dc3c4870",
    name: "Medias invisibles",
    category: "medias",
    price: 2200,
    image: "/products/invisibles.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "0c840762-2bd7-4d4d-a441-45d5e9bd03f6", color: "Blanco", colorHex: "#FFFFFF", stock: 2, active: true },
      { id: "4d7a2f18-6b95-4c3e-9a07-2e8d1b6f5c39", color: "Gris Claro", colorHex: "#D1D5DB", stock: 0, active: true },
      { id: "9e5b8c30-1f46-4a72-b5d9-7c2e4a8f0d61", color: "Gris Negro", colorHex: "#374151", stock: 0, active: true },
      { id: "6c1f9e47-3a28-4d5b-8e14-0b9f2c7a5d83", color: "Gris Oscuro", colorHex: "#4B5563", stock: 0, active: true },
    ],
  },
  {
    id: "11111111-0000-4000-8000-0000000000a1",
    name: "Medias largas (dufour)",
    category: "medias",
    price: 3000,
    image: "/products/medias-dufour.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "22222222-0000-4000-8000-000000000003", color: "Blanco", colorHex: "#FFFFFF", stock: 10, active: true },
      { id: "22222222-0000-4000-8000-000000000002", color: "Gris", colorHex: "#9CA3AF", stock: 10, active: true },
      { id: "22222222-0000-4000-8000-000000000001", color: "Negro", colorHex: "#111111", stock: 10, active: true },
    ],
  },
  {
    id: "11111111-0000-4000-8000-0000000000a2",
    name: "Soquetes (unisex)",
    category: "medias",
    price: 3600,
    image: "/products/soquetes-unisex-skman.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "22222222-0000-4000-8000-000000000004", color: "Blanco/Gris", colorHex: null, stock: 10, active: true },
      { id: "22222222-0000-4000-8000-000000000005", color: "Gris/Negro", colorHex: null, stock: 10, active: true },
      { id: "22222222-0000-4000-8000-000000000006", color: "Negro/Gris", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "11111111-0000-4000-8000-0000000000a3",
    name: "Soquetes elemento (unisex)",
    category: "medias",
    price: 3800,
    image: "/products/soquetes-elemento.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "22222222-0000-4000-8000-000000000009", color: "Blanco", colorHex: "#FFFFFF", stock: 10, active: true },
      { id: "22222222-0000-4000-8000-000000000007", color: "Gris", colorHex: "#9CA3AF", stock: 10, active: true },
      { id: "22222222-0000-4000-8000-000000000008", color: "Negro", colorHex: "#111111", stock: 10, active: true },
    ],
  },
  {
    id: "63b5b08a-ac9e-4a75-a84b-73f6af2a5670",
    name: "Polvo de hadas",
    category: "maquillaje",
    price: 3500,
    image: "/products/maq-polvo-hadas.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "42437bb2-8986-41d3-a66a-26a75cf1a8f4", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "f2dbd7e8-0661-490b-8437-e68743ef9d53",
    name: "Toallitas desmaquillantes",
    category: "maquillaje",
    price: 5000,
    image: "/products/maq-toallitas.jpeg",
    featured: true,
    active: true,
    variants: [
      { id: "ea630ffd-12f7-4fe3-b1a0-26fa41cf8cfd", color: "Único", colorHex: null, stock: 10, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7ea0",
    name: "Brochas",
    category: "maquillaje",
    price: 3000,
    image: "/products/brochas-maquillaje.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7ea1", color: "Único", colorHex: null, stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7eb0",
    name: "Lip oil",
    category: "maquillaje",
    price: 3000,
    image: "/products/lip-oil-gloss.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7eb1", color: "Único", colorHex: null, stock: 1, active: true },
    ],
  },
  {

    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e40",
    name: "Neceser tejido blanco",
    category: "accesorios",
    price: 12000,
    image: "/products/cartuchera-tejida-blanca.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e41", color: "Único", colorHex: null, stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e50",
    name: "Neceser animal print",
    category: "accesorios",
    price: 12000,
    image: "/products/cartuchera-animal-print.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e51", color: "Único", colorHex: null, stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e15",
    name: "Bóxer de algodón",
    category: "boxers",
    price: 6000,
    image: "/products/boxer-azul-3xl.png",
    featured: false,
    active: true,
    variants: [
      { id: "08f5e52b-7f66-4338-bc38-1a60d7bc94bb", color: "Azul · 3XL", colorHex: "#1E3A8A", stock: 1, active: true },
      { id: "fffc3cf3-b2b3-4f94-99c7-30dbb4b7ac3d", color: "Azul · L", colorHex: "#1E3A8A", stock: 1, active: true },
      { id: "438682d7-6ca5-487e-aa01-1631851ed579", color: "Blanco · 3XL", colorHex: "#FFFFFF", stock: 1, active: true },
      { id: "df60a895-7ab4-4b8c-9981-95041a4e098c", color: "Gris oscuro · L", colorHex: "#374151", stock: 1, active: true },
      { id: "0baa4dc9-0952-473d-ac21-918f2bb21477", color: "Negro · 3XL", colorHex: "#111111", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e16", color: "Rojo · XL", colorHex: "#DC2626", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e17", color: "Gris · 2XL", colorHex: "#9CA3AF", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e20",
    name: "Bóxer uomo",
    category: "boxers",
    price: 4000,
    image: "/products/boxer-uomo-azul.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e21", color: "Azul con azul · M", colorHex: "#1E3A8A", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e22", color: "Rojo con azul · M", colorHex: "#DC2626", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e30",
    name: "Slip",
    category: "boxers",
    price: 4000,
    image: "/products/slip-rojo-2xl.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e31", color: "Rojo · 2XL", colorHex: "#DC2626", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e32", color: "Negro · 2XL", colorHex: "#111111", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e60",
    name: "Cuellito de lycra",
    category: "accesorios",
    price: 5000,
    image: "/products/cuellito-lycra.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e61", color: "Único", colorHex: null, stock: 3, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e70",
    name: "Cancán semiopaco (talle 1)",
    category: "accesorios",
    price: 4000,
    image: "/products/cancan-semiopaca.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e71", color: "Único", colorHex: null, stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e80",
    name: "Bóxer de nene",
    category: "boxers",
    price: 3000,
    image: "/products/boxer-nene.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e81", color: "Dragon Ball · 12", colorHex: null, stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e82", color: "Spiderman · 12", colorHex: null, stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e83", color: "Naruto · 16", colorHex: null, stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e90",
    name: "Bombachas de nena",
    category: "bombachas",
    price: 3200,
    image: "/products/bombachas-nena.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e91", color: "Beige · 1", colorHex: "#E3D5C3", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e92", color: "Azul · 2", colorHex: "#1E40AF", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e93", color: "Rosa · 2", colorHex: "#F4B6C2", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e94", color: "Rojo · 3", colorHex: "#C1121F", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e95", color: "Lila · 3", colorHex: "#B9A9D9", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7e96", color: "Beige · 3", colorHex: "#E3D5C3", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7ec0",
    name: "Cola less de algodón 2XL",
    category: "bombachas",
    price: 4900,
    image: "/products/colaless-algodon-2xl.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7ec1", color: "Chocolate · 2XL", colorHex: "#5C3A21", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7ec2", color: "Chocolate claro · 2XL", colorHex: "#A9744F", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7ec3", color: "Natural · 2XL", colorHex: "#E3D5C3", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7ed0",
    name: "Conjunto negro texturado",
    category: "lenceria",
    price: 14000,
    image: "/products/conjunto-negro-100.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7ed1", color: "Negro · 100", colorHex: "#111111", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7ee0",
    name: "Conjunto blanco de encaje",
    category: "lenceria",
    price: 9000,
    image: "/products/conjunto-blanco-encaje-100.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a7ee1", color: "Blanco · 100", colorHex: "#FFFFFF", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a10",
    name: "Maya negra",
    category: "mallas",
    price: 19000,
    image: "/products/malla-1.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a11", color: "Negro · 2", colorHex: "#111111", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a20",
    name: "Maya negra",
    category: "mallas",
    price: 21000,
    image: "/products/malla-2.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a21", color: "Negro · 5", colorHex: "#111111", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a30",
    name: "Maya marrón",
    category: "mallas",
    price: 19000,
    image: "/products/malla-3.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a31", color: "Marrón · 4", colorHex: "#7B4A2D", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a40",
    name: "Maya chocolate con blanco",
    category: "mallas",
    price: 19000,
    image: "/products/malla-4.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a41", color: "Chocolate con blanco · 2", colorHex: "#4E2E1E", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a50",
    name: "Maya verde musgo",
    category: "mallas",
    price: 19000,
    image: "/products/malla-5.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a51", color: "Verde musgo · 4", colorHex: "#5B6B3A", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a60",
    name: "Maya chocolate",
    category: "mallas",
    price: 19000,
    image: "/products/malla-6.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a61", color: "Chocolate · 4", colorHex: "#4E2E1E", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a70",
    name: "Maya blanca",
    category: "mallas",
    price: 19000,
    image: "/products/malla-7.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a71", color: "Blanco · 100", colorHex: "#FFFFFF", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a80",
    name: "Maya turquesa",
    category: "mallas",
    price: 19000,
    image: "/products/malla-8.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a81", color: "Turquesa · 90", colorHex: "#14B8A6", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a90",
    name: "Maya verde musgo",
    category: "mallas",
    price: 19000,
    image: "/products/malla-9.jpeg",
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8a91", color: "Verde musgo · 100", colorHex: "#5B6B3A", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b10",
    name: "Bombacha colaless rosas navideñas",
    category: "bombachas",
    price: 3200,
    image: colalessRosasNavidenasXL.url,
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b11", color: "Rosa · XL", colorHex: "#D98F98", stock: 12, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b20",
    name: "Colaless Dolly",
    category: "bombachas",
    price: 3000,
    image: colalessDolly.url,
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b21", color: "Blanco", colorHex: "#FFFFFF", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b22", color: "Negro", colorHex: "#111111", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b23", color: "Rosa", colorHex: "#F4B6C2", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b24", color: "Beige", colorHex: "#E3D5C3", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b25", color: "Celeste", colorHex: "#87CEEB", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b26", color: "Rosa fuerte", colorHex: "#EC4899", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b30",
    name: "Culottes Luna",
    category: "bombachas",
    price: 3300,
    image: culottesLuna.url,
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b31", color: "Beige", colorHex: "#E3D5C3", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b32", color: "Blanco", colorHex: "#FFFFFF", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b33", color: "Negro", colorHex: "#111111", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b34", color: "Rojo", colorHex: "#C1121F", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b35", color: "Gris", colorHex: "#9CA3AF", stock: 2, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b40",
    name: "Colaless navideñas rosas",
    category: "bombachas",
    price: 3200,
    image: colalessNavidenasRosas2XLA.url,
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b41", color: "Rosa · 2XL", colorHex: "#E8B4B8", stock: 6, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b50",
    name: "Colaless regulares tira ancha",
    category: "bombachas",
    price: 2600,
    image: colalessRegularesTiraAncha.url,
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b51", color: "Beige", colorHex: "#E3D5C3", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b52", color: "Negro", colorHex: "#111111", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b53", color: "Rosa", colorHex: "#F4B6C2", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b54", color: "Celeste", colorHex: "#87CEEB", stock: 2, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b55", color: "Blanco con negro", colorHex: "#F3F4F6", stock: 1, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b60",
    name: "Soquetes Alto Max",
    category: "medias",
    price: 1500,
    image: soquetesAltoMax.url,
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b61", color: "Surtidos", colorHex: null, stock: 6, active: true },
    ],
  },
  {
    id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b70",
    name: "Medias Floyd",
    category: "medias",
    price: 4500,
    image: mediasFloyd.url,
    featured: false,
    active: true,
    variants: [
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b71", color: "Gris con rayas negras", colorHex: "#9CA3AF", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b72", color: "Blanco con rayas verdes", colorHex: "#FFFFFF", stock: 2, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b73", color: "Blanco con rayas azules", colorHex: "#FFFFFF", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b74", color: "Verde con rayas negras", colorHex: "#5B6B3A", stock: 1, active: true },
      { id: "5b0c1e2a-7d3f-4a91-b6e8-0f2c9d4a8b75", color: "Negro con rayas blancas", colorHex: "#111111", stock: 1, active: true },
    ],
  },
];

export const PRODUCTS_BY_CATEGORY = PRODUCTS.reduce<Record<string, ProductData[]>>(
  (acc, p) => {
    (acc[p.category] ||= []).push(p);
    return acc;
  },
  {},
);

export function totalStock(p: ProductData): number {
  return p.variants.reduce((n, v) => n + (v.active ? v.stock : 0), 0);
}
