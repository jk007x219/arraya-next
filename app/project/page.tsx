import type { Metadata } from "next";
export const metadata: Metadata = { title: "Projects — Personal Web" };

export default function ProjectPage() {
  return (
    <section className="container">
      <h1>My Projects</h1>
      <p style={{ textAlign: "center", marginBottom: "2rem" }}>
        ผลงานที่ได้ลงมือทำจริงเพื่อฝึกฝนทักษะ
      </p>

      <div className="grid">
        <div className="card">
          <h2>💰 Expense Tracker</h2>
          <p>Web Application สำหรับบันทึกรายรับ-รายจ่าย เชื่อมต่อ Database และสรุปผลรายเดือน</p>
          <div style={{ marginTop: "1rem" }}>
            <span style={{ color: "var(--secondary)", fontSize: "0.9rem" }}>#React #NextJS</span>
          </div>
        </div>
        
        <div className="card">
          <h2>📦 Inventory System</h2>
          <p>ระบบจัดการสต็อกสินค้าหลังบ้าน มี Dashboard สำหรับดูยอดคงเหลือ</p>
          <div style={{ marginTop: "1rem" }}>
             <span style={{ color: "var(--secondary)", fontSize: "0.9rem" }}>#CRUD #Database</span>
          </div>
        </div>

        <div className="card">
          <h2>🌐 This Portfolio</h2>
          <p>เว็บไซต์แนะนำตัว เชื่อมต่อระบบ Blog และ Contact แบบ Dynamic</p>
          <div style={{ marginTop: "1rem" }}>
             <span style={{ color: "var(--secondary)", fontSize: "0.9rem" }}>#Portfolio #Design</span>
          </div>
        </div>
      </div>
    </section>
  );
}