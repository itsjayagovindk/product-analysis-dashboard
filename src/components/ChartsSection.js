import React, { useContext, useMemo } from "react";
import { ProductContext } from "../context/ProductContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from "recharts";

/* ===== CUSTOM TOOLTIP ===== */

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="chart-tooltip">
      <div style={{ fontWeight: 600, marginBottom: 4 }}>
        {label}
      </div>
      <div>
        {payload[0].name}: {payload[0].value}
      </div>
    </div>
  );
};

export default function ChartsSection() {
  const { filteredProducts } = useContext(ProductContext);

  /* ===== MAROON ACCENT COLORS ===== */

  const COLORS = [
    "#7f1d1d",
    "#991b1b",
    "#b91c1c",
    "#dc2626",
    "#ef4444",
    "#fecaca"
  ];

  /* ===== TOP 10 PRODUCTS ===== */

  const top10 = useMemo(() => {
    return [...filteredProducts]
      .sort(
        (a, b) =>
          Number(b.purchased_last_month || 0) -
          Number(a.purchased_last_month || 0)
      )
      .slice(0, 10);
  }, [filteredProducts]);

  /* ===== CATEGORY DISTRIBUTION ===== */

  const categoryData = useMemo(() => {
    return Object.values(
      filteredProducts.reduce((acc, p) => {
        const cat = p.product_category || "Unknown";
        acc[cat] = acc[cat] || { name: cat, value: 0 };
        acc[cat].value += 1;
        return acc;
      }, {})
    );
  }, [filteredProducts]);

  /* ===== SPONSORED VS ORGANIC ===== */

  const sponsoredData = useMemo(() => {
    return Object.values(
      filteredProducts.reduce((acc, p) => {
        const type = p.is_sponsored || "Unknown";
        acc[type] = acc[type] || { name: type, value: 0 };
        acc[type].value += 1;
        return acc;
      }, {})
    );
  }, [filteredProducts]);

  /* ===== SALES TREND ===== */

  const trendData = useMemo(() => {
    return Object.values(
      filteredProducts.reduce((acc, p) => {
        const date = (p.data_collected_at || "").split(" ")[0];
        if (!date) return acc;
        acc[date] = acc[date] || { date, count: 0 };
        acc[date].count += 1;
        return acc;
      }, {})
    );
  }, [filteredProducts]);

  return (
    <div className="charts-section-wrapper">
      <div className="charts-grid">

        {/* ===== BAR CHART ===== */}
        <div className="chart-box">
          <h4>Top Products by Purchases</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={top10}>
              <XAxis dataKey="product_title" hide />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="purchased_last_month" animationDuration={800}>
                {top10.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ===== LINE CHART ===== */}
        <div className="chart-box">
          <h4>Sales Trend</h4>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#7f1d1d"
                strokeWidth={3}
                animationDuration={800}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* ===== PIE CHART ===== */}
        <div className="chart-box">
          <h4>Category Distribution</h4>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                isAnimationActive
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* ===== DOUGHNUT CHART ===== */}
        <div className="chart-box">
          <h4>Sponsored vs Organic</h4>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={sponsoredData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={100}
                isAnimationActive
              >
                {sponsoredData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}