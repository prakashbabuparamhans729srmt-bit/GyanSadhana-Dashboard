import { AiDashboardSummaryInput } from "@/ai/flows/ai-dashboard-summary";
import { Bell, AlertCircle, AlertTriangle, Info } from "lucide-react";

export function AlertsBanner({ alerts }: { alerts: AiDashboardSummaryInput['criticalAlerts'] }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-2">
        <Bell className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-bold font-headline">अलर्ट एवं सूचनाएं</h3>
      </div>
      <div className="grid grid-cols-1 gap-2">
        {alerts.map((alert, idx) => {
          const isCritical = alert.includes("🔴") || alert.toLowerCase().includes("critical") || alert.toLowerCase().includes("क्रिटिकल");
          const isWarning = alert.includes("🟡") || alert.toLowerCase().includes("warning") || alert.toLowerCase().includes("चेतावनी");
          
          return (
            <div 
              key={idx} 
              className={`flex items-start gap-3 p-4 rounded-xl border transition-all hover:translate-x-1 ${
                isCritical 
                ? 'bg-red-50 border-red-100 text-red-900' 
                : isWarning 
                  ? 'bg-yellow-50 border-yellow-100 text-yellow-900'
                  : 'bg-blue-50 border-blue-100 text-blue-900'
              }`}
            >
              {isCritical ? (
                <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
              ) : isWarning ? (
                <AlertTriangle className="h-5 w-5 text-yellow-600 shrink-0" />
              ) : (
                <Info className="h-5 w-5 text-blue-600 shrink-0" />
              )}
              <p className="text-sm font-medium">{alert}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}