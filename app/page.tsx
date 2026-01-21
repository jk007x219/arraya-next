export default function HomePage() {
  return (
    <section className="container" style={{ textAlign: "center", paddingTop: "2rem" }}>
      <h1>Welcome to My Space</h1>
      
      <p style={{ fontSize: "1.2rem", maxWidth: "600px", margin: "0 auto 3rem" }}>
        เว็บพอร์ตโฟลิโอส่วนตัวสำหรับวิชา Advanced Web Development 
        ที่รวบรวมผลงาน บทความ และการเรียนรู้ของฉัน
      </p>

      <div className="grid">
        <div className="card">
          <h2>🚀 Mission</h2>
          <p>ฝึกฝนการสร้าง Web Application ด้วยเทคโนโลยีสมัยใหม่ (Next.js 15, React, TypeScript)</p>
        </div>
        <div className="card">
          <h2>🎨 Design</h2>
          <p>เรียนรู้การออกแบบ UI/UX ให้สวยงาม ทันสมัย และรองรับการใช้งานจริง (Dark Mode)</p>
        </div>
        <div className="card">
          <h2>⚡ Performance</h2>
          <p>เข้าใจโครงสร้าง App Router และ Server Component เพื่อประสิทธิภาพสูงสุด</p>
        </div>
      </div>
    </section>
  );
}