const SERVICES = [
  { title: "Luxury Residential Construction", href: "/services/residential-construction" },
  { title: "Commercial Construction", href: "/services/commercial-construction" },
  { title: "Renovation & Remodeling", href: "/services/renovation" },
  { title: "Interior Design", href: "/services/interior-design" },
  { title: "Project Management", href: "/services/project-management" },
  { title: "3D Design & Visualization", href: "/services/3d-design" },
];

export function MarketSectors() {
  return (
    <section className="market-sectors relative overflow-hidden py-14 sm:py-16 lg:py-20" id="services">
      <img
        className="market-bg"
        src="/whatwedo.jpg"
        alt="modern architectural design background"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full px-6 lg:px-10 xl:px-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          <div className="lg:pr-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              WHAT WE DO
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
              Our Construction Services
            </h2>
            <p className="mt-6 max-w-md text-white/90">
              From initial concept to final handover — we offer comprehensive construction and design services tailored to your vision.
            </p>
            <a
              className="mt-6 inline-flex items-center rounded-full bg-red px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-red/20 transition hover:bg-red-hover"
              href="/services"
            >
              Explore All Services
            </a>
          </div>

          <div>
            <div className="service-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-0">
              {SERVICES.map((svc) => {
                const renderIcon = (name: string) => {
                  switch (name) {
                    case "Luxury Residential Construction":
                      return (
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                          <polyline points="9 22 9 12 15 12 15 22" />
                        </svg>
                      );
                    case "Commercial Construction":
                      return (
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
                          <path d="M9 22v-4h6v4" />
                          <path d="M8 6h.01" />
                          <path d="M16 6h.01" />
                          <path d="M12 6h.01" />
                          <path d="M12 10h.01" />
                          <path d="M12 14h.01" />
                          <path d="M16 10h.01" />
                          <path d="M16 14h.01" />
                          <path d="M8 10h.01" />
                          <path d="M8 14h.01" />
                        </svg>
                      );
                    case "Renovation & Remodeling":
                      return (
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M14 14.76V3.5a1.5 1.5 0 0 0-3 0v11.26a4.5 4.5 0 1 0 3 0z" />
                        </svg>
                      );
                    case "Interior Design":
                      return (
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9z" />
                          <path d="M12 21a9 9 0 0 1-9-9h18a9 9 0 0 1-9 9z" />
                          <path d="M12 12v9" />
                          <path d="M12 3v9" />
                          <path d="M3 12h18" />
                        </svg>
                      );
                    case "Project Management":
                      return (
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                      );
                    case "3D Design & Visualization":
                      return (
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="12 2 2 7 12 12 22 7 12 2" />
                          <polyline points="2 17 12 22 22 17" />
                          <polyline points="2 12 12 17 22 12" />
                        </svg>
                      );
                    default:
                      return (
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="9" />
                        </svg>
                      );
                  }
                };

                return (
                  <div
                    key={svc.title}
                    className="flex min-h-[180px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:min-h-[200px] lg:rounded-none lg:bg-transparent lg:p-8"
                  >
                    <a
                      href={svc.href}
                      className="text-xl font-bold leading-snug text-white sm:text-2xl"
                    >
                      {svc.title}
                    </a>

                    <div className="mt-6 text-white">
                      {renderIcon(svc.title)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
