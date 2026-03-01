
"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DASHBOARD_DATA } from "@/app/lib/dashboard-data";
import { FileBarChart, Users, Microscope, Globe, Wallet, TrendingDown, BookOpen, GraduationCap } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";

export function SpecialReports() {
  const handleAction = (name: string) => {
    toast({
      title: `⚡ ${name} एक्टिव मोड`,
      description: "सिस्टम वर्तमान में इस रिपोर्ट को एनालाइज कर रहा है।",
    });
  };

  return (
    <div className="space-y-8">
      <Tabs defaultValue="ger" className="w-full">
        <TabsList className="bg-[#161C21] border border-white/5 p-1 rounded-lg grid grid-cols-2 md:grid-cols-5 gap-1">
          <TabsTrigger value="ger" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold">GER रिपोर्ट</TabsTrigger>
          <TabsTrigger value="patents" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold">पेटेंट इतिहास</TabsTrigger>
          <TabsTrigger value="women" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold">महिला नामांकन</TabsTrigger>
          <TabsTrigger value="funding" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold">अनुसंधान फंडिंग</TabsTrigger>
          <TabsTrigger value="foreign" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold">विदेशी छात्र</TabsTrigger>
        </TabsList>

        <TabsContent value="ger" className="mt-4">
          <ReportTable 
            icon={FileBarChart} 
            title="सकल नामांकन अनुपात (GER) राज्य-वार" 
            columns={["राज्य", "GER (%)", "राष्ट्रीय औसत"]}
            data={DASHBOARD_DATA.gerReport.map(item => ({ col1: item.state, col2: `${item.ger}%`, col3: item.status }))}
          />
        </TabsContent>

        <TabsContent value="patents" className="mt-4">
          <ReportTable 
            icon={Microscope} 
            title="पेटेंट दाखिल एवं स्वीकृत (पिछले 5 वर्ष)" 
            columns={["वर्ष", "दाखिल", "स्वीकृत", "अनुपात"]}
            data={DASHBOARD_DATA.patentHistory.map(item => ({ col1: item.year, col2: item.filed.toLocaleString(), col3: item.approved.toLocaleString(), col4: item.ratio }))}
          />
        </TabsContent>

        <TabsContent value="women" className="mt-4">
          <ReportTable 
            icon={Users} 
            title="IIT/NIT में महिला छात्र प्रतिशत" 
            columns={["संस्थान समूह", "महिला (%)", "लक्ष्य स्थिति"]}
            data={DASHBOARD_DATA.womenEnrollment.map(item => ({ col1: item.group, col2: `${item.percent}%`, col3: item.status }))}
          />
        </TabsContent>

        <TabsContent value="funding" className="mt-4">
          <ReportTable 
            icon={Wallet} 
            title="क्षेत्रवार अनुसंधान फंडिंग वितरण" 
            columns={["क्षेत्र", "फंडिंग (करोड़)", "हिस्सा (%)"]}
            data={DASHBOARD_DATA.fundingSectors.map(item => ({ col1: item.sector, col2: `₹${item.amount.toLocaleString()}`, col3: `${item.percent}%` }))}
          />
        </TabsContent>

        <TabsContent value="foreign" className="mt-4">
          <ReportTable 
            icon={Globe} 
            title="विदेशी छात्र नामांकन (देश-वार)" 
            columns={["देश", "छात्र संख्या", "लोकप्रिय संस्थान"]}
            data={DASHBOARD_DATA.foreignStudents.map(item => ({ col1: item.country, col2: item.count.toLocaleString(), col3: item.inst }))}
          />
        </TabsContent>
      </Tabs>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <QuickFeatureCard icon={TrendingDown} label="ड्रॉपआउट ट्रैकर" desc="पाठ्यक्रम विश्लेषण" onClick={() => handleAction("ड्रॉपआउट ट्रैकर")} />
        <QuickFeatureCard icon={Users} label="संकाय-छात्र अनुपात" desc="UGC मानक निगरानी" onClick={() => handleAction("संकाय-छात्र अनुपात")} />
        <QuickFeatureCard icon={Wallet} label="ऋण एवं छात्रवृत्ति" desc="वित्तीय सहायता ट्रैकर" onClick={() => handleAction("ऋण एवं छात्रवृत्ति")} />
        <QuickFeatureCard icon={BookOpen} label="रोजगार सूचकांक" desc="योग्यता सूचकांक" onClick={() => handleAction("रोजगार सूचकांक")} />
        <QuickFeatureCard icon={GraduationCap} label="प्रवेश परीक्षा" desc="JEE/NEET विश्लेषण" onClick={() => handleAction("प्रवेश परीक्षा परिणाम")} />
      </div>
    </div>
  );
}

function ReportTable({ icon: Icon, title, columns, data }: { icon: any, title: string, columns: string[], data: any[] }) {
  return (
    <div className="rounded-xl border border-white/5 bg-[#161C21] overflow-hidden">
      <div className="p-4 bg-[#14181B] border-b border-white/5 flex items-center gap-3">
        <Icon className="h-5 w-5 text-[#07F1D6]" />
        <h4 className="font-bold text-sm text-white">{title}</h4>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="bg-white/5 border-white/5">
            {columns.map((col, i) => (
              <TableHead key={i} className="text-xs font-bold text-white/70 py-3">{col}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row, i) => (
            <TableRow key={i} className="border-white/5 hover:bg-white/5">
              <TableCell className="text-xs font-bold text-white/90">{row.col1}</TableCell>
              <TableCell className="text-xs text-muted-foreground">{row.col2}</TableCell>
              <TableCell className="text-xs text-muted-foreground">{row.col3}</TableCell>
              {row.col4 && <TableCell className="text-xs text-[#07F1D6] font-bold">{row.col4}</TableCell>}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function QuickFeatureCard({ icon: Icon, label, desc, onClick }: { icon: any, label: string, desc: string, onClick: () => void }) {
  return (
    <div onClick={onClick} className="p-4 rounded-xl border border-white/5 bg-[#161C21] hover:border-[#07F1D6]/30 transition-all cursor-pointer group">
      <Icon className="h-5 w-5 text-[#07F1D6] mb-2 group-hover:scale-110 transition-transform" />
      <h5 className="text-[10px] font-black uppercase tracking-widest text-white group-hover:text-[#07F1D6] transition-colors">{label}</h5>
      <p className="text-[8px] text-muted-foreground mt-1 uppercase tracking-wider">{desc}</p>
    </div>
  );
}
