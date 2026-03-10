import IPhoneFrame from './IPhoneFrame';
import BottomNav from './BottomNav';
import { AppState, Screen } from '../App';
import { mockProperties } from '../data/mockData';
import { Heart, Play, Clock, MessageCircle, Phone, Search, ArrowRight, ChevronRight, MapPin } from 'lucide-react';
import { useState } from 'react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
  toggleWishlist: (id: string) => void;
}

export default function Wishlist({ state, navigate, toggleWishlist }: ScreenProps) {
  const [activeTab, setActiveTab] = useState<'properties' | 'searches' | 'activity'>('properties');

  const wishlistedProperties = mockProperties.filter(p => 
    state.wishlist.includes(p.id)
  );

  const savedSearches = [
    { id: 1, location: 'South Mumbai', criteria: '3 BHK • ₹5Cr - ₹8Cr', date: '2d ago' },
    { id: 2, location: 'Bandra West', criteria: 'Sea View • Buy', date: '1w ago' },
    { id: 3, location: 'Worli', criteria: 'Penthouse • Rent', date: '2w ago' },
  ];

  const activities = [
    { id: 1, type: 'whatsapp', title: 'Contacted Agent', subtitle: 'The World Towers', time: '10:30 AM', icon: MessageCircle },
    { id: 2, type: 'view', title: 'Viewed Property', subtitle: 'Lodha Park', time: 'Yesterday', icon: Search },
    { id: 3, type: 'call', title: 'Called Agent', subtitle: 'Rustomjee Paramount', time: '2d ago', icon: Phone },
    { id: 4, type: 'save', title: 'Saved Property', subtitle: 'Piramal Mahalaxmi', time: '3d ago', icon: Heart },
  ];

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white">
        <div className="px-6 pt-16 pb-0 bg-white">
          <h1 className="text-3xl mb-8 text-gray-900 tracking-tight" style={{ fontFamily: "'Libre Baskerville', serif" }}>Saved<br/>Collection</h1>
          <div className="flex gap-8 border-b border-gray-100">

            <button 
              onClick={() => setActiveTab('searches')}
              className={`pb-3 border-b text-[10px] font-bold uppercase tracking-widest transition-colors ${activeTab === 'searches' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-gray-900'}`}
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Searches
            </button>
            <button 
              onClick={() => setActiveTab('activity')}
              className={`pb-3 border-b text-[10px] font-bold uppercase tracking-widest transition-colors ${activeTab === 'activity' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-gray-900'}`}
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Activity
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pb-20">
          {activeTab === 'properties' && (
            wishlistedProperties.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-6 text-center pt-20">
              <div className="w-24 h-24 border border-gray-200 flex items-center justify-center mb-8 rotate-45 bg-gray-50">
                <Heart className="w-10 h-10 text-gray-400 -rotate-45" strokeWidth={1} />
              </div>
              <h2 className="text-2xl mb-2 text-gray-900" style={{ fontFamily: "'Libre Baskerville', serif" }}>Collection Empty</h2>
              <p className="text-[10px] uppercase tracking-widest text-gray-500 max-w-[200px] leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Start curating your personal portfolio of exceptional properties.
              </p>
            </div>
            ) : (
            <div className="px-6 py-4 grid grid-cols-2 gap-4">
              {wishlistedProperties.map((property) => (
                <div key={property.id} className="cursor-pointer group">
                  <div 
                    className="relative w-full aspect-[3/4] bg-gray-200 mb-3 overflow-hidden shadow-sm"
                    onClick={() => navigate('property-details', { selectedProperty: property })}
                  >
                    <img src={property.image} alt={property.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-[1.1]" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent opacity-60" />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(property.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-md flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <Heart className="w-4 h-4 fill-black text-black" />
                    </button>
                    <div className="absolute bottom-3 left-3">
                       <div className="bg-black/80 backdrop-blur-md px-2 py-1 flex items-center gap-1">
                          <Play className="w-2.5 h-2.5 text-white fill-white" />
                          <span className="text-[9px] font-bold text-white uppercase tracking-wider" style={{ fontFamily: 'Montserrat, sans-serif' }}>Video</span>
                       </div>
                    </div>
                  </div>
                  <div className="text-base text-gray-900 leading-tight mb-1" style={{ fontFamily: "'Libre Baskerville', serif" }}>{property.price}</div>
                  <div className="text-[10px] uppercase tracking-wide text-gray-500 flex items-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    <MapPin className="w-2.5 h-2.5 mr-1" />
                    {property.location}
                  </div>
                </div>
              ))}
            </div>
            )
          )}

          {activeTab === 'searches' && (
             <div className="px-6 py-6 space-y-8">
                {/* Saved Filters Section */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-black flex items-center gap-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                            <span className="w-1.5 h-1.5 rounded-full bg-black"></span> Saved Filters
                        </h3>
                        <button className="text-[9px] text-gray-400 hover:text-black transition-colors" style={{ fontFamily: 'Montserrat, sans-serif' }}>Edit</button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {['Sea View', 'Penthouse', '> 4000 Sq.Ft', 'South Mumbai'].map((filter, i) => (
                            <div key={i} className="group relative inline-block">
                                <button 
                                    onClick={() => navigate('home')}
                                    className="pl-4 pr-7 py-2 border border-gray-200 bg-white hover:border-black hover:bg-black hover:text-white transition-all text-[10px] uppercase tracking-wider text-gray-600 rounded-sm active:scale-95 duration-200"
                                >
                                    {filter}
                                </button>
                                <button 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        // Delete logic would go here
                                    }}
                                    className="absolute right-1 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-gray-400 hover:text-red-500 group-hover:text-gray-200 group-hover:hover:text-red-400 transition-colors"
                                >
                                    <span className="sr-only">Remove</span>
                                    <svg width="6" height="6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
                                    </svg>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Map Views Section */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-black flex items-center gap-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                            <MapPin className="w-3 h-3" /> Map Views
                        </h3>
                        <button className="text-[9px] text-gray-400 hover:text-black transition-colors" style={{ fontFamily: 'Montserrat, sans-serif' }}>View All</button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        {['Worli Sea Face', 'Bandra Bandstand'].map((area, i) => (
                            <div 
                                key={i} 
                                onClick={() => navigate('map')}
                                className="bg-gray-100 aspect-video relative group cursor-pointer overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300"
                            >
                                <div className="absolute inset-0 bg-gray-300 opacity-50 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:8px_8px] group-hover:bg-[radial-gradient(#000_1.5px,transparent_1.5px)] transition-all"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center group-hover:scale-110 group-hover:bg-black group-hover:text-white transition-all duration-300 z-10">
                                        <MapPin className="w-4 h-4" />
                                    </div>
                                    <div className="absolute w-8 h-8 bg-black/10 rounded-full animate-ping"></div>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-2 border-t border-gray-100 translate-y-0 group-hover:translate-y-[-2px] transition-transform">
                                    <span className="text-[9px] font-bold uppercase tracking-wide block text-center truncate" style={{ fontFamily: 'Montserrat, sans-serif' }}>{area}</span>
                                </div>
                                <button 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        // Delete logic
                                    }}
                                    className="absolute top-1 right-1 w-6 h-6 flex items-center justify-center bg-white/80 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-all z-20"
                                >
                                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
                                    </svg>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Search History Section */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-black flex items-center gap-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                            <Clock className="w-3 h-3" /> Search History
                        </h3>
                        <button className="text-[9px] text-gray-400 hover:text-black transition-colors" style={{ fontFamily: 'Montserrat, sans-serif' }}>Clear</button>
                    </div>
                    <div className="space-y-3">
                        {savedSearches.map((search) => (
                           <div 
                                key={search.id} 
                                onClick={() => navigate('home')}
                                className="flex items-center justify-between p-3 border border-gray-100 bg-gray-50/30 hover:bg-white hover:border-gray-200 hover:shadow-md transition-all group cursor-pointer active:scale-[0.99] duration-200 relative overflow-hidden"
                           >
                              <div className="flex items-start gap-3 relative z-10">
                                 <div className="w-8 h-8 bg-white border border-gray-200 flex items-center justify-center shrink-0 group-hover:border-black transition-colors">
                                    <Search className="w-3.5 h-3.5 text-gray-400 group-hover:text-black transition-colors" />
                                 </div>
                                 <div>
                                    <h3 className="text-xs font-medium text-gray-900 mb-0.5 group-hover:underline decoration-gray-300 underline-offset-4" style={{ fontFamily: "'Libre Baskerville', serif" }}>{search.location}</h3>
                                    <p className="text-[9px] uppercase tracking-wide text-gray-400" style={{ fontFamily: 'Montserrat, sans-serif' }}>{search.criteria}</p>
                                 </div>
                              </div>
                              <div className="flex items-center gap-3 relative z-10">
                                  <span className="text-[9px] text-gray-300 group-hover:text-gray-500 transition-colors">{search.date}</span>
                                  <button 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        // Delete logic
                                    }}
                                    className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-300 hover:text-red-500 transition-colors"
                                  >
                                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
                                      </svg>
                                  </button>
                              </div>
                           </div>
                        ))}
                    </div>
                </div>
             </div>
          )}

          {activeTab === 'activity' && (
             <div className="bg-white min-h-full pb-10">
                {/* Header */}


                {/* 1. WhatsApp Pings Section */}
                <div className="mb-8 mt-6">
                   <div className="px-6 flex items-center justify-between mb-4">
                      <h3 className="text-[10px] font-bold uppercase tracking-widest text-black flex items-center gap-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                         <MessageCircle className="w-3 h-3" /> WhatsApp Pings
                      </h3>
                      <span className="text-[9px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-500">3</span>
                   </div>
                   
                   {/* Horizontal Scroll Layout */}
                   <div className="flex overflow-x-auto pl-6 pr-6 gap-4 pb-4 snap-x snap-mandatory scrollbar-hide">
                      {activities.filter(a => a.type === 'whatsapp').length > 0 ? (
                         /* duplicating items to show horizontal scrolling capability */
                         [...activities.filter(a => a.type === 'whatsapp'), ...activities.filter(a => a.type === 'whatsapp'), ...activities.filter(a => a.type === 'whatsapp')].map((baseItem, index) => {
                            const item = { ...baseItem, id: `${baseItem.id}-${index}` };
                            const property = mockProperties.find(p => item.subtitle && p.title.includes(item.subtitle)) || mockProperties[index % mockProperties.length];
                            
                            return (
                            <div key={item.id} className="min-w-[85%] snap-center bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group">
                                <div className="h-80 bg-gray-200 relative overflow-hidden">
                                    <img src={property?.image} className="w-full h-full object-cover grayscale contrast-[1.1] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                                    <div className="absolute top-0 right-0 p-3">
                                        <div className="bg-white/90 backdrop-blur-md px-2 py-1 shadow-sm">
                                            <span className="text-[9px] font-bold text-gray-900 tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>{index === 0 ? '10:30 AM' : index === 1 ? 'Yesterday' : '2d ago'}</span>
                                        </div>
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-10">
                                        <div className="flex justify-between items-end">
                                            <div>
                                                <h4 className="text-xl text-white leading-none mb-1" style={{ fontFamily: "'Libre Baskerville', serif" }}>{property?.price}</h4>
                                                <p className="text-[10px] text-white/90 uppercase tracking-widest truncate" style={{ fontFamily: 'Montserrat, sans-serif' }}>{property?.location || item.subtitle}</p>
                                            </div>
                                            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                                <MessageCircle className="w-4 h-4 text-white fill-white" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="p-3 bg-gray-50/50 flex items-center justify-between border-t border-gray-100">
                                   <div className="flex items-center gap-2">
                                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                                      <span className="text-[9px] font-bold uppercase tracking-wider text-gray-500">
                                          {index === 0 ? 'Last message: Is this still available?' : 'Inquiry sent'}
                                      </span>
                                   </div>
                                   <button className="text-[9px] font-bold uppercase tracking-widest text-black border-b border-black pb-0.5 hover:opacity-70 transition-opacity">
                                       Reply
                                   </button>
                                </div>
                            </div>
                         )})
                      ) : (
                         <div className="w-full text-center py-8 border border-dashed border-gray-200 mx-6 bg-gray-50/50">
                            <span className="text-[10px] text-gray-400">No WhatsApp inquiries yet</span>
                         </div>
                      )}
                   </div>
                </div>

                {/* 2. Calls Section */}
                <div className="mb-8 mt-6">
                   <div className="px-6 flex items-center justify-between mb-4">
                      <h3 className="text-[10px] font-bold uppercase tracking-widest text-black flex items-center gap-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                         <Phone className="w-3 h-3" /> Calls Made
                      </h3>
                      <span className="text-[9px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-500">{activities.filter(a => a.type === 'call').length * 3}</span>
                   </div>
                   
                   <div className="flex overflow-x-auto pl-6 pr-6 gap-4 pb-4 snap-x snap-mandatory scrollbar-hide">
                      {activities.filter(a => a.type === 'call').length > 0 ? (
                         [...activities.filter(a => a.type === 'call'), ...activities.filter(a => a.type === 'call'), ...activities.filter(a => a.type === 'call')].map((baseItem, index) => {
                            const item = { ...baseItem, id: `${baseItem.id}-${index}` };
                            const property = mockProperties.find(p => item.subtitle && p.title.includes(item.subtitle)) || mockProperties[(index + 1) % mockProperties.length];
                            
                            return (
                            <div key={item.id} className="min-w-[85%] snap-center bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group">
                                <div className="h-80 bg-gray-200 relative overflow-hidden">
                                    <img src={property?.image} className="w-full h-full object-cover grayscale contrast-[1.1] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                                    <div className="absolute top-0 right-0 p-3">
                                        <div className="bg-white/90 backdrop-blur-md px-2 py-1 shadow-sm">
                                            <span className="text-[9px] font-bold text-gray-900 tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>{index === 0 ? 'Today, 2:00 PM' : 'Yesterday'}</span>
                                        </div>
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-10">
                                        <div className="flex justify-between items-end">
                                            <div>
                                                <h4 className="text-xl text-white leading-none mb-1" style={{ fontFamily: "'Libre Baskerville', serif" }}>{property?.price}</h4>
                                                <p className="text-[10px] text-white/90 uppercase tracking-widest truncate" style={{ fontFamily: 'Montserrat, sans-serif' }}>{property?.location || item.subtitle}</p>
                                            </div>
                                            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform border border-white/20">
                                                <Phone className="w-4 h-4 text-white fill-white" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="p-3 bg-gray-50/50 flex items-center justify-between border-t border-gray-100">
                                   <div className="flex items-center gap-2">
                                      <div className="w-1.5 h-1.5 rounded-full bg-black animate-pulse"></div>
                                      <span className="text-[9px] font-bold uppercase tracking-wider text-gray-500">
                                          {index === 0 ? 'Outgoing Call • 5m 23s' : 'Missed Call'}
                                      </span>
                                   </div>
                                   <button className="text-[9px] font-bold uppercase tracking-widest text-black border-b border-black pb-0.5 hover:opacity-70 transition-opacity">
                                       Call Again
                                   </button>
                                </div>
                            </div>
                         )})
                      ) : (
                         <div className="w-full text-center py-4 border border-dashed border-gray-200 bg-gray-50/50">
                            <span className="text-[10px] text-gray-400">No calls made yet</span>
                         </div>
                      )}
                   </div>
                </div>

                {/* 3. Saved Section */}
                <div className="mb-8 mt-6">
                   <div className="px-6 flex items-center justify-between mb-4">
                      <h3 className="text-[10px] font-bold uppercase tracking-widest text-black flex items-center gap-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                         <Heart className="w-3 h-3" /> Saved Properties
                      </h3>
                      <span className="text-[9px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-500">{activities.filter(a => a.type === 'save').length * 3}</span>
                   </div>

                   <div className="flex overflow-x-auto pl-6 pr-6 gap-4 pb-4 snap-x snap-mandatory scrollbar-hide">
                      {activities.filter(a => a.type === 'save').length > 0 ? (
                         [...activities.filter(a => a.type === 'save'), ...activities.filter(a => a.type === 'save'), ...activities.filter(a => a.type === 'save')].map((baseItem, index) => {
                            const item = { ...baseItem, id: `${baseItem.id}-${index}` };
                            const property = mockProperties.find(p => item.subtitle && p.title.includes(item.subtitle)) || mockProperties[index % mockProperties.length];
                            
                            return (
                            <div key={item.id} className="min-w-[85%] snap-center bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group">
                                <div className="h-80 bg-gray-200 relative overflow-hidden">
                                    <img src={property?.image} className="w-full h-full object-cover grayscale contrast-[1.1] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                                    <div className="absolute top-0 right-0 p-3">
                                        <div className="bg-white/90 backdrop-blur-md px-2 py-1 shadow-sm">
                                            <span className="text-[9px] font-bold text-gray-900 tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>{item.time}</span>
                                        </div>
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-10">
                                        <div className="flex justify-between items-end">
                                            <div>
                                                <h4 className="text-xl text-white leading-none mb-1" style={{ fontFamily: "'Libre Baskerville', serif" }}>{property?.price}</h4>
                                                <p className="text-[10px] text-white/90 uppercase tracking-widest truncate" style={{ fontFamily: 'Montserrat, sans-serif' }}>{property?.location || item.subtitle}</p>
                                            </div>
                                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                                <Heart className="w-4 h-4 fill-black text-black" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="p-3 bg-gray-50/50 flex items-center justify-between border-t border-gray-100">
                                   <div className="flex items-center gap-2">
                                      <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                      <span className="text-[9px] font-bold uppercase tracking-wider text-gray-500">
                                          Saved to Collection
                                      </span>
                                   </div>
                                   <button className="text-[9px] font-bold uppercase tracking-widest text-black border-b border-black pb-0.5 hover:opacity-70 transition-opacity">
                                       View Listing
                                   </button>
                                </div>
                            </div>
                         )})
                      ) : (
                         <div className="w-full text-center py-8 border border-dashed border-gray-200 bg-gray-50/50">
                            <span className="text-[10px] text-gray-400">No properties saved recently</span>
                         </div>
                      )}
                   </div>
                </div>
             </div>
          )}
        </div>

        <BottomNav activeTab="wishlist" onNavigate={navigate} />
      </div>
    </IPhoneFrame>
  );
}