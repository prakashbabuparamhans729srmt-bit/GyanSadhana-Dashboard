
"use client";

import { DASHBOARD_DATA } from "@/app/lib/dashboard-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket, Timer, CheckCircle2, TrendingUp } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

export function IsroMissions() {
  const data = DASHBOARD_DATA.isroMissionUpdates;

  return (
    <div className="space-y-6">
      <Card className="bg-[#161C21] border-[#07F1D6]/10 shadow-2xl overflow-hidden">
        <CardHeader className="bg-[#14181B]/50 border-b border-white/5">
          <CardTitle className="text-lg font-bold font-headline flex items-center gap-2 text-[#07F1D6]">
            <TrendingUp className="h-5 w-5" />
            पिछले 10 वर्षों में सफल ISRO मिशन
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6 h-[250px]">
          <ChartContainer config={{ missions: { label: "सफल मिशन", color: "#07F1D6" } }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.tenYearSuccess}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="year" stroke="#ffffff50" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#ffffff50" fontSize={10} axisLine={false} tickLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line 
                  type="monotone" 
                  dataKey="missions" 
                  stroke="#07F1D6" 
                  strokeWidth={3} 
                  dot={{ fill: '#07F1D6', r: 4 }}
                  activeDot={{ r: 6, stroke: '#000', strokeWidth: 2 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl border border-white/5 bg-[#161C21] space-y-4">
          <h4 className="font-bold text-[#07F1D6] flex items-center gap-2 uppercase text-xs tracking-widest">वर्तमान मिशन स्थिति</h4>
          <div className="space-y-3">
            <MissionItem label="गगनयान" status={data.gaganyaan} />
            <MissionItem label="चंद्रयान-4" status={data.chandrayaan4} />
            <MissionItem label="आदित्य L-1" status={data.adityaL1} />
            <MissionItem label="शुक्र मिशन" status={data.shukraMission} />
          </div>
        </div>
        
        <div className="p-6 rounded-xl border border-white/5 bg-[#161C21] space-y-4">
          <h4 className="font-bold text-[#07F1D6] flex items-center gap-2 uppercase text-xs tracking-widest">उपग्रह प्रक्षेपण (इस वर्ष)</h4>
          <div className="grid grid-cols-2 gap-3">
            <LaunchStat label="नियोजित" value={data.launchesPlanned} color="text-white" />
            <LaunchStat label="सफल" value={data.launchesSuccessful} color="text-primary" />
            <LaunchStat label="आंशिक सफल" value={data.launchesPartial} color="text-yellow-400" />
            <LaunchStat label="असफल" value={data.launchesFailed} color="text-destructive" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MissionItem({ label, status }: { label: string, status: string }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 hover:border-[#07F1D6]/20 transition-all">
      <span className="text-sm font-semibold">{label}</span>
      <span className="text-xs font-bold text-muted-foreground">{status}</span>
    </div>
  );
}

function LaunchStat({ label, value, color }: { label: string, value: number, color: string }) {
  return (
    <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-center">
      <p className={`text-xl font-bold ${color}`}>{value}</p>
      <p className="text-[10px] text-muted-foreground font-bold">{label}</p>
    </div>
  );
}
