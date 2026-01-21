import type { Metadata } from "next";

export const metadata: Metadata = { 
  title: "Course Timeline | Arraya Portfolio",
  description: "My learning journey week by week."
};

// แปลงข้อมูล modules เดิมของคุณ ให้มีรายละเอียดมากขึ้นสำหรับ Timeline
const roadmap = [
  {
    week: "Week 01",
    topic: "Modern Web & Toolchain",
    status: "Done ✅",
    description: "ปูพื้นฐานการทำงานของ Web ยุคใหม่ ติดตั้ง Node.js, VS Code และเรียนรู้การใช้ Git/GitHub เบื้องต้น",
    tags: ["Setup", "Git", "Terminal"]
  },
  {
    week: "Week 02",
    topic: "Next.js App Router Basics",
    status: "In Progress ⏳",
    description: "เจาะลึกโครงสร้าง Next.js 13+ ทำความเข้าใจ File-based Routing, Pages, Layouts และการทำ Link เชื่อมโยงหน้า",
    tags: ["Next.js", "Routing", "Components"]
  },
  {
    week: "Week 03",
    topic: "Styling: CSS/Tailwind",
    status: "Up Next 🚀",
    description: "ตกแต่งหน้าเว็บให้สวยงามด้วย Tailwind CSS การจัด Layout แบบ Flexbox/Grid และการทำ Responsive Design",
    tags: ["CSS", "Tailwind", "Design"]
  },
  // แถม Week 4 ให้ดูเป็นตัวอย่าง
  {
    week: "Week 04",
    topic: "Database & API",
    status: "Planning 📝",
    description: "เชื่อมต่อฐานข้อมูล PostgreSQL และเขียน API Routes เพื่อทำระบบ CRUD (Create, Read, Update, Delete)",
    tags: ["PostgreSQL", "Prisma", "API"]
  },
];

export default function CoursePage() {
  return (
    <section className="container">
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1>Course Timeline</h1>
        <p style={{ maxWidth: "600px", margin: "0 auto", color: "var(--text-muted)" }}>
          บันทึกการเรียนรู้ในแต่ละสัปดาห์ ตั้งแต่เริ่มต้นจนถึงปัจจุบัน
        </p>
      </div>

      <div className="timeline">
        {roadmap.map((item, index) => (
          // ใช้ logic เดิม: สลับซ้าย (Left) ขวา (Right)
          <div 
            key={index} 
            className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
          >
            <div className="content">
              {/* Header: Week & Status */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                <span className="timeline-date">{item.week}</span>
                <span style={{
                    fontSize: "0.75rem",
                    padding: "4px 8px",
                    borderRadius: "12px",
                    background: item.status.includes("Done") ? "rgba(34, 197, 94, 0.2)" : "rgba(255,255,255,0.1)",
                    color: item.status.includes("Done") ? "#4ade80" : "var(--text-muted)",
                    border: "1px solid rgba(255,255,255,0.1)"
                }}>
                    {item.status}
                </span>
              </div>

              <h3 style={{ color: "var(--text-main)", marginBottom: "0.5rem", fontSize: "1.2rem" }}>
                {item.topic}
              </h3>
              
              <p style={{ fontSize: "0.95rem", lineHeight: "1.6", color: "var(--text-muted)", marginBottom: "1rem" }}>
                {item.description}
              </p>
              
              <div className="timeline-tags">
                {item.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}