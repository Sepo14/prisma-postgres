// app/layout.tsx
import "./globals.css";
import Header from "./Header";
import { Be_Vietnam_Pro } from "next/font/google";

const be_vietnam_pro= Be_Vietnam_Pro({
  weight: ['100','200','300','400','500','600','700'],
  subsets: ['latin'],
  display: 'swap'
})

export const metadata = {
  title: "UnsplashBox",
  description: "A Sepo unsplash project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={be_vietnam_pro.className}>
      <body>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="relative flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
