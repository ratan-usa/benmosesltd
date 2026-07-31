"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface BrandItem {
  id: string;
  name: string;
  logo: string;
}

export const UNIQUE_BRANDS: BrandItem[] = [
  // Canada Foundries (5 items)
  { id: "item-1", name: "CANADA FOUNDRIES", logo: "/brands/CANADA FOUNDRIES.png" },
  { id: "item-2", name: "CANADA FOUNDRIES", logo: "/brands/CANADA FOUNDRIES.png" },
  { id: "item-3", name: "CANADA FOUNDRIES", logo: "/brands/CANADA FOUNDRIES.png" },
  { id: "item-4", name: "CANADA FOUNDRIES", logo: "/brands/CANADA FOUNDRIES.png" },
  { id: "item-5", name: "CANADA FOUNDRIES", logo: "/brands/CANADA FOUNDRIES.png" },

  // Mega Fabricators (5 items)
  { id: "item-6", name: "MEGA FABRICATORS", logo: "/brands/MEGA FABRICATORS.png" },
  { id: "item-7", name: "MEGA FABRICATORS", logo: "/brands/MEGA FABRICATORS.png" },
  { id: "item-8", name: "MEGA FABRICATORS", logo: "/brands/MEGA FABRICATORS.png" },
  { id: "item-9", name: "MEGA FABRICATORS", logo: "/brands/MEGA FABRICATORS.png" },
  { id: "item-10", name: "MEGA FABRICATORS", logo: "/brands/MEGA FABRICATORS.png" },

  // Mega Forge (4 items)
  { id: "item-11", name: "MEGA FORGE", logo: "/brands/MEGA FORGE.png" },
  { id: "item-12", name: "MEGA FORGE", logo: "/brands/MEGA FORGE.png" },
  { id: "item-13", name: "MEGA FORGE", logo: "/brands/MEGA FORGE.png" },
  { id: "item-14", name: "MEGA FORGE", logo: "/brands/MEGA FORGE.png" },

  // Mega Foundries (5 items)
  { id: "item-15", name: "MEGA FOUNDRIES", logo: "/brands/MEGA FOUNDRIES.png" },
  { id: "item-16", name: "MEGA FOUNDRIES", logo: "/brands/MEGA FOUNDRIES.png" },
  { id: "item-17", name: "MEGA FOUNDRIES", logo: "/brands/MEGA FOUNDRIES.png" },
  { id: "item-18", name: "MEGA FOUNDRIES", logo: "/brands/MEGA FOUNDRIES.png" },
  { id: "item-19", name: "MEGA FOUNDRIES", logo: "/brands/MEGA FOUNDRIES.png" },

  // Mega Metals (5 items)
  { id: "item-20", name: "MEGA METALS", logo: "/brands/MEGA METALS.png" },
  { id: "item-21", name: "MEGA METALS", logo: "/brands/MEGA METALS.png" },
  { id: "item-22", name: "MEGA METALS", logo: "/brands/MEGA METALS.png" },
  { id: "item-23", name: "MEGA METALS", logo: "/brands/MEGA METALS.png" },
  { id: "item-24", name: "MEGA METALS", logo: "/brands/MEGA METALS.png" },

  // Mega Molds (5 items)
  { id: "item-25", name: "MEGA MOLDS", logo: "/brands/MEGA MOLDS.png" },
  { id: "item-26", name: "MEGA MOLDS", logo: "/brands/MEGA MOLDS.png" },
  { id: "item-27", name: "MEGA MOLDS", logo: "/brands/MEGA MOLDS.png" },
  { id: "item-28", name: "MEGA MOLDS", logo: "/brands/MEGA MOLDS.png" },
  { id: "item-29", name: "MEGA MOLDS", logo: "/brands/MEGA MOLDS.png" },

  // SPK-Fabrication (4 items)
  { id: "item-30", name: "SPK-Fabrication", logo: "/brands/SPK-Fabrication.png" },
  { id: "item-31", name: "SPK-Fabrication", logo: "/brands/SPK-Fabrication.png" },
  { id: "item-32", name: "SPK-Fabrication", logo: "/brands/SPK-Fabrication.png" },
  { id: "item-33", name: "SPK-Fabrication", logo: "/brands/SPK-Fabrication.png" },

  // Mega Mining (2 items)
  { id: "item-34", name: "MEGA MINING", logo: "/brands/MEGA-MINING-LOGO.png" },
  { id: "item-35", name: "MEGA MINING", logo: "/brands/MEGA-MINING-LOGO.png" },
];

