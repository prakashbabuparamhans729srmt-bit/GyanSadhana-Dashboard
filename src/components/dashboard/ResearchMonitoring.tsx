
import { AiDashboardSummaryInput } from "@/ai/flows/ai-dashboard-summary";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ShieldCheck } from "lucide-react";

export function ResearchMonitoring({ organizations }: { organizations: AiDashboardSummaryInput['researchOrganizationMonitoring'] }) {
  return (
    <div className="rounded-xl border border-[#07F1D6]/10 bg-[#161C21] shadow-2xl overflow-hidden">
      <div className="p-6 border-b border-white/5 bg-[#14181B]/50">
        <h3 className="text-lg font-bold font-headline text-[#07F1D6] flex items-center gap-2">
          <ShieldCheck className="h-5 w-5" />
          अनुसंधान एवं विकास (R&D) मॉनिटरिंग
        </h3>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="border-white/5 bg-white/5">
            <TableHead className="text-white font-bold py-4">अनुसंधान संस्थान</TableHead>
            <TableHead className="text-white font-bold text-center">कुल परियोजनाएं</TableHead>
            <TableHead className="text-white font-bold text-center">पेटेंट दाखिल</TableHead>
            <TableHead className="text-white font-bold text-center">शोध पत्र प्रकाशित</TableHead>
            <TableHead className="text-white font-bold text-center">फंडिंग (Cr)</TableHead>
            <TableHead className="text-white font-bold text-center">स्थिति</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {organizations.map((org, idx) => (
            <TableRow key={idx} className="border-white/5 hover:bg-[#07F1D6]/5 group">
              <TableCell className="font-bold text-white/90 group-hover:text-[#07F1D6] transition-colors">{org.organization}</TableCell>
              <TableCell className="text-center text-muted-foreground">{org.totalProjects}</TableCell>
              <TableCell className="text-center text-muted-foreground">{org.patentsFiled}</TableCell>
              <TableCell className="text-center text-muted-foreground">{org.publications}</TableCell>
              <TableCell className="text-center text-primary font-bold">₹{org.fundingCrores.toLocaleString()}</TableCell>
              <TableCell className="text-center">{org.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
