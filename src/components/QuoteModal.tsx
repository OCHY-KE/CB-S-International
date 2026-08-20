import React, { useState, useEffect } from 'react';
import { 
  X, 
  Send, 
  MessageCircle, 
  Calendar, 
  Users, 
  MapPin, 
  CheckCircle2, 
  Sparkles,
  Phone,
  Mail,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CBSI_CONTACT } from '../data/safariData';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPackageTitle?: string;
  initialDestination?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  initialPackageTitle,
  initialDestination
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [travelers, setTravelers] = useState('2 Adults');
  const [dates, setDates] = useState('');
  const [packageInterest, setPackageInterest] = useState('');
  const [notes, setNotes] = useState('');
  const [contactPref, setContactPref] = useState<'WhatsApp' | 'Email'>('WhatsApp');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialPackageTitle) {
      setPackageInterest(initialPackageTitle);
    } else if (initialDestination) {
      setPackageInterest(`Custom Safari to ${initialDestination}`);
    }
  }, [initialPackageTitle, initialDestination, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || (!email && !phone)) {
      alert('Please provide your name and either an email or phone number.');
      return;
    }

    setSubmitted(true);
    confetti({
      particleCount: 90,
      spread: 60,
      origin: { y: 0.6 }
    });

    if (contactPref === 'WhatsApp') {
      const msg = `Hello CBSI Safaris! I would like to request a quote:
- Name: ${name}
- Interested in: ${packageInterest || 'East Africa Safari'}
- Travelers: ${travelers}
- Travel Dates: ${dates || 'Flexible'}
- Notes: ${notes || 'None'}
Please get back to me with availability.`;

      window.open(`https://wa.me/254722774952?text=${encodeURIComponent(msg)}`, '_blank');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-xl overflow-hidden text-stone-800 my-auto">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-stone-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#C05D10] flex items-center justify-center text-white">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold font-outfit">Request a Custom Safari Quote</h3>
              <div className="text-xs text-stone-300">CBSI Safaris • Direct Nairobi Dispatch</div>
            </div>
          </div>
          <button
            id="close-quote-modal-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold font-outfit text-stone-900">Thank You, {name}!</h4>
              <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                Your safari request has been routed directly to our Nairobi booking office. A senior safari naturalist will contact you shortly with full availability and personalized itinerary details.
              </p>
              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#C05D10] text-white text-xs font-bold rounded-xl"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Trip focus input */}
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">Safari Itinerary / Interest</label>
                <input
                  type="text"
                  value={packageInterest}
                  onChange={(e) => setPackageInterest(e.target.value)}
                  placeholder="e.g. 3-Day Masai Mara or 7-Day Kenya & Tanzania"
                  className="w-full bg-stone-50 border border-stone-300 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-[#C05D10] focus:ring-1 focus:ring-[#C05D10]"
                />
              </div>

              {/* Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full bg-stone-50 border border-stone-300 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-[#C05D10] focus:ring-1 focus:ring-[#C05D10]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. john@example.com"
                    className="w-full bg-stone-50 border border-stone-300 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-[#C05D10] focus:ring-1 focus:ring-[#C05D10]"
                  />
                </div>
              </div>

              {/* Phone & Travelers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">WhatsApp / Phone *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 555 123 4567"
                    className="w-full bg-stone-50 border border-stone-300 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-[#C05D10] focus:ring-1 focus:ring-[#C05D10]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Travelers</label>
                  <input
                    type="text"
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    placeholder="e.g. 2 Adults, 1 Child"
                    className="w-full bg-stone-50 border border-stone-300 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-[#C05D10] focus:ring-1 focus:ring-[#C05D10]"
                  />
                </div>
              </div>

              {/* Travel Dates */}
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">Approximate Travel Dates / Season</label>
                <input
                  type="text"
                  value={dates}
                  onChange={(e) => setDates(e.target.value)}
                  placeholder="e.g. July 2026 or Early August"
                  className="w-full bg-stone-50 border border-stone-300 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-[#C05D10] focus:ring-1 focus:ring-[#C05D10]"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">Special Requests / Requirements</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Hot air balloon preference, dietary requirements, photography emphasis..."
                  className="w-full bg-stone-50 border border-stone-300 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-[#C05D10] focus:ring-1 focus:ring-[#C05D10]"
                />
              </div>

              {/* Contact preference */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-semibold text-stone-600">Preferred reply channel:</span>
                <div className="flex gap-2">
                  {(['WhatsApp', 'Email'] as const).map(ch => (
                    <button
                      type="button"
                      key={ch}
                      onClick={() => setContactPref(ch)}
                      className={`text-xs font-bold px-3 py-1 rounded-lg border transition-colors ${
                        contactPref === ch
                          ? 'bg-[#C05D10] text-white border-[#C05D10]'
                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  id="modal-submit-quote-btn"
                  className="w-full py-3 bg-[#C05D10] hover:bg-[#A84F0C] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Safari Quote Request</span>
                </button>

                <a
                  href="https://wa.me/254722774952?text=Hello%20CBSI%20Safaris,%20I%20would%20like%20to%20inquire%20about%20a%20safari."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat Immediately with Safari Consultant</span>
                </a>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
