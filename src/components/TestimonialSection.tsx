const TESTIMONIALS = [
  {
    quote:
      "OurHomeFixer transformed our apartment in Lekki into something we didn't think was possible. The craftsmanship, attention to detail, and professionalism throughout the project was outstanding. Highly recommend!",
    author: "Adaeze Okonkwo",
    role: "Homeowner, Lekki Phase 1",
    image: "https://ourhomefixer.com/wp-content/uploads/2026/05/A-O-2.jpg",
  },
  {
    quote:
      "We hired OurHomeFixer for our office renovation in Victoria Island. They delivered ahead of schedule, the finishes are premium, and the team was incredibly professional. We'll be using them again for our next project.",
    author: "Emeka Chukwu",
    role: "CEO, Chukwu & Associates",
    image: "https://ourhomefixer.com/wp-content/uploads/2026/05/A-O-4.jpg",
  },
  {
    quote:
      "The bathroom renovation they completed for us is absolutely stunning. They listened to exactly what we wanted, sourced incredible tiles and fixtures, and the execution was flawless. Worth every naira!",
    author: "Fatima Al-Rashid",
    role: "Homeowner, Ikoyi",
    image: "https://ourhomefixer.com/wp-content/uploads/2026/05/A-O-5.jpg",
  },
  {
    quote:
      "The quality of craftsmanship is unmatched. From material sourcing to structural stability and aesthetic layout, they exceeded every expectation. I recommend them to anyone seeking premium construction.",
    author: "Elena Rodriguez",
    role: "Lead Architect, ER Studios",
    image: "https://ourhomefixer.com/wp-content/uploads/2026/05/A-O-3.jpg",
  },
];

export function TestimonialSection() {
  return (
    <section className="bg-white py-20 lg:py-28" id="testimonials">
      <div className="w-full px-6 lg:px-10 xl:px-16">
        <div className="mb-12 text-left">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1F2B96]">
              CLIENT STORIES
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">
              What Our Clients Say
            </h2>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-full mx-auto">
          {TESTIMONIALS.map((item) => (
            <article key={item.author} className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50 p-8 shadow-sm shadow-slate-900/5">
              <div>
                {/* 5 Stars */}
                <div className="flex gap-1 text-gold text-lg mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="text-base leading-relaxed text-slate-700 italic">“{item.quote}”</p>
              </div>
              
              <div className="mt-8 flex items-center gap-4 border-t border-slate-200/60 pt-6">
                <img
                  src={item.image}
                  alt={item.author}
                  className="h-12 w-12 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <p className="font-bold text-slate-900 leading-tight">{item.author}</p>
                  <p className="text-xs text-slate-500 font-medium mt-1">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
