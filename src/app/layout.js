import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "سما هاوس | Sama House - أثاث فاخر مع تقنية الواقع المعزز",
  description:
    "اكتشف مجموعتنا الحصرية من الأثاث الفاخر مع تجربة الواقع المعزز المبتكرة. تسوق أرائك، طاولات، أسرة، وكراسي مكتبية فاخرة.",
  keywords: "أثاث فاخر, واقع معزز, AR, أثاث راقي, تصميم داخلي, سما هاوس",
  openGraph: {
    title: "سما هاوس | Sama House - أثاث فاخر",
    description: "تجربة تسوق فريدة مع الواقع المعزز",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>

      <body className="antialiased">
        <Script
          type="module"
          src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js"
        />
        {children}
      </body>
    </html>
  );
}
