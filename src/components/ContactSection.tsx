"use client";

import { useState } from "react";

const SERVICES = ["Luxury Build", "Renovation", "Interior Design", "Commercial Fit-Out"];
const BUDGETS = ["Under ₦20M", "₦20M - ₦50M", "₦50M - ₦100M", "₦100M+"];

export function ContactSection() {
  const [selectedService, setSelectedService] = useState("Luxury Build");
  const [selectedBudget, setSelectedBudget] = useState("₦20M - ₦50M");

  return (
    <section className="bg-[#f8f9fa] py-20 lg:py-32 text-navy" id="contact">
      <div className="w-full px-6 lg:px-10 xl:px-16">
        <div className="grid gap-16 lg:grid-cols-[45%_55%] max-w-full mx-auto">
          
          {/* Left Side: Immersive Contact & Office Details */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1F2B96]">
                START YOUR PROJECT
              </span>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-navy sm:text-5xl lg:text-6xl leading-tight">
                Let's construct <br />
                something <br />
                extraordinary.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-slate-600">
                Have a project in mind? Or want to consult about spaces, material estimates, and design options? Tell us your details and let's get building.
              </p>
            </div>

            {/* Premium Contact Cards */}
            <div className="mt-12 space-y-6 lg:mt-0">
              <div className="group rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-300 hover:border-[#1F2B96] hover:shadow-lg hover:shadow-slate-900/5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">HQ Office</span>
                <p className="mt-2 text-base font-bold text-navy">27a Dele Adedeji, Lekki Phase 1, Lagos, Nigeria</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href="mailto:info@ourhomefixer.com"
                  className="group rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-300 hover:border-[#1F2B96] hover:shadow-lg hover:shadow-slate-900/5"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Direct Email</span>
                  <p className="mt-2 text-base font-bold text-navy group-hover:text-[#1F2B96] transition-colors">
                    info@ourhomefixer.com
                  </p>
                </a>

                <a
                  href="tel:+2347057189327"
                  className="group rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-300 hover:border-[#1F2B96] hover:shadow-lg hover:shadow-slate-900/5"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Phone Consultation</span>
                  <p className="mt-2 text-base font-bold text-navy group-hover:text-[#1F2B96] transition-colors">
                    +234 705 718 9327
                  </p>
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Project Planner Form */}
          <div className="rounded-3xl border border-slate-200/60 bg-white p-8 shadow-2xl shadow-slate-900/5 sm:p-12">
            <h3 className="text-2xl font-bold text-navy mb-8">Tell us about your project</h3>

            <form className="space-y-8">
              {/* Sleek Line Inputs */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    className="w-full border-b border-slate-200 py-3 text-sm text-navy placeholder-slate-400 outline-none transition focus:border-[#1F2B96]"
                  />
                </div>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    className="w-full border-b border-slate-200 py-3 text-sm text-navy placeholder-slate-400 outline-none transition focus:border-[#1F2B96]"
                  />
                </div>
              </div>

              {/* Service Chip Selector */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
                  What service are you looking for?
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {SERVICES.map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className={`rounded-full px-5 py-2 text-xs font-semibold border transition-all duration-200 ${
                        selectedService === service
                          ? "border-[#1F2B96] bg-[#1F2B96] text-white shadow-sm"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget Selector */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
                  Estimated Project Budget
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {BUDGETS.map((budget) => (
                    <button
                      key={budget}
                      type="button"
                      onClick={() => setSelectedBudget(budget)}
                      className={`rounded-full px-5 py-2 text-xs font-semibold border transition-all duration-200 ${
                        selectedBudget === budget
                          ? "border-[#1F2B96] bg-[#1F2B96] text-white shadow-sm"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {budget}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="relative">
                <textarea
                  rows={4}
                  placeholder="Tell us about the project goals, requirements, or timeline..."
                  className="w-full border-b border-slate-200 py-3 text-sm text-navy placeholder-slate-400 outline-none transition focus:border-[#1F2B96] resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[#1F2B96] py-4 text-sm font-semibold text-white shadow-lg shadow-blue-900/10 transition-all duration-300 hover:bg-[#172173] hover:-translate-y-0.5"
              >
                Send Project Request
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
