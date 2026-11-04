"use client";
// components/sections/Contact.tsx
import { Card } from "@/components/ui/card";

import React from "react";
import { useFadeAnimation } from "@/app/hooks/useFadeAnimtion";
import { renderPunkHeading } from "@/lib/punk-typography";
import { BUSINESS_INFO, SOCIAL_URLS, getGroupedHoursDisplay } from "@/lib/constants";

interface ContactCard {
  title: string;
  text: string;
}

interface ContactProps {
  heading?: string;
  cards?: ContactCard[];
  className?: string;
}

export function Contact({
  heading = "Come Find Us!",
  cards = [],
  className = "",
}: ContactProps) {
  const ref = React.useRef<HTMLElement>(null);
  useFadeAnimation(ref);

  return (
    <section ref={ref} className={`fade-in container section-pad ${className}`}>
      <div className="text-center mb-12">
        <p className="text-xl font-bold text-white mb-4">What are you waiting for?</p>
        {renderPunkHeading(heading, "text-3xl md:text-4xl", "mb-4 text-center", "text-black", "large")}
        <p className="text-sm sm:text-md text-white sm:w-1/2 mx-auto text-left">
          Have questions, want to collaborate, or just want to say hi? We LOVE hearing from our neighbors, artists, creators & curious wanderers. Text or email us anytime — it’s our favorite way to chat!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Information */}
        <Card className="p-8 bg-cyan-600 border-2 border-black shadow-[6px_6px_0_0_#000]">
          <h3 className="text-2xl font-semibold text-black font-heading mb-6">
            Contact Information
          </h3>
          <p className="mb-4 text-black text-left text-sm sm:text-md">
          Text or email us anytime, or just come in for a good old conversation, that’s our preferred a communication. Humans interacting with other humans- what a concept!
          </p>
          <div className="space-y-4">
            <p className="font-medium text-black font-heading text-left text-sm sm:text-md">Store Hours:</p>
            {getGroupedHoursDisplay().map((line) => (
              <p key={line} className="text-black font-bold text-left text-sm sm:text-md">
                {line}
              </p>
            ))}
            <p className="text-black">Holiday hours coming soon!</p>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-cyan-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>

              <div>
                <p className="sm:text-lg text-xs sm:text-md font-medium text-black font-heading">Phone</p>
                <a
                  href={`sms:${BUSINESS_INFO.phone.replace(/[^+\d]/g, "")}`}
                  className="font-bold text-black hover:text-gray-700 transition-colors text-left text-sm sm:text-md"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-left">
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-cyan-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <p className="sm:text-lg text-xs sm:text-md font-medium text-black font-heading">Email</p>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="font-bold text-black hover:text-gray-700 transition-colors text-left text-sm sm:text-md"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-3 text-left">
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center mt-1">
                <svg
                  className="w-5 h-5 text-cyan-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div>
                <p className="sm:text-lg text-xs sm:text-md font-medium text-black font-heading">Address</p>
                <p className="font-bold text-black text-left text-sm sm:text-md">
                  {BUSINESS_INFO.address.street}, {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} {BUSINESS_INFO.address.zip}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6 space-y-4 text-black">
            <p className="font-bold">Fun finds starting at just 95 cents!</p>
            <p>In-store shopping only. No online shop or phone orders.</p>
            <p>Follow us on <a className="text-black underline font-bold" href={SOCIAL_URLS.instagram}>Instagram</a>, <a className="text-black underline font-bold" href={SOCIAL_URLS.facebook}>Facebook</a> and <a className="text-black underline font-bold" href={SOCIAL_URLS.tiktok}>TikTok</a> for current specials, updates and events!</p>
          </div>
        </Card>
        <div className="w-full h-96 md:h-auto">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4041.277172725385!2d-87.78129698744421!3d41.95284047111365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fcbaefc6b5d6f%3A0xb8883b1b82dc506e!2sEcclection!5e1!3m2!1ses!2sus!4v1760900284271!5m2!1ses!2sus"
            width="600"
            height="450"
            style={{
              border: 0,
              width: "100%",
              height: "100%",
              borderRadius: "10px",
              boxShadow: "6px 6px 0 0 #000",
            }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