const col1 = UNIQUE_BRANDS.slice(0, 7);
const col2 = UNIQUE_BRANDS.slice(7, 14);
const col3 = UNIQUE_BRANDS.slice(14, 21);
const col4 = UNIQUE_BRANDS.slice(21, 28);
const col5 = UNIQUE_BRANDS.slice(28, 35);

const columns = [
  { items: col1, speed: 28, reverse: false },
  { items: col2, speed: 34, reverse: true },
  { items: col3, speed: 24, reverse: false },
  { items: col4, speed: 32, reverse: true },
  { items: col5, speed: 29, reverse: false },
];

export default function VerticalLogoRoll() {
  return (
    <section className="bg-white py-16 border-b border-gray-100 w-full overflow-hidden font-sans">
      <div className="w-full px-4 sm:px-6 lg:px-10 space-y-10">
        
        {/* --- HEADER --- */}
        <div className="border-b border-gray-200 pb-6 flex justify-between items-end">
          <div>
            <span className="text-xs uppercase tracking-[0.4em] font-black text-[#cc2221] block mb-2">
              Consortium Network
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-[#0a0a0a]">
              Our Brand Ecosystem
            </h2>
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-gray-400 font-bold hidden sm:block">
            35 Certified Global Partners
          </span>
        </div>

        {/* --- 5-COLUMN VERTICAL MOVIE ROLL --- */}
        <div className="relative h-[720px] overflow-hidden bg-gray-50 border border-gray-200 group">
          
          {/* Vignettes */}
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white via-white/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent z-10 pointer-events-none" />

          {/* 5-Column Grid Layout */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 h-full p-4">
            {columns.map((col, colIdx) => {
              const duplicated = [...col.items, ...col.items];

              return (
                <div key={`col-${colIdx}`} className="overflow-hidden h-full relative">
                  <motion.div
                    className="flex flex-col gap-4"
                    animate={{
                      y: col.reverse ? ["-50%", "0%"] : ["0%", "-50%"],
                    }}
                    transition={{
                      ease: "linear",
                      duration: col.speed,
                      repeat: Infinity,
                    }}
                  >
                    {duplicated.map((brand, idx) => (
                      <div
                        key={`logo-${colIdx}-${idx}`}
                        className="w-full aspect-[4/3] bg-white border border-gray-200 p-3 flex items-center justify-center shrink-0 hover:border-[#cc2221] transition-all duration-300 shadow-sm group/item relative overflow-hidden"
                      >
                        {/* Sizing Constraints: 
                            - max-w-[65%] keeps logos centered and prevents wide aspect ratios from hitting edges.
                            - max-h-[55%] shrinks logo element presentation nicely within the grid box frame.
                        */}
                        <div className="relative w-full h-full max-w-[65%] max-h-[55%] flex items-center justify-center mx-auto my-auto">
                          <Image
                            src={brand.logo}
                            alt={brand.name}
                            fill
                            className="object-contain transition-all duration-300"
                          />
                        </div>

                        {/* Hover Overlay Title */}
                        <div className="absolute bottom-0 left-0 right-0 bg-[#0a0a0a]/90 text-white text-[9px] font-mono uppercase tracking-wider text-center py-1 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 line-clamp-1 px-1">
                          {brand.name}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}