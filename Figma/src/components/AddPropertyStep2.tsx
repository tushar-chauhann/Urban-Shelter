import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';
import { ArrowLeft, MapPin, Navigation, Save, ChevronDown, Search, Plus, Minus, School, GraduationCap, Hospital, ShoppingBag, Train, Plane, Map } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen) => void;
  goBack: () => void;
}

const NEIGHBORHOOD_CATEGORIES = [
  { id: 'Schools', icon: School, label: 'Schools' },
  { id: 'Colleges', icon: GraduationCap, label: 'Colleges' },
  { id: 'Hospitals', icon: Hospital, label: 'Hospitals' },
  { id: 'Shopping', icon: ShoppingBag, label: 'Shopping' },
  { id: 'Transit', icon: Train, label: 'Transit' },
  { id: 'Airport', icon: Plane, label: 'Airport' },
];

const MOCK_NEARBY_PLACES = {
  Schools: [
    { name: 'Bombay Scottish School', address: 'Mahim West, Mumbai', dist: '1.2 km', time: '5 min' },
    { name: 'Dhirubhai Ambani Intl', address: 'BKC, Mumbai', dist: '3.5 km', time: '12 min' },
  ],
  Colleges: [
    { name: 'St. Xaviers College', address: 'Fort, Mumbai', dist: '8.0 km', time: '25 min' },
    { name: 'Jai Hind College', address: 'Churchgate, Mumbai', dist: '9.2 km', time: '30 min' },
  ],
  Hospitals: [
    { name: 'Lilavati Hospital', address: 'Bandra West, Mumbai', dist: '2.1 km', time: '8 min' },
    { name: 'Hinduja Hospital', address: 'Mahim, Mumbai', dist: '1.8 km', time: '6 min' },
  ],
  Shopping: [
    { name: 'Phoenix Palladium', address: 'Lower Parel, Mumbai', dist: '4.5 km', time: '15 min' },
    { name: 'Jio World Drive', address: 'BKC, Mumbai', dist: '3.2 km', time: '10 min' },
  ],
  Transit: [
    { name: 'Bandra Station', address: 'Bandra East', dist: '1.5 km', time: '5 min' },
    { name: 'Upcoming Metro Line 3', address: 'Walking Distance', dist: '0.2 km', time: '1 min' },
  ],
  Airport: [
    { name: 'Chhatrapati Shivaji Intl', address: 'Andheri East', dist: '8.5 km', time: '20 min' },
  ],
};

