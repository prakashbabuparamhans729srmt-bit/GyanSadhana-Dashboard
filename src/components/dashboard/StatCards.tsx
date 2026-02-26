import { Card, CardContent } from "@/components/ui/card";
import { University, Users, Microscope, FileText, ArrowUp } from "lucide-react";
import { AiDashboardSummaryInput } from "@/ai/flows/ai-dashboard-summary";

export function StatCards({ data }: { data: AiDashboardSummaryInput['mainMetrics'] }) {
  const cards = [
    {
      title: "विश्वविद्यालय एवं संस्थान",
      value: data.totalInstitutions.toLocaleString(),
      change: `${data.newInstitutions} नए`,
      icon: University,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "छात्र (उच्च शिक्षा)",
      value: `${data.totalStudentsCrores} करोड़`,
      change: `▲ ${data.studentGrowthYoY}% YoY`,
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "शोध परियोजनाएं",
      value: data.totalResearchProjects.toLocaleString(),
      change: `▲ ${data.newResearchProjects} नई`,
      icon: Microscope,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "शोध पत्र प्रकाशित",
      value: data.totalPublications.toLocaleString(),
      change: `▲ ${data.publicationGrowthLastYear}% पिछले`,
      icon: FileText,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => (
        <Card key={idx} className="border-none shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">{card.title}</p>
                <h3 className="text-2xl font-bold font-headline">{card.value}</h3>
              </div>
              <div className={`${card.bgColor} p-2 rounded-lg`}>
                <card.icon className={`h-6 w-6 ${card.color}`} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs font-semibold text-green-600">
              <ArrowUp className="h-3 w-3 mr-1" />
              <span>{card.change}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}