import { ProductItem } from "@/types/product.interface";
import axiosInstance from "@/utils/axiosInstance";

function mapToProductItem(p: any): ProductItem {
  const id = String(
    p?.id ?? p?._id ?? p?.productId ?? p?.productCode ?? p?.code ?? ""
  );
  const name = p?.name ?? p?.productName ?? p?.title ?? "Sản phẩm";
  const price = Number(p?.price ?? p?.salePrice ?? p?.minPrice ?? 0);
  const image =
    p?.image ??
    p?.imageUrl ??
    p?.thumbnail ??
    (Array.isArray(p?.images) && (p.images[0]?.url || p.images[0])) ??
    undefined;
  return { id, name, price, image };
}

export const getAllProducts = async (): Promise<ProductItem[]> => {
  const response = await axiosInstance.get("products/All");
  const raw = response.data;
  const list = Array.isArray(raw?.data)
    ? raw.data
    : Array.isArray(raw?.data?.items)
    ? raw.data.items
    : Array.isArray(raw)
    ? raw
    : [];
  return list.map(mapToProductItem);
};

export const getProductDetail = async (
  id: string | number
): Promise<ProductItem> => {
  const response = await axiosInstance.get(`products/${id}`);
  const raw = response.data?.data ?? response.data;
  return mapToProductItem(raw);
};
