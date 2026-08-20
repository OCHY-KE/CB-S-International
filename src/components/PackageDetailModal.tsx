import React, { useState } from 'react';
import { 
  X, 
  Clock, 
  MapPin, 
  Check, 
  XCircle, 
  Calendar, 
  Users, 
  ShieldCheck, 
  Sparkles, 
  Star, 
  MessageCircle, 
  ArrowRight,
  BedDouble,
  Utensils,
  Camera,
  Share2,
  ChevronDown
} from 'lucide-react';
import { SafariPackage, CurrencyCode } from '../types';
import { CURRENCIES, CBSI_CONTACT } from '../data/safariData';

interface PackageDetailModalProps {
  pkg: SafariPackage | null;
  currentCurrency: CurrencyCode;
  onClose: () => void;
  onOpenBooking: (pkgTitle: string) => void;
}

export const PackageDetailModal: React.FC<PackageDetailModalProps> = ({
  pkg,
  currentCurrency,
  onClose,
  onOpenBooking
}) => {
  const [activeDay, setActiveDay] = useState<number>(1);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'itinerary' | 'included' | 'lodges'>('itinerary');

  if (!pkg) return null;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: pkg.title,
        text: `Check out this amazing safari with CBSI Safaris: ${pkg.title}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Safari link copied to clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden text-stone-800 my-auto">
        
        {/* Top Header Bar */}
        <div className="p-4 sm:p-6 border-b border-stone-200 flex items-center justify-between bg-stone-50/80">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider bg-[#C05D10] text-white px-2.5 py-1 rounded-full">
              {pkg.country}
            </span>
            <span className="text-xs font-bold bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full">
              {pkg.durationDays} Days / {pkg.durationNights} Nights
            </span>
            <span className="hidden sm:inline text-xs font-semibold text-stone-500">
              {pkg.groupType}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-full hover:bg-stone-200 text-stone-600 transition-colors"
              title="Share safari"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              id="close-package-modal-btn"
              onClick={onClose}
              className="p-2 rounded-full hover:bg-stone-200 text-stone-600 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-6">
          
          {/* Hero Banner with Title & Pricing */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Gallery & Images */}
            <div className="lg:col-span-7 space-y-2.5">
              <div className="h-64 sm:h-80 rounded-2xl overflow-hidden relative shadow-inner">
                <img
                  src={pkg.gallery[activeGalleryIdx] || pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-stone-900/80 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-medium">
                  {pkg.destinations.join(' • ')}
                </div>
              </div>

              {/* Thumbnails */}
              {pkg.gallery.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {pkg.gallery.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveGalleryIdx(i)}
                      className={`w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                        activeGalleryIdx === i ? 'border-[#C05D10] scale-95' : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Overview & Quick Quote CTA */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#FAF7F2] p-5 sm:p-6 rounded-2xl border border-stone-200">
              <div className="space-y-3">
                <h1 className="text-xl sm:text-2xl font-black font-outfit text-stone-900 leading-tight">
                  {pkg.title}
                </h1>
                
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {pkg.subtitle}
                </p>

                {/* Rating & Reviews */}
                <div className="flex items-center gap-2 text-xs text-stone-700">
                  <div className="flex text-amber-400">
                    {'★★★★★'}
                  </div>
                  <span className="font-bold">{pkg.rating}</span>
                  <span className="text-stone-500">({pkg.reviewCount} verified travelers)</span>
                </div>

                {/* Wildlife Targets */}
                <div className="pt-2">
                  <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block mb-1">Key Wildlife Sightings:</span>
                  <div className="flex flex-wrap gap-1">
                    {pkg.wildlifeFocus.map((w, i) => (
                      <span key={i} className="text-xs bg-white text-stone-800 border border-stone-200 px-2 py-0.5 rounded font-medium">
                        {w}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Best Season */}
                <div className="text-xs text-stone-600">
                  <span className="font-bold text-stone-800">Best Season:</span> {pkg.bestMonths}
                </div>
              </div>

              {/* Price & Primary CTA */}
              <div className="mt-6 pt-4 border-t border-stone-200 space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-stone-500 font-medium">Package Price</span>
                    <div className="text-3xl font-black text-stone-900 font-outfit">
                      {CURRENCIES[currentCurrency].format(pkg.priceUSD)}
                      <span className="text-xs font-normal text-stone-500 ml-1">/ person</span>
                    </div>
                  </div>
                  <span className="text-xs text-emerald-700 font-bold bg-emerald-100 px-2.5 py-1 rounded-full">
                    Park Fees Included
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    id="modal-request-quote-btn"
                    onClick={() => {
                      onClose();
                      onOpenBooking(pkg.title);
                    }}
                    className="w-full py-3 bg-[#C05D10] hover:bg-[#A84F0C] text-white font-bold rounded-xl text-xs sm:text-sm text-center shadow transition-all flex items-center justify-center gap-1.5"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book / Request Quote</span>
                  </button>

                  <a
                    href={`https://wa.me/254722774952?text=Hello%20CBSI%20Safaris,%20I'd%20like%20to%20inquire%20about%20booking%20the%20${encodeURIComponent(pkg.title)}%20package.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs sm:text-sm text-center shadow transition-all flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation for Detailed Content */}
          <div className="border-b border-stone-200 flex items-center space-x-2 pt-2">
            <button
              onClick={() => setActiveTab('itinerary')}
              className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'itinerary'
                  ? 'border-[#C05D10] text-[#C05D10]'
                  : 'border-transparent text-stone-500 hover:text-stone-800'
              }`}
            >
              Day-by-Day Itinerary ({pkg.dailyItinerary.length} Days)
            </button>
            <button
              onClick={() => setActiveTab('included')}
              className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'included'
                  ? 'border-[#C05D10] text-[#C05D10]'
                  : 'border-transparent text-stone-500 hover:text-stone-800'
              }`}
            >
              What's Included & Excluded
            </button>
          </div>

          {/* Tab 1: Day-by-Day Itinerary Timeline */}
          {activeTab === 'itinerary' && (
            <div className="space-y-4 pt-2">
              {pkg.dailyItinerary.map((dayPlan) => (
                <div 
                  key={dayPlan.day} 
                  className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm hover:border-amber-300 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-stone-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#C05D10] text-white font-black text-sm flex items-center justify-center shrink-0">
                        {dayPlan.day}
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-stone-900">{dayPlan.title}</h4>
                        <div className="flex items-center gap-1.5 text-xs text-stone-500">
                          <MapPin className="w-3.5 h-3.5 text-[#C05D10]" />
                          <span>{dayPlan.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {dayPlan.description}
                  </p>

                  {/* Day Metadata (Meals, Accommodation, Activities) */}
                  <div className="mt-4 pt-3 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-stone-50 p-3 rounded-xl">
                    <div className="flex items-center gap-2 text-stone-700">
                      <BedDouble className="w-4 h-4 text-[#C05D10] shrink-0" />
                      <span className="font-medium line-clamp-1">{dayPlan.accommodation}</span>
                    </div>
                    <div className="flex items-center gap-2 text-stone-700">
                      <Utensils className="w-4 h-4 text-[#C05D10] shrink-0" />
                      <span className="font-medium">{dayPlan.meals}</span>
                    </div>
                    <div className="flex items-center gap-2 text-stone-700">
                      <Camera className="w-4 h-4 text-[#C05D10] shrink-0" />
                      <span className="font-medium line-clamp-1">{dayPlan.activities.join(', ')}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: Included / Excluded checklist */}
          {activeTab === 'included' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {/* Inclusions */}
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5">
                <h4 className="text-sm font-bold text-emerald-950 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Inclusions (Everything Handled)</span>
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm text-emerald-950">
                  {pkg.included.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exclusions */}
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5">
                <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-stone-400" />
                  <span>Exclusions (Not Included)</span>
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm text-stone-600">
                  {pkg.excluded.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-stone-400 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Trust Guarantee Box */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-200/80 text-amber-900 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#C05D10]" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-stone-900">100% Guaranteed Departures & Private Vehicles</div>
                <div className="text-[11px] text-stone-600">No forced mix-and-match with strangers. You get your own private custom 4x4 Land Cruiser.</div>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenBooking(pkg.title);
              }}
              className="px-5 py-2.5 bg-[#C05D10] text-white text-xs font-bold rounded-xl hover:bg-[#A84F0C] shrink-0"
            >
              Book This Safari Now
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
