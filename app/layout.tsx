import type { Metadata } from "next";
import "./globals.css";
import TemplateLayout from "@/components/TemplateLayout";

export const metadata: Metadata = {
  title: "Churche - Religion & Church Charity Social Activism HTML Template",
  description:
    "Churche - Religion & Church Charity Social Activism HTML Template Church Worship, Church Ministry, Church Sermon, Religion Belief, Religion Tradition, NGO & Charity Nonprofit.",
  keywords:
    "Churche, Religion, Church Charity, Church Ministry, Church Sermon, NGO, Charity, Bootstrap, Responsive",
  robots: "INDEX,FOLLOW",
  openGraph: {
    title: "Churche - Religion & Church Charity",
    description: "Church Worship, Church Ministry, Church Sermon.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/assets/images/logo/favicon.png" type="image/png" />
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/swiper-bundle.css" />
        <link rel="stylesheet" href="/assets/css/odometer-theme-default.css" />
        <link rel="stylesheet" href="/assets/css/magnific-popup.css" />
        <link rel="stylesheet" href="/assets/css/aos.css" />
        <link rel="stylesheet" href="/assets/css/main.css" />
      </head>
      <body className="home-one-bg overflow-x-hidden">
        <TemplateLayout>{children}</TemplateLayout>
      </body>
    </html>
  );
}
