"use client";

import { useState } from "react";

const DIFFERENCES = [
  {
    num: "01",
    title: "Premium Materials & Craftsmanship",
    description: "We use only top-grade materials sourced from trusted suppliers. Every finish is executed with the precision and artistry that luxury construction demands.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80",
    alt: "Luxury interior marble detailing",
  },
  {
    num: "02",
    title: "Experienced & Dedicated Team",
    description: "Our team of seasoned architects, project managers, and artisans brings 8+ years of combined expertise to every project we undertake.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80",
    alt: "Architects reviewing blueprints on site",
  },
  {
    num: "03",
    title: "Client-First Approach",
    description: "Your vision is our blueprint. We listen deeply, communicate clearly, and ensure you're involved and informed at every stage of the build.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80",
    alt: "Client consultation showing house models and keys",
  },
  {
    num: "04",
    title: "On-Time, On-Budget Delivery",
    description: "We set realistic timelines, manage costs transparently, and deliver what we promise — no hidden fees, no unwelcome surprises.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
    alt: "Completed modern luxury interior living room",
  },
  {
    num: "05",
    title: "End-to-End Service",
    description: "From initial design to final handover, we manage everything — so you can focus on your life while we build your dream space.",
    image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1000&q=80",
    alt: "Completed modern home exterior design",
  },
];

export function AchievementsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-white py-20 lg:py-28" id="difference">
      <div className="w-full px-6 lg:px-10 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          
          {/* Left Side: Accordion content */}
          <div className="flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1F2B96]">
              THE OURHOMEFIXER DIFFERENCE
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl leading-tight">
              Why Homeowners <br />
              Trust Us
            </h2>
            
            <div className="mt-10 divide-y divide-slate-200">
              {DIFFERENCES.map((item, index) => {
                const isOpen = activeIndex === index;
                return (
                  <div key={item.title} className="py-5">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="flex w-full items-center justify-between text-left text-lg font-bold text-navy hover:text-[#1F2B96] transition-colors focus:outline-none"
                    >
                      <span className="flex items-center gap-4">
                        <span className={`text-sm font-semibold ${isOpen ? 'text-[#1F2B96]' : 'text-slate-400'}`}>
                          {item.num}
                        </span>
                        {item.title}
                      </span>
                      <span className="ml-4 flex-shrink-0 text-xl font-light text-slate-400">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        isOpen ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="pl-9 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side: Dynamic Image display with soft transition */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-xl shadow-slate-900/5 lg:aspect-square">
            {DIFFERENCES.map((item, index) => (
              <img
                key={item.image}
                src={item.image}
                alt={item.alt}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-in-out ${
                  activeIndex === index ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
