import IPhoneFrame from './IPhoneFrame';
import BottomNav from './BottomNav';
import TopHeader from './TopHeader';
import { AppState, Screen, Property } from '../App';
import { mockProperties } from '../data/mockData';
import { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, PanInfo } from 'motion/react';
import { ChevronUp, ChevronDown, MapPin, Play, Eye, Phone, MessageCircle, Building, Compass, Star, IndianRupee, Users, Calendar, Calculator, Check, X, Heart, Share2, Navigation, List, Bed, Bath, Square } from 'lucide-react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
  toggleWishlist: (id: string) => void;
}

export default function MapView({ state, navigate, toggleWishlist }: ScreenProps) {
  const [selectedPin, setSelectedPin] = useState<string | null>(null);
  const [sheetPosition, setSheetPosition] = useState<'collapsed' | 'half' | 'expanded'>('collapsed');
  const [mapMode, setMapMode] = useState<'buy' | 'rent'>('buy');
  const [zoom, setZoom] = useState(1);
  const constraintsRef = useRef(null);

  // Use mock properties or filtered ones
  const displayedProperties = (mockProperties || []).filter(prop => prop.type === mapMode);

  // Define snap points (in pixels from bottom)
  const COLLAPSED_HEIGHT = 140; // Adjusted to peek above bottom nav (which is ~80px)
  const HALF_HEIGHT = 400; // Half screen
  const EXPANDED_HEIGHT = window.innerHeight - 64; // Full screen minus top header (64px = 4rem)

  // Function to collapse the sheet - can be called from BottomNav
  const collapseSheet = () => {
    if (sheetPosition === 'expanded') {
      setSheetPosition('collapsed');
    }
  };

  // Handle drag end - snap to nearest position
  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const offsetY = info.offset.y;
    
    // Determine snap based on drag direction and distance
    if (offsetY < -100 && sheetPosition !== 'expanded') {
      // Dragged up significantly
      setSheetPosition(sheetPosition === 'collapsed' ? 'half' : 'expanded');
    } else if (offsetY > 100 && sheetPosition !== 'collapsed') {
      // Dragged down significantly
      setSheetPosition(sheetPosition === 'expanded' ? 'half' : 'collapsed');
    }
    // Otherwise stay in current position
  };

  // Get transform Y value based on current state
  const getTransformY = () => {
    switch (sheetPosition) {
      case 'expanded':
        return '0%'; // Fully visible
      case 'half':
        return 'calc(100% - 400px)'; // Show 400px
      case 'collapsed':
      default:
        return 'calc(100% - 140px)'; // Peek above nav
    }
  };

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white relative">
        <TopHeader 
          activeTab={mapMode}
          onTabChange={(tab) => setMapMode(tab)}
          onSearch={() => navigate('search')}
          onFilter={() => navigate('filters', { selectedSection: mapMode })}
        />

        {/* Filter Bar removed per user request */}

        <div className="flex-1 relative bg-gray-100 overflow-hidden" ref={constraintsRef}>
           {/* Zoomable Map Container */}
           <motion.div 
             className="absolute inset-0 cursor-grab active:cursor-grabbing"
             animate={{ scale: zoom }}
             transition={{ type: "spring", damping: 25, stiffness: 200 }}
             onClick={() => {
               if (sheetPosition === 'expanded') {
                 setSheetPosition('collapsed');
               }
             }}
           >
             {/* Map Background - High-fidelity Professional Urban Grid */}
             <div 
               className="absolute inset-0 bg-cover bg-center grayscale contrast-125 brightness-110"
               style={{ 
                 backgroundImage: "linear-gradient(to bottom, rgba(0,0,0,0.05), rgba(0,0,0,0.2)), url('https://images.unsplash.com/photo-1577086664693-894553052526?auto=format&fit=crop&q=80')"
               }}
             />

             {/* Dense Market Simulation - Scaled with Map */}
             <div className="absolute inset-0 pointer-events-none">
                {/* Micro-dots for peripheral listings */}
                {Array.from({ length: 700 }).map((_, i) => (
                  <div 
                    key={`dot-${i}`} 
                    className="absolute w-1 h-1 bg-black/40 rounded-full"
                    style={{ 
                      top: `${Math.random() * 100}%`, 
                      left: `${Math.random() * 100}%`,
                      opacity: Math.random() * 0.5 
                    }}
                  />
                ))}
                
                {/* Micro-glass pills for mid-tier listings */}
                {Array.from({ length: 300 }).map((_, i) => (
                  <div 
                    key={`pill-${i}`} 
                    className="absolute px-1.5 py-0.5 bg-white/90 backdrop-blur-[2px] border border-black/5 rounded-full shadow-sm"
                    style={{ 
                      top: `${10 + Math.random() * 80}%`, 
                      left: `${10 + Math.random() * 80}%`,
                      transform: `scale(${0.3 + Math.random() * 0.4})`,
                      opacity: 0.7 + Math.random() * 0.3
                    }}
                  >
                    <div className="w-4 h-1 bg-black/20 rounded-full" />
                  </div>
                ))}
             </div>

             {/* Interactive Main Pins - These scale with the map */}
             <div className="absolute inset-0 pointer-events-none">
               {[
                 { id: '1', top: '30%', left: '20%', price: '₹2.5Cr' },
                 { id: '2', top: '45%', left: '60%', price: '₹1.8Cr' },
                 { id: '3', top: '60%', left: '35%', price: '₹3.2Cr' },
                 { id: '4', top: '25%', left: '75%', price: '₹4.1Cr' },
                 { id: '5', top: '70%', left: '15%', price: '₹2.9Cr' },
               ].map((pin) => (
                 <button 
                   key={pin.id}
                   onClick={(e) => {
                     e.stopPropagation();
                     setSelectedPin(pin.id);
                   }}
                   className="absolute pointer-events-auto -translate-x-1/2 -translate-y-1/2"
                   style={{ top: pin.top, left: pin.left }}
                 >
                   <div 
                     className={`px-4 py-2 rounded-full text-[10px] shadow-xl border transition-all duration-300 ${
                       selectedPin === pin.id 
                         ? 'bg-black text-white border-black scale-110 z-50' 
                         : 'bg-white/95 backdrop-blur-md text-gray-900 border-gray-100 hover:border-black'
                     }`}
                     style={{ fontFamily: "'Libre Baskerville', serif" }}
                   >
                     {pin.price}
                   </div>
                 </button>
               ))}
             </div>
           </motion.div>

           {/* Floating Map Controls */}
           <div className="absolute bottom-32 right-4 flex flex-col gap-2 z-20">
              <button 
                onClick={() => setZoom(prev => Math.min(prev + 0.5, 3))}
                className="w-11 h-11 bg-white rounded-full shadow-lg flex items-center justify-center text-black hover:bg-gray-50 border border-gray-100 font-light text-xl"
              >
                +
              </button>
              <button 
                onClick={() => setZoom(prev => Math.max(prev - 0.5, 1))}
                className="w-11 h-11 bg-white rounded-full shadow-lg flex items-center justify-center text-black hover:bg-gray-50 border border-gray-100 font-light text-xl"
              >
                −
              </button>
              <button 
                className="w-11 h-11 bg-white rounded-full shadow-lg flex items-center justify-center text-black hover:bg-gray-50 border border-gray-100 mt-2"
              >
                <Navigation className="w-5 h-5 fill-current" />
              </button>
           </div>
           
           {/* Backdrop when sheet is expanded - click to collapse */}
           {sheetPosition === 'expanded' && (
             <div 
               className="absolute inset-0 bg-black/20 z-20 cursor-pointer"
               onClick={() => setSheetPosition('collapsed')}
             />
           )}
           
           {/* Draggable Bottom Sheet */}
           <motion.div 
             drag="y"
             dragConstraints={{
               top: -500,
               bottom: 0
             }}
             dragElastic={0.1}
             dragMomentum={false}
             onDragEnd={handleDragEnd}
             animate={{ 
               y: getTransformY()
             }}
             initial={{
               y: 'calc(100% - 140px)'
             }}
             transition={{ 
               type: "spring", 
               damping: 30, 
               stiffness: 300 
             }}
             className="absolute left-0 right-0 bottom-0 bg-white rounded-t-[40px] shadow-[0_-10px_40px_rgba(0,0,0,0.08)] z-30 flex flex-col"
             style={{
               height: '100%',
               touchAction: 'none'
             }}
           >
             {/* Drag Handle - Hide when fully expanded */}
             {sheetPosition !== 'expanded' && (
             <div className="w-full pt-4 pb-3 flex justify-center cursor-grab active:cursor-grabbing shrink-0">
               <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
             </div>
             )}

             {/* Content based on position */}
             {sheetPosition === 'collapsed' ? (
               // Collapsed View - Ultra-minimal count
               <div className="flex flex-col items-center pt-1">
                 <span 
                   className="text-[9px] font-bold tracking-[0.2em] uppercase text-gray-400 mb-1"
                   style={{ fontFamily: 'Montserrat, sans-serif' }}
                 >
                   {displayedProperties.length} Properties
                 </span>
                 <span 
                   className="text-gray-900 text-xl font-normal tracking-tight"
                   style={{ fontFamily: "'Libre Baskerville', serif" }}
                 >
                   Listings Nearby
                 </span>
               </div>
             ) : (
               // Expanded/Half View - Full content
               <>
                 {/* Sheet Header - Hide when fully expanded */}
                 {sheetPosition !== 'expanded' && (
                 <div className="flex items-center justify-between px-6 pb-4 bg-white border-b border-gray-100 shrink-0">
                    <span 
                      className="text-xl text-gray-900"
                      style={{ fontFamily: "'Libre Baskerville', serif" }}
                    >
                      {displayedProperties.length} Listings
                    </span>
                    <button 
                      onClick={() => setSheetPosition('collapsed')} 
                      className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full hover:bg-gray-100"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                       Collapse <ChevronDown className="w-3 h-3" />
                    </button>
                 </div>
                 )}
                 
                 {/* Filter & Sort Header - Only visible when fully expanded */}
                 {sheetPosition === 'expanded' && (
                     <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-50 shrink-0 animation-fade-in">
                        {/* Count */}
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                            {displayedProperties.length} Properties
                        </span>

                        {/* Quick Actions */}
                        <div className="flex gap-2">
                             <div className="relative">
                                 <select 
                                     className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                     defaultValue="recommended"
                                 >
                                     <option value="recommended">Recommended</option>
                                     <option value="price_asc">Price: Low to High</option>
                                     <option value="price_desc">Price: High to Low</option>
                                     <option value="newest">Newest Listed</option>
                                     <option value="size_desc">Larger Size</option>
                                 </select>
                                 <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 text-[10px] font-bold text-gray-900 uppercase tracking-wide hover:bg-gray-50 transition-all rounded-none" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                                    Sort
                                    <ChevronDown className="w-3 h-3 text-gray-400" />
                                 </div>
                             </div>
                             
                             <button 
                                onClick={() => navigate('filters', { selectedSection: mapMode })}
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 text-[10px] font-bold text-gray-900 uppercase tracking-wide hover:bg-gray-50 transition-all rounded-none" 
                                style={{ fontFamily: 'Montserrat, sans-serif' }}
                             >
                                Filter
                                <List className="w-3 h-3 text-gray-400" />
                             </button>

                             <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 text-[10px] font-bold text-gray-900 uppercase tracking-wide hover:bg-gray-50 transition-all rounded-none" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                                Save
                                <Heart className="w-3 h-3 text-gray-400" />
                             </button>
                        </div>
                     </div>
                 )}

                 {/* Property List */}
                 <div 
                   className="flex-1 overflow-y-auto bg-white pb-24 p-3 min-h-0 touch-pan-y overscroll-contain"
                 >
                    <div className="grid grid-cols-2 gap-3">
                    {displayedProperties.map((prop, index) => (
                       <div key={prop.id} className="relative w-full aspect-[3/5] bg-gray-100 overflow-hidden shadow-sm group isolate cursor-pointer">
                          {/* Background Media */}
                          <div className="absolute inset-0">
                            <img 
                               src={prop.image} 
                               alt={prop.title}
                               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-[1.1]" 
                             />
                             {/* Very subtle gradient just for top contrast */}
                             <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent h-20 opacity-60" />
                          </div>

                          {/* Top Badges - Glassmorphism - Sharp */}
                          <div className="absolute top-3 left-3 right-3 flex justify-between items-start z-10">
                             <div className="bg-white/90 backdrop-blur-md px-2 py-1 shadow-sm">
                                <span className="text-[9px] font-bold text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'Montserrat, sans-serif' }}>FOR SALE</span>
                             </div>
                             <div className="bg-black/30 backdrop-blur-md px-2 py-1 border border-white/20 flex items-center gap-1">
                                <Play className="w-2.5 h-2.5 text-white fill-white" />
                                <span className="text-[9px] font-bold text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>0:45</span>
                             </div>
                          </div>

                          {/* Center Play Button */}
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:scale-110 transition-transform duration-300">
                             <div className="w-10 h-10 bg-white/30 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-lg">
                                <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                             </div>
                          </div>

                          {/* Bottom Content - Floating White Glass Card - Sharp */}
                          <div className="absolute bottom-2 left-2 right-2 bg-white/95 backdrop-blur-xl p-3 shadow-lg border border-white/50 z-20">
                             <div className="flex justify-between items-start mb-2">
                                <div className="flex flex-col">
                                   <h3 className="text-base text-gray-900 leading-none mb-1" style={{ fontFamily: "'Libre Baskerville', serif" }}>{prop.price}</h3>
                                   <div className="flex items-center text-gray-500 text-[9px] uppercase tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                                      <MapPin className="w-2.5 h-2.5 mr-0.5" /> 
                                      <span className="truncate max-w-[80px]">{prop.location}</span>
                                   </div>
                                </div>
                                {/* Action Buttons */}
                                <div className="flex gap-1.5">
                                    <button className="w-7 h-7 bg-black flex items-center justify-center text-white hover:opacity-80 transition-colors rounded-none">
                                       <MessageCircle className="w-3.5 h-3.5" />
                                    </button>
                                    <button className="w-7 h-7 bg-gray-100 flex items-center justify-center text-gray-900 hover:bg-gray-200 transition-colors rounded-none">
                                       <Heart className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                             </div>
                             
                             {/* Specs Grid */}
                             <div className="flex items-center justify-between border-t border-gray-100 pt-2">
                                <div className="flex items-center gap-1">
                                   <Bed className="w-3 h-3 text-gray-400" />
                                   <span className="text-[10px] font-medium text-gray-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>{prop.beds}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                   <Bath className="w-3 h-3 text-gray-400" />
                                   <span className="text-[10px] font-medium text-gray-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>{prop.baths}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                   <Square className="w-3 h-3 text-gray-400" />
                                   <span className="text-[10px] font-medium text-gray-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>{prop.area}</span>
                                </div>
                             </div>
                          </div>
                       </div>
                    ))}
                    </div>
                 </div>
               </>
             )}
           </motion.div>
        </div>

        <BottomNav activeTab="map" onNavigate={navigate} onCollapseSheet={collapseSheet} />
      </div>
    </IPhoneFrame>
  );
}