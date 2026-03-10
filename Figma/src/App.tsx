import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SplashScreen from './components/SplashScreen';
import Onboarding1 from './components/Onboarding1';
import Onboarding2 from './components/Onboarding2';
import LoginScreen from './components/LoginScreen';
import SignUpScreen from './components/SignUpScreen';
import HomeBuy from './components/HomeBuy';
import HomeRent from './components/HomeRent';
import ListingsBuySection from './components/ListingsBuySection';
import ListingsRentSection from './components/ListingsRentSection';
import VideoReelOverlay from './components/VideoReelOverlay';
import PropertyDetails from './components/PropertyDetails';
import ContactBottomSheet from './components/ContactBottomSheet';
import SearchResults from './components/SearchResults';
import Filters from './components/Filters';
import MapView from './components/MapViewNew';
import CoWorkerInfo from './components/CoWorkerInfo';
import CoWorkerEntry from './components/CoWorkerEntry';
import CoWorkerDashboard from './components/CoWorkerDashboard';
import Discovery from './components/Discovery';
import Wishlist from './components/Wishlist';
import ProfileMain from './components/ProfileMain';
import ProfileEdit from './components/ProfileEdit';
import ProfileSettings from './components/ProfileSettings';
import PostEntry from './components/PostEntry';
import AddPropertyStep1 from './components/AddPropertyStep1';
import AddPropertyStep2 from './components/AddPropertyStep2';
import AddPropertyStep3 from './components/AddPropertyStep3';

export type Screen = 
  | 'splash'
  | 'onboarding1'
  | 'onboarding2'
  | 'login'
  | 'signup'
  | 'home-buy'
  | 'home-rent'
  | 'listings-buy'
  | 'listings-rent'
  | 'video-reel'
  | 'property-details'
  | 'search'
  | 'filters'
  | 'map'
  | 'coworker-info'
  | 'coworker-entry'
  | 'coworker-dashboard'
  | 'discovery'
  | 'wishlist'
  | 'profile'
  | 'profile-edit'
  | 'profile-settings'
  | 'post-entry'
  | 'add-property-1'
  | 'add-property-2'
  | 'add-property-3';

export interface Property {
  id: string;
  title: string;
  price: string;
  location: string;
  beds: number;
  baths: number;
  area: number;
  type: 'buy' | 'rent';
  category: string;
  views: string;
  calls: string;
  tag?: string;
  duration?: string;
  images: string[];
  videoUrl?: string;
  description?: string;
  amenities?: string[];
  agent?: {
    name: string;
    rating: number;
    verified: boolean;
  };
}

export interface AppState {
  currentScreen: Screen;
  previousScreen: Screen | null;
  isLoggedIn: boolean;
  isCoWorker: boolean;
  selectedProperty: Property | null;
  selectedSection: string | null;
  wishlist: string[];
  showContactSheet: boolean;
  userData: {
    name: string;
    email: string;
    phone: string;
    city: string;
  };
}

function App() {
  const [state, setState] = useState<AppState>({
    currentScreen: 'splash',
    previousScreen: null,
    isLoggedIn: false,
    isCoWorker: false,
    selectedProperty: null,
    selectedSection: null,
    wishlist: [],
    showContactSheet: false,
    userData: {
      name: 'Jatin Bhatt',
      email: 'jatin@example.com',
      phone: '+91 98765 43210',
      city: 'Mumbai',
    },
  });

  const navigate = (screen: Screen, data?: Partial<AppState>) => {
    // If navigating to filters or map, invalidate the video reel scroll position
    if (screen === 'filters' || screen === 'map') {
      sessionStorage.setItem('videoReelResetTime', Date.now().toString());
    }

    setState(prev => ({
      ...prev,
      previousScreen: prev.currentScreen,
      currentScreen: screen,
      ...data,
    }));
  };

  const goBack = () => {
    if (state.previousScreen) {
      setState(prev => ({
        ...prev,
        currentScreen: prev.previousScreen!,
        previousScreen: null,
      }));
    }
  };

  const toggleWishlist = (propertyId: string) => {
    setState(prev => ({
      ...prev,
      wishlist: prev.wishlist.includes(propertyId)
        ? prev.wishlist.filter(id => id !== propertyId)
        : [...prev.wishlist, propertyId],
    }));
  };

  const renderScreen = () => {
    const screenProps = { state, navigate, goBack, toggleWishlist, setState };

    switch (state.currentScreen) {
      case 'splash':
        return <SplashScreen {...screenProps} />;
      case 'onboarding1':
        return <Onboarding1 {...screenProps} />;
      case 'onboarding2':
        return <Onboarding2 {...screenProps} />;
      case 'login':
        return <LoginScreen {...screenProps} />;
      case 'signup':
        return <SignUpScreen {...screenProps} />;
      case 'home-buy':
        return <HomeBuy {...screenProps} />;
      case 'home-rent':
        return <HomeRent {...screenProps} />;
      case 'listings-buy':
        return <ListingsBuySection {...screenProps} />;
      case 'listings-rent':
        return <ListingsRentSection {...screenProps} />;
      case 'video-reel':
        return <VideoReelOverlay {...screenProps} />;
      case 'property-details':
        return <PropertyDetails {...screenProps} />;
      case 'search':
        return <SearchResults {...screenProps} />;
      case 'filters':
        return <Filters {...screenProps} />;
      case 'map':
        return <MapView {...screenProps} />;
      case 'coworker-info':
        return <CoWorkerInfo {...screenProps} />;
      case 'coworker-entry':
        return <CoWorkerEntry {...screenProps} />;
      case 'coworker-dashboard':
        return <CoWorkerDashboard {...screenProps} />;
      case 'discovery':
        return <Discovery {...screenProps} />;
      case 'wishlist':
        return <Wishlist {...screenProps} />;
      case 'profile':
        return <ProfileMain {...screenProps} />;
      case 'profile-edit':
        return <ProfileEdit {...screenProps} />;
      case 'profile-settings':
        return <ProfileSettings {...screenProps} />;
      case 'post-entry':
        return <PostEntry {...screenProps} />;
      case 'add-property-1':
        return <AddPropertyStep1 {...screenProps} />;
      case 'add-property-2':
        return <AddPropertyStep2 {...screenProps} />;
      case 'add-property-3':
        return <AddPropertyStep3 {...screenProps} />;
      default:
        return <SplashScreen {...screenProps} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={state.currentScreen}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      
      {state.showContactSheet && (
        <ContactBottomSheet
          onClose={() => setState(prev => ({ ...prev, showContactSheet: false }))}
        />
      )}
    </div>
  );
}

export default App;