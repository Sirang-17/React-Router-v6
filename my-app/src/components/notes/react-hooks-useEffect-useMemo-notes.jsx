// ===============================
// react-hooks-useEffect-useMemo-notes.jsx
// Notes for React Hooks: useEffect vs useMemo
// Author: [Your Name]
// ===============================

// -------------------------------
// 1️⃣ What is useEffect?
// -------------------------------

// useEffect = "Do something AFTER render"
// Purpose: Side effects (API calls, timers, event listeners, DOM updates)

// Syntax:
import { useState, useEffect, useMemo } from "react";

/*
useEffect(() => {
  // side effect code
  return () => {
    // cleanup (optional)
  }
}, [dependencies])
*/

// Example: Fetching data
function ExampleUseEffect() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    console.log("useEffect: Fetching users...");
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []); // empty array → run only once

  return (
    <div>
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

// Donkey analogy: "Cook first, then go get water." → side effect happens AFTER render

// -------------------------------
// 2️⃣ What is useMemo?
// -------------------------------

// useMemo = "Remember a calculation"
// Purpose: Performance optimization (avoid recalculating expensive values)

// Syntax:
/*
const memoizedValue = useMemo(() => {
  return expensiveCalculation();
}, [dependencies])
*/

// Example: Filtering products
function ExampleUseMemo({ products }) {
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    console.log("useMemo: Filtering products...");
    return products.filter(p =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, products]);

  return (
    <div>
      <input
        type="text"
        value={search}
        placeholder="Search products..."
        onChange={e => setSearch(e.target.value)}
      />
      <div>
        {filteredProducts.map(p => (
          <div key={p.id}>
            <h3>{p.title}</h3>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Donkey analogy: "I already know 5 × 5 = 25, no need to calculate again."

// -------------------------------
// 3️⃣ Key Differences
// -------------------------------

/*
| Hook       | Purpose                       | Runs When            | Returns            | Use Case                     |
|-----------|-------------------------------|--------------------|------------------|-----------------------------|
| useEffect | Side effects                  | After render       | Nothing / cleanup | API calls, timers, DOM       |
| useMemo   | Performance optimization      | During render      | Memoized value    | Expensive calculations, filtering, sorting |
*/

// -------------------------------
// 4️⃣ React Dashboard Example
// -------------------------------

function ProductDashboard() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

  // useEffect → Fetch API once
  useEffect(() => {
    console.log("useEffect: Fetching products...");
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // useMemo → Optimize filtering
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
    </div>
  );
}

// ProductList Component
function ProductList({ products }) {
  console.log("ProductList rendered");
  return (
    <div>
      {products.map(p => (
        <div key={p.id} style={{ margin: "10px 0" }}>
          <h3>{p.title}</h3>
          <p>${p.price}</p>
        </div>
      ))}
    </div>
  );
}

// -------------------------------
// 5️⃣ Console Observations
// -------------------------------

/*
1️⃣ Initial render:
- useEffect runs → fetch data
- useMemo runs → filter products
- ProductList renders

2️⃣ Type in search:
- search state changes → re-render
- useMemo recalculates
- ProductList renders

3️⃣ Click counter:
- count state changes → re-render
- useMemo does NOT recalc
- ProductList renders with same filteredProducts
*/

// -------------------------------
// 6️⃣ Quick Rules
// -------------------------------

/*
useEffect → Side effects (API, timers, DOM)
useMemo → Performance optimization (expensive calculations)
*/

export default ProductDashboard;