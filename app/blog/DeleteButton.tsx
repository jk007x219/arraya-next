"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";

export default function DeleteButton({ slug }: { slug: string }) {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  async function handleDelete() {
    setIsDeleting(true);
    console.log("Attempting to delete:", slug); // ✅ ดู log 1

    try {
      // เรียกใช้ API ที่เราสร้างในข้อ 1
      const res = await fetch("/api/posts", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });

      if (res.ok) {
        console.log("Delete success!"); // ✅ ดู log 2
        setShowModal(false);
        router.refresh(); // รีเฟรชหน้าเพื่ออัปเดตข้อมูล
        router.push("/blog"); // หรือดีดกลับไปหน้า Blog รวม
      } else {
        const errorData = await res.json();
        console.error("Delete failed:", errorData); // ❌ ดู Error
        alert("Failed to delete: " + (errorData.error || "Unknown error"));
        setIsDeleting(false);
      }
    } catch (error) {
      console.error("Network error:", error);
      alert("Error: " + error);
      setIsDeleting(false);
    }
  }

  // ... (ส่วน Modal Render เหมือนเดิม) ...
  const modalContent = showModal ? (
    <div className="modal-backdrop" onClick={(e) => { e.stopPropagation(); setShowModal(false); }}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>⚠️</div>
        <h3>Confirm Delete</h3>
        <p>คุณต้องการลบบทความนี้จริงๆ ใช่ไหม?</p>
        
        <div className="modal-actions">
          <button 
            onClick={() => setShowModal(false)}
            className="btn"
            style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.3)", color: "#e2e8f0" }}
          >
            Cancel
          </button>
          
          <button 
            onClick={handleDelete}
            className="btn"
            disabled={isDeleting}
            style={{ background: "#ef4444" }}
          >
            {isDeleting ? "Deleting..." : "Yes, Delete"}
          </button>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button 
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowModal(true); }} 
        className="btn"
        style={{ 
          background: "rgba(239, 68, 68, 0.15)", 
          color: "#fca5a5", 
          border: "1px solid rgba(239, 68, 68, 0.3)",
          fontSize: "0.8rem",
          padding: "6px 14px"
        }}
      >
        Delete
      </button>
      {mounted && createPortal(modalContent, document.body)}
    </>
  );
}