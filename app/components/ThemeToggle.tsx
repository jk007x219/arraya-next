"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // เช็คค่าจาก localStorage ถ้าไม่มีให้ Default เป็น Dark
    const saved = localStorage.getItem("theme") as "dark" | "light" | null;
    const initialTheme = saved || "dark";
    setTheme(initialTheme);
    
    // ใส่ class dark ถ้าเป็น dark mode
    if (initialTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    
    if (next === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }

  // ป้องกัน Error Hydration
  if (!mounted) return <div style={{ width: "36px", height: "36px" }} />;

  return (
    <button
      onClick={toggle}
      title="Switch Theme"
      style={{
        background: "transparent",
        border: "1px solid var(--border)",
        borderRadius: "50%",
        width: "36px",
        height: "36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        color: "var(--text-muted)",
        transition: "all 0.2s ease"
      }}
      onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "var(--primary)";
          e.currentTarget.style.color = "var(--primary)";
      }}
      onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "var(--border)";
          e.currentTarget.style.color = "var(--text-muted)";
      }}
    >
      {theme === "dark" ? "🌙" : "☀️"}
    </button>
  );
}