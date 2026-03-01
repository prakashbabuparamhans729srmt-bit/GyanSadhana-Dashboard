
"use client";

import { DASHBOARD_DATA } from "@/app/lib/dashboard-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, Trophy } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts";

export function PlacementAnalytics() {
  const trends = DASHBOARD_DATA.placementTrends;
  
  return (
    <div className="space-y-6">
      <Card className="bg-[#161C21] border-[#07F1D6]/10 shadow-2xl">
        <CardHeader className="bg-[#14181B]/50 border-b border-white/5">
          <CardTitle className="text-lg font-bold font-headline flex items-center gap-2 text-[#07F1D6]">
            <BarChart3 className="h-5 w-5" />
            पिछले 5 वर्षों में प्लेसमेंट प्रतिशत
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6 h-[300px]">
          <ChartContainer config={{ 
            iit: { label: "IIT", color: "#07F1D6" },
            nit: { label: "NIT", color: "#3b82f6" },
            iim: { label: "IIM", color: "#a855f7" },
            central: { label: "Central Univ", color: "#f59e0b" }
          }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="year" stroke="#ffffff50" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#ffffff50" fontSize={10} axisLine={false} tickLine={false} unit="%" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '10px' }} />
                <Bar dataKey="iit" fill="#07F1D6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="nit" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="iim" fill="#a855f7" radius={[4, 4, 0, 0]} />
                <Bar dataKey="central" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl border border-white/5 bg-[#161C21] space-y-4">
          <h4 className="font-bold text-[#07F1D6] uppercase text-xs tracking-widest flex items-center gap-2">
            <Trophy className="h-4 w-4" />
            शीर्ष नियोक्ता (इस वर्ष)
          </h4>
          <div className="space-y-3">
            {DASHBOARD_DATA.topEmployers.map((emp, i) => (
              <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5 hover:border-[#07F1D6]/20 transition-all">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-muted-foreground w-4">{i+1}.</span>
                  <span className="text-sm font-semibold">{emp.company}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#07F1D6]">{emp.students} छात्र</span>
                  <span>{emp.badge}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-xl border border-white/5 bg-[#161C21] space-y-4">
          <h4 className="font-bold text-[#07F1D6] uppercase text-xs tracking-widest flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            औसत पैकेज विवरण
          </h4>
          <div className="space-y-3">
            {DASHBOARD_DATA.averagePackages.map((pkg, i) => (
              <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5 hover:border-[#07F1D6]/20 transition-all">
                <span className="text-sm font-semibold">{pkg.group}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#07F1D6]">{pkg.amount}</span>
                  <span className="text-[10px]">{pkg.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
