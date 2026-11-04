"use client";

import Image from "next/image";
import { useRef } from "react";
import { useFadeAnimation } from "@/app/hooks/useFadeAnimtion";
import { CAROUSEL_IMAGES } from "@/data/carouselImages";
import { SOCIAL_URLS } from "@/lib/constants";

export function InstagramPhotos() {
  const ref = useRef<HTMLElement>(null);
  useFadeAnimation(ref);
  return (
    <section ref={ref} className="container section-pad">
      <h2 className="fade-in text-4xl md:text-5xl text-center font-extrabold mb-8">Peek inside</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {CAROUSEL_IMAGES.slice(0, 8).map((src, index) => (
          <a key={src} href={SOCIAL_URLS.instagram} target="_blank" rel="noopener noreferrer" className="fade-in relative aspect-square overflow-hidden rounded-md border-2 border-black" aria-label={`Shop photo ${index + 1} — visit Ecclection on Instagram`}>
            <Image src={src} alt={`Inside Ecclection — shop photo ${index + 1}`} fill loading="lazy" sizes="(max-width: 768px) 50vw, 25vw" className="object-cover hover:scale-105 transition-transform" />
          </a>
        ))}
      </div>
      <div className="fade-in mt-8 text-center">
        <a href={SOCIAL_URLS.instagram} target="_blank" rel="noopener noreferrer" className="btn inline-block rounded-md px-6 py-4 font-extrabold">Follow @ecclectionchicago</a>
      </div>
    </section>
  );
}
