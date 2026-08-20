import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  MapPin, 
  Calendar, 
  Compass, 
  ArrowRight, 
  CheckCircle2, 
  MessageCircle,
  Users,
  Search,
  Camera
} from 'lucide-react';
import { Country, SafariTier } from '../types';

interface HeroSectionProps {
  onSearchFilter: (country: string, duration: string, tier: string) => void;
  onOpenQuoteModal: () => void;
}

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=85',
    title: 'Experience The Great Migration',
    subtitle: 'Witness over two million wildebeest thunder across the golden savannah of Masai Mara & Serengeti',
    location: 'Masai Mara & Serengeti Ecosystem',
    tag: 'Peak Season July - October'
  },
  {
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=2000&q=85',
    title: 'Giants Beneath Mt Kilimanjaro',
    subtitle: 'Track legendary elephant tuskers through the acacia swamps of Amboseli National Park',
    location: 'Amboseli National Park, Kenya',
    tag: 'Iconic Views'
  },
  {
    image: 'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=2000&q=85',
    title: 'Africa’s Greatest Wildlife Theatre',
    subtitle: 'Encounter prides of lions and leopards in private custom-built 4x4 Land Cruisers with local masters',
    location: 'Ngorongoro Crater & Seronera Valley',
    tag: 'The Big Five'
  }
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSearchFilter,
  onOpenQuoteModal
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCountry, setSelectedCountry] = useState<string>('All');
  const [selectedDuration, setSelectedDuration] = useState<string>('All');
  const [selectedTier, setSelectedTier] = useState<string>('All');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchFilter(selectedCountry, selectedDuration, selectedTier);
    const el = document.getElementById('safaris-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Slideshow with Parallax Gradient Overlays */}
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={slide.title}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
          style={{ transitionProperty: 'opacity, transform' }}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
            loading={index === 0 ? 'eager' : 'lazy'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14110E] via-[#14110E]/60 to-[#14110E]/40" />
          <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#14110E]/30 to-[#14110E]/80" />
        </div>
      ))}

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-4 md:mt-8">
        
        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="inline-flex items-center gap-2 bg-[#C05D10]/90 backdrop-blur-md text-white text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-full shadow-lg border border-amber-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{HERO_SLIDES[currentSlide].tag}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-md text-stone-200 text-xs sm:text-sm font-medium px-3 py-1.5 rounded-full border border-white/20">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>{HERO_SLIDES[currentSlide].location}</span>
          </div>
        </div>

        {/* Hero Headlines */}
        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-outfit text-white tracking-tight leading-[1.1] sm:leading-[1.15] drop-shadow-md">
            Unforgettable East Africa <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F6A04D] via-[#FFD285] to-[#E38B29]">
              Wildlife Safaris
            </span>
          </h1>

          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-stone-200 font-normal leading-relaxed max-w-2xl drop-shadow">
            Experience the raw majesty of Kenya & Tanzania with local master guides. 
            Tailor-made itineraries, custom 4x4 pop-up roof Land Cruisers, and authentic bush hospitality.
          </p>

          {/* Quick Action Buttons */}
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#safaris-section"
              id="hero-view-safaris-btn"
              className="inline-flex items-center gap-2 bg-[#C05D10] hover:bg-[#A84F0C] text-white text-sm sm:text-base font-bold px-6 py-3.5 rounded-full shadow-xl shadow-amber-950/40 hover:shadow-2xl transition-all transform hover:-translate-y-0.5"
            >
              <span>Explore Handcrafted Safaris</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="https://wa.me/254722774952?text=Hello%20CBSI%20Safaris,%20I%20am%20interested%20in%20planning%20a%20safari."
              target="_blank"
              rel="noopener noreferrer"
              id="hero-whatsapp-btn"
              className="inline-flex items-center gap-2 bg-emerald-700/90 hover:bg-emerald-800 text-white text-sm sm:text-base font-bold px-5 py-3.5 rounded-full backdrop-blur-md border border-emerald-500/40 shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp +254 722 774952</span>
            </a>
          </div>
        </div>

        {/* Interactive Safari Search Filter Engine */}
        <div className="mt-10 sm:mt-12 bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl border border-stone-200/90 max-w-5xl">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-stone-200/80">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#C05D10]" />
              <span className="text-sm font-bold text-stone-900 uppercase tracking-wider">Find Your Ideal Safari</span>
            </div>
            <span className="text-xs text-stone-500 hidden sm:inline">Guaranteed Daily Departures • Private 4x4 Jeeps</span>
          </div>

          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            
            {/* Country Selector */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-stone-600 uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#C05D10]" /> Destination
              </label>
              <select
                id="hero-search-country"
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 text-stone-800 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 font-medium focus:ring-2 focus:ring-[#C05D10] focus:border-[#C05D10] outline-none"
              >
                <option value="All">All Destinations (East Africa)</option>
                <option value="Kenya">Kenya (Mara, Amboseli, Nakuru)</option>
                <option value="Tanzania">Tanzania (Serengeti, Ngorongoro)</option>
                <option value="Kenya & Tanzania">Kenya & Tanzania Combo</option>
              </select>
            </div>

            {/* Duration Selector */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-stone-600 uppercase tracking-wider flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#C05D10]" /> Duration
              </label>
              <select
                id="hero-search-duration"
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 text-stone-800 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 font-medium focus:ring-2 focus:ring-[#C05D10] focus:border-[#C05D10] outline-none"
              >
                <option value="All">Any Duration (3 - 10 Days)</option>
                <option value="1-3">Short Bush Escape (1 - 3 Days)</option>
                <option value="4-6">Medium Safari (4 - 6 Days)</option>
                <option value="7+">Grand Expedition (7+ Days)</option>
              </select>
            </div>

            {/* Safari Comfort Tier */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-stone-600 uppercase tracking-wider flex items-center gap-1">
                <Users className="w-3 h-3 text-[#C05D10]" /> Travel Style
              </label>
              <select
                id="hero-search-tier"
                value={selectedTier}
                onChange={(e) => setSelectedTier(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 text-stone-800 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 font-medium focus:ring-2 focus:ring-[#C05D10] focus:border-[#C05D10] outline-none"
              >
                <option value="All">All Styles</option>
                <option value="Luxury Lodge">Luxury Lodge & Tented</option>
                <option value="Classic Mid-Range">Classic Mid-Range</option>
                <option value="Fly-In Safari">Fly-In Bush Plane</option>
                <option value="Honeymoon">Honeymoon & Romantic</option>
              </select>
            </div>

            {/* Submit Action */}
            <div className="flex items-end">
              <button
                type="submit"
                id="hero-search-submit-btn"
                className="w-full bg-[#C05D10] hover:bg-[#A94F0C] text-white text-sm font-bold py-2.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 h-[42px]"
              >
                <Search className="w-4 h-4" />
                <span>Search Safaris</span>
              </button>
            </div>
          </form>
        </div>

        {/* Slide Indicators & Trust Props */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Slide Dots */}
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                id={`hero-slide-dot-${idx}`}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentSlide ? 'w-8 bg-[#C05D10]' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          {/* Quick Pillars */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-stone-300">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>100% Tailor-Made</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Custom 4x4 Land Cruisers</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Certified Naturalist Guides</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
