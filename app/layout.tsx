import "./globals.css";
import Providers from "@/app/providers";
import type { Metadata } from "next";
import Navbar from "@/app/components/Navbar";

export const metadata: Metadata = { title: "Arraya Portfolio" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* ✅ Providers ต้องคลุมทั้งหมดเพื่อให้ Navbar ใช้ session ได้ */}
        <Providers>
          
          {/* เรียกใช้ Component Navbar */}
          <Navbar />

          <main className="site-content">{children}</main>

          <footer className="site-footer">
            <p>
              © {new Date().getFullYear()} Arraya — Built with Next.js & Passion
            </p>
          </footer>

        </Providers>
      </body>
    </html>
  );
}