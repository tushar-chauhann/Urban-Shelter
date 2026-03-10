import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen, Property } from '../App';
import { ChevronUp, Heart, MessageCircle, Share2, Phone, Map, X, Building, Compass, Star, IndianRupee, MapPin, Users, Calendar, Calculator, Bed, Bath, Maximize, Check, Wifi, Car, Shield, Droplet, Zap, Flame, TreePine, Dumbbell, Waves, Baby, Wind, Home, Facebook, Instagram, Linkedin, Youtube, Twitter, Globe, Play, Pause } from 'lucide-react';
import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { mockProperties } from '../data/mockData';
import { motion, AnimatePresence } from 'motion/react';
import VideoReelItem from './VideoReelItem';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface VideoReelOverlayProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
  goBack: () => void;
  currentProperty: Property;
  onClose: () => void;
}

export default function VideoReelOverlay({
  state,
  navigate,
  goBack,
  currentProperty,
  onClose
}: VideoReelOverlayProps) {
  // Use state.selectedProperty if currentProperty prop is undefined
  const property = currentProperty || state.selectedProperty || mockProperties[0];

  const [activeTab, setActiveTab] = useState<'overview' | 'vastu' | 'amenities' | 'pricing' | 'location' | 'seller'>('overview');
  const [selectedBHK, setSelectedBHK] = useState(1);
  const [showDimensions, setShowDimensions] = useState(false);
  const [showPriceSummary, setShowPriceSummary] = useState(false);
  const [currentPropertyIndex, setCurrentPropertyIndex] = useState(() => {
    if (!property) return 0;
    const index = mockProperties.findIndex(p => p.id === property.id);
    return index === -1 ? 0 : index;
  });
  const [sheetState, setSheetState] = useState<'collapsed' | 'expanded' | 'hidden'>('collapsed');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showEMICalculator, setShowEMICalculator] = useState(false);
  
  // EMI Calculator State
  const [loanAmount, setLoanAmount] = useState(8500000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [loanTenure, setLoanTenure] = useState(20);

  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const shouldSaveScrollRef = useRef(true);
  const mountTimeRef = useRef(Date.now());

  // Restore scroll position logic
  useLayoutEffect(() => {
    const savedPos = sessionStorage.getItem('videoReelScrollPos');
    const savedTime = sessionStorage.getItem('videoReelSaveTime');
    const resetTime = sessionStorage.getItem('videoReelResetTime');

    // Logic: Restore only if no reset event occurred after the last save
    // If resetTime exists and is greater than savedTime, it means a filter/map change happened
    const shouldRestore = savedPos && (!resetTime || (savedTime && parseInt(savedTime) > parseInt(resetTime)));

    if (shouldRestore && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = parseInt(savedPos);
    } else if (scrollContainerRef.current) {
      // Ensure we start at top if not restoring (or scrolling to specific property could be handled here)
      scrollContainerRef.current.scrollTop = 0;
    }
  }, []);

  // Save scroll position on unmount
  useEffect(() => {
    const container = scrollContainerRef.current;
    
    return () => {
      if (shouldSaveScrollRef.current && container) {
        sessionStorage.setItem('videoReelScrollPos', container.scrollTop.toString());
        sessionStorage.setItem('videoReelSaveTime', Date.now().toString());
      }
    };
  }, []);

  const snapPoints = {
    expanded: 100,
    collapsed: 450,
    hidden: 852
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'pricing', label: 'Pricing', icon: IndianRupee },
    { id: 'amenities', label: 'Amenities', icon: Building },
    { id: 'vastu', label: 'Vastu', icon: Compass },
    { id: 'location', label: 'Location', icon: MapPin },
    { id: 'seller', label: 'Seller', icon: Users },
  ] as const;

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.y < -50) setSheetState('expanded');
    else if (info.offset.y > 50) {
      if (sheetState === 'expanded') setSheetState('collapsed');
      else setSheetState('hidden');
    }
  };

  const toggleWishlist = (id: string) => {
    // This logic should ideally match App.tsx's toggleWishlist
    // For now, we'll assume it's handled via state updates if needed, 
    // but we can't easily reach into App state here without props.
    // However, the component expects it to be available.
  };

  // derived EMI values
  const monthlyRate = interestRate / 100 / 12;
  const totalMonths = loanTenure * 12;
  const monthlyEMI = Math.round((loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1)) || 0;
  const totalAmountValue = monthlyEMI * totalMonths;
  const totalInterest = totalAmountValue - loanAmount;

  // BHK Configuration Data
  const bhkConfigsMap = {
    1: {
      total: '₹85,00,000',
      possession: 'Dec 2026',
      area: '750 sqft',
      image: 'https://images.unsplash.com/photo-1620626011761-9963d7b69763?q=80&w=1000&auto=format&fit=crop',
      dimensions: [
        { room: 'Living Room', dim: "12' 0\" x 15' 0\"" },
        { room: 'Master Bedroom', dim: "11' 0\" x 12' 0\"" },
        { room: 'Kitchen', dim: "8' 0\" x 10' 0\"" },
        { room: 'Balcony', dim: "4' 0\" x 10' 0\"" }
      ],
      breakdown: [
        { label: 'Base Price', value: '₹75,00,000' },
        { label: 'Stamp Duty (5%)', value: '₹3,75,000' },
        { label: 'Registration (1%)', value: '₹75,000' },
        { label: 'GST (5%)', value: '₹3,75,000' },
        { label: 'Parking Charges', value: '₹1,00,000' },
        { label: 'Maintenance Deposit', value: '₹75,000' }
      ]
    },
    2: {
      total: '₹1,45,00,000',
      possession: 'June 2026',
      area: '1,250 sqft',
      image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=1000&auto=format&fit=crop',
      dimensions: [
        { room: 'Living Room', dim: "15' 0\" x 20' 0\"" },
        { room: 'Master Bedroom', dim: "12' 0\" x 14' 0\"" },
        { room: 'Guest Bedroom', dim: "11' 0\" x 13' 0\"" },
        { room: 'Kitchen', dim: "10' 0\" x 12' 0\"" },
        { room: 'Balcony', dim: "5' 0\" x 12' 0\"" }
      ],
      breakdown: [
        { label: 'Base Price', value: '₹1,30,00,000' },
        { label: 'Stamp Duty (5%)', value: '₹6,50,000' },
        { label: 'Registration (1%)', value: '₹1,30,000' },
        { label: 'GST (5%)', value: '₹6,50,000' },
        { label: 'Parking Charges', value: '₹2,00,000' },
        { label: 'Maintenance Deposit', value: '₹1,20,000' }
      ]
    },
    3: {
      total: '₹2,25,00,000',
      possession: 'Ready to Move',
      area: '1,850 sqft',
      image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1000&auto=format&fit=crop',
      dimensions: [
        { room: 'Living Room', dim: "18' 0\" x 25' 0\"" },
        { room: 'Master Bedroom', dim: "14' 0\" x 16' 0\"" },
        { room: 'Bedroom 2', dim: "12' 0\" x 14' 0\"" },
        { room: 'Bedroom 3', dim: "11' 0\" x 13' 0\"" },
        { room: 'Kitchen', dim: "12' 0\" x 14' 0\"" },
        { room: 'Balcony', dim: "6' 0\" x 15' 0\"" }
      ],
      breakdown: [
        { label: 'Base Price', value: '₹2,00,00,000' },
        { label: 'Stamp Duty (5%)', value: '₹10,00,000' },
        { label: 'Registration (1%)', value: '₹2,00,000' },
        { label: 'GST (5%)', value: '₹10,00,000' },
        { label: 'Parking Charges', value: '₹3,00,000' },
        { label: 'Maintenance Deposit', value: '₹1,50,000' }
      ]
    }
  };

  const bhkConfigs = bhkConfigsMap[selectedBHK as 1 | 2 | 3] || bhkConfigsMap[1];

  const amenities = [
    { icon: Dumbbell, label: 'Gymnasium', desc: '2000 sq ft' },
    { icon: Waves, label: 'Swimming Pool', desc: 'Olympic size' },
    { icon: Car, label: 'Parking', desc: '2 covered slots' },
    { icon: Shield, label: 'Security', desc: '24/7 CCTV' },
    { icon: TreePine, label: 'Garden', desc: '5000 sq ft' },
    { icon: Home, label: 'Clubhouse', desc: 'Premium' },
    { icon: Baby, label: 'Kids Play Area', desc: 'Safe & fun' },
    { icon: Wind, label: 'Central AC', desc: 'All rooms' },
    { icon: Wifi, label: 'WiFi', desc: 'High speed' },
    { icon: Droplet, label: 'Water Supply', desc: '24/7' },
    { icon: Zap, label: 'Power Backup', desc: '100%' },
    { icon: Flame, label: 'Fire Safety', desc: 'Certified' },
  ];

  const nearbyPlaces = [
    { name: 'Phoenix Mall', type: 'Shopping', distance: '1.2 km', time: '5 min', rating: 4.5 },
    { name: 'Apollo Hospital', type: 'Healthcare', distance: '2.8 km', time: '10 min', rating: 4.8 },
    { name: 'DPS School', type: 'Education', distance: '800 m', time: '3 min', rating: 4.6 },
    { name: 'Metro Station', type: 'Transit', distance: '500 m', time: '2 min', rating: 4.3 },
  ];

  return (
    <IPhoneFrame>
      <div className="h-full bg-black relative overflow-hidden">
        {/* Full-Screen Vertical Scroll Video Reels */}
        <div 
          ref={scrollContainerRef}
          className="h-full overflow-y-auto snap-y snap-mandatory" 
          style={{ scrollbarWidth: 'none' }}
        >
          {mockProperties.map((property, index) => {
            const isPropertyLiked = state.wishlist.includes(property.id);
            
            return (
              <VideoReelItem
                key={property.id}
                property={property}
                isActive={index === currentPropertyIndex}
                isPropertyLiked={isPropertyLiked}
                index={index}
                totalItems={mockProperties.length}
                onToggleWishlist={() => toggleWishlist(property.id)}
                onPropertyChange={() => setCurrentPropertyIndex(index)}
              />
            );
          })}
        </div>

        {/* Top Bar - Back & Map Buttons */}
        <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 pt-14 pb-4 bg-gradient-to-b from-black/50 to-transparent">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center active:scale-90 transition-transform"
          >
            <ChevronUp className="w-6 h-6 text-white rotate-180" />
          </button>

          {/* Map Button - Switch to Map View */}
          <button
            onClick={() => {
              // Don't save scroll position when navigating to Map as it's a "view change"
              shouldSaveScrollRef.current = false;
              navigate('map');
            }}
            className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full active:scale-95 transition-transform"
          >
            <Map className="w-5 h-5 text-white" strokeWidth={1.5} />
            <span className="text-white text-sm">Map</span>
          </button>
        </div>

        {/* Floating Details Button - Shows when sheet is hidden */}
        {sheetState === 'hidden' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-6 left-6 right-6 z-40"
          >
            <button
              onClick={() => setSheetState('collapsed')}
              className="w-full bg-white/10 backdrop-blur-sm border border-white/30 text-white py-2.5 rounded-full active:scale-95 transition-transform text-sm"
            >
              Details
            </button>
          </motion.div>
        )}

        {/* Draggable Bottom Sheet */}
        <motion.div
          drag="y"
          dragConstraints={{ top: snapPoints.expanded, bottom: snapPoints.hidden }}
          dragElastic={0.1}
          onDragEnd={handleDragEnd}
          animate={{ y: snapPoints[sheetState] }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-50"
          style={{ 
            height: `${window.innerHeight - snapPoints.expanded}px`,
            touchAction: 'none'
          }}
        >
          {/* Drag Handle */}
          <div className="flex justify-center pt-3 pb-2 cursor-grab active:cursor-grabbing">
            <div className="w-12 h-1 bg-gray-300 rounded-full" />
          </div>

          {/* Horizontal Scrollable Tab Navigation */}
          <div className="border-b border-gray-200 overflow-x-auto scrollbar-hide sticky top-0 bg-white z-10">
            <div className="flex px-4 gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-3 whitespace-nowrap transition-colors border-b-2 ${
                      activeTab === tab.id
                        ? 'border-black text-black'
                        : 'border-transparent text-gray-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                    <span className="text-xs tracking-widest">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content Area - Scrollable */}
          <div className="overflow-y-auto px-6 py-4" style={{ height: 'calc(100% - 230px)', paddingBottom: '80px' }}>
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-6 pb-6">
                <div>
                  <h2 className="text-xl mb-1" style={{ fontFamily: "'Libre Baskerville', serif" }}>{property.price}</h2>
                  <p className="text-[10px] text-gray-400 tracking-widest uppercase mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>{property.location}</p>
                  <div className="flex items-center gap-6 text-[10px] font-bold tracking-wider uppercase text-gray-500" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    <div className="flex items-center gap-1.5">
                      <Bed className="w-3.5 h-3.5 text-gray-300" strokeWidth={1.5} />
                      <span>{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bath className="w-3.5 h-3.5 text-gray-300" strokeWidth={1.5} />
                      <span>{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Maximize className="w-3.5 h-3.5 text-gray-300" strokeWidth={1.5} />
                      <span>{property.area} sqft</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-[9px] text-gray-400 tracking-[0.2em] font-bold uppercase mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>PROPERTY TYPE</h3>
                  <div className="flex gap-2">
                    <div className="px-4 py-2 bg-black text-white rounded-none text-[10px] font-bold tracking-widest uppercase">
                      {property.type === 'buy' ? 'For Sale' : 'For Rent'}
                    </div>
                    <div className="px-4 py-2 border border-gray-100 text-black rounded-none text-[10px] font-bold tracking-widest uppercase">
                      Apartment
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-[9px] text-gray-400 tracking-[0.2em] font-bold uppercase mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>DESCRIPTION</h3>
                  <p className="text-[12px] text-gray-600 leading-relaxed font-light">
                    Experience luxury living in this stunning {property.beds}-bedroom apartment. 
                    Located in the heart of {property.location}, this property offers modern amenities, 
                    spacious interiors, and breathtaking views.
                  </p>
                </div>
              </div>
            )}

            {/* VASTU TAB */}
            {activeTab === 'vastu' && (
              <div className="space-y-6 pb-6">
                <div className="text-center py-6">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-none border-[0.5px] border-gray-200 flex items-center justify-center relative">
                    <div className="absolute inset-2 border-[0.5px] border-gray-100" />
                    <span className="text-[20px] font-light" style={{ fontFamily: "'Libre Baskerville', serif" }}>85%</span>
                  </div>
                  <h3 className="text-[10px] font-bold tracking-widest uppercase mb-1">Vastu Compliance</h3>
                  <p className="text-[9px] text-gray-400 tracking-[0.15em] uppercase">Architectural Excellence</p>
                </div>

                <div>
                  <h3 className="text-[9px] text-gray-400 tracking-[0.2em] font-bold uppercase mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>COMPLIANT FEATURES</h3>
                  <div className="space-y-3">
                    {['Main entrance faces East', 'Kitchen in Southeast', 'Master bedroom in Southwest', 'Prayer room in Northeast'].map((item) => (
                      <div key={item} className="flex items-center gap-3 text-[11px] text-gray-600">
                        <Check className="w-3.5 h-3.5 text-[#00A859]" strokeWidth={2} />
                        <span className="uppercase tracking-wider">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-none border border-gray-100">
                  <h3 className="text-[9px] text-gray-400 tracking-[0.2em] font-bold uppercase mb-2">VASTU CONSULTATION</h3>
                  <p className="text-[11px] text-gray-500 mb-4 leading-relaxed">Get personalized Vastu advice from our certified architectural experts.</p>
                  <button className="w-full bg-black text-white py-3 rounded-none text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-gray-900 transition-colors">
                    Book Consultation - ₹499
                  </button>
                </div>
              </div>
            )}

            {/* AMENITIES TAB */}
            {activeTab === 'amenities' && (
              <div className="space-y-6 pb-6">
                <h3 className="text-[9px] text-gray-400 tracking-[0.2em] font-bold uppercase mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>PREMIUM AMENITIES</h3>
                <div className="grid grid-cols-2 gap-4">
                  {amenities.map((amenity) => {
                    const Icon = amenity.icon;
                    return (
                      <div key={amenity.label} className="border border-gray-100 rounded-none p-4 group hover:border-black transition-colors">
                        <Icon className="w-5 h-5 mb-3 text-gray-300 group-hover:text-black transition-colors" strokeWidth={1.2} />
                        <p className="text-[10px] font-bold tracking-widest uppercase mb-1">{amenity.label}</p>
                        <p className="text-[9px] text-gray-400 leading-tight uppercase tracking-tighter">{amenity.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* PRICING TAB - Unified Floor Plan & Dimensions */}
            {activeTab === 'pricing' && (
              <div className="space-y-8 pb-6 animate-in fade-in duration-500">
                {/* Configuration Toggle */}
                <div>
                  <h3 className="text-[9px] text-gray-400 tracking-[0.2em] font-bold uppercase mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>Select Layout</h3>
                  <div className="flex gap-2">
                    {[1, 2, 3].map((bhk) => (
                      <button
                        key={bhk}
                        onClick={() => setSelectedBHK(bhk)}
                        className={`flex-1 py-3 rounded-none text-[10px] font-bold tracking-[0.2em] uppercase transition-all border ${
                          selectedBHK === bhk
                            ? 'bg-black text-white border-black'
                            : 'border-gray-100 text-gray-400 hover:border-gray-300'
                        }`}
                        style={{ fontFamily: 'Montserrat, sans-serif' }}
                      >
                        {bhk} BHK
                      </button>
                    ))}
                  </div>
                </div>

                {/* Floor Plan Display */}
                <div className="space-y-6">
                  <div className="flex items-end justify-between border-b border-gray-100 pb-2">
                    <div>
                      <h4 className="text-[11px] font-bold tracking-widest uppercase text-black" style={{ fontFamily: 'Montserrat, sans-serif' }}>{selectedBHK} BHK Configuration</h4>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">{bhkConfigs.area} Total Area</p>
                    </div>
                    <div className="text-[16px] font-normal text-black" style={{ fontFamily: "'Libre Baskerville', serif" }}>
                      {bhkConfigs.total}
                    </div>
                  </div>

                  {/* Floor Plan Image */}
                  <div className="relative aspect-square w-full bg-[#fcfcfc] border border-gray-50 overflow-hidden group">
                    <ImageWithFallback 
                      src={bhkConfigs.image}
                      alt={`${selectedBHK} BHK Floor Plan`}
                      className="w-full h-full object-cover opacity-80 mix-blend-multiply group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-white/5 backdrop-blur-[1px] pointer-events-none" />
                    <div className="absolute top-4 right-4 flex gap-2">
                      <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 border border-black/5 text-[8px] font-bold tracking-[0.2em] uppercase shadow-sm">
                        3D View
                      </div>
                    </div>
                  </div>

                  {/* Room Dimensions Table */}
                  <div className="space-y-4">
                    <button 
                      onClick={() => setShowDimensions(!showDimensions)}
                      className="w-full flex items-center justify-between py-2 border-b border-gray-100 group"
                    >
                      <h3 className="text-[9px] text-gray-400 tracking-[0.2em] font-bold uppercase group-hover:text-black transition-colors" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                        Room Size {showDimensions ? '- Hide' : '- View More'}
                      </h3>
                      <ChevronUp className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-300 ${showDimensions ? '' : 'rotate-180'}`} />
                    </button>
                    
                    <AnimatePresence>
                      {showDimensions && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="grid grid-cols-1 gap-px bg-gray-100 border border-gray-100 mt-2">
                            {bhkConfigs.dimensions.map((room, idx) => (
                              <div key={idx} className="flex items-center justify-between bg-white px-4 py-3">
                                <span className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">{room.room}</span>
                                <span className="text-[12px] font-normal text-black" style={{ fontFamily: "'Libre Baskerville', serif" }}>{room.dim}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Detailed Price Breakdown */}
                <div className="space-y-4 pt-4">
                  <button 
                    onClick={() => setShowPriceSummary(!showPriceSummary)}
                    className="w-full flex items-center justify-between py-2 border-b border-gray-100 group"
                  >
                    <h3 className="text-[9px] text-gray-400 tracking-[0.2em] font-bold uppercase group-hover:text-black transition-colors" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Price Summary {showPriceSummary ? '- Hide' : '- View More'}
                    </h3>
                    <ChevronUp className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-300 ${showPriceSummary ? '' : 'rotate-180'}`} />
                  </button>

                  <div className="space-y-3">
                    <AnimatePresence>
                      {showPriceSummary && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden space-y-3"
                        >
                          {bhkConfigs.breakdown.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-[11px]">
                              <span className="text-gray-400 uppercase tracking-wider">{item.label}</span>
                              <span className="text-gray-900 font-medium tracking-wide">{item.value}</span>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                    
                    <div className="flex justify-between items-center text-[10px] mb-2">
                      <span className="text-gray-400 uppercase tracking-[0.2em]">Possession</span>
                      <span className="text-black font-bold uppercase tracking-widest">{bhkConfigs.possession}</span>
                    </div>
                    <div className="border-t border-black pt-4 mt-2 flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Estimated Total</span>
                      <span className="text-[18px] text-[#00A859] font-normal" style={{ fontFamily: "'Libre Baskerville', serif" }}>{bhkConfigs.total}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#fcfcfc] p-5 border border-gray-100">
                  <h3 className="text-[9px] text-gray-400 tracking-[0.2em] font-bold uppercase mb-3">FLEXIBLE PAYMENT PLANS</h3>
                  <div className="space-y-2.5">
                    {['20:80 Payment Plan Available', 'Construction-Linked Milestone Plan', 'All Major Bank Loans Pre-Approved'].map((plan, i) => (
                      <div key={i} className="flex items-center gap-3 text-[10px] text-gray-500 uppercase tracking-wider">
                        <Check className="w-3 h-3 text-black" />
                        <span>{plan}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* LOCATION TAB */}
            {activeTab === 'location' && (
              <div className="space-y-8 pb-6">
                <div className="flex gap-2 flex-wrap">
                  <div className="px-3 py-1.5 bg-black text-white rounded-none text-[9px] font-bold tracking-widest uppercase">
                    9.4 Location Score
                  </div>
                  <div className="px-3 py-1.5 border border-gray-100 text-black rounded-none text-[9px] font-bold tracking-widest uppercase">
                    8.7 Walkability
                  </div>
                </div>

                <div className="relative aspect-video w-full bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop')] bg-cover opacity-40 mix-blend-luminosity" />
                  <div className="relative z-10 bg-white/90 px-4 py-2 border border-black/5 text-[10px] font-bold tracking-[0.2em] uppercase">
                    Interact with Map
                  </div>
                </div>

                <div>
                  <h3 className="text-[9px] text-gray-400 tracking-[0.2em] font-bold uppercase mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>NEARBY LANDMARKS</h3>
                  <div className="space-y-3">
                    {nearbyPlaces.map((place) => (
                      <div key={place.name} className="border-b border-gray-50 pb-4 last:border-0">
                        <div className="flex justify-between items-start mb-1">
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wide">{place.name}</p>
                            <p className="text-[9px] text-gray-400 uppercase tracking-wider">{place.type}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[11px] font-medium">{place.distance}</p>
                            <p className="text-[9px] text-gray-400">{place.time}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-black fill-black" />
                          <span className="text-[10px] font-medium">{place.rating}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SELLER TAB */}
            {activeTab === 'seller' && (
              <div className="space-y-6 pb-6">
                <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
                  <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden">
                    <ImageWithFallback 
                      src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop"
                      alt="Agent"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-[14px] font-bold uppercase tracking-wide">Robert Fox</h3>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-2">Premium Partner</p>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-black text-white text-[8px] font-bold uppercase tracking-wider">Verified</span>
                      <div className="flex items-center gap-0.5">
                        <Star className="w-3 h-3 text-black fill-black" />
                        <span className="text-[10px] font-bold">4.9</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 p-3 text-center">
                    <p className="text-[16px] font-serif mb-1">128</p>
                    <p className="text-[8px] text-gray-400 uppercase tracking-widest">Properties Sold</p>
                  </div>
                  <div className="bg-gray-50 p-3 text-center">
                    <p className="text-[16px] font-serif mb-1">5+ Yrs</p>
                    <p className="text-[8px] text-gray-400 uppercase tracking-widest">Experience</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full bg-black text-white py-3.5 flex items-center justify-center gap-2 uppercase tracking-[0.15em] text-[10px] font-bold hover:bg-gray-900 transition-colors">
                    <Phone className="w-4 h-4" />
                    Call Agent
                  </button>
                  <button className="w-full bg-white border border-black text-black py-3.5 flex items-center justify-center gap-2 uppercase tracking-[0.15em] text-[10px] font-bold hover:bg-gray-50 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    Send Message
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </IPhoneFrame>
  );
}
