import React from "react";

export default function Header({ toggleSidebar, dark, setDark }) {
  return (
    <div className="header">

      {/* Left — Hamburger + Categories */}
      <div className="hamburger-group" onClick={toggleSidebar}>
        <button className="hamburger">
          ☰
        </button>

        <span className="hamburger-label">
          Categories
        </span>
      </div>

      {/* Center — Title */}
      <div className="header-title">
        Product Analysis Dashboard
      </div>

      {/* Right — Theme toggle */}
      <button
        className="theme-toggle"
        onClick={() => setDark(!dark)}
      >
        {dark ? "Light Mode" : "Dark Mode"}
      </button>

    </div>
  );
}