import React, { useState, useMemo } from 'react';
import { Search, X, MapPin, Compass, ArrowRight, Star } from 'lucide-react';
import { SafariPackage, Destination, CurrencyCode } from '../types';
import { CURRENCIES } from '../data/safariData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  packages: SafariPackage[];
  destinations: Destination[];
  currentCurrency: CurrencyCode;
  onSelectPackage: (pkg: SafariPackage) => void;
  onSelectDestination: (destId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  packages,
  destinations,
  currentCurrency,
  onSelectPackage,
  onSelectDestination
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) {
      return {
        packages: packages.slice(0, 3),
        destinations: destinations.slice(0, 3)
      };
    }
    const q = query.toLowerCase();

    const matchedPkgs = packages.filter(p => 
      p.title.toLowerCase().includes(q) ||
      p.country.toLowerCase().includes(q) ||
      p.destinations.some(d => d.toLowerCase().includes(q)) ||
      p.wildlifeFocus.some(w => w.toLowerCase().includes(q))
    );

    const matchedDests = destinations.filter(d => 
      d.name.toLowerCase().includes(q) ||
      d.country.toLowerCase().includes(q) ||
      d.topWildlife.some(w => w.toLowerCase().includes(q)) ||
      d.tagline.toLowerCase().includes(q)
    );

    return {
      packages: matchedPkgs,
      destinations: matchedDests
    };
  }, [query, packages, destinations]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-md flex items-start justify-center p-3 sm:p-6 pt-16 sm:pt-24 animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-2xl overflow-hidden text-stone-800">
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-stone-200 flex items-center gap-3 bg-stone-50">
          <Search className="w-5 h-5 text-[#C05D10] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search safaris, destinations, animals (e.g. Masai Mara, Lions, 4-Day)..."
            className="w-full bg-transparent text-sm sm:text-base text-stone-900 placeholder-stone-400 outline-none font-medium"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-stone-400 hover:text-stone-700 font-bold"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          
          {/* Packages Section */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#C05D10] mb-2 px-2">
              Safari Itineraries ({results.packages.length})
            </div>
            {results.packages.length === 0 ? (
              <div className="text-xs text-stone-500 px-2 py-1">No matching safari packages.</div>
            ) : (
              <div className="space-y-1.5">
                {results.packages.map(pkg => (
                  <button
                    key={pkg.id}
                    onClick={() => {
                      onSelectPackage(pkg);
                      onClose();
                    }}
                    className="w-full p-2.5 rounded-2xl hover:bg-amber-50/80 transition-colors flex items-center justify-between text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <img src={pkg.image} alt={pkg.title} className="w-12 h-12 rounded-xl object-cover" />
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-stone-900 group-hover:text-[#C05D10] line-clamp-1">
                          {pkg.title}
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-stone-500 mt-0.5">
                          <span>{pkg.durationDays} Days</span>
                          <span>•</span>
                          <span>{pkg.country}</span>
                          <span>•</span>
                          <span className="text-[#C05D10] font-bold">{CURRENCIES[currentCurrency].format(pkg.priceUSD)}</span>
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stone-300 group-hover:text-[#C05D10]" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Destinations Section */}
          <div className="pt-3 border-t border-stone-100">
            <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2 px-2">
              Destinations & National Reserves ({results.destinations.length})
            </div>
            {results.destinations.length === 0 ? (
              <div className="text-xs text-stone-500 px-2 py-1">No matching destinations.</div>
            ) : (
              <div className="space-y-1.5">
                {results.destinations.map(dest => (
                  <button
                    key={dest.id}
                    onClick={() => {
                      onSelectDestination(dest.id);
                      onClose();
                      const el = document.getElementById('destinations-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full p-2.5 rounded-2xl hover:bg-stone-100 transition-colors flex items-center justify-between text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <img src={dest.heroImage} alt={dest.name} className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-stone-900 group-hover:text-[#C05D10]">
                          {dest.name}
                        </div>
                        <div className="text-[11px] text-stone-500">{dest.country} • {dest.idealDays}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stone-300 group-hover:text-[#C05D10]" />
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
