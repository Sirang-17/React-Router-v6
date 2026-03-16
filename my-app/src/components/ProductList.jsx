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

export default ProductList;