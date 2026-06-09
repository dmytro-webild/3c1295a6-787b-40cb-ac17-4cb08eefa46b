import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Roboto } from "next/font/google";



export const metadata: Metadata = {
  title: 'شركة الزهراء - تحف وأباجورات وشمعدانات الكريستال الفاخرة',
  description: 'اكتشف أفخم تشكيلة من التحف الكريستالية، الأباجورات، وشمعدانات الكريستال من شركة الزهراء. تصميمات أنيقة وجودة لا مثيل لها لمنزلكم في مصر والشرق الأوسط.',
  keywords: ["كريستال, تحف, أباجورات, شمعدانات, ديكور منزلي, فخم, إضاءة, هدايا, الزهراء, مصر, الشرق الأوسط"],
  openGraph: {
    "title": "شركة الزهراء - تحف وأباجورات وشمعدانات الكريستال الفاخرة",
    "description": "اكتشف أفخم تشكيلة من التحف الكريستالية، الأباجورات، وشمعدانات الكريستال من شركة الزهراء. تصميمات أنيقة وجودة لا مثيل لها لمنزلكم في مصر والشرق الأوسط.",
    "url": "https://www.alzahra.com",
    "siteName": "شركة الزهراء",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/lot-candles-with-candlesticks-home-space-home-comfort-warmth_169016-9792.jpg",
        "alt": "ثريا كريستال فاخرة"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "شركة الزهراء - تحف وأباجورات وشمعدانات الكريستال الفاخرة",
    "description": "اكتشف أفخم تشكيلة من التحف الكريستالية، الأباجورات، وشمعدانات الكريستال من شركة الزهراء. تصميمات أنيقة وجودة لا مثيل لها لمنزلكم في مصر والشرق الأوسط.",
    "images": [
      "http://img.b2bpic.net/free-photo/lot-candles-with-candlesticks-home-space-home-comfort-warmth_169016-9792.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${roboto.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