export default function AddPropertyStep2({ navigate, goBack }: ScreenProps) {
  const [formData, setFormData] = useState({
    carpetArea: '',
    builtUpArea: '',
    bathrooms: '2',
    balconies: '1',
    floor: '',
    totalFloors: '',
    parking: '1 Covered',
    age: 'New',
    maintenance: '',
    interior: 'Curated',
    orientation: 'East',
    selectedPlaces: [] as string[],
    location: {
      address: '',
      lat: 0,
      lng: 0
    }
  });
  
  const [pinPosition, setPinPosition] = useState<{ lat: number; lng: number } | null>(null);
  const [showDraftSaved, setShowDraftSaved] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Schools');
  const [mapZoom, setMapZoom] = useState(1);

  // Persistence
  useEffect(() => {
    const saved = localStorage.getItem('property_essence_draft');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFormData(prev => ({ ...prev, ...parsed }));
        if (parsed.location?.lat && parsed.location?.lng) {
          setPinPosition({ lat: parsed.location.lat, lng: parsed.location.lng });
          // If we have a pin, ensure map is zoomed in slightly
          setMapZoom(1.5); 
        }
      } catch (e) {
        console.error('Failed to load essence draft');
      }
    }
  }, []);

  const saveDraft = () => {
    localStorage.setItem('property_essence_draft', JSON.stringify({
      ...formData,
      location: {
        ...formData.location,
        lat: pinPosition?.lat || 0,
        lng: pinPosition?.lng || 0
      }
    }));
    setShowDraftSaved(true);
    setTimeout(() => setShowDraftSaved(false), 2000);
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // Adjust click coordinates based on zoom to keep pin accurate relative to map content if we were doing real mapping
    // For this mock, we just place the pin visually where clicked relative to container
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setPinPosition({ lat: y, lng: x });
    setMapZoom(1.5); // Subtly zoom in
    
    setFormData(prev => ({
      ...prev,
      location: {
        ...prev.location,
        address: 'Worli Sea Face, Mumbai, Maharashtra 400030' // Mock address
      }
    }));
  };

  const validateAndNext = () => {
    saveDraft();
    navigate('add-property-3');
  };

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white overflow-y-auto">
        {/* Sticky Header with Progress */}
        <div className="px-6 pt-14 pb-6 border-b border-gray-100 bg-white sticky top-0 z-20 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          <div className="flex justify-between items-center mb-5">
            <button onClick={() => navigate('add-property-1')} className="p-2 -ml-2 hover:bg-gray-50 transition-colors rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={saveDraft}
              className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 hover:text-black transition-colors"
            >
              <Save className="w-4 h-4" />
              {showDraftSaved ? 'Saved' : 'Save'}
            </button>
          </div>
          
          <div className="mb-1">
            <h1 className="text-2xl text-black" style={{ fontFamily: "'Libre Baskerville', serif" }}>The Essence</h1>
          </div>
          <p className="text-[10px] text-gray-400 font-medium tracking-wide mb-4">The facts that ground your home in reality.</p>
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-between w-full text-[9px] font-bold tracking-[0.15em] uppercase text-gray-300 select-none">
             <button 
                onClick={() => navigate('add-property-1')}
                className="flex items-center gap-1 transition-colors hover:text-black focus:outline-none"
             >
                <span>●</span>
                <span>Foundation</span>
             </button>
             <span className="text-gray-200">→</span>
             <div className="flex items-center gap-1 text-[#00A859] transition-colors cursor-default">
                <span>●</span>
                <span>Essence</span>
             </div>
             <span className="text-gray-200">→</span>
             <button 
                onClick={() => navigate('add-property-3')}
                className="flex items-center gap-1 transition-colors hover:text-black focus:outline-none"
             >
                <span>●</span>
                <span>Soul</span>
             </button>
          </div>
        </div>

        <div className="flex-1 px-6 py-8 space-y-10 pb-32">
          
          {/* Area Metrics */}
          <div className="space-y-4">
             <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>Area Metrics</label>
             <div className="grid gap-3">
                <div className="bg-gray-50 p-4 border border-gray-100 rounded-xl">
                   <span className="block text-[9px] font-bold text-gray-400 uppercase mb-1 tracking-wider">Carpet Area</span>
                   <div className="flex items-baseline gap-1">
                      <input 
                        type="number" 
                        value={formData.carpetArea}
                        onChange={(e) => setFormData({...formData, carpetArea: e.target.value})}
                        className="bg-transparent text-[16px] font-medium text-black placeholder:text-gray-300 focus:outline-none w-full"
                        placeholder="1,250"
                      />
                      <span className="text-[10px] text-gray-400">Sq.ft</span>
                   </div>
                </div>
                <div className="bg-gray-50 p-4 border border-gray-100 rounded-xl">
                   <span className="block text-[9px] font-bold text-gray-400 uppercase mb-1 tracking-wider">Super Built-up</span>
                   <div className="flex items-baseline gap-1">
                      <input 
                        type="number" 
                        value={formData.builtUpArea}
                        onChange={(e) => setFormData({...formData, builtUpArea: e.target.value})}
                        className="bg-transparent text-[16px] font-medium text-black placeholder:text-gray-300 focus:outline-none w-full"
                        placeholder="1,600"
                      />
                      <span className="text-[10px] text-gray-400">Sq.ft</span>
                   </div>
                </div>
             </div>
          </div>

          {/* Living Stats */}
          <div className="space-y-6">
             <div>
                <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>Bathrooms</label>
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                   {['1', '2', '3', '4+'].map(num => (
                      <button
                         key={num}
                         onClick={() => setFormData({...formData, bathrooms: num})}
                         className={`flex-shrink-0 h-11 min-w-[3.5rem] px-4 rounded-full border text-[11px] font-medium transition-all ${
                            formData.bathrooms === num 
                            ? 'bg-black text-white border-black shadow-md' 
                            : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                         }`}
                      >
                         {num}
                      </button>
                   ))}
                </div>
             </div>
             
             <div>
                <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>Balconies</label>
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                   {['0', '1', '2', '3+'].map(num => (
                      <button
                         key={num}
                         onClick={() => setFormData({...formData, balconies: num})}
                         className={`flex-shrink-0 h-11 min-w-[3.5rem] px-4 rounded-full border text-[11px] font-medium transition-all ${
                            formData.balconies === num 
                            ? 'bg-black text-white border-black shadow-md' 
                            : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                         }`}
                      >
                         {num}
                      </button>
                   ))}
                </div>
             </div>
          </div>

          {/* Elevation */}
          <div className="space-y-4">
             <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>Elevation</label>
             <div className="flex items-center border-b border-gray-200 py-2">
                <input 
                  type="text" 
                  value={formData.floor}
                  onChange={(e) => setFormData({...formData, floor: e.target.value})}
                  className="w-full bg-transparent text-[14px] text-black placeholder:text-gray-300 focus:outline-none text-center"
                  placeholder="Floor"
                />
                <span className="text-gray-300 mx-4 font-light text-[20px]">/</span>
                <input 
                  type="text" 
                  value={formData.totalFloors}
                  onChange={(e) => setFormData({...formData, totalFloors: e.target.value})}
                  className="w-full bg-transparent text-[14px] text-black placeholder:text-gray-300 focus:outline-none text-center"
                  placeholder="Total Floors"
                />
             </div>
          </div>

          {/* Parking & Age */}
          <div className="grid grid-cols-2 gap-6">
             <div className="space-y-3">
                <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>Parking</label>
                <div className="relative">
                   <select 
                      value={formData.parking}
                      onChange={(e) => setFormData({...formData, parking: e.target.value})}
                      className="w-full appearance-none bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 text-[12px] font-medium text-black focus:outline-none focus:border-black pr-8"
                   >
                      <option>1 Covered</option>
                      <option>2 Covered</option>
                      <option>1 Open</option>
                      <option>None</option>
                   </select>
                   <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
             </div>
             
             <div className="space-y-3">
                <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>Property Age</label>
                <div className="relative">
                   <select 
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                      className="w-full appearance-none bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 text-[12px] font-medium text-black focus:outline-none focus:border-black pr-8"
                   >
                      <option>New</option>
                      <option>Resale</option>
                      <option>Under Const.</option>
                   </select>
                   <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
             </div>
          </div>

          {/* Monthly Maintenance */}
          <div className="space-y-4">
             <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>Monthly Maintenance</label>
             <div className="flex items-center border-b border-gray-200 py-2">
                <span className="text-[14px] text-gray-400 mr-2 font-serif">₹</span>
                <input 
                  type="number"
                  value={formData.maintenance}
                  onChange={(e) => setFormData({...formData, maintenance: e.target.value})}
                  className="w-full bg-transparent text-[14px] text-black placeholder:text-gray-300 focus:outline-none"
                  placeholder="0"
                />
             </div>
          </div>

          {/* Interior Tone */}
          <div className="space-y-4">
             <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>Interior Tone</label>
             <div className="flex bg-gray-50 p-1 rounded-lg">
                {['Raw', 'Curated', 'Complete'].map(tone => (
                   <button
                      key={tone}
                      onClick={() => setFormData({...formData, interior: tone})}
                      className={`flex-1 py-3 rounded-md text-[10px] font-bold tracking-[0.1em] uppercase transition-all ${
                         formData.interior === tone
                         ? 'bg-white text-black shadow-sm'
                         : 'text-gray-400 hover:text-black'
                      }`}
                   >
                      {tone}
                   </button>
                ))}
             </div>
          </div>

          {/* Orientation */}
          <div className="space-y-4">
             <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>Orientation</label>
             <div className="relative">
                <select 
                   value={formData.orientation}
                   onChange={(e) => setFormData({...formData, orientation: e.target.value})}
                   className="w-full appearance-none bg-white border border-gray-200 rounded-lg px-4 py-4 text-[12px] font-medium text-black focus:outline-none focus:border-black pr-8"
                >
                   <option>East (Vaastu Compliant)</option>
                   <option>North</option>
                   <option>West</option>
                   <option>South</option>
                   <option>North-East</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
             </div>
          </div>

          {/* The Anchor (Location) */}
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <div className="flex justify-between items-end">
               <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>The Anchor (Location)</label>
            </div>
            
            <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
               <input 
                  type="text" 
                  value={formData.location.address}
                  readOnly={!formData.location.address} 
                  placeholder="Search for your address..."
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-[12px] focus:outline-none focus:border-black transition-colors"
               />
            </div>

            <div 
              className="w-full h-80 bg-[#F5F5F5] relative overflow-hidden cursor-crosshair group border border-gray-100 rounded-xl"
              onClick={handleMapClick}
            >
              {/* Minimalist Map Pattern */}
              <motion.div 
                 animate={{ scale: mapZoom }}
                 transition={{ duration: 0.8, ease: "easeInOut" }}
                 className="absolute inset-0" 
                 style={{ 
                   backgroundImage: 'radial-gradient(#000 0.5px, transparent 0.5px)', 
                   backgroundSize: '20px 20px',
                   opacity: 0.1
                 }} 
              />
              
              {/* Street Lines - Mock */}
              <motion.div 
                 animate={{ scale: mapZoom }}
                 transition={{ duration: 0.8, ease: "easeInOut" }}
                 className="absolute inset-0 pointer-events-none"
              >
                <div className="absolute top-1/4 left-0 w-full h-px bg-gray-200 rotate-2" />
                <div className="absolute top-1/2 left-0 w-full h-px bg-gray-200 -rotate-1" />
                <div className="absolute top-0 left-1/3 w-px h-full bg-gray-200 rotate-1" />
                <div className="absolute top-0 left-2/3 w-px h-full bg-gray-200 -rotate-2" />
              </motion.div>

              {/* Floating Map Controls */}
              <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-10">
                 <button className="w-8 h-8 bg-white rounded-full shadow-sm border border-gray-100 flex items-center justify-center text-gray-600 hover:text-black">
                    <Plus className="w-4 h-4" />
                 </button>
                 <button className="w-8 h-8 bg-white rounded-full shadow-sm border border-gray-100 flex items-center justify-center text-gray-600 hover:text-black">
                    <Minus className="w-4 h-4" />
                 </button>
                 <button className="w-8 h-8 bg-white rounded-full shadow-sm border border-gray-100 flex items-center justify-center text-gray-600 hover:text-black mt-2">
                    <Navigation className="w-3 h-3" />
                 </button>
              </div>

              {!pinPosition && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-white/90 backdrop-blur-sm px-4 py-2 border border-gray-100 shadow-sm rounded-full animate-pulse">
                    <p className="text-[9px] text-gray-500 font-bold tracking-[0.1em] uppercase flex items-center gap-2">
                      <Map className="w-3 h-3" />
                      Tap to Pin Location
                    </p>
                  </div>
                </div>
              )}

              {pinPosition && (
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute z-20 pointer-events-none"
                  style={{ 
                    left: `${pinPosition.lng}%`, 
                    top: `${pinPosition.lat}%`,
                    transform: 'translate(-50%, -100%)'
                  }}
                >
                  <div className="relative">
                    <div className="w-8 h-8 bg-black flex items-center justify-center shadow-xl rounded-full">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-black rotate-45" />
                  </div>
                </motion.div>
              )}
            </div>
          </div>
          
          {/* Section 2: The Neighborhood (Reveal on Pin) */}
          <AnimatePresence>
             {pinPosition && (
                <motion.div
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: 20 }}
                   className="space-y-6 pt-6 border-t border-gray-100"
                >
                   <div className="flex justify-between items-start">
                      <div>
                         <h3 className="text-[14px] font-serif text-black mb-1">The Neighborhood</h3>
                         <p className="text-[9px] text-gray-400 uppercase tracking-wider">Select highlights to display</p>
                      </div>
                      <span className="text-[8px] text-gray-300 font-medium">Powered by Maps API</span>
                   </div>

                   {/* Category Selector */}
                   <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-2 px-2">
                      {NEIGHBORHOOD_CATEGORIES.map((cat) => (
                         <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all whitespace-nowrap ${
                               activeCategory === cat.id
                               ? 'bg-black text-white border-black shadow-md'
                               : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                            }`}
                         >
                            <cat.icon className="w-3 h-3" />
                            <span className="text-[10px] font-bold uppercase tracking-wide">{cat.label}</span>
                         </button>
                      ))}
                   </div>

                   {/* Nearby Places List */}
                   <div className="space-y-3">
                      {MOCK_NEARBY_PLACES[activeCategory as keyof typeof MOCK_NEARBY_PLACES]?.map((place, i) => {
                         const isSelected = formData.selectedPlaces?.includes(place.name);
                         return (
                            <motion.div
                               key={i}
                               initial={{ opacity: 0, x: -10 }}
                               animate={{ opacity: 1, x: 0 }}
                               transition={{ delay: i * 0.1 }}
                               onClick={() => {
                                  setFormData(prev => {
                                     const current = prev.selectedPlaces || [];
                                     const exists = current.includes(place.name);
                                     return {
                                        ...prev,
                                        selectedPlaces: exists 
                                           ? current.filter(p => p !== place.name)
                                           : [...current, place.name]
                                     };
                                  });
                               }}
                               className={`p-4 rounded-xl border transition-all cursor-pointer active:scale-[0.99] flex justify-between items-center ${
                                  isSelected 
                                  ? 'bg-black border-black text-white shadow-md' 
                                  : 'bg-gray-50 border-gray-100 hover:border-black text-black'
                               }`}
                            >
                               <div>
                                  <h4 className={`text-[12px] font-bold mb-1 ${isSelected ? 'text-white' : 'text-black'}`}>{place.name}</h4>
                                  <p className={`text-[10px] ${isSelected ? 'text-gray-300' : 'text-gray-400'}`}>{place.address}</p>
                               </div>
                               <div className="text-right">
                                  <div className={`flex items-center justify-end gap-1 text-[10px] font-bold ${isSelected ? 'text-white' : 'text-black'}`}>
                                     <span>{place.dist}</span>
                                  </div>
                                  <div className={`flex items-center justify-end gap-1 text-[9px] mt-1 ${isSelected ? 'text-gray-300' : 'text-gray-400'}`}>
                                     <span>{place.time}</span>
                                  </div>
                               </div>
                            </motion.div>
                         );
                      })}
                   </div>
                   
                   {/* Selected Count */}
                   {(formData.selectedPlaces?.length > 0) && (
                      <div className="text-center">
                         <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                            {formData.selectedPlaces.length} Highlights Selected
                         </span>
                      </div>
                   )}
                </motion.div>
             )}
          </AnimatePresence>

        </div>

        {/* Sticky Bottom Bar */}
        <div className="px-6 pb-8 border-t border-gray-100 pt-6 bg-white sticky bottom-0 z-30">
          <div className="flex gap-4">
             <button
                onClick={goBack}
                className="px-8 py-5 border border-gray-200 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-gray-50 transition-colors"
             >
                Back
             </button>
             <button
                onClick={() => { console.log('Preview clicked'); }}
                className="px-8 py-5 border border-gray-200 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-gray-50 transition-colors"
             >
                Preview
             </button>
             <button
                onClick={validateAndNext}
                className="flex-1 bg-black text-white py-5 text-[10px] font-bold tracking-[0.2em] uppercase active:bg-gray-900 transition-colors shadow-lg"
             >
                Next Step
             </button>
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
}