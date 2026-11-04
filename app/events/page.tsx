import { Contact } from "@/components/sections/Contact";
import dynamic from "next/dynamic";
import { LenisProvider } from "@/components/LenisProvider";
import { renderPunkTitle } from "@/lib/punk-typography";
import Image from "next/image";
import { BUSINESS_INFO } from "@/lib/constants";

// Lazy load heavy components
const Masonry = dynamic(() => import("@/components/Masonry"), { 
  ssr: false,
  loading: () => <div className="h-64 flex items-center justify-center"><p className="text-white">Loading...</p></div>
});


import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Chicago Art Events (Monthly Third Thursday) — Artist & Community Appreciation | Ecclection",
  description:
    "Join Third Thursdays at Ecclection every third Thursday except January, 6–9 PM, for local art, neighbors, complimentary snacks and beverages.",
  keywords: [
    "Chicago art events",
    "Portage Park events",
    "artist appreciation night",
    "community events Chicago",
    "local art events",
    "Chicago art community",
    "vendor spaces Chicago",
    "artist market Chicago",
    "community appreciation",
    "Portage Park art",
    "local makers Chicago",
    "art night Chicago",
  ],
  authors: [{ name: "Ecclection" }],
  creator: "Ecclection",
  publisher: "Ecclection",
  alternates: {
    canonical: "https://ecclection.com/events",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ecclection.com/events",
    siteName: "Ecclection",
    title: "Monthly Third Thursday Artist & Community Appreciation — Ecclection",
    description:
      "Third Thursdays in Portage Park: every third Thursday except January, 6–9 PM. Meet local artists and neighbors, with complimentary snacks and beverages.",
    images: [
      {
        url: "https://ecclection.com/og/events.png",
        width: 1200,
        height: 630,
        alt: "Ecclection Artist & Community Appreciation Events",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Monthly Third Thursday Artist & Community Appreciation — Ecclection",
    description:
      "Third Thursdays at Ecclection: every third Thursday except January, 6–9 PM, with local art, neighbors, complimentary snacks and beverages.",
    images: ["https://ecclection.com/og/events.png"],
    creator: "@Ecclectionchicago",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function EventsPage() {
  return (
    <>
      <section className="min-h-screen">
        {/* Header Section */}
        <header className="container section-pad text-center">
          {renderPunkTitle("Events & Community Impact", "text-3xl md:text-4xl", "mb-6")}
          <p className="text-lg text-white sm:w-1/2 mx-auto leading-5">
            Where local art, rescued treasures, community & compassion meet
            under one funky little roof
          </p>
        </header>
        <LenisProvider />

        {/* Main Content Section */}
        <section className="">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Recurring monthly gathering */}
            <div className="bg-cyan-600 border-2 border-black rounded-lg p-6 shadow-[6px_6px_0_0_#000]">
              <div className="text-black leading-relaxed grid gap-4 sm:grid-cols-2 grid-cols-1">
                <div>
                <h2 className="font-heading text-black text-2xl md:text-3xl ">
                  Third Thursdays at Ecclection!
                </h2>
                <p className="text-sm sm:text-md text-black mx-auto leading-6 sm:my-8 my-4 justify-center">
                  Good art, good company, and a little bit of everything in between! Join us every third Thursday of the month (except January) from 6 to 9 PM for a fun, funky, and friendly neighborhood gathering! Meet our local artists and artisans, meet your neighbors, enjoy complimentary snacks and beverages, browse unique treasures, have human conversations &amp; share some laughs!
                </p>
                <p className="text-black leading-6">Also enjoy event-only discounts, raffles, occasional door prizes, and surprise goodies. You never quite know what little something extra we might have up our sleeves!</p>
                </div>
                <div className="relative my-4 w-full aspect-video rounded-md overflow-hidden">
                  <Image
                    src="/child.jpeg"
                    alt="Artists Spot"
                    fill
                    className="object-cover object-top h-full w-full rounded-md"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading="lazy"
                  />
                </div>
                
                </div>
              <div className="text-center"></div>
            </div>
          </div>
        </section>

        {/* Masonry Section and Introduction */}
        <section className="section-pad">
          <Masonry />
        </section>

        {/* Introduction */}

        {/* Community Events Card */}
        <section className="container section-pad">
          <div className="relative border-2 h-[900px] border-black shadow-[6px_6px_0_0_#000] rounded-lg p-8 overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              loading="lazy"
              className="absolute inset-0 w-auto h-full object-cover rounded-md"
            >
              <source src="/Artists_spot.mp4" type="video/mp4" />
            </video>
            <div className="relative z-10 rounded-md sm:w-1/2 p-2 sm:p-4 backdrop-blur-3xl">
              <h2 className="text-xl sm:text-2xl md:text-3xl text-white font-heading">
                Monthly Third Thursday Artist & Community Nights
              </h2>
              <p className="text-white leading-6  sm:text-sm text-xs  my-2 sm:my-4">
                Every third Thursday of the month (except January), 6–9 PM. Good art, good company, and a little bit of everything in between!
              </p>
            </div>
          </div>
        </section>

        {/* Structured Data (JSON-LD) */}
        {(() => {
          const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ecclection.com";
          
          const breadcrumbSchema = {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: siteUrl,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Events",
                item: `${siteUrl}/events`,
              },
            ],
          };

          const eventSchema = {
            "@context": "https://schema.org",
            "@type": "Event",
            name: "Monthly Third Thursday Artist & Community Appreciation Event",
            description:
              "Every third Thursday except January, 6–9 PM. Meet local artists and neighbors, enjoy complimentary snacks and beverages, and browse unique treasures at Ecclection.",
            eventSchedule: {
              "@type": "Schedule",
              repeatFrequency: "P1M",
              byDay: "https://schema.org/Thursday",
              byMonthWeek: 3,
              byMonth: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              startTime: "18:00:00",
              endTime: "21:00:00",
              scheduleTimezone: "America/Chicago",
            },
            location: {
              "@type": "Place",
              name: "Ecclection",
              address: {
                "@type": "PostalAddress",
                streetAddress: BUSINESS_INFO.address.street,
                addressLocality: BUSINESS_INFO.address.city,
                addressRegion: BUSINESS_INFO.address.state,
                postalCode: BUSINESS_INFO.address.zip,
                addressCountry: BUSINESS_INFO.address.country,
              },
            },
            organizer: {
              "@type": "Organization",
              name: "Ecclection",
              url: siteUrl,
            },
          };

          return (
            <>
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify(breadcrumbSchema),
                }}
              />
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify(eventSchema),
                }}
              />
            </>
          );
        })()}
      </section>
      <Contact />
    </>
  );
}
