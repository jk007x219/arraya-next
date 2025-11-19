import type { Metadata } from "next";
export const metadata: Metadata = { title: "Project — Personal Web" };

export default function ProjectPage() {

  return (

    <section className="container">

      <h1>Project</h1>
      <p>
        โปรเจค
      </p>

      <div className="card">
        <h2>"Web - Mobile"</h2>
        <ul>
          <li>ระบบบัญชีรายจ่าย</li>
          <li>ระบบอื่น ๆ</li>
          <li>Git & GitHub</li>
        </ul>
      </div>
    </section>
  );
}