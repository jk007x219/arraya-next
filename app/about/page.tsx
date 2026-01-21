import type { Metadata } from "next";
export const metadata: Metadata = { title: "About — Personal Web" };

export default function AboutPage() {
  const skills = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Git"];
  return (
    <section className="container">
      <h1>About Me</h1>
      <p style={{ textAlign: 'center' }}>
        สวัสดีค่ะ ฉันคือ <strong>ชื่อนักศึกษา</strong> นักศึกษาวิชา Advanced Web Development
      </p>
      <div className="grid">
        <div className="card">
          <h2>Passions</h2>
          <p>สนใจด้าน Frontend/Full-stack และการสร้าง Web App ที่ใช้งานจริงและสวยงาม</p>
        </div>
        <div className="card">
          <h2>My Skills</h2>
          <div className="skill-group">
            {skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}