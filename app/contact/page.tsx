import Image from "next/image";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Contact — Personal Web" };

export default function ContactPage() {
  return (
    <section className="container" style={{ textAlign: 'center' }}>
      <div style={{ position: "relative", display: "inline-block" }}>
        <Image 
            src="/catoon.png" 
            alt="profile" 
            width={160} 
            height={160} 
            className="profile-img" 
        />
      </div>
      
      <h1>Get in Touch</h1>
      <p style={{ marginBottom: "3rem" }}>พร้อมเรียนรู้และร่วมงานเสมอ ติดต่อได้ผ่านช่องทางด้านล่าง</p>
      
      <div className="grid">
        <div className="card">
          <h2>Facebook</h2>
          <p>AR Arraya</p>
          <a href="#" className="btn" style={{ marginTop: "1rem", fontSize: "0.8rem" }}>Add Friend</a>
        </div>
        <div className="card">
          <h2>Gmail</h2>
          <p>arraya@example.com</p>
          <a href="mailto:arraya@example.com" className="btn" style={{ marginTop: "1rem", fontSize: "0.8rem" }}>Send Email</a>
        </div>
        <div className="card">
          <h2>Phone</h2>
          <p>099-899-9999</p>
          <a href="tel:0998999999" className="btn" style={{ marginTop: "1rem", fontSize: "0.8rem" }}>Call Now</a>
        </div>
      </div>
    </section>
  );
}