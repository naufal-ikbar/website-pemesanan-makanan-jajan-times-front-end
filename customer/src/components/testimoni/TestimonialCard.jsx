import { Quote, Star } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  return (
    <article className="relative flex h-full flex-col rounded-3xl border border-[#ead9c5] bg-white p-6 shadow-sm shadow-[#542d1d]/5 transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#542d1d]/10">
      <Quote aria-hidden="true" className="absolute right-5 top-5 h-8 w-8 text-[#f3e5ce]" />
      <div className="flex items-start gap-3 pr-8">
        <div
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fff1d2] font-black text-[#a66a24]"
        >
          {testimonial.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h3 className="font-extrabold text-[#542d1d]">{testimonial.name}</h3>
          <div
            className="mt-1 flex items-center gap-0.5 text-[#e2a72e]"
            role="img"
            aria-label={`Rating ${testimonial.rating} dari 5 bintang`}
          >
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                aria-hidden="true"
                className={`h-4 w-4 ${index < testimonial.rating ? 'fill-current' : 'text-[#e7ddd0]'}`}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="mt-5 flex-1 text-sm leading-7 text-[#806756]">
        “{testimonial.review}”
      </p>
    </article>
  );
}
