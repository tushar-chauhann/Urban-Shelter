import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';
import { ArrowLeft, Search, ChevronDown, Check, Clock, Hammer, RefreshCw, CheckCircle, Home, Building, Factory, Zap, Shield, Car, Droplets, Dumbbell, Waves, Wind, Flower2, Monitor } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Slider } from './ui/slider';
import { cn } from './ui/utils';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
  goBack: () => void;
}

const READINESS_OPTS = [
  { id: 'ready', label: 'Ready Now', icon: CheckCircle },
  { id: 'ongoing', label: 'Ongoing Work', icon: Hammer },
  { id: 'soon', label: 'Coming Soon', icon: Clock },
  { id: 'resale', label: 'Second Hand', icon: RefreshCw },
];

const CATEGORIES = ['Residential', 'Commercial', 'Industrial'];

const PROPERTY_TYPES = [
  'Apartment', 'Villa', 'Penthouse', 'Farmhouse',
  'Heritage Home', 'Weekend Home', 'Builder Floor', 'Row House',
  'Studio', 'Duplex', 'Plot/Land'
];

const BEDROOM_OPTS = ['1', '2', '3', '4', '5+'];

const VIBES = [
  'Vaastu Compliant', 'Sea View', 'Quiet Area', 'Gated Security',
  'Family Friendly', 'Modern Luxury', 'Green Living', 'Skyline View',
  'Zen Garden', 'Smart Home'
];

const FEATURES_ESSENTIAL = [
  '24/7 Security', 'Power Backup', '24h Water Supply', 'Covered Parking'
];

const FEATURES_LIFESTYLE = [
  'Premium Gym', 'Swimming Pool', 'Private Balcony', 'Clubhouse Access'
];

