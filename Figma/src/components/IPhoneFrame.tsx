import { ReactNode } from 'react';
import { Wifi } from 'lucide-react';

interface IPhoneFrameProps {
  children: ReactNode;
  className?: string;
}

export default function IPhoneFrame({ children, className = '' }: IPhoneFrameProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-transparent">
      {/* Restored the previous p-3.5 padding based on the "go back" request */}
      <div className="relative mx-auto w-[390px] h-[844px] bg-black rounded-[55px] shadow-[0_0_0_4px_#1f1f1f,0_0_0_6px_#000,0_20px_40px_-10px_rgba(0,0,0,0.3)] p-3.5 box-content select-none">
        
        {/* Hardware Buttons */}
        <div className="absolute top-28 -left-[2px] w-[3px] h-7 bg-[#2a2a2a] rounded-l-sm opacity-80" />
        <div className="absolute top-40 -left-[2px] w-[3px] h-12 bg-[#2a2a2a] rounded-l-sm opacity-80" />
        <div className="absolute top-56 -left-[2px] w-[3px] h-12 bg-[#2a2a2a] rounded-l-sm opacity-80" />
        <div className="absolute top-44 -right-[2px] w-[3px] h-20 bg-[#2a2a2a] rounded-r-sm opacity-80" />

        <style>{`
          ::-webkit-scrollbar {
            width: 3px;
            height: 3px;
          }
          ::-webkit-scrollbar-track {
            background: transparent;
          }
          ::-webkit-scrollbar-thumb {
            background: rgba(0, 0, 0, 0.1);
            border-radius: 100px;
          }
          ::-webkit-scrollbar-thumb:hover {
            background: rgba(0, 0, 0, 0.2);
          }
        `}</style>
        {/* Screen Area */}
        <div className="relative w-full h-full bg-white rounded-[42px] overflow-hidden mask-image-rounded">
          
          {/* Status Bar Container */}
          <div className="absolute top-0 left-0 right-0 h-[54px] w-full z-50 pointer-events-none mix-blend-multiply">
            <div className="relative w-full h-full flex justify-between items-start px-8 pt-[15px]">
              
              {/* Time */}
              <span className="text-[16px] font-semibold text-black tracking-normal ml-1 font-sans">9:41</span>
              
              {/* Status Icons */}
              <div className="flex items-center gap-1.5">
                {/* Cellular Signal */}
                <svg width="18" height="12" viewBox="0 0 18 12" fill="none" className="text-black">
                  <path d="M1.5 8.5C1.5 8.5 1.5 8.5 1.5 8.5V10.5C1.5 10.7761 1.72386 11 2 11H3.5C3.77614 11 4 10.7761 4 10.5V8.5C4 8.22386 3.77614 8 3.5 8H2C1.72386 8 1.5 8.22386 1.5 8.5Z" fill="currentColor"/>
                  <path d="M6 6C6 5.72386 6.22386 5.5 6.5 5.5H8C8.27614 5.5 8.5 5.72386 8.5 6V10.5C8.5 10.7761 8.27614 11 8 11H6.5C6.22386 11 6 10.7761 6 10.5V6Z" fill="currentColor"/>
                  <path d="M10.5 3.5C10.5 3.22386 10.7239 3 11 3H12.5C12.7761 3 13 3.22386 13 3.5V10.5C13 10.7761 12.7761 11 12.5 11H11C10.7239 11 10.5 10.7761 10.5 10.5V3.5Z" fill="currentColor"/>
                  <path d="M15 1C15 0.723858 15.2239 0.5 15.5 0.5H17C17.2761 0.5 17.5 0.723858 17.5 1V10.5C17.5 10.7761 17.2761 11 17 11H15.5C15.2239 11 15 10.7761 15 10.5V1Z" fill="currentColor"/>
                </svg>

                {/* WiFi */}
                <Wifi className="w-5 h-5 text-black" strokeWidth={2.5} />

                {/* Battery */}
                <div className="w-[25px] h-[12px] border-[1.5px] border-black/30 rounded-[4px] relative ml-1">
                  <div className="absolute inset-[1.5px] bg-black rounded-[1px] w-[80%]" />
                  <div className="absolute -right-[4px] top-1/2 -translate-y-1/2 w-[2px] h-[4px] bg-black/30 rounded-r-[1px]" />
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Island */}
          <div className="absolute top-[11px] left-1/2 -translate-x-1/2 w-[126px] h-[37px] bg-black rounded-[20px] z-[60] pointer-events-none" />

          {/* Application Content */}
          <div className={`w-full h-full overflow-hidden ${className}`}>
            {children}
          </div>

          {/* Home Indicator */}
          <div className="absolute bottom-[8px] left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-black rounded-full z-[100] pointer-events-none opacity-80" />


        </div>
      </div>
    </div>
  );
}