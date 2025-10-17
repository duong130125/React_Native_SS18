import {
  AddToCartPayload,
  Cart,
  CartItem,
  UpdateCartItemPayload,
} from "@/types/cart.interface";
import axiosInstance from "@/utils/axiosInstance";

function mapCartItem(p: any): CartItem {
  return {
    id: p?.id ?? p?.cartItemId ?? p?._id,
    productId: p?.productId ?? p?.product?.id,
    name:
      p?.name ??
      p?.productName ??
      p?.product?.productName ??
      p?.product?.name ??
      "Sản phẩm",
    price: Number(p?.price ?? p?.product?.price ?? 0),
    quantity: Number(p?.quantity ?? 0),
    image:
      p?.image ??
      p?.productImage ??
      p?.product?.image ??
      (Array.isArray(p?.product?.images) &&
        (p.product.images[0]?.url || p.product.images[0])) ??
      undefined,
  };
}

function mapCart(resData: any): Cart {
  // ✅ Lấy đúng tầng chứa dữ liệu thật
  const raw = resData?.data?.data ?? resData?.data ?? resData;

  // ✅ Lấy danh sách sản phẩm
  const source = Array.isArray(raw?.cartItems) ? raw.cartItems : [];

  // ✅ Map từng item ra đúng cấu trúc CartItem
  const items = source.map(mapCartItem);

  // ✅ Tổng tiền
  const total = items.reduce(
    (sum: any, it: any) => sum + it.price * it.quantity,
    0
  );

  return { id: raw?.id, items, total };
}

export async function getCart(): Promise<Cart> {
  const response = await axiosInstance.get("carts");
  return mapCart(response.data);
}

export async function addToCart(payload: AddToCartPayload): Promise<Cart> {
  const response = await axiosInstance.post("carts/add", payload);
  return mapCart(response.data?.data ?? response.data);
}

export async function updateCartItemQuantity(
  cartItemId: number | string,
  payload: UpdateCartItemPayload
): Promise<Cart> {
  const response = await axiosInstance.put(
    `carts/items/${cartItemId}`,
    payload
  );
  return mapCart(response.data);
}

export async function removeCartItem(
  cartItemId: number | string
): Promise<Cart> {
  const response = await axiosInstance.delete(`carts/items/${cartItemId}`);
  return mapCart(response.data);
}

export async function clearCart(): Promise<Cart> {
  const response = await axiosInstance.delete("carts/clear");
  return mapCart(response.data);
}
