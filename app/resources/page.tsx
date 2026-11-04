import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { FlyersBento } from "@/components/sections/BentoFlyers";
import PantriesSection from "@/components/sections/Pantries";
import type { Metadata } from "next";
import { LenisProvider } from "@/components/LenisProvider";
import { renderPunkTitle, renderPunkHeading } from "@/lib/punk-typography";

export const metadata: Metadata = {
  title: "Community Resources | Ecclection - Support Services in Portage Park, Chicago",
  description:
    "Access essential community resources including mental health support, food security, housing assistance, crisis support, and more. Ecclection is committed to supporting our community in Portage Park, Chicago. Find local food pantries, counseling services, and crisis helplines.",
  keywords: [
    "community resources Chicago",
    "Portage Park resources",
    "mental health support Chicago",
    "food pantries Chicago",
    "housing assistance Chicago",
    "crisis support Chicago",
    "community services",
    "local resources Chicago",
    "Portage Cragin Counseling",
    "SHIFT Behavioral Health",
    "food security Chicago",
    "crisis helpline",
    "211 helpline",
  ],
  authors: [{ name: "Ecclection" }],
  creator: "Ecclection",
  publisher: "Ecclection",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ecclection.com/resources",
    siteName: "Ecclection",
    title: "Community Resources | Ecclection",
    description:
      "Essential community resources for mental health, food security, housing, crisis support, and more in Chicago. Find local organizations and national helplines.",
    images: [
      {
        url: "https://ecclection.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Community Resources at Ecclection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Community Resources | Ecclection",
    description:
      "Essential community resources for mental health, food security, housing, crisis support, and more in Chicago.",
    images: ["https://ecclection.com/og-image.jpg"],
    creator: "@Ecclectionchicago",
  },
  alternates: {
    canonical: "https://ecclection.com/resources",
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

const localOrganizations = [
  {
    id: 1,
    title: "Portage Cragin Counseling Center",
    category: "Mental Health",
    link: "https://www.lssi.org/locations/portage-cragin-counseling-center/",
  },
  {
    id: 2,
    title: "SHIFT Behavioral Health",
    category: "Mental Health",
    link: "https://www.shftbh.com/",
  },
];

const resources = [
  {
    title: "211 Helpline",
    category: "General Support",
    description: "Find local help with food, housing and other everyday needs.",
    link: "https://www.211.org",
  },
];

export default function CommunityResourcesPage() {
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
        name: "Community Resources",
        item: `${siteUrl}/resources`,
      },
    ],
  };

  const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Community Resources",
    description:
      "Access essential community resources including mental health support, food security, housing assistance, crisis support, and more in Portage Park, Chicago.",
    url: `${siteUrl}/resources`,
    about: {
      "@type": "Thing",
      name: "Community Support Services",
      description:
        "Resources for mental health, food security, housing, and crisis support in Chicago",
    },
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionPageSchema),
        }}
      />
      <LenisProvider />
      {/* Header Section */}
      <section className="container section-pad text-left">
        {renderPunkTitle("Community Resources", "text-4xl md:text-5xl", "mb-8")}
        <p className="text-lg text-white sm:w-1/2 mx-auto leading-5">
          Local organizations and food pantries serving Portage Park and the Northwest Side.
        </p>
        <br />
        <p className="text-lg text-left text-white sm:w-1/2 mx-auto leading-5">
          We always offer complimentary whistles, just step in and ask!
        </p>
      </section>

      <section>
        <div className="container">
          <FlyersBento />
        </div>
      </section>
      {/* Local Organizations Section */}
      <section className="container section-pad text-center">
        {renderPunkHeading(
          "Local Support Organizations",
          "text-2xl md:text-3xl",
          "mb-8",
          "text-black",
          "white"
        )}
        <p className="text-lg text-white sm:w-1/2 mx-auto leading-5 text-left mb-8">
          Mental health support in our community.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {localOrganizations.map((org) => (
            <article
              key={org.id}
              className="p-6 rounded-lg bg-cyan-500 border-2 border-black shadow-[6px_6px_0_0_#000] hover:shadow-[4px_4px_0_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs tracking-wide uppercase text-black font-heading">
                  {org.category}
                </span>
                <ExternalLink className="w-4 h-4 text-black opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <h2 className="text-xl font-semibold text-black font-heading mb-4">
                {org.title}
              </h2>
              <a
                href={org.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-lg font-heading text-black hover:text-gray-700 transition-colors group/link"
              >
                Visit Organization
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="container section-pad text-center">
          {renderPunkHeading("Neighborhood Food Pantries", "text-2xl md:text-3xl", "mb-8", "text-black", "white")}
          <p className="text-lg text-white sm:w-1/2 mx-auto text-left leading-5 mb-8">
            Find a food pantry by neighborhood; contact the organization for current hours.
          </p>
          <PantriesSection />
        </div>
      </section>

      {/* Resources Grid */}
      <section className="container section-pad">
        {renderPunkHeading(
          "Food, Housing & More",
          "text-2xl md:text-3xl",
          "text-center mb-8",
          "text-white",
          "white"
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resources.map((resource, index) => (
            <article
              key={index}
              className="p-6 rounded-lg bg-cyan-500 border-2 border-black shadow-[6px_6px_0_0_#000] hover:shadow-[4px_4px_0_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs tracking-wide uppercase text-black font-heading">
                  {resource.category}
                </span>
                <ExternalLink className="w-4 h-4 text-black opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <h2 className="text-xl font-semibold text-black font-heading mb-4">
                {resource.title}
              </h2>

              <p className="text-black text-lg leading-relaxed mb-6">
                {resource.description}
              </p>

              <a
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-lg font-heading text-black hover:text-gray-700 transition-colors group/link"
              >
                Visit Resource
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="container section-pad text-center">
        <div className="max-w-4xl mx-auto">
          {renderPunkHeading("Need Immediate Help?", "text-2xl md:text-3xl", "mb-8", "text-white", "white")}
          <p className="text-lg text-white mb-8 sm:w-1/2 mx-auto leading-5">
            If you or someone you know is in crisis, please reach out for help
            immediately. You are not alone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:988"
              className="px-8 py-4 border-2 border-cyan-600 text-cyan-600 hover:bg-cyan-600 hover:text-black transition-colors text-sm font-heading tracking-wide uppercase rounded-lg"
            >
              Call 988 - Suicide & Crisis Lifeline
            </a>
            <a
              href="sms:741741&body=HOME"
              className="px-8 py-4 bg-cyan-600 text-black hover:bg-cyan-500 transition-colors text-sm font-heading tracking-wide uppercase rounded-lg"
            >
              Text HOME to 741741
            </a>
          </div>
        </div>
      </section>

      {/* Back to Home */}
      <section className="container section-pad">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-heading text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
