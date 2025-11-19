import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact — Personal Web" };

export default function ContactPage() {
  return (
    <section className="container">
      <div className="profile">
        <h1>Contact <Image
          src="/catoon.png"   // ✅ ชื่อไฟล์ใน public
          alt="catoon"
          width={150}         // ปรับขนาดตามต้องการ
          height={150}
          className="profile-img"
        /></h1>
        
        <p>สามารถติดต่อได้ที่</p>
      </div>
    
      <div className="card">
        <ul>
          <h2>Facebook</h2>
          <li>AR Arraya</li>
          <h2>Phone</h2>
          <li>099 8999999</li>
          <h2>Gmail</h2>
          <li>arraya@example.com</li>
        </ul>
      </div>
    </section>
  );
}
