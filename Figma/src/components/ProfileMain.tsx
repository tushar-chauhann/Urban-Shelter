import IPhoneFrame from './IPhoneFrame';
import BottomNav from './BottomNav';
import { AppState, Screen } from '../App';
import { ChevronRight, User, Settings, CreditCard, Users, HelpCircle, LogOut, Building, Heart, Globe, MessageSquare, Bell, LayoutDashboard, Map, DollarSign, FileText, Monitor, Home } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "./ui/sheet";
import { PartnerPortalContainer } from "./PartnerPortalContainer";

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function ProfileMain({ state, navigate, setState }: ScreenProps) {
  const handleLogout = () => {
    setState(prev => ({ ...prev, isLoggedIn: false }));
    navigate('login');
  };

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white">
        <div className="px-6 pt-14 pb-6 border-b border-gray-100">
          <h1 className="text-3xl mb-6">Profile</h1>
          
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              <div className="text-xl mb-1">{state.userData.name}</div>
              <div className="text-sm text-gray-500">Buyer & renter</div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pb-20">
          <div className="py-2">
            <button
              onClick={() => navigate('profile-edit')}
              className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <User className="w-5 h-5" />
                <span>Edit profile</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button
              onClick={() => navigate('profile-settings')}
              className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5" />
                <span>Account settings</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button
              onClick={() => navigate('wishlist')}
              className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5" />
                <span>Saved homes</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <Sheet>
              <SheetTrigger asChild>
                <button
                  className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5" />
                    <span>Co worker 1</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[375px] p-0 bg-white overflow-y-auto">
                <PartnerPortalContainer navigate={navigate} onLogout={handleLogout} />
              </SheetContent>
            </Sheet>

            <button
              onClick={() => navigate(state.isCoWorker ? 'coworker-dashboard' : 'coworker-entry')}
              className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Building className="w-5 h-5" />
                <span>Seller Dashboard</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button
              onClick={() => navigate(state.isCoWorker ? 'coworker-dashboard' : 'coworker-entry')}
              className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5" />
                <span>Co‑worker {state.isCoWorker ? 'dashboard' : 'program'}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5" />
                <span>Help & Support</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 text-red-600"
            >
              <div className="flex items-center gap-3">
                <LogOut className="w-5 h-5" />
                <span>Log out</span>
              </div>
            </button>
          </div>
        </div>

        <BottomNav activeTab="profile" onNavigate={navigate} />
      </div>
    </IPhoneFrame>
  );
}