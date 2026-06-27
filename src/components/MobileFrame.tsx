/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Smartphone, Battery, Wifi, Signal } from 'lucide-react';

interface MobileFrameProps {
  children: React.ReactNode;
}

export const MobileFrame: React.FC<MobileFrameProps> = ({ children }) => {
  // We can show current actual time in the top bar of the phone
  const [timeStr, setTimeStr] = React.useState('12:00');

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes().toString().padStart(2, '0');
      setTimeStr(`${hours}:${minutes}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-0 md:p-6 font-sans select-none overflow-hidden">
      {/* Outer Glow Decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container - full screen on mobile, phone frame on md+ */}
      <div className="relative w-full h-screen md:w-[412px] md:h-[840px] md:rounded-[48px] md:shadow-[0_0_0_12px_#1e293b,0_20px_50px_rgba(0,0,0,0.5)] md:border-8 md:border-slate-950 bg-white flex flex-col overflow-hidden transition-all duration-500">
        
        {/* Mobile Notch & Status Bar (visible only on framed layout or simulated) */}
        <div className="bg-slate-950 text-white px-6 py-2.5 flex justify-between items-center text-xs font-mono font-medium tracking-wide z-50 shrink-0">
          <div>{timeStr}</div>
          
          {/* Dynamic Speaker / Camera Notch */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-1.5 w-32 h-4.5 bg-slate-950 rounded-full border-b border-slate-800" />
          
          <div className="flex items-center gap-1.5">
            <Signal size={12} className="text-white/80" />
            <Wifi size={12} className="text-white/80" />
            <div className="flex items-center gap-0.5">
              <span className="text-[10px] text-white/80">98%</span>
              <Battery size={14} className="text-emerald-400 fill-emerald-400/20" />
            </div>
          </div>
        </div>

        {/* Inner Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden bg-slate-50 relative">
          {children}
        </div>

        {/* Virtual Home Bar Indicator (only on framed desktop layout) */}
        <div className="hidden md:block absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-800 rounded-full z-50 pointer-events-none" />
      </div>
    </div>
  );
};
