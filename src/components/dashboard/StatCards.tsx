
import { Card, CardContent } from "@/components/ui/card";
import { University, Users, Microscope, FileText, ArrowUp } from "lucide-react";
import { AiDashboardSummaryInput } from "@/ai/flows/ai-dashboard-summary";
import { useLanguage } from "@/context/LanguageContext";

export function StatCards({ data }: { data: AiDashboardSummaryInput['mainMetrics'] }) {
  const { t } = useLanguage();
  
  const cards = [
    {
      title: t('metrics_inst'),
      value: data.totalInstitutions.toLocaleString(),
      change: `${data.newInstitutions} ${t('new')}`,
      icon: University,
      color: "text-primary",
      borderColor: "border-primary/20",
      glow: "glow-primary",
    },
    {
      title: t('metrics_students'),
      value: `${data.totalStudentsCrores} करोड़`,
      change: `▲ ${data.studentGrowthYoY}% ${t('growth')}`,
      icon: Users,
      color: "text-primary",
      borderColor: "border-primary/20",
      glow: "glow-primary",
    },
    {
      title: t('metrics_research'),
      value: data.totalResearchProjects.toLocaleString(),
      change: `▲ ${data.newResearchProjects} ${t('new')}`,
      icon: Microscope,
      color: "text-primary",
      borderColor: "border-primary/20",
      glow: "glow-primary",
    },
    {
      title: t('metrics_papers'),
      value: data.totalPublications.toLocaleString(),
      change: `▲ ${data.publicationGrowthLastYear}% ${t('annual')}`,
      icon: FileText,
      color: "text-primary",
      borderColor: "border-primary/20",
      glow: "glow-primary",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => (
        <Card key={idx} className={`bg-[#161C21] border ${card.borderColor} shadow-2xl hover:translate-y-[-4px] transition-all duration-300`}>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{card.title}</p>
                <h3 className="text-2xl font-bold font-headline text-white glow-text">{card.value}</h3>
              </div>
              <div className="bg-primary/10 p-2.5 rounded-xl border border-primary/20">
                <card.icon className={`h-6 w-6 ${card.color}`} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs font-bold text-primary">
              <ArrowUp className="h-3 w-3 mr-1" />
              <span>{card.change}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
