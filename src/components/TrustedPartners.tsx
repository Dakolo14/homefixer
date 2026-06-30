export function TrustedPartners() {
  const cards = Array.from({ length: 6 });
  return (
    <section className="pt-10 pb-6 sm:pt-12 sm:pb-8 lg:pt-14 lg:pb-10">
      <div className="w-full px-6 lg:px-10 xl:px-16">
        <div className="mb-7 flex flex-col gap-4 md:mb-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl text-lg font-medium text-navy md:text-xl">
            Partnering with leading architectural, material supply, and design firms to ensure quality at every stage.
          </p>
          <span className="self-start inline-flex rounded-full bg-[#1F2B96] px-4 py-2 text-sm font-semibold text-white md:self-auto">
            Trusted Partners
          </span>
        </div>

        <div className="logo-marquee-wrapper w-full overflow-hidden rounded-[2rem] py-6 bg-slate-50 border border-slate-100">
          <div className="logo-marquee-track flex items-center gap-6 px-4">
            {cards.concat(cards).map((_, index) => (
              <div
                key={index}
                className="flex h-14 w-36 flex-shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-xs font-bold uppercase tracking-wider text-slate-400 transition-colors hover:border-[#1F2B96] hover:text-[#1F2B96]"
              >
                Partner Logo
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
