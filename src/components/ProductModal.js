import React, { useEffect } from "react";

export default function ProductModal({ isOpen, onClose, product }) {

  // ✅ Hook runs safely every render
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }

    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [isOpen]);

  // ✅ Conditional render AFTER hooks
  if (!isOpen || !product) return null;

  return (
    <div className="modal-overlay">

      <div className="modal-box">

        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <div className="modal-header">
          <h2>{product.product_title}</h2>

          <img
            src={product.product_image_url}
            alt=""
            className="modal-image"
          />
        </div>

        <table className="modal-table">
          <tbody>
            <tr><td>Category</td><td>{product.product_category}</td></tr>
            <tr><td>Rating</td><td>{product.product_rating}</td></tr>
            <tr><td>Reviews</td><td>{product.total_reviews}</td></tr>
            <tr><td>Discount %</td><td>{product.discount_percentage}</td></tr>
            <tr><td>Price</td><td>${product.discounted_price}</td></tr>
            <tr><td>Purchased</td><td>{product.purchased_last_month}</td></tr>
            <tr><td>Buy Box</td><td>{product.buy_box_availability}</td></tr>
            <tr><td>Sustainability</td><td>{product.sustainability_tags}</td></tr>
          </tbody>
        </table>

        <div className="modal-link">
          <a href={product.product_page_url} target="_blank" rel="noreferrer">
            View Product
          </a>
        </div>

      </div>

    </div>
  );
}