
import { useState } from "react";
import ProductInfo from "./ProductInfo";

export default function App() {
  const [products, setProducts] = useState([
    { id: 1, name: "Apple", price: 2 },
    { id: 2, name: "Banana", price: 1 },
    { id: 3, name: "Orange", price: 3 },
  ]);

  const deleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products List</h1>
      <ProductInfo products={products} deleteProduct={deleteProduct} />
    </div>
  );
}