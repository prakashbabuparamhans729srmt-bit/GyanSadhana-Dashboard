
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

interface InstitutionRow {
  name: string;
  established?: number;
  students: number;
  faculty?: number;
  placementPercent?: number | null;
  nirfRank?: number | null;
  status: string;
}

/**
 * InstitutionTable - Displays institutional data in a high-contrast futuristic table.
 * Supports real-time status indicators (Live vs Risk).
 */
export function InstitutionTable({ institutions }: { institutions: InstitutionRow[] }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "🟢": return "text-primary border-primary/30 bg-primary/5";
      case "🟡": return "text-yellow-400 border-yellow-400/30 bg-yellow-400/5";
      case "🔴": return "text-destructive border-destructive/30 bg-destructive/5 risk-bg";
      default: return "text-gray-400";
    }
  };

  return (
    <div className="rounded-[2.5rem] border border-white/5 bg-[#161C21] shadow-[0_40px_100px_rgba(0,0,0,0.6)] overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="p-8 border-b border-white/5 flex justify-between items-center bg-[#14181B]/50">
        <h3 className="text-xl font-black font-headline text-white flex items-center gap-4">
          <div className="h-3 w-3 bg-primary rounded-full glow-primary animate-pulse" />
          संस्थान रिपोर्ट कार्ड
        </h3>
        <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5 px-4 py-1.5 rounded-full font-black uppercase tracking-widest text-[10px]">
          Live Data Sync
        </Badge>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-white/5 bg-white/5 hover:bg-white/5">
              <TableHead className="text-white/60 font-black uppercase tracking-widest text-[11px] py-8 pl-10">संस्थान</TableHead>
              <TableHead className="text-white/60 font-black uppercase tracking-widest text-[11px] text-center">स्थापित</TableHead>
              <TableHead className="text-white/60 font-black uppercase tracking-widest text-[11px] text-center">छात्र संख्या</TableHead>
              <TableHead className="text-white/60 font-black uppercase tracking-widest text-[11px] text-center">संकाय</TableHead>
              <TableHead className="text-white/60 font-black uppercase tracking-widest text-[11px] text-center">प्लेसमेंट %</TableHead>
              <TableHead className="text-white/60 font-black uppercase tracking-widest text-[11px] text-center">NIRF रैंक</TableHead>
              <TableHead className="text-white/60 font-black uppercase tracking-widest text-[11px] text-center pr-10">स्थिति</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {institutions.map((inst, idx) => (
              <TableRow key={idx} className={`border-white/5 hover:bg-primary/5 transition-all duration-300 group cursor-pointer ${inst.status === '🔴' ? 'risk-bg' : ''}`}>
                <TableCell className="font-bold text-white/90 py-8 pl-10 group-hover:text-primary transition-colors text-lg">{inst.name}</TableCell>
                <TableCell className="text-center text-white/40 font-bold">{inst.established || "-"}</TableCell>
                <TableCell className="text-center text-white/40 font-bold">{inst.students.toLocaleString()}</TableCell>
                <TableCell className="text-center text-white/40 font-bold">{inst.faculty || "-"}</TableCell>
                <TableCell className="text-center">
                  <span className="text-primary font-black text-lg">{inst.placementPercent ? `${inst.placementPercent}%` : "N/A"}</span>
                </TableCell>
                <TableCell className="text-center">
                  <Badge variant="outline" className="border-white/10 text-white/70 group-hover:border-primary/40 group-hover:text-primary transition-all font-black px-4 py-1 rounded-xl">
                    #{inst.nirfRank || "-"}
                  </Badge>
                </TableCell>
                <TableCell className="text-center pr-10">
                  <span className={`px-5 py-2 rounded-2xl text-[10px] font-black border uppercase tracking-[0.2em] transition-all shadow-lg ${getStatusColor(inst.status)}`}>
                    {inst.status === "🟢" ? "TOP" : inst.status === "🟡" ? "MID" : "RISK"}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
