"use client";

import { useState } from "react";

const CATEGORIES = ["Office Design", "Bathrooms Design"];

const PROJECTS_DATA: Record<string, Array<{ title: string; subtitle: string; tag: string; image: string }>> = {
  "Office Design": [
    {
      title: "Zigma Limited — Reception",
      subtitle: "Ikoyi Lagos, Business District",
      tag: "COMMERCIAL FIT-OUT",
      image: "https://ourhomefixer.com/wp-content/uploads/2024/06/Zigma-Limted03.png",
    },
    {
      title: "Zigma Limited — Admin/Operation",
      subtitle: "Ikoyi Lagos, Business District",
      tag: "INTERIOR DESIGN",
      image: "https://ourhomefixer.com/wp-content/uploads/2024/05/Zigma-Limted.png",
    },
    {
      title: "Zigma Limited — Admin / Operation",
      subtitle: "Ikoyi Lagos, Business District",
      tag: "INTERIOR DESIGN",
      image: "https://ourhomefixer.com/wp-content/uploads/2024/05/Zigma-Limted-4.png",
    },
  ],
  "Bathrooms Design": [
    {
      title: "Luxury Master Bathroom",
      subtitle: "Lekki Phase1, Lagos",
      tag: "RENOVATION",
      image: "https://ourhomefixer.com/wp-content/uploads/2026/05/Luxury_spa_bathroom_white_marblee3.jpeg",
    },
    {
      title: "Contemporary Shower Suite",
      subtitle: "Victoria Island, Lagos",
      tag: "NEW BUILD",
      image: "https://ourhomefixer.com/wp-content/uploads/2026/05/Luxury_spa_bathroom_white_marble.jpeg",
    },
    {
      title: "Spa—Style Bathroom",
      subtitle: "Ikoyi, Lagos",
      tag: "RENOVATION",
      image: "https://ourhomefixer.com/wp-content/uploads/2024/11/Bathroom-design8.jpeg",
    },
  ],
};

export function LatestProjects() {
  const [activeCategory, setActiveCategory] = useState("Office Design");
  const projects = PROJECTS_DATA[activeCategory];

  return (
    <section className="bg-white py-20 lg:py-28" id="projects">
      <div className="w-full px-6 lg:px-10 xl:px-16">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1F2B96]">
                OUR PORTFOLIO
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">
                Recent Projects
              </h2>
            </div>
            
            {/* Tab Switcher */}
            <div className="inline-flex rounded-full bg-slate-100 p-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-6 py-2 text-sm font-semibold transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-[#1F2B96] text-white shadow-sm"
                      : "text-slate-600 hover:text-navy"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full bg-red px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-red/20 transition hover:bg-red-hover"
            >
              View All Projects
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((proj) => (
            <article
              key={proj.title}
              className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-2xl bg-slate-900 shadow-lg transition-transform duration-300 hover:-translate-y-1"
            >
              <img
                src={proj.image}
                alt={proj.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              
              <div className="relative p-6 z-10 text-white">
                <span className="inline-block rounded-full bg-red/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                  {proj.tag}
                </span>
                <h3 className="mt-3 text-xl font-bold leading-tight">{proj.title}</h3>
                <p className="mt-1.5 text-xs text-slate-300 font-medium">{proj.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
