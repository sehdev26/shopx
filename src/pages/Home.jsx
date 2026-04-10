import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  setSearch,
  setCategory,
} from "../redux/productSlice";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";

function Home() {
  const dispatch = useDispatch();

  const { items, loading, error, search, category } = useSelector(
    (state) => state.products
  );

  // Fetch products
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Restore filters from localStorage
  useEffect(() => {
    const savedSearch = localStorage.getItem("search") || "";
    const savedCategory = localStorage.getItem("category") || "";

    dispatch(setSearch(savedSearch));
    dispatch(setCategory(savedCategory));
  }, [dispatch]);

  // Save filters to localStorage
  useEffect(() => {
    localStorage.setItem("search", search);
    localStorage.setItem("category", category);
  }, [search, category]);

  // Optimized filtering (Assignment compliant)
  const filteredProducts = useMemo(() => {
    let result = items;

    // Search by title only
    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchLower)
      );
    }

    // Category filter
    if (category) {
      result = result.filter((p) => p.category === category);
    }

    return result;
  }, [items, search, category]);

  // Loading & Error UI
  if (loading) return <p className="empty">Loading products...</p>;

  if (error)
    return (
      <p className="empty">
        ⚠️ Something went wrong while loading products.
      </p>
    );

  return (
    <div>
      {/* ✅ Reusable Search + Filter Component */}
      <SearchBar />

      {/* Product Grid */}
      <div className="grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="empty">No products found</p>
        )}
      </div>
    </div>
  );
}

export default Home;