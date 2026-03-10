import IPhoneFrame from './IPhoneFrame';
import BottomNav from './BottomNav';
import TopHeader from './TopHeader';
import { AppState, Screen, Property } from '../App';
import { mockProperties } from '../data/mockData';
import { useState, useRef } from 'react';
import { motion, PanInfo } from 'motion/react';
import { ChevronUp, MapPin, Play, Eye, Phone, MessageCircle, Building, Compass, Star, IndianRupee, Users, Calendar, Calculator, Check, X } from 'lucide-react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
}

export default function MapView({ state, navigate }: ScreenProps) {
  // Snap points: 'peek' | 'collapsed' | 'half' | 'expanded'
  const [sheetState, setSheetState] = useState<'peek' | 'collapsed' | 'half' | 'expanded'>('collapsed');
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
  const [showDetailsSheet, setShowDetailsSheet] = useState(false);
  const [detailsSheetHeight, setDetailsSheetHeight] = useState(80); // percentage
  const [videoDetailSheet, setVideoDetailSheet] = useState<'collapsed' | 'expanded'>('collapsed');
  const [activeTab, setActiveTab] = useState('overview');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showEMICalculator, setShowEMICalculator] = useState(false);
  const [selectedBHK, setSelectedBHK] = useState(2);
  const [loanAmount, setLoanAmount] = useState(5000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [loanTenure, setLoanTenure] = useState(20);
  
  // Filter properties for map (using first 8 for demo)
  const mapProperties = mockProperties.slice(0, 8);
  
  // Property clusters for map pins
  const propertyClusters = [
    { x: 25, y: 80, count: 12, label: '$1.2k+' },
    { x: 60, y: 120, count: 8, label: '$1.5k+' },
    { x: 35, y: 180, count: 23, label: '$1.1k+' },
    { x: 75, y: 160, count: 15, label: '$1.8k+' },
    { x: 50, y: 230, count: 31, label: '$1.3k+' },
  ];

  // Snap points in pixels from bottom (negative y values)
  const snapPoints = {
    peek: 560,      // Almost hidden, just peek bar visible
    collapsed: 480, // Show button
    half: 280,      // Show 2-3 properties
    expanded: 50,   // Nearly full screen
  };

  const handleDragEnd = (event: any, info: PanInfo) => {
    const velocity = info.velocity.y;
    const offset = info.offset.y;
    
    // Determine next state based on velocity and current position
    if (sheetState === 'peek') {
      if (offset < -100 || velocity < -500) {
        setSheetState('collapsed');
      }
    } else if (sheetState === 'collapsed') {
      if (offset < -100 || velocity < -500) {
        setSheetState('half');
      } else if (offset > 50 || velocity > 500) {
        setSheetState('peek');
      }
    } else if (sheetState === 'half') {
      if (offset < -100 || velocity < -500) {
        setSheetState('expanded');
      } else if (offset > 100 || velocity > 500) {
        setSheetState('collapsed');
      }
    } else if (sheetState === 'expanded') {
      if (offset > 100 || velocity > 500) {
        setSheetState('half');
      }
    }
  };

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white">
        <TopHeader onSearch={() => navigate('search')} />

        {/* Mini filter */}
        <div className="px-6 py-3 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-sm">
              <span className="text-black">128 properties</span>
              <span className="text-gray-500"> in this area</span>
            </div>
          </div>
          <button className="text-xs text-gray-600 px-3 py-1.5 border border-gray-300 rounded-full">
            Filter
          </button>
        </div>

        {/* Map area */}
        <div className="flex-1 relative bg-gray-100 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            Map View
          </div>

          {/* Property cluster pins */}
          {propertyClusters.map((cluster, idx) => (
            <div
              key={idx}
              className="absolute bg-white border-2 border-black px-3 py-1.5 rounded-full text-xs cursor-pointer shadow-md"
              style={{ left: `${cluster.x}%`, top: `${cluster.y}px` }}
            >
              {cluster.label}
            </div>
          ))}

          {/* Draggable Bottom Sheet */}
          <motion.div
            drag="y"
            dragConstraints={{ top: 0, bottom: 560 }}
            dragElastic={0.05}
            onDragEnd={handleDragEnd}
            animate={{
              y: snapPoints[sheetState],
            }}
            transition={{
              type: "spring",
              damping: 30,
              stiffness: 300,
            }}
            className="absolute left-0 right-0 bg-white rounded-t-3xl shadow-2xl"
            style={{ top: '0px', height: '100%' }}
          >
            {/* Drag Handle */}
            <div className="flex justify-center pt-3 pb-2 cursor-grab active:cursor-grabbing">
              <div className="w-10 h-1 bg-gray-300 rounded-full"></div>
            </div>

            {/* Peek View - Minimal Bar */}
            {sheetState === 'peek' && (
              <div className="px-6 py-3">
                <button
                  onClick={() => setSheetState('collapsed')}
                  className="w-full text-center text-sm text-gray-700"
                >
                  <MapPin className="w-4 h-4 inline mr-1.5" strokeWidth={1.5} />
                  {mapProperties.length} rentals available
                </button>
              </div>
            )}

            {/* Collapsed View - Property Count Button */}
            {sheetState === 'collapsed' && (
              <div className="px-6 py-4">
                <button
                  onClick={() => setSheetState('half')}
                  className="w-full bg-black text-white rounded-full py-3 flex items-center justify-center gap-2"
                >
                  <span>{mapProperties.length} properties available</span>
                  <ChevronUp className="w-4 h-4" strokeWidth={2} />
                </button>
              </div>
            )}

            {/* Half Expanded View - Horizontal Property Cards with Images */}
            {sheetState === 'half' && (
              <div className="px-6 pb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-sm">
                    <span className="text-black">{mapProperties.length} properties</span>
                  </div>
                  <button
                    onClick={() => setSheetState('expanded')}
                    className="text-xs text-gray-600 px-3 py-1.5 border border-gray-300 rounded-full"
                  >
                    See all
                  </button>
                </div>

                {/* Horizontal Scrollable Property Cards */}
                <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6 overflow-y-visible" style={{ scrollbarWidth: 'none', height: 'auto' }}>
                  {mapProperties.slice(0, 5).map((property) => (
                    <div
                      key={property.id}
                      onClick={() => navigate('property-details', { selectedProperty: property })}
                      className="flex-shrink-0 w-44 bg-white border border-gray-200 rounded-xl overflow-hidden cursor-pointer active:scale-95 transition-transform"
                    >
                      <div className="w-full h-52 bg-gradient-to-br from-gray-300 to-gray-400" />
                      <div className="p-2.5">
                        <div className="text-sm mb-1">{property.price}</div>
                        <div className="text-xs text-gray-600 mb-1 line-clamp-1">{property.title}</div>
                        <div className="flex gap-2 text-xs text-gray-500">
                          <span>{property.beds}bd</span>
                          <span>{property.baths}ba</span>
                          <span>{property.area}sqft</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Expanded View - Vertical Property List with Images */}
            {sheetState === 'expanded' && (
              <div className="px-6 pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-lg">{mapProperties.length} properties</span>
                    <span className="text-gray-500 text-sm ml-2">in this area</span>
                  </div>
                  <button
                    onClick={() => setSheetState('half')}
                    className="text-sm text-gray-600"
                  >
                    Collapse
                  </button>
                </div>

                {/* Scrollable Property Cards with Full Images */}
                <div className="space-y-3 overflow-y-auto" style={{ maxHeight: '550px' }}>
                  {mapProperties.map((property, index) => (
                    <div
                      key={property.id}
                      className="bg-white border border-gray-200 rounded-2xl overflow-hidden"
                    >
                      {/* Video Thumbnail with Overlays */}
                      <div 
                        className="relative w-full h-72 bg-gradient-to-br from-gray-300 to-gray-400 cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedVideoIndex(index);
                          setShowVideoPlayer(true);
                        }}
                      >
                        {/* Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full border-2 border-white/80 flex items-center justify-center bg-black/20 backdrop-blur-sm">
                            <Play className="w-7 h-7 text-white fill-white ml-1" />
                          </div>
                        </div>

                        {/* Top left badge */}
                        {property.tag && (
                          <div className="absolute top-3 left-3 bg-black text-white px-3 py-1.5 rounded-lg text-xs">
                            {property.tag}
                          </div>
                        )}

                        {/* Duration badge */}
                        {property.duration && (
                          <div className="absolute top-3 right-3 bg-black/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-xs">
                            {property.duration}
                          </div>
                        )}

                        {/* Bottom gradient */}
                        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                        {/* Bottom stats */}
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                          <div className="flex items-center gap-2 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                            <Eye className="w-4 h-4" />
                            <span className="text-sm">{property.views}</span>
                          </div>
                          <div className="flex items-center gap-2 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                            <Phone className="w-4 h-4" />
                            <span className="text-sm">{property.calls}</span>
                          </div>
                        </div>
                      </div>

                      {/* Property Info */}
                      <div className="p-4">
                        <div className="mb-2">{property.price}</div>
                        <div className="text-sm text-gray-600 mb-1">{property.title}</div>
                        <div className="text-xs text-gray-500 mb-3">{property.location}</div>
                        <div className="flex gap-3 text-xs text-gray-500">
                          <span>{property.beds} beds</span>
                          <span>{property.baths} baths</span>
                          <span>{property.area} sqft</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        <BottomNav activeTab="map" onNavigate={navigate} />
      </div>

      {/* Full-Screen Instagram Reels-style Video Player */}
      {showVideoPlayer && (
        <div className="absolute inset-0 bg-black z-50">
          {/* Vertical scrolling video container */}
          <div className="h-full overflow-y-auto snap-y snap-mandatory" style={{ scrollbarWidth: 'none' }}>
            {mapProperties.map((property, index) => (
              <div 
                key={property.id} 
                className="h-full snap-start relative flex items-center justify-center"
                style={{ minHeight: '100vh' }}
              >
                {/* Video Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900" />

                {/* Close Button */}
                {index === selectedVideoIndex && (
                  <button
                    onClick={() => setShowVideoPlayer(false)}
                    className="absolute top-14 left-6 z-50 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center"
                  >
                    <ChevronUp className="w-6 h-6 text-white rotate-180" />
                  </button>
                )}

                {/* Video counter */}
                <div className="absolute top-14 right-6 z-50 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full text-white text-sm">
                  {index + 1} / {mapProperties.length}
                </div>

                {/* Property badge */}
                {property.tag && (
                  <div className="absolute top-28 left-6 bg-white text-black px-3 py-1.5 rounded-lg text-sm z-10">
                    {property.tag}
                  </div>
                )}

                {/* Bottom gradient */}
                <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />

                {/* Property info on video */}
                <div className="absolute bottom-32 left-6 right-24 z-20 text-white">
                  <div className="text-2xl mb-2">{property.price}</div>
                  <div className="text-base mb-1">{property.title}</div>
                  <div className="text-sm text-gray-300 mb-2">{property.location}</div>
                  <div className="flex items-center gap-4 text-sm">
                    <span>{property.beds} beds</span>
                    <span>{property.baths} baths</span>
                    <span>{property.area} sqft</span>
                  </div>
                </div>

                {/* Right side action buttons */}
                <div className="absolute right-6 bottom-44 z-30 flex flex-col gap-5">
                  <button className="flex flex-col items-center gap-1">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Eye className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-white text-xs">{property.views}</span>
                  </button>

                  <button className="flex flex-col items-center gap-1">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-white text-xs">{property.calls}</span>
                  </button>

                  {/* Agent profile */}
                  <button className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 border-2 border-white" />
                </div>

                {/* Draggable Bottom Detail Sheet */}
                <motion.div
                  drag="y"
                  dragConstraints={{ top: -400, bottom: 0 }}
                  dragElastic={0.1}
                  onDragEnd={(e, info) => {
                    if (info.offset.y < -100) {
                      setVideoDetailSheet('expanded');
                    } else if (info.offset.y > 100) {
                      setVideoDetailSheet('collapsed');
                    }
                  }}
                  animate={{
                    y: videoDetailSheet === 'collapsed' ? 0 : -400
                  }}
                  transition={{
                    type: "spring",
                    damping: 30,
                    stiffness: 300
                  }}
                  className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-40"
                  style={{ height: '500px' }}
                >
                  {/* Drag Handle */}
                  <div className="flex justify-center pt-3 pb-3 cursor-grab active:cursor-grabbing">
                    <div className="w-10 h-1 bg-gray-300 rounded-full"></div>
                  </div>

                  {/* Horizontal Scrollable Tabs */}
                  <div className="px-4 mb-4">
                    <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
                      {[
                        { id: 'overview', label: 'Overview' },
                        { id: 'vastu', label: 'Vastu' },
                        { id: 'amenities', label: 'Amenities' },
                        { id: 'map', label: 'Map & Surround' },
                        { id: 'floorplan', label: 'Floor Plan & Price' },
                        { id: 'schedule', label: 'Schedule Appointment' },
                        { id: 'callback', label: 'Request Call Back' }
                      ].map(tab => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-colors ${
                            activeTab === tab.id
                              ? 'bg-black text-white'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tab Content */}
                  <div className="px-6 overflow-y-auto" style={{ height: 'calc(100% - 100px)' }}>
                    {activeTab === 'overview' && (
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-lg mb-2">Property Overview</h3>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {property.title} is a beautiful {property.beds} bedroom, {property.baths} bathroom property located in {property.location}. 
                            This {property.area} sqft property features modern amenities and spacious living areas perfect for families.
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="border border-gray-200 rounded-xl p-3">
                            <div className="text-xs text-gray-500">Bedrooms</div>
                            <div className="text-sm mt-1">{property.beds}</div>
                          </div>
                          <div className="border border-gray-200 rounded-xl p-3">
                            <div className="text-xs text-gray-500">Bathrooms</div>
                            <div className="text-sm mt-1">{property.baths}</div>
                          </div>
                          <div className="border border-gray-200 rounded-xl p-3">
                            <div className="text-xs text-gray-500">Square Feet</div>
                            <div className="text-sm mt-1">{property.area}</div>
                          </div>
                          <div className="border border-gray-200 rounded-xl p-3">
                            <div className="text-xs text-gray-500">Price</div>
                            <div className="text-sm mt-1">{property.price}</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'vastu' && (
                      <div className="space-y-4">
                        <h3 className="text-lg mb-2">Vastu Compliance</h3>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between py-2 border-b border-gray-100">
                            <span className="text-sm text-gray-700">Main Door Direction</span>
                            <span className="text-sm">East Facing ✓</span>
                          </div>
                          <div className="flex items-center justify-between py-2 border-b border-gray-100">
                            <span className="text-sm text-gray-700">Kitchen Placement</span>
                            <span className="text-sm">South-East ✓</span>
                          </div>
                          <div className="flex items-center justify-between py-2 border-b border-gray-100">
                            <span className="text-sm text-gray-700">Master Bedroom</span>
                            <span className="text-sm">South-West ✓</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'amenities' && (
                      <div className="space-y-4">
                        <h3 className="text-lg mb-2">Amenities</h3>
                        <div className="grid grid-cols-2 gap-3">
                          {['Swimming Pool', 'Gym', 'Parking', 'Garden', 'Security', 'Elevator', 'Power Backup', 'Club House'].map((amenity, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-sm">
                              <div className="w-2 h-2 bg-black rounded-full"></div>
                              {amenity}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'map' && (
                      <div className="space-y-4">
                        <h3 className="text-lg mb-2">Location & Surroundings</h3>
                        <div className="w-full h-48 bg-gray-200 rounded-xl flex items-center justify-center text-gray-500 text-sm">
                          Map View
                        </div>
                        <div className="space-y-2">
                          <div className="text-sm"><span className="text-gray-500">School:</span> 0.5 km</div>
                          <div className="text-sm"><span className="text-gray-500">Hospital:</span> 1.2 km</div>
                          <div className="text-sm"><span className="text-gray-500">Metro Station:</span> 0.8 km</div>
                          <div className="text-sm"><span className="text-gray-500">Shopping Mall:</span> 2.0 km</div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'floorplan' && (
                      <div className="space-y-4">
                        <h3 className="text-lg mb-2">Floor Plan & Pricing</h3>
                        <div className="w-full h-64 bg-gray-200 rounded-xl flex items-center justify-center text-gray-500 text-sm">
                          Floor Plan Image
                        </div>
                        <div className="border border-gray-200 rounded-xl p-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-600">Base Price</span>
                            <span className="text-lg">{property.price}</span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">Price per sqft</span>
                            <span>$85/sqft</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'schedule' && (
                      <div className="space-y-4">
                        <h3 className="text-lg mb-2">Schedule Appointment</h3>
                        <div className="space-y-3">
                          <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm"
                          />
                          <input
                            type="email"
                            placeholder="Email"
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm"
                          />
                          <input
                            type="tel"
                            placeholder="Phone Number"
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm"
                          />
                          <input
                            type="date"
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm"
                          />
                          <button className="w-full bg-black text-white py-3 rounded-xl">
                            Schedule Visit
                          </button>
                        </div>
                      </div>
                    )}

                    {activeTab === 'callback' && (
                      <div className="space-y-4">
                        <h3 className="text-lg mb-2">Request Call Back</h3>
                        <p className="text-sm text-gray-600 mb-4">
                          Leave your details and our agent will call you back shortly.
                        </p>
                        <div className="space-y-3">
                          <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm"
                          />
                          <input
                            type="tel"
                            placeholder="Phone Number"
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm"
                          />
                          <select className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm">
                            <option>Preferred Time</option>
                            <option>Morning (9 AM - 12 PM)</option>
                            <option>Afternoon (12 PM - 4 PM)</option>
                            <option>Evening (4 PM - 8 PM)</option>
                          </select>
                          <button className="w-full bg-black text-white py-3 rounded-xl">
                            Request Call Back
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      )}
    </IPhoneFrame>
  );
}