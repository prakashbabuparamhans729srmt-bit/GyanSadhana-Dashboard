import { AiDashboardSummaryInput } from "@/ai/flows/ai-dashboard-summary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket, CheckCircle2, AlertCircle, Timer } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function IsroMissions({ data }: { data: AiDashboardSummaryInput['isroMissionUpdates'] }) {
  const missionItems = [
    { name: "गगनयान", status: "प्रक्षेपण की तैयारी", icon: Rocket, color: "text-blue-500", progress: 85 },
    { name: "चंद्रयान-4", status: "प्रस्तावित", icon: Timer, color: "text-orange-500", progress: 20 },
    { name: "आदित्य L-1", status: "सफलतापूर्वक संचालित", icon: CheckCircle2, color: "text-green-500", progress: 100 },
    { name: "शुक्र मिशन", status: "प्रस्तावित", icon: Timer, color: "text-purple-500", progress: 15 },
  ];

  return (
    <Card className="shadow-md">
      <CardHeader className="border-b bg-muted/20">
        <CardTitle className="text-lg font-bold font-headline flex items-center gap-2">
          <Rocket className="h-5 w-5 text-primary" />
          ISRO - अंतरिक्ष मिशन स्थिति
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">वर्तमान मिशन</h4>
            {missionItems.map((mission, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg border bg-muted/5">
                <div className="flex items-center gap-3">
                  <mission.icon className={`h-5 w-5 ${mission.color}`} />
                  <div>
                    <p className="font-bold text-sm">{mission.name}</p>
                    <p className="text-xs text-muted-foreground">{mission.status}</p>
                  </div>
                </div>
                <Badge variant={mission.progress === 100 ? "default" : "secondary"} className="text-[10px]">
                  {mission.progress}%
                </Badge>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">लांच प्रदर्शन (इस वर्ष)</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl border bg-primary/5 flex flex-col items-center text-center">
                <span className="text-2xl font-bold text-primary">{data.launchesPlanned}</span>
                <span className="text-xs font-medium text-muted-foreground">नियोजित</span>
              </div>
              <div className="p-4 rounded-xl border bg-green-50 flex flex-col items-center text-center">
                <span className="text-2xl font-bold text-green-600">{data.launchesSuccessful}</span>
                <span className="text-xs font-medium text-muted-foreground">सफल</span>
              </div>
              <div className="p-4 rounded-xl border bg-red-50 flex flex-col items-center text-center">
                <span className="text-2xl font-bold text-red-600">{data.launchesFailed}</span>
                <span className="text-xs font-medium text-muted-foreground">असफल</span>
              </div>
              <div className="p-4 rounded-xl border bg-yellow-50 flex flex-col items-center text-center">
                <span className="text-2xl font-bold text-yellow-600">1</span>
                <span className="text-xs font-medium text-muted-foreground">आंशिक सफल</span>
              </div>
            </div>
            <div className="mt-4 p-3 rounded-lg bg-blue-50 border border-blue-100 flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5" />
              <p className="text-xs text-blue-800 font-medium">गगनयान की मानव रहित परीक्षण उड़ान सफल रही।</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}