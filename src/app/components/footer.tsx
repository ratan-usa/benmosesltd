'use client'

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { footerColumns } from '@/lib/menuData2';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Footer = () => {
  const products = [
    { label: 'Molded Gratings', href: "/" },
    { label: 'Pultruded Grating', href: "/" },
    { label: 'Dynaform Structural Shapes', href: "/" },
    { label: 'Dynarail/DynaRound Guardrail & Handrail Products', href: "/" },
    { label: 'Dynarail Ladder Products', href: "/" },
    { label: 'Stair Solutions', href: "/" },
    { label: 'Fiberglass Plate', href: "/" },
    { label: 'Work Platforms', href: "/" },
    { label: 'Accessories / Complementary Products', href: "/" },
    { label: 'Custom Pultrusions', href: "/" },
    { label: 'Metering Pump Stands', href: "/" },
    { label: 'Rooftop Safety Products', href: "/" },
    { label: 'Unique Product Solutions', href: "/" }
  ]
  const market = [
    { label: 'Market Solutions', href: "/" },
    { label: 'Architectural & Commercial', href: "/" },
    { label: 'Chemical', href: "/" },
    { label: 'Data Center Solutions', href: "/" },
    { label: 'Docks & Decking', href: "/" },
    { label: 'Food & Beverage', href: "/" },
    { label: 'General Manufacturing', href: "/" },
    { label: 'Metals & Mining', href: "/" },
    { label: 'Oil & Gas', href: "/" },
    { label: 'Pharmaceutical', href: "/" },
    { label: 'Pulp & Paper', href: "/" },
    { label: 'Recreational', href: "/" },
    { label: 'Technology', href: "/" },
    { label: 'Telecommunications', href: "/" },
    { label: 'Transportation', href: "/" },
    { label: 'Utilities & Power', href: "/" },
    { label: 'Water & Wastewater', href: "/" },
  ]

  const resourceCenter = [
    { label: 'Product Brochures', href: "/" },
    { label: 'Market Overviews', href: "/" },
    { label: 'Case Studies', href: "/" },
    { label: 'Specifications', href: "/" },
    { label: 'Design Guides', href: "/" },
    { label: 'CAD Drawings/Details', href: "/" },
    { label: 'Installation Guides', href: "/" },
    { label: 'Other Technical Documents', href: "/" },
    { label: 'Certifications', href: "/" },
    { label: 'Videos', href: "/" },
    { label: 'SDS (formerly MSDS)', href: "/" },
    { label: 'Infographics', href: "/" },
    { label: 'FAQ', href: "/" },
    { label: 'Glossary', href: "/" },
    { label: 'Design Resources', href: "/" }
  ]

  return (
    <footer className="bg-[#cc2221] text-white border-t border-[#cc2221] font-sans">
      <div className="w-full px-4 sm:px-6 lg:px-10 lg:pr-20 py-3 pt-16 ">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 xl:gap-16 border-b border-black pb-12">

          <div className="flex flex-col justify-between h-full space-y-6">
            <div>
              <h3 className="text-[#cc2221] font-bold uppercase tracking-wider text-sm border-b border-[#cc2221]/30 pb-2 w-fit">
                USA Operations
              </h3>

              {/* OPTIMIZED LOGO PLACEMENT: Side by Side */}
              <div className="flex gap-4 mt-6">
                <div className="bg-white p-2 rounded-lg w-28 h-24 flex items-center justify-center shadow-md hover:scale-105 transition-transform">
                  <Link href={'https://www.metalverseltd.com/'} target="_blank" rel="noopener noreferrer" className="w-full h-full relative">
                    <Image src={'/Metalverse.png'} alt='benmosesltd' fill className="object-contain" />
                  </Link>
                </div>
                <div className="bg-white p-2 rounded-lg w-28 h-24 flex items-center justify-center shadow-md hover:scale-105 transition-transform">
                  <Link href={'https://mega-foundrieshk.vercel.app/'} target="_blank" rel="noopener noreferrer" className="w-full h-full relative">
                    <Image src={'/MEGA INDUSTRIES.png'} alt='MEGA METALS' fill className="object-contain" />
                  </Link>
                </div>
                <div className="bg-white p-2 rounded-lg w-28 h-24 flex items-center justify-center shadow-md hover:scale-105 transition-transform">
                  <Link href={'https://www.pavingrisers.com/'} target="_blank" rel="noopener noreferrer" className="w-full h-full relative">
                    <Image src={'/PAVING-RISERS-LOGO.png'} alt='Fabricators' fill className="object-contain" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-8 flex flex-col gap-6">
              <div>
                <h4 className="text-white text-xs font-semibold mb-2">Headquarters</h4>
                <div className="text-sm space-y-1 text-white">
                  <p>49 LEDGEWOOD ROAD</p>
                  <p>MANCHESTER, NH 03104</p>
                  <a href="mailto:hq@benmoseslimited.com" className="hover:text-[#cc2221] transition-colors duration-200">hq@benmoseslimited.com</a>
                </div>
              </div>
            </div>

          </div>

          <div className="flex flex-col items-center justify-between h-full space-y-6">
            {/* OPTIMIZED LOGO PLACEMENT: Side by Side */}
            <div className="flex  ">
              <div className="bg-white p-2 rounded-lg w-80 h-36 flex items-center justify-center shadow-md hover:scale-105 transition-transform mt-6">
                <Link href={'/'} className="w-full h-full relative">
                  <Image src={'/logo.png'} alt='benmosesltd' fill className="object-contain" />
                </Link>
              </div>
            </div>

            <div className="text-center mt-auto pt-8">
              <h4 className="text-white text-xs font-semibold mb-2">Registered Address</h4>
              <div className="text-sm space-y-1 text-white">
                <p>P.P. BOX -327</p>
                <p>MANCHESTER, NH 03105</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end justify-between h-full space-y-6">
            <div>
              <h3 className="text-[#cc2221] text-left font-bold uppercase tracking-wider text-sm border-b border-[#cc2221]/30 pb-2 w-fit ml-auto">
                Canada Operations
              </h3>

              {/* OPTIMIZED LOGO PLACEMENT: Side by Side */}
              <div className="flex gap-4 justify-end mt-6">
                <div className="bg-white p-2 rounded-lg w-28 h-24 flex items-center justify-center shadow-md hover:scale-105 transition-transform">
                  <Link href={'https://pegvs.vercel.app/'} target="_blank" rel="noopener noreferrer" className="w-full h-full relative">
                    <Image src={'/PEG.png'} alt='Canada Foundries' fill className="object-contain" />
                  </Link>
                </div>
                <div className="bg-white p-2 rounded-lg w-28 h-24 flex items-center justify-center shadow-md hover:scale-105 transition-transform">
                  <Link href={'https://waterworksdc.vercel.app/'} target="_blank" rel="noopener noreferrer" className="w-full h-full relative">
                    <Image src={'/waterworks Industries.png'} alt='Mega Forge' fill className="object-contain" />
                  </Link>
                </div>
                <div className="bg-white p-2 rounded-lg w-28 h-24 flex items-center justify-center shadow-md hover:scale-105 transition-transform">
                  <Link href={'https://precast-xchangehj-indol.vercel.app/'} target="_blank" rel="noopener noreferrer" className="w-full h-full relative">
                    <Image src={'/pxg.png'} alt='Mega Forge' fill className="object-contain" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="text-right mt-auto pt-8">
              <h4 className="text-white text-xs font-semibold mb-2 uppercase tracking-wider text-[#cc2221]">Notify Party</h4>
              <div className="text-sm space-y-1 text-white">
                <p>Freight Consultants Inc</p>
                <p>P.O. BOX -83</p>
                <p>HEWLETT, NY 11557</p>
                <p>526 593 8041 | 526 593 8153</p>
                <p>
                  <a href="mailto:david@fciworld.com" className="hover:text-[#cc2221] transition-colors duration-200">david@fciworld.com</a>
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
      <div className="w-full px-4 sm:px-6 lg:px-10 py-3 pb-12  ">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-start">

          {footerColumns.map((col) => (
            <div key={col.id} className="flex flex-col gap-6">

              {/* Loop through Sections inside a Column */}
              {col.sections.map((section, index) => (
                <div key={section.title}>

                  {/* Section Title */}
                  <h5 className="text-white font-semibold mb-4 uppercase text-xs tracking-wider text-white">
                    {section.title}
                  </h5>

                  {/* Links List */}
                  <ul className="space-y-2">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-xs text-white hover:text-[#cc2221] transition-colors block"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {/* Optional Divider if a column has multiple sections (like Support & Quality) */}
                  {index < col.sections.length - 1 && (
                    <hr className="border-t border-black opacity-50 mt-6 mb-2" />
                  )}
                </div>
              ))}
            </div>
          ))}

        </div>
      </div>
      <div className="w-full px-4 sm:px-6 lg:px-10 py-2 bg-[#cc2221] border-t border-black">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-black pb-8">


          {/* --- COL 2: NEWSLETTER (Centered) --- */}
          <div className="flex flex-col items-start w-full">
            <h4 className="text-white text-sm font-semibold mb-3 tracking-wide">Subscribe to Newsletter</h4>
            <div className="flex w-full max-w-sm">
              <Input
                type="email"
                placeholder="Enter Email Address"
                className="rounded-r-none border-black bg-black/50 text-white focus:border-[#cc2221] h-10 text-sm"
              />
              <Button className="rounded-l-none bg-[#cc2221] hover:bg-[#cc2221] text-white font-bold h-10 px-6 transition-colors">
                Submit
              </Button>
            </div>
          </div>

          {/* --- COL 1: SOCIAL ICONS (Left Aligned) --- */}
          <div className="flex flex-col items-center md:justify-start">
            <h4 className="text-white text-sm font-semibold mb-3 tracking-wide">hq@benmoseslimited.com</h4>
            <div className="flex   justify-center   items-center md:justify-start gap-3 ">
              {[Linkedin, Facebook, Instagram, Twitter].map((Icon, i) => (
                <Link
                  key={i}
                  href={'/'}
                  className='p-2.5 border border-black rounded-full text-white hover:border-[#cc2221] hover:text-white hover:bg-[#cc2221] transition-all duration-300'
                >
                  <Icon className='w-4 h-4' />
                </Link>
              ))}</div>
          </div>


        </div>
      </div>
      <div className="border-t border-black w-full px-4 sm:px-6 lg:px-10 py-6 pb-10 bg-[#cc2221]">
        <div className="flex justify-center items-center">
          <p className="text-lg text-white font-medium">
            ©1999-2026 Copyright <strong>Benjamin Moses Industries Ltd.</strong> — All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;