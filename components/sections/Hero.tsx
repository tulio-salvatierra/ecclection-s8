"use client";

import { renderPunkTitle } from "@/lib/punk-typography";
import { useFadeAnimation } from "@/app/hooks/useFadeAnimtion";
import { useSpawnImagesOnMove } from "@/app/hooks/useSpawnImagesOnMove";
import { CAROUSEL_IMAGES } from "@/data/carouselImages";
import React, { useRef } from "react";

import "@/components/SpawnImages.css";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useFadeAnimation(ref);
  useSpawnImagesOnMove(ref, CAROUSEL_IMAGES);

  return (
    <section
      ref={ref}
      className="spawn-images-root relative mt-12 min-h-[85vh] text-center overflow-hidden"
    >
      <div className="relative z-10">
        {renderPunkTitle(
          "Step Into Ecclection",
          "text-[4.5rem] md:text-[10rem] fade-in ",
          "leading-none font-extrabold tracking-wider",
          "text-cyan-400",
        )}
        <p className="max-w-3xl mt-8 mb-4 text-left mx-auto text-xl md:text-2xl text-white px-4 leading-relaxed">
          A whimsical treasure trove in Chicago's Portage Park, where there's always something unexpected waiting to be discovered! Lose yourself in affordable local art, rescued and vintage treasures, American Science &amp; Surplus salvage, funky fashions, unique jewelry, pretty shiny things, quirky gifts, spiritual finds, curious oddities, and all sorts of fun little gidgets, gadgets and goodies! From the beautiful to the bizarre, the practical to the peculiar, our fun, funky and friendly little shop celebrates creativity, sustainability, individuality and community. There's always something you didn't know you needed!
        </p>

        <div className="relative grid h-full place-items-center text-center px-4">
          <div className="max-w-3xl fade-in">
            <a
              className="relative z-20 inline-block p-8 mt-28 hover:rotate-[5deg] transition-all duration-300 col-span-2 mx-auto origin-top-left text-white font-heading text-2xl rounded-md bg-cyan-600/80 hover:bg-[#a3235f] hover:text-white"
              href="https://maps.app.goo.gl/ZMgVyGzAmNvomLMcA"
            >
              Delve into Ecclection!
            </a>
          </div>
        </div>
      </div>

      <div className="spawn-images-preload" aria-hidden>
        {CAROUSEL_IMAGES.map((src) => (
          <img key={src} src={src} alt="" />
        ))}
      </div>
    </section>
  );
}
