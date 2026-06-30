"use client";

import { useEffect, useRef, useState } from "react";

const METRICS = [
  { label: "Projects Delivered", value: 50 },
  { label: "Years Experience", value: 8 },
  { label: "Client Satisfaction %", value: 100 },
  { label: "States Covered", value: 36 },
];

function formatMetric(value?: number, label?: string) {
  const amount = value ?? 0;

  if (label === "Tonnes Exported" && amount >= 1000000) {
    const formatted = (amount / 1000000).toFixed(amount % 1000000 === 0 ? 0 : 1);
    return `${formatted.replace(/\.0$/, "")}m`;
  }
  
  if (label === "Projects Delivered" || label === "Years Experience") return `${amount}+`;
  if (label === "Client Satisfaction %") return `${amount}%`;

  return amount.toLocaleString("en-US");
}

export function AboutSection() {
  const [counts, setCounts] = useState<number[]>(() => METRICS.map(() => 0));
  const ref = useRef<HTMLDivElement | null>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const start = performance.now();
          const duration = 1200;

          const animate = (timestamp: number) => {
            const progress = Math.min((timestamp - start) / duration, 1);
            setCounts(
              METRICS.map((metric) =>
                Math.round(metric.value * progress)
              )
            );
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="pt-8 pb-16 sm:pt-10 sm:pb-20">
      <div className="w-full px-6 lg:px-10 xl:px-16">
        <div className="mb-12 text-left">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1F2B96]">
            ABOUT US
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl leading-tight">
            Built on Excellence, <br className="hidden sm:inline" /> Defined by Quality
          </h2>
        </div>

        <div className="grid gap-4 sm:gap-4 lg:grid-cols-[1.2fr_0.9fr_1fr]">
          <div className="order-1 row-span-2 overflow-hidden rounded-[6px] sm:order-none">
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80"
              alt="Luxury residential construction progress"
              className="h-full w-full min-h-[360px] object-cover"
            />
          </div>

          <div className="overflow-hidden rounded-[6px]">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
              alt="Architectural space planning and details"
              className="h-full w-full min-h-[260px] object-cover"
            />
          </div>

          <div className="rounded-[6px] bg-[#1F2B96] p-8 text-white sm:p-10 shadow-lg shadow-blue-900/10">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-gold">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold">
              Our Story
            </p>
            <p className="mt-6 text-xl font-semibold leading-tight text-white sm:text-2xl">
              OurHomeFixer Limited (RC: 6871452) is a premium construction, renovation, and interior design company transforming spaces with uncompromising precision.
            </p>
          </div>

          <div ref={ref} className="lg:col-span-2 p-8 sm:p-10">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {METRICS.map((metric, index) => (
                <div
                  key={metric.label}
                  className="text-center border-b border-slate-200/10 pb-4 last:border-b-0 sm:border-b-0 sm:pb-0"
                >
                  <p className="text-4xl font-semibold text-red">
                    {formatMetric(counts[index], metric.label)}
                  </p>
                  <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-600">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
