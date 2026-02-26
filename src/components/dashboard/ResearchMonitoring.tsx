import { AiDashboardSummaryInput } from "@/ai/flows/ai-dashboard-summary";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";

export function ResearchMonitoring({ organizations }: { organizations: AiDashboardSummaryInput['researchOrganizationMonitoring'] }) {
  return (
    <div className="rounded-xl border bg-card shadow">
      <div className="p-6 border-b">
        <h3 className="text-lg font-bold font-headline">अनुसंधान एवं विकास (R&D) मॉनिटरिंग</h3>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-bold">संस्थान</TableHead>
            <TableHead className="font-bold text-center">प्रोजेक्ट्स</TableHead>
            <TableHead className="font-bold text-center">पेटेंट</TableHead>
            <TableHead className="font-bold text-center">फंडिंग (Cr)</TableHead>
            <TableHead className="font-bold">स्थिति</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {organizations.map((org, idx) => (
            <TableRow key={idx}>
              <TableCell className="font-medium">{org.organization}</TableCell>
              <TableCell className="text-center">{org.totalProjects}</TableCell>
              <TableCell className="text-center">{org.patentsFiled}</TableCell>
              <TableCell className="text-center">₹{org.fundingCrores.toLocaleString()}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className={`h-2.5 w-2.5 rounded-full ${org.status === '🟢' ? 'bg-green-500' : org.status === '🟡' ? 'bg-yellow-500' : 'bg-red-500'}`} />
                  <span className="text-xs text-muted-foreground">सक्रिय</span>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}