import { Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-onest",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Solvance - Switch to Solar & Enjoy Energy Independence",
  description:
    "Power your home or business with Solvance. We offer expert solar installations, battery storage, and EV charging solutions tailored to your energy goals.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${onest.variable} h-full antialiased`}>
      <body className="min-h-full bg-solar-page text-solar-primary">{children}</body>
    </html>
  );
}
