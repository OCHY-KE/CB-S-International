import React, { useState, useMemo } from 'react';
import { 
  Compass, 
  MapPin, 
  Clock, 
  Users, 
  Star, 
  Check, 
  Sparkles, 
  ArrowRight, 
  MessageCircle, 
  Calendar,
  Filter,
  CheckCircle2,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';
import { SafariPackage, CurrencyCode } from '../types';
import { CURRENCIES } from '../data/safariData';

interface SafariPackagesProps {
  packages: SafariPackage[];
  currentCurrency: CurrencyCode;
  onSelectPackage: (pkg: SafariPackage) => void;
  onOpenQuoteModal: (packageName?: string) => void;
  filterCountry: string;
  filterDuration: string;
  filterTier: string;
  onResetFilters: () => void;
}

export const SafariPackages: React.FC<SafariPackagesProps> = ({
  packages,
  currentCurrency,
  onSelectPackage,
  onOpenQuoteModal,
  filterCountry,
  filterDuration,
  filterTier,
  onResetFilters
}) => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [maxPriceUSD, setMaxPriceUSD] = useState<number>(3000);

  const filteredPackages = useMemo(() => {
    return packages.filter(pkg => {
      // Tab filter
      if (activeTab === 'Kenya' && pkg.country !== 'Kenya') return false;
      if (activeTab === 'Tanzania' && pkg.country !== 'Tanzania') return false;
      if (activeTab === 'Combo' && pkg.country !== 'Kenya & Tanzania') return false;
      if (activeTab === 'FlyIn' && pkg.groupType !== 'Fly-in Bush Plane') return false;
      if (activeTab === 'Short' && pkg.durationDays > 3) return false;

      // Hero search filters if active
      if (filterCountry !== 'All' && pkg.country !== filterCountry) return false;
      
      if (filterDuration === '1-3' && (pkg.durationDays < 1 || pkg.durationDays > 3)) return false;
      if (filterDuration === '4-6' && (pkg.durationDays < 4 || pkg.durationDays > 6)) return false;
      if (filterDuration === '7+' && pkg.durationDays < 7) return false;

      if (filterTier !== 'All' && pkg.tier !== filterTier) return false;

      // Price filter
      if (pkg.priceUSD > maxPriceUSD) return false;

      // Search query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchTitle = pkg.title.toLowerCase().includes(q);
        const matchDest = pkg.destinations.some(d => d.toLowerCase().includes(q));
        const matchWildlife = pkg.wildlifeFocus.some(w => w.toLowerCase().includes(q));
        const matchHighlights = pkg.highlights.some(h => h.toLowerCase().includes(q));
        if (!matchTitle && !matchDest && !matchWildlife && !matchHighlights) return false;
      }

      return true;
    });
  }, [packages, activeTab, filterCountry, filterDuration, filterTier, maxPriceUSD, searchQuery]);

  const hasActiveFilters = filterCountry !== 'All' || filterDuration !== 'All' || filterTier !== 'All' || searchQuery !== '';

  return (
    <section id="safaris-section" className="py-20 bg-[#FAF7F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C05D10] bg-orange-100/70 px-3.5 py-1.5 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Safari Experiences</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-outfit text-stone-900 tracking-tight">
            Handcrafted Safari Packages
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 font-normal">
            Private 4x4 pop-up roof Land Cruisers, hand-selected luxury tented lodges, and unmatched wildlife encounters guided by certified local naturalists.
          </p>
        </div>

        {/* Filter Tabs & Search Controls */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-md border border-stone-200/80 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {[
                { id: 'All', label: 'All Safaris' },
                { id: 'Kenya', label: 'Kenya Classics' },
                { id: 'Tanzania', label: 'Tanzania Wonders' },
                { id: 'Combo', label: 'Kenya & Tanzania Combos' },
                { id: 'FlyIn', label: 'Fly-In Safaris' },
                { id: 'Short', label: 'Short 1-3 Days' },
              ].map(tab => (
                <button
                  key={tab.id}
                  id={`pkg-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    activeTab === tab.id
                      ? 'bg-[#C05D10] text-white shadow-md'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Keyword Search Field */}
            <div className="w-full lg:w-72 relative">
              <input
                type="text"
                id="safaris-keyword-search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by park, animal, or feature..."
                className="w-full bg-stone-50 border border-stone-300 text-stone-800 text-xs sm:text-sm rounded-xl pl-9 pr-3.5 py-2.5 outline-none focus:border-[#C05D10] focus:ring-1 focus:ring-[#C05D10]"
              />
              <Filter className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-xs text-stone-400 hover:text-stone-700 font-bold"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Active Filter Indicator / Reset */}
          {hasActiveFilters && (
            <div className="mt-4 pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between text-xs text-stone-600 gap-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-stone-800">Active Filters:</span>
                {filterCountry !== 'All' && <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-medium">{filterCountry}</span>}
                {filterDuration !== 'All' && <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-medium">{filterDuration} Days</span>}
                {filterTier !== 'All' && <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-medium">{filterTier}</span>}
                {searchQuery && <span className="bg-stone-100 text-stone-800 px-2 py-0.5 rounded font-medium">"{searchQuery}"</span>}
              </div>
              <button
                id="reset-safari-filters-btn"
                onClick={() => {
                  onResetFilters();
                  setSearchQuery('');
                  setActiveTab('All');
                }}
                className="text-[#C05D10] hover:underline font-bold"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Packages Grid */}
        {filteredPackages.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 max-w-xl mx-auto">
            <Compass className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-stone-800">No safaris match your current criteria</h3>
            <p className="text-stone-500 text-sm mt-2">
              We specialize in custom itineraries. Tell us where you want to go and our safari specialists will build a private quote for you in minutes!
            </p>
            <button
              onClick={() => onOpenQuoteModal()}
              className="mt-6 inline-flex items-center gap-2 bg-[#C05D10] text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-[#A94F0C]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Create Custom Safari Itinerary</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map(pkg => (
              <div 
                key={pkg.id} 
                id={`package-card-${pkg.id}`}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200/90 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group"
              >
                {/* Card Image & Badges Header */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-black/20" />

                  {/* Top Left Badge */}
                  {pkg.badge && (
                    <div className="absolute top-4 left-4 bg-[#C05D10] text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                      {pkg.badge}
                    </div>
                  )}

                  {/* Top Right Country Tag */}
                  <div className="absolute top-4 right-4 bg-stone-950/70 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-lg border border-white/20 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    <span>{pkg.country}</span>
                  </div>

                  {/* Bottom Stats inside image */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-semibold">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>{pkg.durationDays} Days / {pkg.durationNights} Nights</span>
                    </div>

                    <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-semibold">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span>{pkg.rating} ({pkg.reviewCount})</span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    {/* Title */}
                    <h3 className="text-xl font-bold font-outfit text-stone-900 group-hover:text-[#C05D10] transition-colors line-clamp-2 leading-snug">
                      {pkg.title}
                    </h3>

                    {/* Subtitle */}
                    <p className="mt-2 text-xs sm:text-sm text-stone-600 line-clamp-2 font-normal">
                      {pkg.subtitle}
                    </p>

                    {/* Key Destinations Included */}
                    <div className="mt-4 pt-3 border-t border-stone-100">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Parks & Reserves:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {pkg.destinations.map((d, i) => (
                          <span key={i} className="text-xs bg-stone-100 text-stone-800 px-2 py-0.5 rounded-md font-medium">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Highlights bullet previews */}
                    <div className="mt-4 space-y-1.5 text-xs text-stone-700">
                      {pkg.highlights.slice(0, 2).map((h, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#C05D10] mt-0.5 shrink-0" />
                          <span className="line-clamp-1">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing & Actions Footer */}
                  <div className="pt-4 border-t border-stone-100 flex flex-col space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-[11px] text-stone-500 font-medium">All-Inclusive from</span>
                        <div className="text-2xl font-black text-stone-950 font-outfit">
                          {CURRENCIES[currentCurrency].format(pkg.priceUSD)}
                          <span className="text-xs font-normal text-stone-500 ml-1">/ person</span>
                        </div>
                      </div>

                      <span className="text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full">
                        {pkg.groupType}
                      </span>
                    </div>

                    {/* Button Row */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        id={`view-itinerary-btn-${pkg.id}`}
                        onClick={() => onSelectPackage(pkg)}
                        className="w-full py-2.5 px-3 bg-stone-100 hover:bg-stone-200 text-stone-900 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1"
                      >
                        <span>View Itinerary</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        id={`book-package-btn-${pkg.id}`}
                        onClick={() => onOpenQuoteModal(pkg.title)}
                        className="w-full py-2.5 px-3 bg-[#C05D10] hover:bg-[#A84F0C] text-white text-xs font-bold rounded-xl transition-colors shadow-sm flex items-center justify-center gap-1"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Book Safari</span>
                      </button>
                    </div>

                    {/* Direct WhatsApp fast link */}
                    <a
                      href={`https://wa.me/254722774952?text=Hi%20CBSI%20Safaris,%20I'm%20interested%20in%20the%20${encodeURIComponent(pkg.title)}%20package.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-center text-[11px] text-emerald-700 hover:text-emerald-800 font-semibold flex items-center justify-center gap-1"
                    >
                      <MessageCircle className="w-3 h-3" />
                      <span>Instant WhatsApp inquiry for this trip</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
