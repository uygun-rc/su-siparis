export type ProductType = 
  | "19L_DAMACANA"
  | "24LU_SODA"
  | "5L_PET"
  | "1.5L_PET"
  | "1L_PET"
  | "0.5L_PET";

export interface Product {
  type: ProductType;
  name: string;
  emoji: string;
  price: number;
}

export const PRODUCTS: Record<ProductType, Product> = {
  "19L_DAMACANA": {
    type: "19L_DAMACANA",
    name: "19L Damacana",
    emoji: "🫗",
    price: 40,
  },
  "24LU_SODA": {
    type: "24LU_SODA",
    name: "24'lü Soda",
    emoji: "🥤",
    price: 60,
  },
  "5L_PET": {
    type: "5L_PET",
    name: "5L Pet Su",
    emoji: "💧",
    price: 25,
  },
  "1.5L_PET": {
    type: "1.5L_PET",
    name: "1.5L Pet Su",
    emoji: "💦",
    price: 8,
  },
  "1L_PET": {
    type: "1L_PET",
    name: "1L Pet Su",
    emoji: "💧",
    price: 6,
  },
  "0.5L_PET": {
    type: "0.5L_PET",
    name: "0.5L Pet Su",
    emoji: "💦",
    price: 4,
  },
};

export interface OrderItem {
  productType: ProductType;
  brand: "SakaSu" | "ÇamSu";
  quantity: number;
}
