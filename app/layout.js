import { Figtree } from "next/font/google";
import "./globals.css";
import Script from "next/script"; // <-- import Script
import Header from './components/navbar/nav.jsx'

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800", "900"],
  display: "swap",
  variable: "--font-figtree",
});

// Metadata config
export const metadata = {
  metadataBase: new URL("https://dostudio.ae"),
  title: "Digital Marketing Agency in United Arab Emirates",
  description:
    "Digital Marketing and Branding agency in Calicut United Arab Emirates",
  openGraph: {
    title: "Digital Marketing Agency in United Arab Emirates",
    description:
      "Digital Marketing and Branding agency in Calicut United Arab Emirates",
    url: "https://dostudio.ae",
    siteName: "Do Studio",
    images: [
      {
        url: "https://cdn.sanity.io/images/0hjyj1bs/production/caabd8f34d7631d3f2521b23d1124e2c04b749a5-3024x3024.svg",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency in UAE",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "https://cdn.sanity.io/images/0hjyj1bs/production/caabd8f34d7631d3f2521b23d1124e2c04b749a5-3024x3024.svg",
        sizes: "any",
      },
      {
        url: "https://cdn.sanity.io/images/0hjyj1bs/production/caabd8f34d7631d3f2521b23d1124e2c04b749a5-3024x3024.svg",
        type: "image/svg+xml",
      },
    ],
    apple: [
      {
        url: "https://cdn.sanity.io/images/0hjyj1bs/production/caabd8f34d7631d3f2521b23d1124e2c04b749a5-3024x3024.svg",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    shortcut: [
      {
        url: "https://cdn.sanity.io/images/0hjyj1bs/production/caabd8f34d7631d3f2521b23d1124e2c04b749a5-3024x3024.svg",
      },
    ],
  },
  other: {
    "google-site-verification": "wuc8hNhLhlQ5HXZintLe432AsTtB2vGNLdITqcDzR8U",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* Google Tag Manager (GTM) script */}
      <Script id="gtm-init" strategy="afterInteractive">
        {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-TPMXQX2N');
          `}
      </Script>
      <body
        className={`${figtree.className} antialiased`}
        cz-shortcut-listen="true"
      >
        <Header/>
        {children}
      </body>
    </html>
  );
}