export default function Filters({ state, navigate, goBack }: ScreenProps) {
  // State
  const [readiness, setReadiness] = useState<string | null>(null);
  const [category, setCategory] = useState('Residential');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [bedrooms, setBedrooms] = useState<string | null>(null);
  
  // Price
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [minInput, setMinInput] = useState('');
  const [maxInput, setMaxInput] = useState('');

  // Vibe & Features
  const [selectedVibes, setSelectedVibes] = useState<string[]>([]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

  const toggleSelection = (list: string[], item: string, setList: (l: string[]) => void) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleMinChange = (val: string) => {
    const num = val.replace(/[^0-9]/g, '');
    setMinInput(num);
  };

  const handleMaxChange = (val: string) => {
    const num = val.replace(/[^0-9]/g, '');
    setMaxInput(num);
  };

  // Check if any filter is active
  const hasActiveFilters = 
    readiness !== null || 
    selectedTypes.length > 0 || 
    bedrooms !== null || 
    minInput !== '' || 
    maxInput !== '' || 
    selectedVibes.length > 0 || 
    selectedFeatures.length > 0;

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white font-sans">
        {/* Header */}
        <div className="px-4 pt-14 pb-4 border-b border-gray-100 flex items-center justify-between bg-white z-10 sticky top-0">
          <button onClick={goBack} className="p-2 -ml-2">
            <ArrowLeft className="w-6 h-6 text-gray-900" strokeWidth={2} />
          </button>
          <h1 className="text-lg font-medium text-gray-900">Filters</h1>
          <button 
            className="text-gray-900 text-sm font-medium underline decoration-gray-300 underline-offset-4"
            onClick={() => {
              setReadiness(null);
              setCategory('Residential');
              setSelectedTypes([]);
              setBedrooms(null);
              setMinInput('');
              setMaxInput('');
              setSelectedVibes([]);
              setSelectedFeatures([]);
            }}
          >
            Reset
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto bg-white">
          <div className="p-5 pb-32 space-y-10">
            
            {/* 1. When Is It Ready? */}
            <section>
              <h2 className="text-base font-semibold text-gray-900 mb-4">When Is It Ready?</h2>
              <div className="grid grid-cols-2 gap-3">
                {READINESS_OPTS.map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = readiness === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => setReadiness(opt.id)}
                      className={cn(
                        "flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all duration-200",
                        isSelected 
                          ? "border-gray-900 bg-gray-900 text-white shadow-md" 
                          : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                      )}
                    >
                      <Icon className={cn("w-6 h-6", isSelected ? "text-white" : "text-gray-400")} strokeWidth={1.5} />
                      <span className="text-xs font-medium tracking-wide">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 2. Select Category */}
            <section>
              <h2 className="text-base font-semibold text-gray-900 mb-4">Select Category</h2>
              
              {/* Tabs */}
              <div className="flex p-1 bg-gray-100 rounded-lg mb-6">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={cn(
                      "flex-1 py-2 text-xs font-semibold rounded-md transition-all",
                      category === cat 
                        ? "bg-white text-gray-900 shadow-sm" 
                        : "text-gray-500 hover:text-gray-700"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Grid */}
              <div className="grid grid-cols-2 gap-3">
                {PROPERTY_TYPES.map(type => {
                  const isSelected = selectedTypes.includes(type);
                  return (
                    <button
                      key={type}
                      onClick={() => toggleSelection(selectedTypes, type, setSelectedTypes)}
                      className={cn(
                        "p-4 rounded-xl border text-left transition-all duration-200",
                        isSelected 
                          ? "border-gray-900 bg-gray-50 ring-1 ring-gray-900" 
                          : "border-gray-200 bg-white hover:border-gray-300"
                      )}
                    >
                      <span className={cn("text-sm font-medium", isSelected ? "text-gray-900" : "text-gray-600")}>
                        {type}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 3. How Many Bedrooms? */}
            <section>
              <h2 className="text-base font-semibold text-gray-900 mb-4">How Many Bedrooms?</h2>
              <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
                {BEDROOM_OPTS.map(opt => {
                  const isSelected = bedrooms === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => setBedrooms(opt)}
                      className={cn(
                        "flex-shrink-0 w-12 h-12 rounded-full border flex items-center justify-center text-sm font-medium transition-all",
                        isSelected 
                          ? "border-gray-900 bg-gray-900 text-white" 
                          : "border-gray-200 bg-white text-gray-600"
                      )}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 4. Your Budget */}
            <section>
              <h2 className="text-base font-semibold text-gray-900 mb-6">Price Range</h2>
              
              <div className="px-1">
                {/* Histogram */}
                <div className="h-12 flex items-end gap-[2px] mb-[-4px] opacity-80">
                  {[5, 12, 25, 40, 55, 85, 100, 80, 60, 45, 30, 20, 15, 10, 5].map((h, i) => {
                     // Simple highlight logic based on index range vs price range ratio
                     // Assuming 15 bars map to 0-100% of range
                     const rangeStart = (priceRange[0] || 0) / 10000;
                     const rangeEnd = (priceRange[1] || 10000) / 10000;
                     const barPos = i / 15;
                     const isActive = barPos >= rangeStart && barPos <= rangeEnd;
                     
                     return (
                       <div 
                         key={i} 
                         className={cn(
                           "flex-1 rounded-t-sm transition-colors", 
                           isActive ? "bg-gray-900" : "bg-gray-200"
                         )}
                         style={{ height: `${h}%` }} 
                       />
                     );
                  })}
                </div>

                {/* Slider */}
                <div className="relative mb-8">
                  <Slider 
                    defaultValue={[0, 10000]} 
                    value={priceRange}
                    min={0}
                    max={10000}
                    step={100}
                    onValueChange={(val) => {
                      setPriceRange(val);
                      setMinInput(val[0].toString());
                      setMaxInput(val[1].toString());
                    }}
                    className="[&_.bg-primary]:bg-gray-900 [&_.border-primary]:border-gray-900 py-4"
                  />
                </div>
              </div>

              {/* Inputs */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <label className="absolute top-2 left-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Min Price</label>
                  <div className="relative">
                    <span className="absolute left-3 bottom-3 text-gray-900 font-medium">₹</span>
                    <input
                      type="tel"
                      value={minInput}
                      onChange={(e) => handleMinChange(e.target.value)}
                      placeholder="0"
                      className="w-full h-14 pt-4 pl-7 pr-3 border border-gray-300 rounded-lg text-base font-medium focus:border-gray-900 focus:ring-1 focus:ring-gray-900 outline-none transition-all placeholder:text-gray-300"
                    />
                  </div>
                </div>
                <div className="relative">
                  <label className="absolute top-2 left-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Max Price</label>
                  <div className="relative">
                    <span className="absolute left-3 bottom-3 text-gray-900 font-medium">₹</span>
                    <input
                      type="tel"
                      value={maxInput}
                      onChange={(e) => handleMaxChange(e.target.value)}
                      placeholder="Any"
                      className="w-full h-14 pt-4 pl-7 pr-3 border border-gray-300 rounded-lg text-base font-medium focus:border-gray-900 focus:ring-1 focus:ring-gray-900 outline-none transition-all placeholder:text-gray-300"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Select Your Vibe */}
            <section>
              <h2 className="text-base font-semibold text-gray-900 mb-4">Select Your Vibe</h2>
              <div className="grid grid-cols-2 gap-3">
                {VIBES.map(vibe => {
                  const isSelected = selectedVibes.includes(vibe);
                  return (
                    <button
                      key={vibe}
                      onClick={() => toggleSelection(selectedVibes, vibe, setSelectedVibes)}
                      className={cn(
                        "p-4 rounded-xl border text-left transition-all duration-200",
                        isSelected 
                          ? "border-gray-900 bg-gray-50 ring-1 ring-gray-900" 
                          : "border-gray-200 bg-white hover:border-gray-300"
                      )}
                    >
                      <span className={cn("text-sm font-medium", isSelected ? "text-gray-900" : "text-gray-600")}>
                        {vibe}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 6. Must-Have Features */}
            <section>
              <h2 className="text-base font-semibold text-gray-900 mb-4">Must-Have Features</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Essential Utilities</h3>
                  <div className="space-y-3">
                    {FEATURES_ESSENTIAL.map(feat => {
                      const isSelected = selectedFeatures.includes(feat);
                      return (
                        <button
                          key={feat}
                          onClick={() => toggleSelection(selectedFeatures, feat, setSelectedFeatures)}
                          className="flex items-center gap-3 w-full group"
                        >
                          <div className={cn(
                            "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                            isSelected ? "bg-gray-900 border-gray-900" : "border-gray-300 group-hover:border-gray-400"
                          )}>
                            {isSelected && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                          </div>
                          <span className={cn("text-sm", isSelected ? "text-gray-900 font-medium" : "text-gray-600")}>{feat}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Lifestyle & Health</h3>
                  <div className="space-y-3">
                    {FEATURES_LIFESTYLE.map(feat => {
                      const isSelected = selectedFeatures.includes(feat);
                      return (
                        <button
                          key={feat}
                          onClick={() => toggleSelection(selectedFeatures, feat, setSelectedFeatures)}
                          className="flex items-center gap-3 w-full group"
                        >
                          <div className={cn(
                            "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                            isSelected ? "bg-gray-900 border-gray-900" : "border-gray-300 group-hover:border-gray-400"
                          )}>
                            {isSelected && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                          </div>
                          <span className={cn("text-sm", isSelected ? "text-gray-900 font-medium" : "text-gray-600")}>{feat}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

          </div>
        </div>

        {/* Sticky Bottom CTA */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 z-20">
          <button 
            disabled={!hasActiveFilters}
            onClick={() => navigate('map')}
            className={cn(
              "w-full font-bold py-4 rounded-xl transition-colors text-base tracking-wide shadow-lg",
              hasActiveFilters 
                ? "bg-gray-900 text-white hover:bg-gray-800" 
                : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
            )}
          >
            Show Matching Homes
          </button>
        </div>
      </div>
    </IPhoneFrame>
  );
}