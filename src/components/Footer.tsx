import React, { useState } from 'react';
import { 
  Compass, 
  Phone, 
  MessageCircle, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Heart, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { CBSI_CONTACT } from '../data/safariData';

interface FooterProps {
  onOpenQuoteModal: () => void;
  onSelectDestination: (destId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenQuoteModal,
  onSelectDestination
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="bg-stone-950 text-stone-300 font-body relative overflow-hidden pt-16 pb-12 border-t border-stone-800">
      
      {/* Top Banner Call-to-Action */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-gradient-to-r from-[#C05D10] to-[#E38B29] rounded-3xl p-8 sm:p-12 text-white shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left max-w-xl">
            <span className="text-xs font-black uppercase tracking-widest bg-black/20 px-3 py-1 rounded-full">
              Start Your African Journey
            </span>
            <h3 className="text-2xl sm:text-4xl font-black font-outfit">
              Let's craft your bespoke East Africa wildlife safari.
            </h3>
            <p className="text-sm text-stone-100/90 font-normal">
              Talk directly with our safari specialists in Nairobi on WhatsApp for instant guidance and personalized quotes.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <button
              onClick={onOpenQuoteModal}
              className="w-full sm:w-auto px-8 py-4 bg-stone-950 hover:bg-black text-white font-bold text-sm rounded-full shadow-xl transition-all"
            >
              Request Free Custom Quote
            </button>
            <a
              href="https://wa.me/254722774952?text=Hello%20CBSI%20Safaris,%20I'm%20planning%20a%20safari%20trip."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-4 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm rounded-full shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp +254 722 774952</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
        
        {/* Col 1: Brand & Contact (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#C05D10] flex items-center justify-center text-white shadow-lg">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black font-cinzel text-white">CBSI</span>
              <span className="text-2xl font-black font-cinzel text-[#C05D10] ml-1">SAFARIS</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
            Premier East African safari tour operator specializing in private & small-group wildlife expeditions across Kenya, Tanzania, and Zanzibar.
          </p>

          <div className="space-y-2 text-xs text-stone-300 pt-2">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#D88B46] shrink-0" />
              <span>{CBSI_CONTACT.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D88B46] shrink-0" />
              <a href="tel:+254722774952" className="hover:text-amber-400 transition-colors">
                {CBSI_CONTACT.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <a href="https://wa.me/254722774952" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 font-semibold transition-colors">
                WhatsApp: +254 722 774952
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#D88B46] shrink-0" />
              <a href={`mailto:${CBSI_CONTACT.email}`} className="hover:text-amber-400 transition-colors">
                {CBSI_CONTACT.email}
              </a>
            </div>
          </div>
        </div>

        {/* Col 2: Top Destinations (3 cols) */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider font-outfit">
            Popular Destinations
          </h4>
          <ul className="space-y-2 text-xs text-stone-400">
            {[
              { id: 'masai-mara', name: 'Masai Mara Game Reserve' },
              { id: 'serengeti', name: 'Serengeti National Park' },
              { id: 'ngorongoro', name: 'Ngorongoro Crater' },
              { id: 'amboseli', name: 'Amboseli (Kilimanjaro)' },
              { id: 'lake-naivasha-hellsgate', name: 'Lake Naivasha & Hell’s Gate' },
              { id: 'zanzibar', name: 'Zanzibar Island Sands' },
            ].map((d) => (
              <li key={d.id}>
                <a
                  href="#destinations-section"
                  onClick={() => onSelectDestination(d.id)}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-[#C05D10]" />
                  <span>{d.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Safari Styles & Experiences (2 cols) */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider font-outfit">
            Safari Styles
          </h4>
          <ul className="space-y-2 text-xs text-stone-400">
            <li><a href="#safaris-section" className="hover:text-amber-400 transition-colors">The Great Migration</a></li>
            <li><a href="#safaris-section" className="hover:text-amber-400 transition-colors">Fly-In Bush Safaris</a></li>
            <li><a href="#safaris-section" className="hover:text-amber-400 transition-colors">4x4 Private Land Cruisers</a></li>
            <li><a href="#safaris-section" className="hover:text-amber-400 transition-colors">Honeymoon & Romantic</a></li>
            <li><a href="#safaris-section" className="hover:text-amber-400 transition-colors">Family Safari Holidays</a></li>
            <li><a href="#custom-builder-section" className="hover:text-amber-400 transition-colors">Custom Bespoke Trips</a></li>
          </ul>
        </div>

        {/* Col 4: Great Migration Tracker & Newsletter (3 cols) */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider font-outfit">
            Migration & Bush Updates
          </h4>
          <p className="text-xs text-stone-400">
            Subscribe for seasonal wildebeest river crossing reports, lodge offers, and flight deals.
          </p>

          {subscribed ? (
            <div className="bg-emerald-950/80 border border-emerald-700 text-emerald-300 p-3 rounded-xl text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Thank you! You're subscribed to our bush bulletins.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email..."
                className="w-full bg-stone-900 border border-stone-700 text-stone-200 text-xs rounded-xl px-3.5 py-2.5 outline-none focus:border-[#C05D10]"
              />
              <button
                type="submit"
                className="w-full bg-[#C05D10] hover:bg-[#A84F0C] text-white text-xs font-bold py-2.5 rounded-xl transition-all"
              >
                Get Migration Forecasts
              </button>
            </form>
          )}

          <div className="pt-2 text-[11px] text-stone-500">
            {CBSI_CONTACT.license}
          </div>
        </div>

      </div>

      {/* Bottom Subfooter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
        <div>
          © {new Date().getFullYear()} CBSI Safaris International. All Rights Reserved.
        </div>

        <div className="flex items-center space-x-4">
          <span>Terms & Booking Conditions</span>
          <span>•</span>
          <span>Privacy Policy</span>
          <span>•</span>
          <span className="text-amber-400/80">Made with authentic East African hospitality</span>
        </div>
      </div>

    </footer>
  );
};
