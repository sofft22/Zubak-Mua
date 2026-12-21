"use client";

import { Star } from "lucide-react";

const REVIEWS = [
  {
    id: 1,
    quote:
      "One and only Zabak!!! Thank you for absolutely delivering the soft glam of my dreams. You understood the assignment perfectly and brought to life exactly the look I had always wanted. Your skill, precision, and calm confidence made the whole process so easy, and you had me feeling effortlessly beautiful on my special days. So grateful for your magic. God bless you mehn!",
    author: "Bride Mary",
    tag: "Bridal Glam",
  },
  {
    id: 2,
    quote:
      "Thank you soooooo much. Your work was perfectly doneeeee. People have just been complimenting the face best. Thank youuuu. I pray your business continues to prosper and flourish on all sides and it goes from glory to glory. Thank you sooooo much.",
    author: "Bride Faith",
    tag: "Bridal Glam",
  },
  {
    id: 3,
    quote:
      "Thank you so much. Your makeup is so lovely. I don't regret choosing you for my wedding.",
    author: "Bride Kodie",
    tag: "Bridal Glam",
  },
  {
    id: 4,
    quote:
      "Zabak!!! My face beat!!!! I'll be back on your DMS for a next time. But know that my heart thanks you for your excellent spirit.",
    author: "Bride Chidinma",
    tag: "Bridal Glam",
  },
  {
    id: 5,
    quote:
      "I have the most oily face and my makeup usually does not last before it starts melting but ZABAK! You prepped my skin so well that my makeup lasted all day and did not move at all.",
    author: "Abike",
    tag: "Soft Glam",
  },
  {
    id: 6,
    quote:
      "I did not want to clean my makeup off yesterday, I got so many compliments. I am definitely coming back for another session real soon.",
    author: "Nifemi",
    tag: "Everyday Glam",
  },
  {
    id: 7,
    quote:
      "My makeup lasted all through the day despite all the back and forth it still stayed. Thank you so much. I really enjoyed the makeup.",
    author: "Precious",
    tag: "Soft Glam",
  },
  {
    id: 8,
    quote:
      "Zabakkkk. If I don't give this review then it will be unfair. The compliments I got about my make oh my! It was endless. Even up till this night when I went to a mart. I can be very picky with MUA but you did a fantastic job ngl. I have a lot of beautiful things to say about Ibadan and you're definitely one of it. Thank youuuuu.",
    author: "Tomi",
    tag: "Everyday Glam",
  },
];

export function RecentReviews() {
  return (
    <section className="w-full bg-cream py-20 md:py-28 px-5 md:px-8 border-t border-maple-900/10 overflow-hidden">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-14 text-center flex flex-col items-center">
          <p
            className="text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-4 font-semibold"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Testimonials
          </p>

          <h2
            className="text-[34px] sm:text-[46px] md:text-[56px] text-maple-900 leading-tight"
            style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 500 }}
          >
            Client <span className="italic text-rust-500">Love</span>
          </h2>

          <div className="mt-4 flex gap-1.5 text-gold">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
        </div>

        {/* 
          MOBILE: Horizontal snap scroll 
          DESKTOP: 3-column grid
        */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 md:grid md:grid-cols-3 md:gap-7 pb-6 md:pb-0 no-scrollbar">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="min-w-[84vw] sm:min-w-[360px] md:min-w-0 snap-center flex flex-col justify-between bg-white rounded-none border border-maple-900/10 p-7 md:p-8 shadow-[0_4px_24px_rgba(58,34,20,0.04)] transition-all duration-300 hover:shadow-[0_8px_32px_rgba(58,34,20,0.08)] hover:-translate-y-0.5"
            >
              {/* TOP: Quote mark + stars */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="text-[44px] leading-none text-rust-500/30"
                    style={{ fontFamily: "var(--font-cormorant), serif" }}
                  >
                    “
                  </span>
                  <div className="flex gap-1 text-gold">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                {/* QUOTE TEXT */}
                <p
                  className="text-[16px] md:text-[17px] leading-relaxed text-maple-900/90 italic"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  {review.quote}
                </p>
              </div>

              {/* FOOTER: Author + Tag */}
              <div className="mt-7 pt-5 border-t border-maple-900/10 flex items-center justify-between gap-4">
                <span
                  className="text-[11px] font-bold uppercase tracking-[0.2em] text-maple-900"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  — {review.author}
                </span>

                <span
                  className="text-[9px] uppercase tracking-[0.18em] px-2.5 py-1 bg-khaki-100 text-maple-900/70 font-semibold"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {review.tag}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* MOBILE SWIPE INDICATOR */}
        <div className="mt-4 flex justify-center items-center gap-2 md:hidden">
          <span
            className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Swipe to read more
          </span>
          <span className="text-muted">→</span>
        </div>

      </div>
    </section>
  );
}
