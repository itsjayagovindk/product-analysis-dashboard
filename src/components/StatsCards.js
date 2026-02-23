import React, { useContext, useMemo, useState, useEffect } from "react";
import { ProductContext } from "../context/ProductContext";
import { FaBox, FaStar, FaDollarSign, FaTags, FaTicketAlt } from "react-icons/fa";

export default function StatsCards() {

  const { filteredProducts } = useContext(ProductContext);

  // 🔥 Memoized stats calculations
  const stats = useMemo(() => {

    const totalProducts = filteredProducts.length;

    const avgRating =
      filteredProducts.reduce(
        (sum, p) => sum + Number(p.product_rating || 0),
        0
      ) / (filteredProducts.length || 1);

    const totalRevenue = filteredProducts.reduce((sum, p) => {
      return sum +
        Number(p.discounted_price || 0) *
        Number(p.purchased_last_month || 0);
    }, 0);

    const bestSellers = filteredProducts.filter(
      p => p.is_best_seller !== "No Badge"
    ).length;

    const coupons = filteredProducts.filter(
      p => p.has_coupon !== "No Coupon"
    ).length;

    return {
      totalProducts,
      avgRating,
      totalRevenue,
      bestSellers,
      coupons
    };

  }, [filteredProducts]);

  // 🔥 Animated counter hook
  const useCounter = (value) => {

    const [count, setCount] = useState(0);

    useEffect(() => {

      let start = 0;
      const duration = 600;
      const step = value / (duration / 20 || 1);

      const interval = setInterval(() => {
        start += step;

        if (start >= value) {
          setCount(value);
          clearInterval(interval);
        } else {
          setCount(start);
        }

      }, 20);

      return () => clearInterval(interval);

    }, [value]);

    return Math.floor(count);
  };

  // Animated values
  const animatedTotal = useCounter(stats.totalProducts);
  const animatedRating = useCounter(stats.avgRating);
  const animatedRevenue = useCounter(stats.totalRevenue);
  const animatedBest = useCounter(stats.bestSellers);
  const animatedCoupons = useCounter(stats.coupons);

  return (
    <div className="cards-row">

      <div className="card">
        <FaBox size={22} color="#2563eb" />
        <span>Total Products: {animatedTotal}</span>
      </div>

      <div className="card">
        <FaStar size={22} color="#f59e0b" />
        <span>Avg Rating: {animatedRating.toFixed(2)}</span>
      </div>

      <div className="card">
        <FaDollarSign size={22} color="#16a34a" />
        <span>Revenue Potential: ${animatedRevenue.toLocaleString()}</span>
      </div>

      <div className="card">
        <FaTags size={22} color="#9333ea" />
        <span>Best Sellers: {animatedBest}</span>
      </div>

      <div className="card">
        <FaTicketAlt size={22} color="#ef4444" />
        <span>With Coupons: {animatedCoupons}</span>
      </div>

    </div>
  );
}
