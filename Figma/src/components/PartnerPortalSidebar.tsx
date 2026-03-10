import React from 'react';
import { ChevronRight, Bell, LayoutDashboard, Map, DollarSign, FileText, Monitor, Settings, Globe, HelpCircle, MessageSquare, Home, LogOut } from 'lucide-react';
import { SheetTitle, SheetDescription } from "./ui/sheet";

interface PartnerPortalSidebarProps {
  navigate: (screen: string) => void;
  onLogout: () => void;
}

export function PartnerPortalSidebar({ navigate, onLogout }: PartnerPortalSidebarProps) {
  return (
    <div className="flex flex-col h-full font-sans text-gray-800">
      {/* Top Section */}
      <div className="p-6 border-b border-gray-100">
        <SheetTitle className="text-sm font-bold tracking-widest text-gray-900 mb-6">URBANSHELTER – Partner Portal</SheetTitle>
        <SheetDescription className="sr-only">Mobile menu for partner portal navigation</SheetDescription>
        
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold text-lg">RK</div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <div className="font-semibold text-gray-900">Rajesh Kumar</div>
            <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider bg-gray-100 px-2 py-0.5 rounded-full inline-block mt-1">GOLD CO-WORKER</div>
          </div>
        </div>

        <button className="w-full bg-gray-900 text-white rounded-lg py-3 px-4 flex items-center justify-between hover:bg-gray-800 transition-colors">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            <span className="font-medium text-sm">Partner Inbox</span>
          </div>
          <div className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">7</div>
        </button>
      </div>

      {/* Menu Sections */}
      <div className="flex-1 py-4">
        <div className="mb-6">
          <div className="px-6 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">WORKSPACE</div>
          <div className="flex flex-col">
            <button className="w-full flex items-center gap-3 px-6 py-3 bg-green-50/50 text-green-700 border-l-4 border-green-600">
              <LayoutDashboard className="w-5 h-5" />
              <span className="font-medium">Dashboard</span>
            </button>
            <button className="w-full flex items-center gap-3 px-6 py-3 text-gray-600 hover:bg-gray-50 border-l-4 border-transparent hover:text-gray-900">
              <Map className="w-5 h-5 text-gray-400" />
              <span className="font-medium">The Journey</span>
            </button>
            <button className="w-full flex items-center gap-3 px-6 py-3 text-gray-600 hover:bg-gray-50 border-l-4 border-transparent hover:text-gray-900">
              <DollarSign className="w-5 h-5 text-gray-400" />
              <span className="font-medium">My Earnings</span>
            </button>
            <button className="w-full flex items-center gap-3 px-6 py-3 text-gray-600 hover:bg-gray-50 border-l-4 border-transparent hover:text-gray-900">
              <FileText className="w-5 h-5 text-gray-400" />
              <span className="font-medium">Reports</span>
            </button>
            <button className="w-full flex items-center gap-3 px-6 py-3 text-gray-600 hover:bg-gray-50 border-l-4 border-transparent hover:text-gray-900">
              <Monitor className="w-5 h-5 text-gray-400" />
              <span className="font-medium">Live Board</span>
            </button>
            <button className="w-full flex items-center gap-3 px-6 py-3 text-gray-600 hover:bg-gray-50 border-l-4 border-transparent hover:text-gray-900">
              <Settings className="w-5 h-5 text-gray-400" />
              <span className="font-medium">Settings</span>
            </button>
          </div>
        </div>

        <div className="mb-6">
          <div className="px-6 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">LANGUAGE</div>
          <button className="w-full flex items-center justify-between px-6 py-3 text-gray-600 hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-gray-400" />
              <span className="font-medium">English</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400 rotate-90" />
          </button>
        </div>

        <div>
          <div className="px-6 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">CONCIERGE</div>
          <button className="w-full flex items-center gap-3 px-6 py-3 text-gray-600 hover:bg-gray-50">
            <HelpCircle className="w-5 h-5 text-gray-400" />
            <span className="font-medium">Help Center</span>
          </button>
          <button className="w-full flex items-center gap-3 px-6 py-3 text-gray-600 hover:bg-gray-50">
            <MessageSquare className="w-5 h-5 text-gray-400" />
            <span className="font-medium">Partner Chat</span>
          </button>
        </div>
      </div>

      {/* Bottom Fixed Area */}
      <div className="p-4 border-t border-gray-100 bg-gray-50">
        <button onClick={() => navigate('dashboard')} className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg transition-colors mb-1">
          <Home className="w-5 h-5" />
          <span className="font-medium">Main Portal</span>
        </button>
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
}