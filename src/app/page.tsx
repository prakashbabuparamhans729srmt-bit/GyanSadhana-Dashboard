"use client";

import { useState } from "react";
import { StatCards } from "@/components/dashboard/StatCards";
import { InstitutionTable } from "@/components/dashboard/InstitutionTable";
import { ResearchMonitoring } from "@/components/dashboard/ResearchMonitoring";
import { IsroMissions } from "@/components/dashboard/IsroMissions";
import { RegulatoryOversight } from "@/components/dashboard/RegulatoryOversight";
import { AlertsBanner } from "@/components/dashboard/AlertsBanner";
import { AIAgent } from "@/components/ai/AIAgent";
import { DASHBOARD_DATA } from "@/app/lib/dashboard-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, Plus, Users, Microscope, BarChart3, Rocket, Home, GraduationCap, Settings, Bell, Calendar, User, LogIn, LogOut, Menu } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser, useAuth, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { collection } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { toast } from "@/hooks/use-toast";

export default function GyanSadhanaDashboard() {
  const { user } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const [activeTab, setActiveTab] = useState("overview");

  // Fetch real-time alerts from Firestore
  const alertsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, "alerts");
  }, [db]);
  const { data: realTimeAlerts } = useCollection(alertsQuery);

  const handleLogin = () => initiateAnonymousSignIn(auth);
  const handleLogout = () => signOut(auth);

  const handleIconAction = (name: string) => {
    toast({
      title: `${name} एक्टिव मोड में है`,
      description: "यह फीचर वर्तमान में संचालित हो रहा है।",
    });
  };

  return (
    <div className="flex min-h-screen bg-[#070707] text-white selection:bg-primary/30">
      {/* Sidebar - Navigation */}
      <aside className="w-20 hidden lg:flex flex-col items-center py-8 bg-[#14181B] border-r border-[#07F1D6]/10 shrink-0">
        <div className="mb-10 text-primary font-bold text-2xl font-headline tracking-tighter glow-text">GS</div>
        <nav className="flex flex-col gap-6">
          <NavItem icon={Home} active label="होम" onClick={() => handleIconAction("डैशबोर्ड")} />
          <NavItem icon={GraduationCap} label="शिक्षा" onClick={() => handleIconAction("शिक्षा अनुभाग")} />
          <NavItem icon={Microscope} label="अनुसंधान" onClick={() => handleIconAction("R&D अनुभाग")} />
          <NavItem icon={Rocket} label="मिशन" onClick={() => handleIconAction("ISRO मिशन")} />
          <NavItem icon={BarChart3} label="रिपोर्ट्स" onClick={() => handleIconAction("एनालिटिक्स")} />
          <NavItem icon={Settings} label="सेटिंग्स" onClick={() => handleIconAction("सेटिंग्स")} />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-gradient-to-b from-[#070707] to-[#14181B]">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-6 bg-[#14181B]/80 backdrop-blur-md border-b border-[#07F1D6]/10 sticky top-0 z-50">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold font-headline text-primary glow-text">📚 ज्ञान साधना</h1>
            <div className="hidden md:flex items-center gap-2 text-xs font-semibold text-primary/70 bg-primary/5 px-3 py-1.5 rounded-full border border-primary/20">
              <Calendar className="h-3 w-3" />
              {DASHBOARD_DATA.date}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="hover:text-primary transition-colors" onClick={() => handleIconAction("नोटिफिकेशन")}>
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-primary rounded-full border-2 border-[#14181B] glow-primary" />
            </Button>
            
            {!user ? (
              <Button variant="outline" size="sm" onClick={handleLogin} className="gap-2 border-primary/30 text-primary hover:bg-primary/10">
                <LogIn className="h-4 w-4" />
                लॉगिन
              </Button>
            ) : (
              <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2 text-destructive hover:bg-destructive/10">
                <LogOut className="h-4 w-4" />
                लॉगआउट
              </Button>
            )}
            
            <div className="flex items-center gap-3 pl-4 border-l border-white/10">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold leading-none text-white">{user ? 'एडमिन' : 'अतिथि'}</p>
                <p className="text-[10px] text-primary/70">{user ? 'सत्र सक्रिय' : 'शिक्षा मंत्रालय'}</p>
              </div>
              <div className={`h-9 w-9 ${user ? 'bg-primary text-black' : 'bg-white/5 text-primary'} rounded-full flex items-center justify-center border border-primary/20 cursor-pointer hover:glow-primary transition-all`} onClick={() => handleIconAction("प्रोफ़ाइल")}>
                <User className="h-5 w-5" />
              </div>
            </div>
          </div>
        </header>

        {/* Action Bar */}
        <div className="p-6 space-y-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            <div className="relative w-full md:max-w-md group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input 
                className="pl-10 h-11 bg-[#161C21] border-white/5 focus-visible:ring-primary/40 text-white placeholder:text-muted-foreground" 
                placeholder="संस्थान/पाठ्यक्रम खोजें..." 
              />
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Button variant="outline" className="h-11 border-white/5 bg-[#161C21] hover:bg-white/5 gap-2" onClick={() => handleIconAction("फ़िल्टर")}>
                <Filter className="h-4 w-4 text-primary" />
                फ़िल्टर
              </Button>
              {user && (
                <Button className="h-11 bg-primary text-black hover:bg-primary/90 glow-primary font-bold" onClick={() => handleIconAction("नया संस्थान जोड़ें")}>
                  <Plus className="h-4 w-4" />
                  नया संस्थान
                </Button>
              )}
            </div>
          </div>

          {/* Key Metrics */}
          <StatCards data={DASHBOARD_DATA.mainMetrics} />

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 space-y-6">
              <Tabs defaultValue="overview" className="w-full" onValueChange={setActiveTab}>
                <TabsList className="bg-[#161C21] border border-white/5 p-1 rounded-lg h-auto grid grid-cols-2 md:grid-cols-4 gap-1">
                  <TabsTrigger value="overview" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-black font-bold h-9">संस्थान</TabsTrigger>
                  <TabsTrigger value="research" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-black font-bold h-9">अनुसंधान</TabsTrigger>
                  <TabsTrigger value="regulatory" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-black font-bold h-9">नियामकीय</TabsTrigger>
                  <TabsTrigger value="space" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-black font-bold h-9">ISRO मिशन</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="mt-6">
                  <InstitutionTable institutions={DASHBOARD_DATA.topInstitutionsPerformance} />
                </TabsContent>
                
                <TabsContent value="research" className="mt-6">
                  <ResearchMonitoring organizations={DASHBOARD_DATA.researchOrganizationMonitoring} />
                </TabsContent>

                <TabsContent value="regulatory" className="mt-6">
                  <RegulatoryOversight data={DASHBOARD_DATA.regulatoryOversight} />
                </TabsContent>

                <TabsContent value="space" className="mt-6">
                  <IsroMissions data={DASHBOARD_DATA.isroMissionUpdates} />
                </TabsContent>
              </Tabs>

              {/* Advanced Analytics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border border-white/5 bg-[#161C21] shadow-xl space-y-4">
                  <h3 className="font-bold text-lg font-headline flex items-center gap-2 text-primary">
                    <GraduationCap className="h-5 w-5" />
                    प्लेसमेंट रिकॉर्ड्स
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5 hover:border-primary/20 transition-colors">
                      <span className="text-sm font-medium">IIT एवरेज</span>
                      <span className="text-sm font-bold text-primary">₹{DASHBOARD_DATA.placementOverview.averagePackageIIT} L/yr</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5 hover:border-primary/20 transition-colors">
                      <span className="text-sm font-medium">IIM एवरेज</span>
                      <span className="text-sm font-bold text-primary">₹{DASHBOARD_DATA.placementOverview.averagePackageIIM} L/yr</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-xl border border-white/5 bg-[#161C21] shadow-xl space-y-4">
                  <h3 className="font-bold text-lg font-headline flex items-center gap-2 text-primary">
                    <Users className="h-5 w-5" />
                    महिला सशक्तिकरण (%)
                  </h3>
                  <div className="space-y-4">
                    {DASHBOARD_DATA.womenEnrollmentIITNIT.slice(0, 3).map((item, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold">
                          <span>{item.group}</span>
                          <span className="text-primary">{item.womenPercent}%</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary glow-primary transition-all duration-1000" 
                            style={{ width: `${item.womenPercent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side Column */}
            <div className="space-y-6">
              <AIAgent />
              
              <div className="bg-[#161C21] rounded-xl border border-white/5 shadow-2xl p-6">
                <AlertsBanner 
                  alerts={realTimeAlerts && realTimeAlerts.length > 0 
                    ? realTimeAlerts.map(a => `${a.title} ${a.type === 'Critical' ? '🔴' : '🟡'}`) 
                    : DASHBOARD_DATA.criticalAlerts} 
                />
              </div>

              <div className="p-6 rounded-xl border border-white/5 bg-[#161C21] shadow-xl space-y-4">
                <h3 className="font-bold text-lg font-headline text-primary border-b border-primary/10 pb-2">शीर्ष भर्ती कंपनियां</h3>
                <div className="space-y-4">
                  {DASHBOARD_DATA.placementOverview.topEmployers.map((emp, i) => (
                    <div key={i} className="flex items-center justify-between group p-2 rounded-lg hover:bg-white/5 transition-all cursor-pointer" onClick={() => handleIconAction(emp.company)}>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold text-xs group-hover:bg-primary group-hover:text-black transition-all">
                          {emp.rank}
                        </div>
                        <span className="text-sm font-semibold group-hover:text-primary transition-colors">{emp.company}</span>
                      </div>
                      <span className="text-xs font-bold text-muted-foreground">{emp.studentsPlaced} चयन</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon: Icon, active = false, label, onClick }: { icon: any, active?: boolean, label: string, onClick: () => void }) {
  return (
    <div className="relative group">
      <button 
        onClick={onClick}
        className={`p-3 rounded-xl transition-all duration-300 relative z-10 ${
          active 
            ? 'bg-primary text-black glow-primary' 
            : 'text-white/40 hover:bg-white/10 hover:text-primary'
        }`}
      >
        <Icon className="h-6 w-6" />
      </button>
      <span className="absolute left-full ml-4 px-2 py-1 bg-primary text-black text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
        {label}
      </span>
    </div>
  );
}