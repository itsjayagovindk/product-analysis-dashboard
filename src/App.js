import React, { useState, useContext } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatsCards from "./components/StatsCards";
import ChartsSection from "./components/ChartsSection";
import ProductsTable from "./components/ProductsTable";
import { ProductContext } from "./context/ProductContext";
import "./App.css";

function App() {

  const { loading } = useContext(ProductContext);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(false);

  if (loading) return <h2 style={{ padding: 40 }}>Loading data...</h2>;

  return (
    <div className={dark ? "dark" : ""}>

      <Header
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        dark={dark}
        setDark={setDark}
      />

      <Sidebar
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />
      {sidebarOpen && (
  <div
    className="sidebar-overlay"
    onClick={() => setSidebarOpen(false)}
  />
)}

      <div className="main-content">

        <Navbar />
        <StatsCards />
        <ChartsSection />
        <ProductsTable />

      </div>

    </div>
  );
}

export default App;
