"use client";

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
    <section
      id="reviews"
      className="w-full bg-cream py-14 md:py-18 px-5 md:px-8 border-t border-maple-900/10 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <div className="mb-8 md:mb-10 text-center flex flex-col items-center">
          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-2 font-semibold">
            Testimonials
          </p>
          <h2 className="font-serif text-[30px] sm:text-[38px] md:text-[44px] text-maple-900 leading-tight font-medium">
            Client <span className="italic text-rust-500">Love</span>
          </h2>
        </div>

        {/* HORIZONTAL SWIPE — NO WHITE CARDS, EDITORIAL QUOTES ON BACKGROUND */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 md:gap-10 pb-4 no-scrollbar">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="min-w-[84vw] sm:min-w-[360px] md:min-w-[380px] md:max-w-[380px] h-[260px] snap-center flex flex-col justify-between py-2 pl-5 border-l border-rust-500/40"
            >
              <div>
                <p
                  className="text-[15px] md:text-[16px] leading-relaxed text-maple-900/90 italic line-clamp-5"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  “{review.quote}”
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3">
                <span
                  className="font-brand text-[10px] font-bold uppercase tracking-[0.2em] text-maple-900"
                >
                  — {review.author}
                </span>

                <span
                  className="font-brand text-[8.5px] uppercase tracking-[0.18em] text-rust-500 font-semibold"
                >
                  {review.tag}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* SWIPE HINT */}
        <div className="mt-2 flex justify-center items-center gap-2">
          <span className="font-brand text-[9px] font-bold uppercase tracking-[0.2em] text-muted">
            Swipe to read more
          </span>
          <span className="text-muted">→</span>
        </div>

      </div>
    </section>
  );
}
