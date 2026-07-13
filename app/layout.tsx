import type { Metadata, Viewport } from "next";
import { Anton, Instrument_Serif, Space_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e0e0c",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL('https://veshant.in'),
  title: {
    default: 'Veshant Singh Dahiya — Full-Stack Developer',
    template: '%s | Veshant Singh Dahiya'
  },
  description: 'I am a Full-Stack Developer specializing in React, Node.js, Python, and modern web technologies. Building scalable applications with 2+ years of experience in Faridabad, Delhi NCR.',
  keywords: [
    'Veshant Singh Dahiya',
    'Full Stack Developer',
    'React Developer',
    'Node.js Developer',
    'Python Developer',
    'JavaScript Developer',
    'Web Developer',
    'Software Engineer',
    'Frontend Developer',
    'Backend Developer',
    'Cosmos Financial Group',
    'Faridabad Developer',
    'Delhi NCR Developer',
    'Portfolio',
    'Web Development',
    'Modern Web Technologies'
  ],
  authors: [{ name: 'Veshant Singh Dahiya' }],
  creator: 'Veshant Singh Dahiya',
  publisher: 'Veshant Singh Dahiya',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://veshant.in',
    title: 'Veshant Singh Dahiya - Full-Stack Developer',
    description: 'Full-Stack Developer specializing in React, Node.js, Python, and modern web technologies. Currently working at Cosmos Financial Group with 2+ years of experience.',
    siteName: 'Veshant Singh Dahiya Portfolio',
    images: [
      {
        url: '/icon-512x512.png',
        width: 512,
        height: 512,
        alt: 'Veshant Singh Dahiya - Full-Stack Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Veshant Singh Dahiya - Full-Stack Developer',
    description: 'Full-Stack Developer specializing in React, Node.js, Python, and modern web technologies.',
    images: ['/icon-512x512.png'],
    creator: '@veshantdahiya',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
  category: 'technology',
  alternates: {
    canonical: 'https://veshant.in',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Veshant Singh Dahiya",
    "url": "https://veshant.in",
    "image": "https://veshant.in/icon-512x512.png",
    "sameAs": [
      "https://github.com/xcress",
      "https://linkedin.com/in/veshant-dahiya"
    ],
    "jobTitle": "Full-Stack Developer",
    "worksFor": {
      "@type": "Organization",
      "name": "Cosmos Financial Group"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Faridabad",
      "addressRegion": "Delhi NCR",
      "addressCountry": "IN"
    },
    "knowsAbout": [
      "React",
      "Node.js",
      "Python",
      "JavaScript",
      "TypeScript",
      "Web Development",
      "Full-Stack Development"
    ],
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Software Development"
    }
  };

  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://veshant.in" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon-192x192.png" type="image/png" sizes="192x192" />
        <link rel="icon" href="/icon-512x512.png" type="image/png" sizes="512x512" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${anton.variable} ${instrumentSerif.variable} ${spaceMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
