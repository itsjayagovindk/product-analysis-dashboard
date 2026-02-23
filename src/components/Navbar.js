import React, { useContext, useState, useRef, useEffect } from "react";
import ReactDOM from "react-dom";
import { ProductContext } from "../context/ProductContext";

export default function Navbar() {
  const {
    search,
    setSearch,
    ratingFilter,
    setRatingFilter,
    bestSellerFilter,
    setBestSellerFilter,
    sponsoredFilter,
    setSponsoredFilter,
    couponFilter,
    setCouponFilter
  } = useContext(ProductContext);

  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const [pos, setPos] = useState({ top: 0, left: 0 });

  // Detect dark mode from app container
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkDark = () => {
      const root = document.querySelector(".dark");
      setIsDark(!!root);
    };

    checkDark();

    const observer = new MutationObserver(checkDark);
    observer.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ["class"]
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (open && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPos({
        top: rect.bottom + window.scrollY + 8,
        left: rect.left + window.scrollX
      });
    }
  }, [open]);

  const dropdown = open
    ? ReactDOM.createPortal(
        <div
          className={`filter-dropdown-portal ${isDark ? "dark-mode" : ""}`}
          style={{
            position: "absolute",
            top: pos.top,
            left: pos.left,
            minWidth: 220,
            zIndex: 99999
          }}
        >
          <label>
            <input
              type="checkbox"
              checked={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.checked)}
            />
            Rating ≥ 4
          </label>

          <label>
            <input
              type="checkbox"
              checked={bestSellerFilter}
              onChange={(e) => setBestSellerFilter(e.target.checked)}
            />
            Best Seller
          </label>

          <label>
            <input
              type="checkbox"
              checked={sponsoredFilter}
              onChange={(e) => setSponsoredFilter(e.target.checked)}
            />
            Sponsored
          </label>

          <label>
            <input
              type="checkbox"
              checked={couponFilter}
              onChange={(e) => setCouponFilter(e.target.checked)}
            />
            Coupon
          </label>
        </div>,
        document.body
      )
    : null;

  return (
    <div className="search-wrapper">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          ref={buttonRef}
          className="filter-btn"
          onClick={() => setOpen(!open)}
        >
          Filters ▾
        </button>

        {dropdown}
      </div>
    </div>
  );
}