"use client";
import { useFadeAnimation } from "@/app/hooks/useFadeAnimtion";
import { BUSINESS_INFO } from "@/lib/constants";
import React from "react";

export default function Influencers() {
  const ref = React.useRef<HTMLElement>(null);
  useFadeAnimation(ref);
  return (
    <section ref={ref} className="section-pad" style={{ backgroundImage: 'url("/texture.jpg")', backgroundPosition: "center", backgroundSize: "cover" }}>
      <div className="container fade-in">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-8">Help our little shop grow!</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <video src="/Artists_spot.mp4" className="w-full rounded-md border border-black" autoPlay loop muted playsInline preload="metadata" />
          <div className="space-y-6 text-lg text-white leading-relaxed bg-black/80 p-6 rounded-md">
            <p>Ecclection is a small, independent, woman-owned, funky little corner shop with big love for art, community, and all things wonderfully unusual!</p>
            <p>We believe small businesses make neighborhoods more interesting, colorful, and connected. If you love what we're doing, please help us spread the word! Tell your friends, bring someone new in, share us on social media, or simply stop in and say hello. Every little bit of support means the world to us!</p>
            <h3 className="text-2xl font-extrabold">Calling all local influencers and content creators!</h3>
            <p>Have a following and a love for unique finds, vintage treasures, local art, or quirky little places? We'd love to collaborate! We're happy to offer merchandise in exchange for some creative social media love and exposure.</p>
            <p>Help us keep our little corner of Portage Park weird, wonderful, affordable, and thriving!</p>
            <p><strong>Shop small. Share the love. Keep it funky!</strong></p>
            <p>Get in touch: <a className="text-white underline break-words" href={`mailto:${BUSINESS_INFO.email}`}>{BUSINESS_INFO.email.toLowerCase()}</a></p>
          </div>
        </div>
      </div>
    </section>
  );
}
