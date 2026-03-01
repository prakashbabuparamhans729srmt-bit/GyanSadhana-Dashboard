
"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DASHBOARD_DATA } from "@/app/lib/dashboard-data";
import { ShieldCheck } from "lucide-react";

export function RegulatoryDetailed() {
  const data = DASHBOARD_DATA.regulatoryDetailed;
  
  return (
    <div className="rounded-xl border border-[#07F1D6]/10 bg-[#161C21] shadow-2xl overflow-hidden">
      <div className="p-6 border-b border-white/5 bg-[#14181B]/50">
        <h3 className="text-lg font-bold font-headline text-[#07F1D6] flex items-center gap-2">
          <ShieldCheck className="h-5 w-5" />
          UGC एवं AICTE - विस्तृत नियामकीय तालिका
        </h3>
        <p className="text-xs text-muted-foreground mt-1">UGC मान्यता प्राप्त: 987 | AICTE मान्यता प्राप्त: 10,456</p>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="border-white/5 bg-white/5">
            <TableHead className="text-white font-bold py-4">विवरण</TableHead>
            <TableHead className="text-white font-bold text-center">UGC</TableHead>
            <TableHead className="text-white font-bold text-center">AICTE</TableHead>
            <TableHead className="text-white font-bold text-center">नर्सिंग</TableHead>
            <TableHead className="text-white font-bold text-center">फार्मेसी</TableHead>
            <TableHead className="text-white font-bold text-center">आर्किटेक्चर</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row, idx) => (
            <TableRow key={idx} className="border-white/5 hover:bg-[#07F1D6]/5 group">
              <TableCell className="font-bold text-white/90 group-hover:text-[#07F1D6] transition-colors">{row.label}</TableCell>
              <TableCell className="text-center text-muted-foreground">{row.ugc}</TableCell>
              <TableCell className="text-center text-muted-foreground">{row.aicte}</TableCell>
              <TableCell className="text-center text-muted-foreground">{row.nursing}</TableCell>
              <TableCell className="text-center text-muted-foreground">{row.pharmacy}</TableCell>
              <TableCell className="text-center text-muted-foreground">{row.arch}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
