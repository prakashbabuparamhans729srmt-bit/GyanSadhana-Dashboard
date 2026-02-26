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
      case "🟢": return "bg-green-100 text-green-700 border-green-200";
      case "🟡": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "🔴": return "bg-red-100 text-red-700 border-red-200";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow">
      <div className="p-6 border-b">
        <h3 className="text-lg font-bold font-headline">संस्थानवार विवरण (शीर्ष संस्थान)</h3>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-bold">संस्थान</TableHead>
            <TableHead className="font-bold">छात्र संख्या</TableHead>
            <TableHead className="font-bold text-center">प्लेसमेंट (%)</TableHead>
            <TableHead className="font-bold text-center">NIRF रैंक</TableHead>
            <TableHead className="font-bold text-center">स्थिति</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {institutions.map((inst, idx) => (
            <TableRow key={idx}>
              <TableCell className="font-medium">{inst.name}</TableCell>
              <TableCell>{inst.students.toLocaleString()}</TableCell>
              <TableCell className="text-center font-semibold">
                {inst.placementPercent ? `${inst.placementPercent}%` : "N/A"}
              </TableCell>
              <TableCell className="text-center">
                <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                  {inst.nirfRank || "-"}
                </Badge>
              </TableCell>
              <TableCell className="text-center">
                <span className={`px-2 py-1 rounded-full text-xs font-bold border ${getStatusColor(inst.status)}`}>
                  {inst.status === "🟢" ? "उत्कृष्ट" : inst.status === "🟡" ? "संतोषजनक" : "चिंताजनक"}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}