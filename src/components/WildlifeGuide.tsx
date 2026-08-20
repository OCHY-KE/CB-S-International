import React, { useState } from 'react';
import { Sparkles, MapPin, Eye, Info, CheckCircle } from 'lucide-react';
import { WildlifeProfile } from '../types';

interface WildlifeGuideProps {
  wildlife: WildlifeProfile[];
  onOpenQuoteModal: (wildlifeFocus?: string) => void;
}

export const WildlifeGuide: React.FC<WildlifeGuideProps> = ({
  wildlife,
  onOpenQuoteModal
}) => {
  const [selectedAnimal, setSelectedAnimal] = useState<WildlifeProfile>(wildlife[0]);

  return (
    <section id="wildlife-guide-section" className="py-20 bg-[#FAF7F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C05D10] bg-orange-100 px-3.5 py-1.5 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Field Naturalist Spotter</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-outfit text-stone-900 tracking-tight">
            The Big Five & Safari Wildlife Guide
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600">
            Learn about East Africa’s most celebrated wildlife species, their Swahili names, and where our master guides encounter them in the wild.
          </p>
        </div>

        {/* Wildlife Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left 4 Cols: Animal List Buttons */}
          <div className="lg:col-span-4 space-y-2.5">
            {wildlife.map((animal) => {
              const isSelected = selectedAnimal.id === animal.id;
              return (
                <button
                  key={animal.id}
                  id={`wildlife-item-${animal.id}`}
                  onClick={() => setSelectedAnimal(animal)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-white border-[#C05D10] shadow-md translate-x-1.5'
                      : 'bg-white/70 border-stone-200 hover:bg-white hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={animal.image}
                      alt={animal.name}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div>
                      <div className="text-sm font-bold text-stone-900">{animal.name}</div>
                      <div className="text-xs text-[#C05D10] font-semibold italic">"{animal.swahiliName}" in Swahili</div>
                    </div>
                  </div>

                  <span className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full font-bold">
                    {animal.category}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right 8 Cols: Detailed Animal Feature */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xl space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-6 h-64 sm:h-72 rounded-2xl overflow-hidden shadow-md">
                <img
                  src={selectedAnimal.image}
                  alt={selectedAnimal.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="sm:col-span-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C05D10]">
                    {selectedAnimal.category}
                  </span>
                  <span className="text-xs font-semibold text-stone-500 italic">
                    {selectedAnimal.scientificName}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold font-outfit text-stone-900">
                  {selectedAnimal.name}
                </h3>
                
                <div className="text-sm font-bold text-amber-700 bg-amber-50 p-2.5 rounded-xl border border-amber-200">
                  Swahili Name: <span className="text-stone-900 font-extrabold">{selectedAnimal.swahiliName}</span>
                </div>

                <div className="text-xs text-stone-700 space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold">
                    <Eye className="w-3.5 h-3.5 text-[#C05D10]" />
                    <span>Sighting Likelihood on Safari:</span>
                    <span className="text-emerald-700 font-extrabold">{selectedAnimal.sightingLikelihood}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">Top Parks to Spot Them:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedAnimal.bestParks.map((p, i) => (
                      <span key={i} className="text-xs bg-stone-100 text-stone-800 px-2.5 py-1 rounded-md font-medium">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Description & Fun Fact */}
            <div className="pt-4 border-t border-stone-100 space-y-4">
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                {selectedAnimal.description}
              </p>

              <div className="bg-amber-50/70 border border-amber-200 p-4 rounded-2xl flex items-start gap-3">
                <Info className="w-5 h-5 text-[#C05D10] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-stone-900 uppercase tracking-wider">Naturalist Field Fact:</div>
                  <div className="text-xs sm:text-sm text-stone-700 mt-0.5">{selectedAnimal.funFact}</div>
                </div>
              </div>
            </div>

            {/* Button */}
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => onOpenQuoteModal(`Safari focusing on ${selectedAnimal.name}`)}
                className="px-5 py-2.5 bg-[#C05D10] text-white text-xs font-bold rounded-xl hover:bg-[#A94F0C] transition-colors"
              >
                Plan a Safari to see {selectedAnimal.name}
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
