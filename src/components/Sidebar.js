import React, { useContext } from "react";
import { ProductContext } from "../context/ProductContext";

export default function Sidebar({ open, closeSidebar }) {
  const { products, setCategory } = useContext(ProductContext);

  const categories = [
    "All",
    ...new Set(products.map(p => p.product_category))
  ];

  return (
    <div className={`sidebar-drawer ${open ? "open" : ""}`}>

      <h3>Categories</h3>

      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => {
            setCategory(cat);
            closeSidebar();
          }}
        >
          {cat}
        </button>
      ))}

    </div>
  );
}
