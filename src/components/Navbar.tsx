import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronDown, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  Search,
  Globe
} from 'lucide-react';
import { CurrencyCode, SafariPackage, Destination } from '../types';
import { CBSI_CONTACT, CURRENCIES } from '../data/safariData';

interface NavbarProps {
  currentCurrency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onOpenQuoteModal: (packageName?: string) => void;
  onSelectDestination: (destId: string) => void;
  onSelectPackage: (pkg: SafariPackage) => void;
  packages: SafariPackage[];
  destinations: Destination[];
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentCurrency,
  onCurrencyChange,
  onOpenQuoteModal,
  onSelectDestination,
  onSelectPackage,
  packages,
  destinations,
  onOpenSearch
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileDestOpen, setMobileDestOpen] = useState(false);
  const [mobilePkgOpen, setMobilePkgOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const kenyaDestinations = destinations.filter(d => d.country === 'Kenya');
  const tanzaniaDestinations = destinations.filter(d => d.country === 'Tanzania');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-body">
      {/* Top Utility & Trust Bar */}
      <div className={`bg-[#1D1814] text-stone-300 text-xs py-2 px-4 sm:px-8 border-b border-stone-800 transition-all duration-300 ${isScrolled ? 'hidden md:block py-1.5' : 'block'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4 md:space-x-6 text-[11px] md:text-xs">
            <a 
              href={`https://wa.me/254722774952?text=Hello%20CBSI%20Safaris,%20I%20would%20like%20to%20inquire%20about%20a%20safari.`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-400/20" />
              <span>WhatsApp: +254 722 774952</span>
            </a>
            <span className="hidden sm:inline text-stone-600">|</span>
            <div className="hidden sm:flex items-center gap-1.5 text-stone-400">
              <MapPin className="w-3.5 h-3.5 text-[#D88B46]" />
              <span>Nairobi Head Office, Karen</span>
            </div>
            <span className="hidden lg:inline text-stone-600">|</span>
            <div className="hidden lg:flex items-center gap-1.5 text-amber-300 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D88B46]" />
              <span>KATO Bonded & TRA Licensed #418</span>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-[11px] md:text-xs">
            {/* Currency Switcher */}
            <div className="flex items-center gap-1 bg-stone-900/90 rounded-full px-2 py-0.5 border border-stone-700">
              <Globe className="w-3 h-3 text-stone-400" />
              {(Object.keys(CURRENCIES) as CurrencyCode[]).map((cur) => (
                <button
                  key={cur}
                  id={`currency-btn-${cur}`}
                  onClick={() => onCurrencyChange(cur)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all ${
                    currentCurrency === cur
                      ? 'bg-[#C05D10] text-white'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {cur}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-1 text-stone-300">
              <span className="text-amber-400">★★★★★</span>
              <span className="text-stone-400 font-semibold">4.9/5 (480+ Reviews)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav 
        aria-label="Main Navigation"
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'glass-nav-scrolled py-3 border-b border-stone-200/80 shadow-md' 
            : 'bg-gradient-to-b from-stone-950/85 via-stone-950/65 to-transparent text-white py-4.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo */}
          <a 
            href="#home" 
            id="brand-logo-link"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C05D10] to-[#E38B29] flex items-center justify-center shadow-lg shadow-amber-900/30 group-hover:scale-105 transition-transform duration-200">
              <Compass className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline tracking-tight">
                <span className={`text-xl sm:text-2xl font-black font-cinzel transition-colors ${
                  isScrolled ? 'text-stone-900' : 'text-white'
                }`}>
                  CBSI
                </span>
                <span className="text-xl sm:text-2xl font-black font-cinzel text-[#C05D10] ml-1">
                  SAFARIS
                </span>
              </div>
              <span className={`text-[9px] uppercase tracking-[0.2em] font-semibold -mt-1 ${
                isScrolled ? 'text-stone-500' : 'text-stone-300'
              }`}>
                East Africa Expeditions
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            <a 
              href="#home" 
              id="nav-link-home"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isScrolled 
                  ? 'text-stone-800 hover:text-[#C05D10] hover:bg-stone-100/70' 
                  : 'text-stone-100 hover:text-amber-300 hover:bg-white/10'
              }`}
            >
              Home
            </a>

            {/* Destinations Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('destinations')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button 
                id="nav-destinations-trigger"
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isScrolled 
                    ? 'text-stone-800 hover:text-[#C05D10] hover:bg-stone-100/70' 
                    : 'text-stone-100 hover:text-amber-300 hover:bg-white/10'
                }`}
              >
                <span>Destinations</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'destinations' ? 'rotate-180 text-[#C05D10]' : ''}`} />
              </button>

              {/* Destinations Mega Menu */}
              {activeDropdown === 'destinations' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[580px] bg-white rounded-2xl shadow-2xl border border-stone-100 p-5 z-50 animate-in fade-in zoom-in-95 duration-150 text-stone-800">
                  <div className="grid grid-cols-2 gap-6">
                    {/* Kenya Column */}
                    <div>
                      <div className="flex items-center gap-2 pb-2 mb-2 border-b border-stone-100">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#C05D10]">Kenya Safaris</span>
                        <span className="text-[10px] bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-semibold">Home Base</span>
                      </div>
                      <div className="space-y-1">
                        {kenyaDestinations.map(dest => (
                          <button
                            key={dest.id}
                            id={`megamenu-dest-${dest.id}`}
                            onClick={() => {
                              onSelectDestination(dest.id);
                              setActiveDropdown(null);
                              const el = document.getElementById('destinations-section');
                              if (el) el.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="w-full text-left p-2 rounded-lg hover:bg-amber-50/70 transition-colors group flex items-start gap-2.5"
                          >
                            <img 
                              src={dest.heroImage} 
                              alt={dest.name} 
                              className="w-10 h-10 rounded-md object-cover flex-shrink-0 mt-0.5"
                            />
                            <div>
                              <div className="text-xs font-bold text-stone-900 group-hover:text-[#C05D10] transition-colors">{dest.name}</div>
                              <div className="text-[11px] text-stone-500 line-clamp-1">{dest.tagline}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Tanzania Column */}
                    <div>
                      <div className="flex items-center gap-2 pb-2 mb-2 border-b border-stone-100">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#C05D10]">Tanzania & Beach</span>
                        <span className="text-[10px] bg-blue-100 text-blue-900 px-1.5 py-0.5 rounded font-semibold">Iconic</span>
                      </div>
                      <div className="space-y-1">
                        {tanzaniaDestinations.map(dest => (
                          <button
                            key={dest.id}
                            id={`megamenu-dest-${dest.id}`}
                            onClick={() => {
                              onSelectDestination(dest.id);
                              setActiveDropdown(null);
                              const el = document.getElementById('destinations-section');
                              if (el) el.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="w-full text-left p-2 rounded-lg hover:bg-amber-50/70 transition-colors group flex items-start gap-2.5"
                          >
                            <img 
                              src={dest.heroImage} 
                              alt={dest.name} 
                              className="w-10 h-10 rounded-md object-cover flex-shrink-0 mt-0.5"
                            />
                            <div>
                              <div className="text-xs font-bold text-stone-900 group-hover:text-[#C05D10] transition-colors">{dest.name}</div>
                              <div className="text-[11px] text-stone-500 line-clamp-1">{dest.tagline}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between bg-stone-50 -mx-5 -mb-5 p-4 rounded-b-2xl">
                    <span className="text-xs text-stone-600">Looking for a custom cross-border loop?</span>
                    <button
                      id="megamenu-custom-builder-btn"
                      onClick={() => {
                        setActiveDropdown(null);
                        const el = document.getElementById('custom-builder-section');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-xs font-bold text-[#C05D10] hover:text-[#9F4806] flex items-center gap-1"
                    >
                      Build Custom Itinerary <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Safari Packages Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('packages')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button 
                id="nav-packages-trigger"
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isScrolled 
                    ? 'text-stone-800 hover:text-[#C05D10] hover:bg-stone-100/70' 
                    : 'text-stone-100 hover:text-amber-300 hover:bg-white/10'
                }`}
              >
                <span>Safari Packages</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'packages' ? 'rotate-180 text-[#C05D10]' : ''}`} />
              </button>

              {activeDropdown === 'packages' && (
                <div className="absolute top-full left-0 mt-1 w-[420px] bg-white rounded-2xl shadow-2xl border border-stone-100 p-4 z-50 animate-in fade-in zoom-in-95 duration-150 text-stone-800">
                  <div className="space-y-1.5">
                    {packages.slice(0, 4).map(pkg => (
                      <button
                        key={pkg.id}
                        id={`megamenu-pkg-${pkg.id}`}
                        onClick={() => {
                          onSelectPackage(pkg);
                          setActiveDropdown(null);
                        }}
                        className="w-full text-left p-2.5 rounded-xl hover:bg-amber-50/80 transition-colors flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-3">
                          <img 
                            src={pkg.image} 
                            alt={pkg.title} 
                            className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                          />
                          <div>
                            <div className="text-xs font-bold text-stone-900 group-hover:text-[#C05D10] transition-colors line-clamp-1">
                              {pkg.title}
                            </div>
                            <div className="flex items-center gap-2 text-[11px] text-stone-500 mt-0.5">
                              <span className="bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">{pkg.durationDays} Days</span>
                              <span>•</span>
                              <span className="text-[#C05D10] font-bold">From {CURRENCIES[currentCurrency].format(pkg.priceUSD)}</span>
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-stone-300 group-hover:text-[#C05D10] transition-colors" />
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-stone-100 text-center">
                    <a
                      href="#safaris-section"
                      onClick={() => setActiveDropdown(null)}
                      className="text-xs font-bold text-[#C05D10] hover:underline"
                    >
                      View All {packages.length} Handcrafted Safaris →
                    </a>
                  </div>
                </div>
              )}
            </div>

            <a 
              href="#custom-builder-section" 
              id="nav-link-builder"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                isScrolled 
                  ? 'text-stone-800 hover:text-[#C05D10] hover:bg-stone-100/70' 
                  : 'text-stone-100 hover:text-amber-300 hover:bg-white/10'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Tailor-Made Trip</span>
            </a>

            <a 
              href="#fleet-section" 
              id="nav-link-fleet"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isScrolled 
                  ? 'text-stone-800 hover:text-[#C05D10] hover:bg-stone-100/70' 
                  : 'text-stone-100 hover:text-amber-300 hover:bg-white/10'
              }`}
            >
              4x4 Fleet & Guides
            </a>

            <a 
              href="#wildlife-guide-section" 
              id="nav-link-wildlife"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isScrolled 
                  ? 'text-stone-800 hover:text-[#C05D10] hover:bg-stone-100/70' 
                  : 'text-stone-100 hover:text-amber-300 hover:bg-white/10'
              }`}
            >
              Wildlife Guide
            </a>

            <a 
              href="#about-section" 
              id="nav-link-about"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isScrolled 
                  ? 'text-stone-800 hover:text-[#C05D10] hover:bg-stone-100/70' 
                  : 'text-stone-100 hover:text-amber-300 hover:bg-white/10'
              }`}
            >
              About CBSI
            </a>
          </div>

          {/* Right CTAs */}
          <div className="flex items-center space-x-2.5 sm:space-x-3">
            {/* Quick Search Button */}
            <button
              id="nav-quick-search-btn"
              onClick={onOpenSearch}
              aria-label="Search safaris and destinations"
              className={`p-2 rounded-full transition-all ${
                isScrolled 
                  ? 'text-stone-700 hover:text-[#C05D10] hover:bg-stone-100' 
                  : 'text-stone-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Direct WhatsApp Callout Button */}
            <a
              href="https://wa.me/254722774952?text=Hi%20CBSI%20Safaris,%20I'd%20like%20to%20get%20information%20on%20an%20East%20Africa%20Safari."
              target="_blank"
              rel="noopener noreferrer"
              id="nav-whatsapp-cta-btn"
              className="hidden sm:inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-3.5 py-2 rounded-full shadow-sm transition-transform active:scale-95"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Chat on WhatsApp</span>
            </a>

            {/* Main Book Now / Request Quote CTA */}
            <button
              id="nav-quote-btn"
              onClick={() => onOpenQuoteModal()}
              className="inline-flex items-center gap-1.5 bg-[#C05D10] hover:bg-[#A94F0C] text-white text-xs sm:text-sm font-bold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full shadow-md shadow-orange-950/20 hover:shadow-lg transition-all active:scale-95"
            >
              <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Request Quote</span>
            </button>

            {/* Mobile Hamburger Toggle Button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Mobile Navigation Drawer"
              className={`lg:hidden p-2 rounded-xl transition-colors ${
                isScrolled 
                  ? 'text-stone-900 hover:bg-stone-100' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay Backdrop */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm z-50 transition-opacity lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Slide-Out Drawer */}
      <div 
        className={`fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-[#FAF7F2] z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-stone-200/80 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#C05D10] flex items-center justify-center text-white">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <span className="text-base font-cinzel font-black text-stone-900">CBSI</span>
              <span className="text-base font-cinzel font-black text-[#C05D10] ml-1">SAFARIS</span>
            </div>
          </div>
          <button
            id="mobile-drawer-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            className="p-1.5 rounded-lg text-stone-600 hover:bg-stone-100"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 text-stone-800">
          
          {/* Quick Direct WhatsApp Card */}
          <a
            href="https://wa.me/254722774952?text=Hello%20CBSI%20Safaris,%20I%20am%20browsing%20your%20safari%20packages%20and%20would%20like%20a%20quote."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                <MessageCircle className="w-5 h-5 fill-white/20" />
              </div>
              <div>
                <div className="text-xs font-bold">Direct Safari Consultant</div>
                <div className="text-[11px] text-emerald-700">+254 722 774952</div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Currency Switcher in Mobile Drawer */}
          <div className="bg-white p-3 rounded-xl border border-stone-200">
            <div className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-2">Display Currency</div>
            <div className="grid grid-cols-4 gap-1.5">
              {(Object.keys(CURRENCIES) as CurrencyCode[]).map((cur) => (
                <button
                  key={cur}
                  id={`mobile-currency-${cur}`}
                  onClick={() => onCurrencyChange(cur)}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    currentCurrency === cur
                      ? 'bg-[#C05D10] text-white shadow'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {cur}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Accordion Links */}
          <div className="space-y-1">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg font-semibold text-stone-900 hover:bg-amber-50 hover:text-[#C05D10]"
            >
              Home
            </a>

            {/* Destinations Accordion */}
            <div>
              <button
                onClick={() => setMobileDestOpen(!mobileDestOpen)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg font-semibold text-stone-900 hover:bg-amber-50"
              >
                <span>Destinations</span>
                <ChevronDown className={`w-4 h-4 text-stone-500 transition-transform ${mobileDestOpen ? 'rotate-180 text-[#C05D10]' : ''}`} />
              </button>

              {mobileDestOpen && (
                <div className="pl-4 pr-2 py-1 space-y-1 bg-white rounded-lg my-1 border border-stone-100">
                  {destinations.map(d => (
                    <button
                      key={d.id}
                      onClick={() => {
                        onSelectDestination(d.id);
                        setMobileMenuOpen(false);
                        const el = document.getElementById('destinations-section');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full text-left py-2 px-2 rounded text-xs font-medium text-stone-700 hover:text-[#C05D10] hover:bg-amber-50 flex items-center justify-between"
                    >
                      <span>{d.name}</span>
                      <span className="text-[10px] text-stone-400">{d.country}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Packages Accordion */}
            <div>
              <button
                onClick={() => setMobilePkgOpen(!mobilePkgOpen)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg font-semibold text-stone-900 hover:bg-amber-50"
              >
                <span>Safari Packages</span>
                <ChevronDown className={`w-4 h-4 text-stone-500 transition-transform ${mobilePkgOpen ? 'rotate-180 text-[#C05D10]' : ''}`} />
              </button>

              {mobilePkgOpen && (
                <div className="pl-4 pr-2 py-1 space-y-1 bg-white rounded-lg my-1 border border-stone-100">
                  {packages.map(p => (
                    <button
                      key={p.id}
                      onClick={() => {
                        onSelectPackage(p);
                        setMobileMenuOpen(false);
                      }}
                      className="w-full text-left py-2 px-2 rounded text-xs font-medium text-stone-700 hover:text-[#C05D10] hover:bg-amber-50 flex items-center justify-between"
                    >
                      <span className="line-clamp-1">{p.title}</span>
                      <span className="text-[10px] text-[#C05D10] font-bold ml-2 shrink-0">{p.durationDays}D</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#custom-builder-section"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg font-semibold text-stone-900 hover:bg-amber-50 hover:text-[#C05D10]"
            >
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#C05D10]" />
                Tailor-Made Trip Builder
              </span>
              <span className="text-[10px] bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-bold">Custom</span>
            </a>

            <a
              href="#fleet-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg font-semibold text-stone-900 hover:bg-amber-50 hover:text-[#C05D10]"
            >
              4x4 Fleet & Guides
            </a>

            <a
              href="#wildlife-guide-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg font-semibold text-stone-900 hover:bg-amber-50 hover:text-[#C05D10]"
            >
              Big Five Wildlife Guide
            </a>

            <a
              href="#about-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg font-semibold text-stone-900 hover:bg-amber-50 hover:text-[#C05D10]"
            >
              About CBSI Safaris
            </a>

            <a
              href="#reviews-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg font-semibold text-stone-900 hover:bg-amber-50 hover:text-[#C05D10]"
            >
              Guest Reviews & Trust
            </a>
          </div>
        </div>

        {/* Drawer Bottom CTA Action */}
        <div className="p-4 bg-white border-t border-stone-200 space-y-2">
          <button
            id="mobile-drawer-quote-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuoteModal();
            }}
            className="w-full py-3 bg-[#C05D10] hover:bg-[#A94F0C] text-white font-bold rounded-xl text-center shadow-lg transition-colors flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Request a Custom Quote</span>
          </button>
          
          <a
            href="tel:+254722774952"
            className="w-full py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold rounded-xl text-center text-xs flex items-center justify-center gap-2"
          >
            <Phone className="w-3.5 h-3.5 text-stone-600" />
            <span>Call +254 722 774952</span>
          </a>
        </div>
      </div>
    </header>
  );
};
