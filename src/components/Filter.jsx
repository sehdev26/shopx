import { useDispatch, useSelector } from "react-redux";
import { setCategory, setSize } from "../redux/productSlice";

function Filter() {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.products);

  // Get unique categories dynamically
  const categories = [...new Set(items.map((p) => p.category))];

  return (
    <div>
      <select onChange={(e) => dispatch(setCategory(e.target.value))}>
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <select onChange={(e) => dispatch(setSize(e.target.value))}>
        <option value="">All Sizes</option>
        <option value="S">Small</option>
        <option value="M">Medium</option>
        <option value="L">Large</option>
      </select>
    </div>
  );
}

export default Filter;