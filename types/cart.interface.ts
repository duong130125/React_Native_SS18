export interface CartItem {
  id: number | string; // cartItemId from server
  productId: number | string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Cart {
  id?: number | string;
  items: CartItem[];
  total?: number;
}

export interface AddToCartPayload {
  productId: number | string;
  quantity: number;
}

export interface UpdateCartItemPayload {
  quantity: number;
}
