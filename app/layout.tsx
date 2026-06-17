import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "毛球研究所 Pet Spa | 宠物洗护与造型",
  description:
    "毛球研究所 Pet Spa 提供低压宠物洗护、造型修剪、皮毛调理与幼宠适应服务。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
