
export default function ProductInfo({ products, deleteProduct }) {
  return (
    <div>
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "5px",
          }}
        >
          <div>
            <strong>{product.name}</strong> - ${product.price}
          </div>
          <button
            onClick={() => deleteProduct(product.id)}
            style={{
              padding: "5px 10px",
              backgroundColor: "#f44336",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        </div>
      ))}
      {products.length === 0 && <p>No products available.</p>}
    </div>
  );
}