import axios from "axios";
import type { Product } from "../types";

const PRODUCT_BASE_URL = "https://fakestoreapi.com/products";

export const fetchProducts = async (): Promise<Product[]> => {
  const response = await axios.get<Product[]>(PRODUCT_BASE_URL);
  return response.data;
};

export const fetchProductById = async (
  id: string | number,
): Promise<Product> => {
  const response = await axios.get<Product>(`${PRODUCT_BASE_URL}/${id}`);
  return response.data;
};
