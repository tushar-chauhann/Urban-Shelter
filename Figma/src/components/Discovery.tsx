import IPhoneFrame from './IPhoneFrame';
import BottomNav from './BottomNav';
import PropertyCard from './PropertyCard';
import { AppState, Screen, Property } from '../App';
import { ArrowLeft, Sparkles, TrendingUp, Star, Clock } from 'lucide-react';
import { sections } from '../data/mockData';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
  goBack: () => void;
}

export default function Discovery({ state, navigate, goBack }: ScreenProps) {
  const allProperties = [...sections.buy[0].properties, ...sections.buy[1].properties, ...sections.rent[0].properties];
  
  const featuredCollections = [
    {
      title: 'Trending Properties',
      subtitle: 'Most viewed this week',
      icon: TrendingUp,
      properties: allProperties.slice(0, 4),
      color: 'bg-black'
    },
    {
      title: 'Premium Picks',
      subtitle: 'Handpicked by experts',
      icon: Star,
      properties: allProperties.slice(2, 6),
      color: 'bg-gray-800'
    },
    {
      title: 'New Arrivals',
      subtitle: 'Fresh on the market',
      icon: Clock,
      properties: allProperties.slice(3, 7),
      color: 'bg-gray-700'
    }
  ];

  const handlePropertyClick = (property: Property) => {
    navigate('property-details', { selectedProperty: property });
  };

  const handleVideoClick = (property: Property) => {
    navigate('video-reel', { selectedProperty: property });
  };

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="bg-white px-6 pt-16 pb-5 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors">
              <ArrowLeft className="w-4.5 h-4.5" strokeWidth={1.5} />
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" strokeWidth={1.5} />
              <h1 className="text-xl">Discovery</h1>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-20">
          {/* Hero Section */}
          <div className="px-6 py-8 bg-gradient-to-br from-gray-50 to-white">
            <h2 className="text-2xl mb-2">Explore Curated Collections</h2>
            <p className="text-sm text-gray-600">Premium properties handpicked for you</p>
          </div>

          {/* Collections */}
          {featuredCollections.map((collection, idx) => (
            <div key={idx} className="mb-8">
              {/* Collection Header */}
              <div className="px-6 mb-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-10 h-10 ${collection.color} rounded-xl flex items-center justify-center`}>
                    <collection.icon className="w-5 h-5 text-white" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-lg">{collection.title}</h3>
                    <p className="text-xs text-gray-500">{collection.subtitle}</p>
                  </div>
                </div>
              </div>

              {/* Horizontal Scroll */}
              <div className="flex overflow-x-auto scrollbar-hide gap-5 snap-x snap-mandatory scroll-smooth pl-6 pr-6">
                {collection.properties.map((property) => (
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

          {/* Explore More Section */}
          <div className="px-6 py-8 bg-gray-50 mt-4">
            <h3 className="text-lg mb-4">Explore by Type</h3>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => navigate('home-buy')}
                className="p-4 bg-white rounded-xl border border-gray-200 hover:border-black transition-colors"
              >
                <div className="text-2xl mb-2">🏠</div>
                <div className="text-sm">Buy Property</div>
              </button>
              <button 
                onClick={() => navigate('home-rent')}
                className="p-4 bg-white rounded-xl border border-gray-200 hover:border-black transition-colors"
              >
                <div className="text-2xl mb-2">🔑</div>
                <div className="text-sm">Rent Property</div>
              </button>
              <button 
                onClick={() => navigate('map')}
                className="p-4 bg-white rounded-xl border border-gray-200 hover:border-black transition-colors"
              >
                <div className="text-2xl mb-2">🗺️</div>
                <div className="text-sm">Map View</div>
              </button>
              <button 
                onClick={() => navigate('wishlist')}
                className="p-4 bg-white rounded-xl border border-gray-200 hover:border-black transition-colors"
              >
                <div className="text-2xl mb-2">❤️</div>
                <div className="text-sm">Wishlist</div>
              </button>
            </div>
          </div>
        </div>

        <BottomNav activeTab="discovery" onNavigate={navigate} />
      </div>
    </IPhoneFrame>
  );
}
