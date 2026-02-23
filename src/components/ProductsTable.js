import React, { useContext, useState, useMemo } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductModal from "./ProductModal";

export default function ProductsTable() {

  const { filteredProducts } = useContext(ProductContext);

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // 🔥 Memoized sorting
  const sortedProducts = useMemo(() => {

    if (!sortField) return filteredProducts;

    return [...filteredProducts].sort((a, b) => {

      const aVal = a[sortField] || "";
      const bVal = b[sortField] || "";

      if (sortOrder === "asc") {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }

    });

  }, [filteredProducts, sortField, sortOrder]);

  // 🔥 Memoized pagination
  const currentRows = useMemo(() => {

    const start = (currentPage - 1) * rowsPerPage;
    return sortedProducts.slice(start, start + rowsPerPage);

  }, [sortedProducts, currentPage]);

  const totalPages = Math.ceil(sortedProducts.length / rowsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(prev => prev === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  return (
    <div className="table-container">

      <h3>Products</h3>

      <table className="products-table">

        <thead>
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th onClick={() => handleSort("product_category")}>Category ↕</th>
            <th onClick={() => handleSort("product_rating")}>Rating ↕</th>
            <th onClick={() => handleSort("total_reviews")}>Reviews ↕</th>
            <th onClick={() => handleSort("discount_percentage")}>Discount % ↕</th>
            <th onClick={() => handleSort("discounted_price")}>Price ↕</th>
            <th onClick={() => handleSort("purchased_last_month")}>Purchased ↕</th>
            <th>Buy Box</th>
            <th>Sustainability</th>
            <th>Link</th>
          </tr>
        </thead>

        <tbody>
          {currentRows.map((p, index) => (
            <tr
              key={index}
              onClick={() => {
                setSelectedProduct(p);
                setModalOpen(true);
              }}
              style={{ cursor: "pointer" }}
            >

              <td>
                <img src={p.product_image_url} alt="" width="50" />
              </td>

              <td style={{ maxWidth: 250 }}>{p.product_title}</td>

              <td>{p.product_category}</td>

              <td>{p.product_rating}</td>

              <td>{p.total_reviews}</td>

              <td>{p.discount_percentage}</td>

              <td>${p.discounted_price}</td>

              <td>{p.purchased_last_month}</td>

              <td>{p.buy_box_availability}</td>

              <td>{p.sustainability_tags}</td>

              <td>
                <a
                  href={p.product_page_url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  View
                </a>
              </td>

            </tr>
          ))}
        </tbody>

      </table>

      {/* Pagination */}
      <div className="pagination">

        <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>
          Prev
        </button>

        <span> Page {currentPage} of {totalPages} </span>

        <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}>
          Next
        </button>

      </div>

      {/* Modal */}
      <ProductModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        product={selectedProduct}
      />

    </div>
  );
}
