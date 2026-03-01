
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AiDashboardSummaryInput } from "@/ai/flows/ai-dashboard-summary";

export function InstitutionTable({ institutions }: { institutions: AiDashboardSummaryInput['topInstitutionsPerformance'] }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "🟢": return "text-primary border-primary/30 bg-primary/5";
      case "🟡": return "text-yellow-400 border-yellow-400/30 bg-yellow-400/5";
      case "🔴": return "text-destructive border-destructive/30 bg-destructive/5 risk-bg";
      default: return "text-gray-400";
    }
  };

  return (
    <div className="rounded-xl border border-white/5 bg-[#161C21] shadow-2xl overflow-hidden">
      <div className="p-6 border-b border-white/5 flex justify-between items-center">
        <h3 className="text-lg font-bold font-headline text-white flex items-center gap-2">
          <div className="h-2 w-2 bg-primary rounded-full glow-primary" />
          संस्थान रिपोर्ट कार्ड
        </h3>
        <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5">लाइव डेटा</Badge>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="border-white/5 bg-white/5 hover:bg-white/5">
            <TableHead className="text-white font-bold py-4">संस्थान</TableHead>
            <TableHead className="text-white font-bold text-center">स्थापित</TableHead>
            <TableHead className="text-white font-bold text-center">छात्र संख्या</TableHead>
            <TableHead className="text-white font-bold text-center">संकाय संख्या</TableHead>
            <TableHead className="text-white font-bold text-center">प्लेसमेंट %</TableHead>
            <TableHead className="text-white font-bold text-center">NIRF रैंक</TableHead>
            <TableHead className="text-white font-bold text-center">स्थिति</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {institutions.map((inst, idx) => (
            <TableRow key={idx} className={`border-white/5 hover:bg-primary/5 transition-colors group cursor-pointer ${inst.status === '🔴' ? 'risk-bg' : ''}`}>
              <TableCell className="font-bold text-white/90 py-4 group-hover:text-primary transition-colors">{inst.name}</TableCell>
              <TableCell className="text-center text-muted-foreground">{(inst as any).established || "-"}</TableCell>
              <TableCell className="text-center text-muted-foreground">{inst.students.toLocaleString()}</TableCell>
              <TableCell className="text-center text-muted-foreground">{(inst as any).faculty || "-"}</TableCell>
              <TableCell className="text-center">
                <span className="text-primary font-bold">{inst.placementPercent ? `${inst.placementPercent}%` : "N/A"}</span>
              </TableCell>
              <TableCell className="text-center">
                <Badge variant="outline" className="border-white/10 text-white/70 group-hover:border-primary/40 group-hover:text-primary transition-colors">
                  #{inst.nirfRank || "-"}
                </Badge>
              </TableCell>
              <TableCell className="text-center">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold border uppercase tracking-widest ${getStatusColor(inst.status)}`}>
                  {inst.status === "🟢" ? "TOP" : inst.status === "🟡" ? "MID" : "RISK"}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
