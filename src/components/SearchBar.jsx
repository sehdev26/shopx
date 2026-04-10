import { useDispatch, useSelector } from "react-redux";
import { setSearch, setCategory, setSize } from "../redux/productSlice";

function SearchBar() {
  const dispatch = useDispatch();
  const { search, category, size, items } = useSelector(
    (state) => state.products
  );

  // Dynamic categories
  const categories = [...new Set(items.map((p) => p.category))];

  return (
    <div className="filters">
      {/* SEARCH */}
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />

      {/* CATEGORY */}
      <select
        value={category}
        onChange={(e) => dispatch(setCategory(e.target.value))}
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* SIZE */}
      <select
        value={size}
        onChange={(e) => dispatch(setSize(e.target.value))}
      >
        <option value="">All Sizes</option>
        <option value="S">S</option>
        <option value="M">M</option>
        <option value="L">L</option>
      </select>
    </div>
  );
}

export default SearchBar;