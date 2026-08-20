import React from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Camera, 
  Zap, 
  Radio, 
  Award, 
  HeartHandshake, 
  Compass,
  ArrowRight,
  Plane
} from 'lucide-react';

interface SafariExperienceProps {
  onOpenQuoteModal: () => void;
}

export const SafariExperience: React.FC<SafariExperienceProps> = ({
  onOpenQuoteModal
}) => {
  return (
    <section id="fleet-section" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C05D10] bg-orange-100 px-3.5 py-1.5 rounded-full mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>The CBSI Difference</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-outfit text-stone-900 tracking-tight">
            Engineered for the Wild: Our 4x4 Fleet & Guides
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600">
            A great safari is defined by two crucial elements: a reliable, purpose-built vehicle with 360° visibility, and an experienced local guide who reads the savannah like an open book.
          </p>
        </div>

        {/* 4x4 Land Cruiser Breakdown Showcase */}
        <div className="bg-[#FAF7F2] rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-xl mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left 6 Cols: Vehicle Specs */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#C05D10] bg-amber-100 px-2.5 py-1 rounded-md">
                  Signature Ground Fleet
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-outfit text-stone-900 mt-2">
                  Custom-Built 4x4 Safari Land Cruisers
                </h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  Every CBSI safari vehicle is custom-engineered in Nairobi for extreme terrain durability, maximum comfort over rough savannah tracks, and unhindered wildlife photography.
                </p>
              </div>

              {/* Feature Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm space-y-1.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 text-[#C05D10] flex items-center justify-center">
                    <Camera className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">Pop-Up Photo Roof</h4>
                  <p className="text-xs text-stone-600">High-clearance pop-top hatch offering 360° unobstructed photography angles.</p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm space-y-1.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 text-[#C05D10] flex items-center justify-center">
                    <Zap className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">Inverter Power Points</h4>
                  <p className="text-xs text-stone-600">220V/110V power outlets and USB ports to keep DSLR cameras and phones charged on the go.</p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm space-y-1.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 text-[#C05D10] flex items-center justify-center">
                    <Radio className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">VHF Wildlife Radio</h4>
                  <p className="text-xs text-stone-600">Direct ranger & guide network communication to track real-time leopard and lion sightings.</p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm space-y-1.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 text-[#C05D10] flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">Guaranteed Window Seat</h4>
                  <p className="text-xs text-stone-600">Never get stuck in a middle seat. Every traveler has dedicated window access and pop-up viewing.</p>
                </div>
              </div>
            </div>

            {/* Right 6 Cols: High-Res Visual */}
            <div className="lg:col-span-6 relative">
              <div className="h-80 sm:h-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative">
                <img
                  src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80"
                  alt="4x4 Safari Land Cruiser in Mara"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 bg-stone-900/80 backdrop-blur-md p-3.5 rounded-2xl text-white flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-amber-400">All-Terrain Off-Road Setup</div>
                    <div className="text-stone-300 text-[11px]">Heavy-duty Old Man Emu suspension & dual fuel tanks</div>
                  </div>
                  <span className="bg-emerald-600 text-white font-bold px-2.5 py-1 rounded-full text-[10px]">
                    100% Maintained
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* The Master Guides Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-lg space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-[#C05D10] flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold font-outfit text-stone-900">Certified Master Naturalists</h4>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Our driver-guides hold Gold & Silver certifications with the Kenya Professional Safari Guides Association (KPSGA), with an average of 14+ years navigating Masai Mara, Serengeti, and Amboseli.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-lg space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-[#C05D10] flex items-center justify-center">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold font-outfit text-stone-900">Ethical & Eco-Conscious</h4>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              We strictly adhere to ethical wildlife viewing rules: maintaining respectful distances, never crowding cheetah mothers with cubs, and supporting indigenous community conservancies.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-lg space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-[#C05D10] flex items-center justify-center">
              <Plane className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold font-outfit text-stone-900">Fly-In Bush Flight Logistics</h4>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Short on time? We seamlessly coordinate luxury bush flights from Wilson Airport (Nairobi) directly to dirt airstrips in Masai Mara, Serengeti, or Zanzibar within 45 to 90 minutes.
            </p>
          </div>

        </div>

        {/* Quick CTA banner */}
        <div className="mt-16 bg-[#1F2421] rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-outfit">Ready to plan your African safari with local experts?</h3>
            <p className="text-stone-300 text-sm">Direct WhatsApp consultations and customized quotes within 2 hours.</p>
          </div>
          <button
            onClick={onOpenQuoteModal}
            className="px-8 py-3.5 bg-[#C05D10] hover:bg-[#A94F0C] text-white font-bold text-sm rounded-full shadow-lg transition-all shrink-0"
          >
            Start Your Safari Planning
          </button>
        </div>

      </div>
    </section>
  );
};
