import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Plant Parenthood Pro",
  description: "Smart plant care dashboard with personalized watering schedules",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen relative">
        <div className="aurora-bg">
          <div className="aurora-blob"></div>
          <div className="aurora-blob"></div>
          <div className="aurora-blob"></div>
        </div>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
