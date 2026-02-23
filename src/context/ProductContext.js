import React, { createContext, useState, useEffect, useMemo } from "react";
import data from "../data/sales_dataset.json";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {

  // Dataset
  const [products, setProducts] = useState([]);

  // Filters
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [ratingFilter, setRatingFilter] = useState(false);
  const [bestSellerFilter, setBestSellerFilter] = useState(false);
  const [sponsoredFilter, setSponsoredFilter] = useState(false);
  const [couponFilter, setCouponFilter] = useState(false);

  // Loading
  const [loading, setLoading] = useState(true);

  // Load dataset
  useEffect(() => {
    setTimeout(() => {
      setProducts(data);
      setLoading(false);
    }, 500);
  }, []);

  // Restore filters
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("filters"));

    if (saved) {
      setSearch(saved.search || "");
      setCategory(saved.category || "All");
      setRatingFilter(saved.ratingFilter || false);
      setBestSellerFilter(saved.bestSellerFilter || false);
      setSponsoredFilter(saved.sponsoredFilter || false);
      setCouponFilter(saved.couponFilter || false);
    }
  }, []);

  // Save filters
  useEffect(() => {
    localStorage.setItem(
      "filters",
      JSON.stringify({
        search,
        category,
        ratingFilter,
        bestSellerFilter,
        sponsoredFilter,
        couponFilter
      })
    );
  }, [
    search,
    category,
    ratingFilter,
    bestSellerFilter,
    sponsoredFilter,
    couponFilter
  ]);

  // 🔥 Memoized filtering
  const filteredProducts = useMemo(() => {
    let temp = [...products];

    if (category !== "All") {
      temp = temp.filter(p => p.product_category === category);
    }

    if (search) {
      temp = temp.filter(p =>
        (p.product_title || "")
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (ratingFilter) {
      temp = temp.filter(p => Number(p.product_rating || 0) >= 4);
    }

    if (bestSellerFilter) {
      temp = temp.filter(p => p.is_best_seller !== "No Badge");
    }

    if (sponsoredFilter) {
      temp = temp.filter(p => p.is_sponsored === "Sponsored");
    }

    if (couponFilter) {
      temp = temp.filter(p => p.has_coupon !== "No Coupon");
    }

    return temp;

  }, [
    products,
    search,
    category,
    ratingFilter,
    bestSellerFilter,
    sponsoredFilter,
    couponFilter
  ]);

  return (
    <ProductContext.Provider
      value={{
        products,
        filteredProducts,
        loading,

        search,
        setSearch,

        category,
        setCategory,

        ratingFilter,
        setRatingFilter,

        bestSellerFilter,
        setBestSellerFilter,

        sponsoredFilter,
        setSponsoredFilter,

        couponFilter,
        setCouponFilter
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
