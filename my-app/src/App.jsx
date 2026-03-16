import { useState, useEffect, useMemo } from "react";
import ProductList from "./components/ProductList";
import ProductDashboard from "./components/notes/react-hooks-useEffect-useMemo-notes.jsx";


function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

  // --------------------
  // useEffect → Fetch products ONCE
  // --------------------
  useEffect(() => {
    console.log("useEffect: Fetching products...");
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // --------------------
  // useMemo → Filter products (Expensive calculation)
  // --------------------
  const filteredProducts = useMemo(() => {
    console.log("useMemo: Filtering products...");
    return products.filter(p =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, products]);

  return (
    <div style={{ padding: "30px" }}>
      <h1>🐴 Product Dashboard</h1>

      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <button onClick={() => setCount(count + 1)} style={{ marginLeft: "10px" }}>
        Re-render Counter: {count}
      </button>

      <ProductList products={filteredProducts} />
      <ProductDashboard />
    </div>
    
  );
}

export default App;