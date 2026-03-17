
"use client";

import { Bell, AlertCircle, AlertTriangle, Info, Zap } from "lucide-react";

/**
 * AlertsBanner - Displays a scrolling or stacked list of critical/warning alerts.
 * Visualized with color-coded status and pulsing effects.
 */
export function AlertsBanner({ alerts }: { alerts: string[] }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Bell className="h-5 w-5 text-primary animate-pulse" />
          </div>
          <h3 className="text-lg font-bold font-headline uppercase tracking-tighter">अलर्ट एवं सूचनाएं</h3>
        </div>
        <div className="h-2 w-2 bg-primary rounded-full animate-ping" />
      </div>
      
      <div className="grid grid-cols-1 gap-3 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-primary/20">
        {alerts.map((alert, idx) => {
          const isCritical = alert.includes("🔴") || alert.toLowerCase().includes("critical") || alert.toLowerCase().includes("क्रिटिकल");
          const isWarning = alert.includes("🟡") || alert.toLowerCase().includes("warning") || alert.toLowerCase().includes("चेतावनी");
          
          return (
            <div 
              key={idx} 
              className={`flex items-start gap-4 p-5 rounded-[1.25rem] border transition-all hover:translate-x-2 group cursor-pointer ${
                isCritical 
                ? 'bg-red-500/5 border-red-500/20 text-red-200' 
                : isWarning 
                  ? 'bg-yellow-500/5 border-yellow-500/20 text-yellow-200'
                  : 'bg-primary/5 border-primary/20 text-primary-foreground'
              }`}
            >
              <div className="mt-1">
                {isCritical ? (
                  <AlertCircle className="h-5 w-5 text-red-500 shrink-0 group-hover:rotate-12 transition-transform" />
                ) : isWarning ? (
                  <AlertTriangle className="h-5 w-5 text-yellow-500 shrink-0 group-hover:rotate-12 transition-transform" />
                ) : (
                  <Info className="h-5 w-5 text-primary shrink-0 group-hover:rotate-12 transition-transform" />
                )}
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold leading-relaxed">{alert}</p>
                <p className="text-[9px] text-white/20 font-black uppercase tracking-widest flex items-center gap-1">
                  <Zap className="h-2 w-2" /> अभी अपडेट हुआ
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
