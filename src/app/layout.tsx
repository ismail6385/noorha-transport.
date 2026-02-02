import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import WhatsAppChatWidget from "@/components/WhatsAppChatWidget";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Taxi & Cab Service in Dammam, Khobar, Jubail | Transport Company | Noorha Transport",
  description: "Leading transport company in Eastern Province. Book taxi, cab, or private car service in Dammam, Khobar, Jubail. Airport transfers, Bahrain causeway, Riyadh trips. 24/7 booking online.",
  keywords: "transport company dammam, taxi service khobar, cab service jubail, taxi near me, book taxi online, taxi booking, transport services saudi arabia",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} font-sans antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["TaxiService", "LocalBusiness", "TransportationBusiness"],
              "name": "Noorha Transport",
              "alternateName": ["Noorha Taxi", "Noor Transport", "Noorha Transport Company"],
              "description": "Leading taxi and transport company in Eastern Province, Saudi Arabia. Professional cab service in Dammam, Khobar, Jubail. Airport transfers, Bahrain trips, and intercity transport.",
              "image": "https://noorhatransport.com/images/hero-bg.png",
              "url": "https://noorhatransport.com",
              "telephone": "+966562471583",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "2326 Al Awamiya Street, Ath Thuraya District",
                "addressLocality": "Al Qatif",
                "addressRegion": "Eastern Province",
                "postalCode": "32645",
                "addressCountry": "SA"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 26.5600,
                "longitude": 49.9900
              },
              "areaServed": [
                {
                  "@type": "City",
                  "name": "Dammam"
                },
                {
                  "@type": "City",
                  "name": "Al Khobar"
                },
                {
                  "@type": "City",
                  "name": "Jubail"
                },
                {
                  "@type": "Country",
                  "name": "Bahrain"
                }
              ],
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday"
                ],
                "opens": "00:00",
                "closes": "23:59"
              },
              "sameAs": [
                "https://facebook.com/noorhatransport",
                "https://instagram.com/noorhatransport",
                "https://twitter.com/noorhatransport"
              ]
            })
          }}
        />
        {children}
        <WhatsAppChatWidget />
      </body>
    </html>
  );
}
