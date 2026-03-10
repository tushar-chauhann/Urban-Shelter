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

export default function HomeRent({ state, navigate }: ScreenProps) {
  const rentSections = sections.rent;

  const handlePropertyClick = (property: Property) => {
    navigate('property-details', { selectedProperty: property });
  };

  const handleVideoClick = (property: Property) => {
    navigate('video-reel', { selectedProperty: property });
  };

  const handleViewAll = (sectionTitle: string) => {
    navigate('listings-rent', { selectedSection: sectionTitle });
  };

  const getSectionStats = (properties: Property[]) => {
    if (properties.length === 0) return { priceRange: '', areaRange: '' };
    
    const areas = properties.map(p => p.area);
    const minArea = Math.min(...areas);
    const maxArea = Math.max(...areas);
    
    // Extract numeric values from price strings (handle monthly rent format)
    const prices = properties.map(p => {
      const match = p.price.match(/[\d,]+/);
      return match ? parseInt(match[0].replace(/,/g, '')) : 0;
    });
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    
    return {
      priceRange: `₹${(minPrice / 1000).toFixed(0)}K - ₹${(maxPrice / 1000).toFixed(0)}K/month`,
      areaRange: `${minArea.toLocaleString()}-${maxArea.toLocaleString()} sq ft`
    };
  };

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white">
        <TopHeader 
          onSearch={() => navigate('search')} 
          activeTab="rent"
          onTabChange={(tab) => tab === 'buy' ? navigate('home-buy') : null}
        />

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-20">
          {rentSections.map((section, idx) => (
            <div key={idx} className="mb-6">
              {/* Section Header */}
              <div className="px-6 mb-3 pt-2">
                <div className="flex items-center justify-between mb-1">
                  <h2 className="text-xl">{section.title}</h2>
                  <button 
                    className="flex items-center gap-1 text-xs text-gray-600"
                    onClick={() => handleViewAll(section.title)}
                  >
                    <span>View all</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="text-xs text-gray-500">
                  {getSectionStats(section.properties).priceRange} | {getSectionStats(section.properties).areaRange}
                </div>
              </div>

              {/* Horizontal Scroll - Restored previous padding */}
              <div className="flex overflow-x-auto scrollbar-hide gap-5 snap-x snap-mandatory scroll-smooth pl-6 pr-6">
                {section.properties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onClickThumbnail={() => handleVideoClick(property)}
                    onClickCard={() => handlePropertyClick(property)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <BottomNav activeTab="home-buy" onNavigate={navigate} />
      </div>
    </IPhoneFrame>
  );
}