import { AiDashboardSummaryInput } from "@/ai/flows/ai-dashboard-summary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, AlertTriangle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function RegulatoryOversight({ data }: { data: AiDashboardSummaryInput['regulatoryOversight'] }) {
  const sectors = [
    { label: "UGC मान्यता प्राप्त", value: data.ugcRecognizedUniversities, total: 1000, color: "bg-blue-500" },
    { label: "AICTE मान्यता प्राप्त", value: data.aicteRecognizedInstitutes, total: 12000, color: "bg-cyan-500" },
  ];

  return (
    <Card className="shadow-md">
      <CardHeader className="border-b bg-muted/20">
        <CardTitle className="text-lg font-bold font-headline flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-accent" />
          UGC एवं AICTE - नियामकीय निगरानी
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">संस्थान मान्यता स्थिति</h4>
            {sectors.map((sector, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">{sector.label}</span>
                  <span className="font-bold">{sector.value.toLocaleString()}</span>
                </div>
                <Progress value={(sector.value / sector.total) * 100} className="h-2" />
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">महत्वपूर्ण अलर्ट</h4>
            <div className="grid grid-cols-1 gap-3">
              <div className="p-3 rounded-lg border bg-red-50 border-red-100 flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-red-900">अनुमोदन रद्द (इस वर्ष)</p>
                  <p className="text-xs text-red-700">AICTE: {data.aicteApprovalCancelledThisYear} | UGC: {data.ugcApprovalCancelledThisYear}</p>
                </div>
              </div>
              <div className="p-3 rounded-lg border bg-yellow-50 border-yellow-100 flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-yellow-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-yellow-900">रिक्त सीटें (लाख)</p>
                  <p className="text-xs text-yellow-700">इंजीनियरिंग: {data.engineeringVacantSeatsLakhs} लाख | केंद्रीय विवि: {data.centralUnivVacantSeatsLakhs} लाख</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}