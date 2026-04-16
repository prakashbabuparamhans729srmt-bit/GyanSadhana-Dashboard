
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { University, Users, Microscope, FileText, ArrowUp, Zap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

/**
 * StatCards - Displays main aggregate metrics at the top of the dashboard.
 * Styled with Glassmorphism and Neon Glow.
 */
export function StatCards({ data }: { data: {
  totalInstitutions: number;
  newInstitutions: number;
  totalStudentsCrores: number;
  studentGrowthYoY: number;
  totalResearchProjects: number;
  newResearchProjects: number;
  totalPublications: number;
  publicationGrowthLastYear: number;
} }) {
  const { t } = useLanguage();
  
  const cards = [
    {
      title: t('metrics_inst'),
      value: data.totalInstitutions.toLocaleString(),
      change: `${data.newInstitutions} ${t('new')}`,
      icon: University,
      color: "text-[#07F1D6]",
      borderColor: "border-[#07F1D6]/20",
      glow: "shadow-[0_0_20px_rgba(7,241,214,0.1)]",
    },
    {
      title: t('metrics_students'),
      value: `${data.totalStudentsCrores} करोड़`,
      change: `▲ ${data.studentGrowthYoY}% ${t('growth')}`,
      icon: Users,
      color: "text-[#07F1D6]",
      borderColor: "border-[#07F1D6]/20",
      glow: "shadow-[0_0_20px_rgba(7,241,214,0.1)]",
    },
    {
      title: t('metrics_research'),
      value: data.totalResearchProjects.toLocaleString(),
      change: `▲ ${data.newResearchProjects} ${t('new')}`,
      icon: Microscope,
      color: "text-[#07F1D6]",
      borderColor: "border-[#07F1D6]/20",
      glow: "shadow-[0_0_20px_rgba(7,241,214,0.1)]",
    },
    {
      title: t('metrics_papers'),
      value: data.totalPublications.toLocaleString(),
      change: `▲ ${data.publicationGrowthLastYear}% ${t('annual')}`,
      icon: FileText,
      color: "text-[#07F1D6]",
      borderColor: "border-[#07F1D6]/20",
      glow: "shadow-[0_0_20px_rgba(7,241,214,0.1)]",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, idx) => (
        <Card key={idx} className={`bg-[#161C21]/60 backdrop-blur-md border ${card.borderColor} ${card.glow} shadow-2xl hover:translate-y-[-6px] transition-all duration-500 rounded-[1.5rem] overflow-hidden group`}>
          <CardContent className="p-6 relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-[40px] rounded-full group-hover:bg-primary/10 transition-colors" />
            <div className="flex justify-between items-start relative z-10">
              <div className="space-y-2">
                <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">{card.title}</p>
                <h3 className="text-3xl font-bold font-headline text-white glow-text group-hover:text-primary transition-colors">{card.value}</h3>
              </div>
              <div className="bg-primary/10 p-3.5 rounded-2xl border border-primary/20 group-hover:bg-primary/20 transition-all group-hover:scale-110">
                <card.icon className={`h-7 w-7 ${card.color} group-hover:animate-pulse`} />
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between relative z-10">
              <div className="flex items-center text-[11px] font-black text-primary/80 uppercase tracking-widest">
                <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center mr-2">
                  <ArrowUp className="h-3 w-3" />
                </div>
                <span>{card.change}</span>
              </div>
              <Zap className="h-3.5 w-3.5 text-primary/30 animate-pulse" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
