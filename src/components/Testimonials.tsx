import React from 'react';
import { Star, ShieldCheck, Quote, CheckCircle2, Award, Heart, MessageCircle } from 'lucide-react';
import { Review } from '../types';
import { SAFARI_FAQ } from '../data/safariData';

interface TestimonialsProps {
  reviews: Review[];
  onOpenQuoteModal: () => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({
  reviews,
  onOpenQuoteModal
}) => {
  return (
    <section id="reviews-section" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Trust Badges Bar */}
        <div className="bg-[#FAF7F2] rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-stone-900 font-outfit">1,400+</div>
              <div className="text-xs font-semibold text-stone-600">Guests Welcomed Safely</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-[#C05D10] font-outfit">4.95 / 5</div>
              <div className="text-xs font-semibold text-stone-600">TripAdvisor & Google Score</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-stone-900 font-outfit">100%</div>
              <div className="text-xs font-semibold text-stone-600">Local East African Guides</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-[#C05D10] font-outfit">24/7</div>
              <div className="text-xs font-semibold text-stone-600">Nairobi Emergency Dispatch</div>
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C05D10] bg-orange-100 px-3.5 py-1.5 rounded-full mb-3">
            <Star className="w-3.5 h-3.5 fill-[#C05D10]" />
            <span>Verified Traveler Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-outfit text-stone-900 tracking-tight">
            Loved by Travelers Worldwide
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600">
            Read real feedback from families, honeymooners, and wildlife photographers who experienced the magic of Africa with CBSI Safaris.
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#FAF7F2] rounded-3xl p-6 sm:p-7 border border-stone-200 shadow-lg flex flex-col justify-between hover:shadow-xl transition-shadow"
            >
              <div className="space-y-4">
                {/* Rating & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-stone-300" />
                </div>

                <h4 className="text-base font-bold text-stone-900 leading-snug">
                  "{rev.title}"
                </h4>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed italic">
                  "{rev.comment}"
                </p>

                {rev.guideName && (
                  <div className="text-[11px] font-semibold text-[#C05D10] bg-amber-100/70 px-2.5 py-1 rounded-md inline-block">
                    Guide: {rev.guideName}
                  </div>
                )}
              </div>

              {/* Author Info */}
              <div className="pt-4 mt-6 border-t border-stone-200/80 flex items-center gap-3">
                <img
                  src={rev.avatar}
                  alt={rev.author}
                  className="w-10 h-10 rounded-full object-cover border border-stone-300"
                />
                <div>
                  <div className="text-xs font-bold text-stone-900">{rev.author}</div>
                  <div className="text-[11px] text-stone-500">{rev.country} • {rev.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* About CBSI Safaris Section */}
        <div id="about-section" className="bg-stone-900 text-stone-100 rounded-3xl p-8 sm:p-12 shadow-2xl border border-stone-800 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-950/80 border border-amber-800 px-3 py-1 rounded-full">
                About CBSI International Safaris
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold font-outfit text-white leading-tight">
                Rooted in Nairobi, Dedicated to Authentic African Adventures
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                CBSI Safaris was founded with a singular purpose: to deliver personalized, ethically guided safari expeditions across Kenya, Tanzania, Uganda, and Zanzibar. Unlike impersonal booking aggregators, we own our fleet of custom 4x4 Land Cruisers and employ certified local naturalists who call the East African bush their home.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                <div className="flex items-start gap-2 text-stone-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Licensed by Kenya Tourism Regulatory Authority (TRA)</span>
                </div>
                <div className="flex items-start gap-2 text-stone-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Kenya Association of Tour Operators (KATO) Bonded</span>
                </div>
                <div className="flex items-start gap-2 text-stone-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>AMREF Flying Doctors Emergency Evacuation Included</span>
                </div>
                <div className="flex items-start gap-2 text-stone-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Direct WhatsApp Assistance (+254 722 774952)</span>
                </div>
              </div>

              <div className="pt-3">
                <button
                  onClick={onOpenQuoteModal}
                  className="px-6 py-3 bg-[#C05D10] hover:bg-[#A94F0C] text-white font-bold text-xs sm:text-sm rounded-full shadow-lg transition-all"
                >
                  Contact Our Nairobi Team
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 h-72 sm:h-96 rounded-2xl overflow-hidden shadow-2xl border-2 border-stone-700">
              <img
                src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80"
                alt="CBSI Safari Guides and Landscape"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </div>

        {/* Frequently Asked Questions (FAQ) Accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-outfit text-stone-900">
              Frequently Asked Safari Questions
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mt-2">
              Everything you need to know about booking deposits, visas, 4x4 vehicles, and migration timing.
            </p>
          </div>

          <div className="space-y-4">
            {SAFARI_FAQ.map((faq, idx) => (
              <details
                key={idx}
                className="group bg-[#FAF7F2] rounded-2xl p-5 border border-stone-200/90 shadow-sm transition-all"
              >
                <summary className="font-bold text-stone-900 text-sm sm:text-base cursor-pointer list-none flex items-center justify-between">
                  <span>{faq.question}</span>
                  <span className="text-[#C05D10] text-lg font-black group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-xs sm:text-sm text-stone-700 leading-relaxed border-t border-stone-200/60 pt-3">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
