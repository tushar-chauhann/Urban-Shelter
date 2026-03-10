import IPhoneFrame from './IPhoneFrame';
import TopHeader from './TopHeader';
import BottomNav from './BottomNav';
import PropertyCard from './PropertyCard';
import { AppState, Screen, Property } from '../App';
import { ChevronDown, SlidersHorizontal, Search, ArrowRight } from 'lucide-react';
import { sections } from '../data/mockData';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
}

export default function HomeBuy({ state, navigate }: ScreenProps) {
  const buySections = sections.buy;

  const handlePropertyClick = (property: Property) => {
    navigate('property-details', { selectedProperty: property });
  };

  const handleVideoClick = (property: Property) => {
    navigate('video-reel', { selectedProperty: property });
  };

  const handleViewAll = (sectionTitle: string) => {
    navigate('listings-buy', { selectedSection: sectionTitle });
  };

  const getSectionStats = (properties: Property[]) => {
    if (properties.length === 0) return { priceRange: '', areaRange: '' };
    
    const areas = properties.map(p => p.area);
    const minArea = Math.min(...areas);
    const maxArea = Math.max(...areas);
    
    // Extract numeric values from price strings
    const prices = properties.map(p => {
      const match = p.price.match(/[\d.]+/);
      return match ? parseFloat(match[0]) : 0;
    });
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    
    return {
      priceRange: `₹${minPrice}Cr - ₹${maxPrice}Cr`,
      areaRange: `${minArea.toLocaleString()}-${maxArea.toLocaleString()} sq ft`
    };
  };

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white">
        <TopHeader 
          onSearch={() => navigate('search')} 
          activeTab="buy"
          onTabChange={(tab) => tab === 'rent' ? navigate('home-rent') : null}
        />

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-20 scrollbar-hide bg-white">
          {buySections.map((section, idx) => (
            <div key={idx} className="mb-14 last:mb-24">
              {/* Section Header - Sotheby's Editorial Style */}
              <div className="mb-6 group px-6">
                <div className="flex items-end justify-between mb-3">
                  <div>
                    <h2 className="text-xl font-normal text-gray-900 leading-tight tracking-tight" style={{ fontFamily: "'Libre Baskerville', serif" }}>
                      {section.title}
                    </h2>
                    {/* Emerald Green Micro-statistics */}
                    <div className="flex items-center gap-2.5 mt-2">
                      <div className="bg-[#00A859]/5 px-2 py-0.5 rounded-sm border border-[#00A859]/20">
                        <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-[#00A859] block leading-none" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                          {section.properties.length} EXCLUSIVES
                        </span>
                      </div>
                      <span className="text-[9px] font-bold tracking-[0.15em] uppercase text-gray-400" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                        {getSectionStats(section.properties).priceRange}
                      </span>
                    </div>
                  </div>
                  <button 
                    className="flex items-center gap-1 group pb-0.5"
                    onClick={() => handleViewAll(section.title)}
                  >
                    <span className="text-[9px] uppercase tracking-[0.2em] text-gray-400 group-hover:text-black transition-colors font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      View All
                    </span>
                    <ArrowRight className="w-2.5 h-2.5 text-gray-300 group-hover:text-black transition-colors -rotate-45 group-hover:rotate-0 duration-300" strokeWidth={1.5} />
                  </button>
                </div>
                <div className="w-full h-[1px] bg-gray-100 group-hover:bg-gray-200 transition-colors" />
              </div>

              {/* Horizontal Luxury Scroll - exactly 7 videos logic - Restored previous padding */}
              <div className="flex overflow-x-auto gap-6 pb-6 scrollbar-hide snap-x snap-mandatory">
                {/* We show 7 items. If data is less, we repeat to fulfill the 7-video UI request visually */}
                {Array.from({ length: 7 }).map((_, i) => {
                  const property = section.properties[i % section.properties.length];
                  if (!property) return null;
                  return (
                    <div key={`${property.id}-${i}`} className="flex-shrink-0 w-[160px] snap-start animate-fadeIn first:ml-6 last:mr-6">
                      <PropertyCard
                        property={property}
                        onClickThumbnail={() => handleVideoClick(property)}
                        onClickCard={() => handlePropertyClick(property)}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <BottomNav activeTab="home-buy" onNavigate={navigate} />
      </div>
    </IPhoneFrame>
  );
}