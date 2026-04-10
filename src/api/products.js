export const API_BASE = "https://dummyjson.com";

export const fetchAllProducts = async () => {
  const res = await fetch(`${API_BASE}/products?limit=100`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
};

export const fetchProductById = async (id) => {
  const res = await fetch(`${API_BASE}/products/${id}`);
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
};