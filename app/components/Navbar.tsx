"use client";

import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";
import ThemeToggle from "./ThemeToggle"; 

export default function Navbar() {
  const { data: session, status } = useSession();
  const loading = status === "loading";

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/course", label: "Course" },
    { href: "/project", label: "Project" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="navbar">
      <nav className="nav-content">
        {/* Brand / Logo */}
        <Link className="nav-brand" href="/">
          Arraya.Dev
        </Link>

        {/* Menu Links & Actions */}
        <div
          className="nav-links"
          style={{ display: "flex", alignItems: "center", gap: "1rem" }}
        >
          {/* 1. วนลูปแสดงลิงก์เมนู */}
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}

          {/* 2. ส่วนตรวจสอบสถานะ Login (Auth Logic) */}
          {loading ? (
            <span className="nav-link">Loading...</span>
          ) : session ? (
            <>
              {/* ปุ่ม Dashboard สำหรับทุกคนที่ Login */}
              <Link className="nav-link" href="/dashboard">
                Dashboard
              </Link>

              {/* ✅ ส่วนที่เพิ่ม: เช็คว่าเป็น Admin ถึงจะโชว์ปุ่ม Admin Panel */}
              {(session.user as any).role === "admin" && (
                 <Link 
                   className="nav-link" 
                   href="/admin" 
                   style={{ color: "#e63946", fontWeight: "bold" }} // ใส่สีแดงให้เด่นหน่อย
                 >
                   Admin Panel
                 </Link>
              )}

              {/* แสดงชื่อ User */}
              <span className="nav-link" style={{ fontWeight: "bold" }}>
                 {session.user?.name} 
              </span>

              <button
                className="btn"
                onClick={() => signOut({ callbackUrl: "/" })}
                style={{ cursor: "pointer" }}
              >
                Logout
              </button>
            </>
          ) : (
            /* ถ้ายังไม่ Login ให้โชว์ปุ่ม Login */
            <button
              className="btn"
              onClick={() => signIn()}
              style={{ cursor: "pointer" }}
            >
              Login
            </button>
          )}

          {/* 3. ปุ่มเปลี่ยนธีม + เส้นคั่น */}
          <div
            style={{
              borderLeft: "1px solid var(--border)",
              paddingLeft: "1rem",
              marginLeft: "0.5rem",
              display: "flex",
              alignItems: "center",
            }}
          >
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}