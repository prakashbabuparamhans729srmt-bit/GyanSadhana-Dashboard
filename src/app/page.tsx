"use client";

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
import { Search, Filter, Plus, Users, Microscope, BarChart3, Rocket, Home, GraduationCap, Settings, Bell, Calendar, User, LogIn, LogOut } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser, useAuth, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { collection } from "firebase/firestore";
import { signOut } from "firebase/auth";

export default function GyanSadhanaDashboard() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const db = useFirestore();

  // Fetch real-time alerts from Firestore
  const alertsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, "alerts");
  }, [db]);
  const { data: realTimeAlerts } = useCollection(alertsQuery);

  const handleLogin = () => {
    initiateAnonymousSignIn(auth);
  };

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar - Navigation */}
      <aside className="w-20 hidden lg:flex flex-col items-center py-8 bg-primary border-r border-primary/20 shrink-0">
        <div className="mb-10 text-white font-bold text-2xl font-headline tracking-tighter">GS</div>
        <nav className="flex flex-col gap-6">
          <NavItem icon={Home} active />
          <NavItem icon={GraduationCap} />
          <NavItem icon={Microscope} />
          <NavItem icon={Rocket} />
          <NavItem icon={BarChart3} />
          <NavItem icon={Settings} />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-6 bg-white border-b sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold font-headline text-primary">📚 ज्ञान साधना डैशबोर्ड</h1>
            <div className="hidden md:flex items-center gap-2 text-xs font-semibold text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full border">
              <Calendar className="h-3 w-3" />
              {DASHBOARD_DATA.date}
            </div>
          </div>
          <div className="flex items-center gap-4">
            {!user ? (
              <Button variant="outline" size="sm" onClick={handleLogin} className="gap-2">
                <LogIn className="h-4 w-4" />
                लॉगिन
              </Button>
            ) : (
              <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2 text-destructive hover:text-destructive">
                <LogOut className="h-4 w-4" />
                लॉगआउट
              </Button>
            )}
            
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-white" />
            </Button>
            
            <div className="flex items-center gap-3 pl-4 border-l">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold leading-none">{user ? 'एडमिन' : 'अतिथि'}</p>
                <p className="text-[10px] text-muted-foreground">{user ? 'सत्र सक्रिय' : 'शिक्षा मंत्रालय'}</p>
              </div>
              <div className={`h-9 w-9 ${user ? 'bg-primary' : 'bg-accent'} rounded-full flex items-center justify-center text-white`}>
                <User className="h-5 w-5" />
              </div>
            </div>
          </div>
        </header>

        {/* Search & Action Bar */}
        <div className="p-6 space-y-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            <div className="relative w-full md:max-w-md group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input 
                className="pl-10 h-11 bg-white border-none shadow-sm focus-visible:ring-primary/20" 
                placeholder="संस्थान/विश्वविद्यालय/पाठ्यक्रम खोजें..." 
              />
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Button variant="outline" className="h-11 shadow-sm gap-2 whitespace-nowrap">
                <Filter className="h-4 w-4" />
                फ़िल्टर करें
              </Button>
              {user && (
                <Button className="h-11 shadow-sm gap-2 bg-primary hover:bg-primary/90 whitespace-nowrap">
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
            {/* Left Content Column (2 spans) */}
            <div className="xl:col-span-2 space-y-6">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="bg-white border p-1 rounded-lg h-auto grid grid-cols-2 md:grid-cols-4 gap-1">
                  <TabsTrigger value="overview" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-white h-9">संस्थान</TabsTrigger>
                  <TabsTrigger value="research" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-white h-9">अनुसंधान</TabsTrigger>
                  <TabsTrigger value="regulatory" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-white h-9">नियामकीय</TabsTrigger>
                  <TabsTrigger value="space" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-white h-9">ISRO मिशन</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="mt-6 animate-in fade-in duration-300">
                  <InstitutionTable institutions={DASHBOARD_DATA.topInstitutionsPerformance} />
                </TabsContent>
                
                <TabsContent value="research" className="mt-6 animate-in fade-in duration-300">
                  <ResearchMonitoring organizations={DASHBOARD_DATA.researchOrganizationMonitoring} />
                </TabsContent>

                <TabsContent value="regulatory" className="mt-6 animate-in fade-in duration-300">
                  <RegulatoryOversight data={DASHBOARD_DATA.regulatoryOversight} />
                </TabsContent>

                <TabsContent value="space" className="mt-6 animate-in fade-in duration-300">
                  <IsroMissions data={DASHBOARD_DATA.isroMissionUpdates} />
                </TabsContent>
              </Tabs>

              {/* Placement & Admissions Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border bg-white shadow-sm space-y-4">
                  <h3 className="font-bold text-lg font-headline flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-accent" />
                    प्लेसमेंट एवं पैकेज
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-muted/20 rounded-lg">
                      <span className="text-sm font-medium">IIT औसत</span>
                      <span className="text-sm font-bold text-primary">₹{DASHBOARD_DATA.placementOverview.averagePackageIIT} L/yr</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-muted/20 rounded-lg">
                      <span className="text-sm font-medium">IIM औसत</span>
                      <span className="text-sm font-bold text-primary">₹{DASHBOARD_DATA.placementOverview.averagePackageIIM} L/yr</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-muted/20 rounded-lg">
                      <span className="text-sm font-medium">NIT औसत</span>
                      <span className="text-sm font-bold text-yellow-600">₹{DASHBOARD_DATA.placementOverview.averagePackageNIT} L/yr</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-xl border bg-white shadow-sm space-y-4">
                  <h3 className="font-bold text-lg font-headline flex items-center gap-2">
                    <Users className="h-5 w-5 text-accent" />
                    महिला नामांकन (%)
                  </h3>
                  <div className="space-y-2">
                    {DASHBOARD_DATA.womenEnrollmentIITNIT.slice(0, 3).map((item, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span>{item.group}</span>
                          <span className={item.targetStatus === '🟢' ? 'text-green-600' : 'text-orange-600'}>
                            {item.womenPercent}% {item.targetStatus === '🔴' ? '⚠️' : ''}
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${item.targetStatus === '🟢' ? 'bg-green-500' : item.targetStatus === '🟡' ? 'bg-yellow-500' : 'bg-red-500'}`} 
                            style={{ width: `${item.womenPercent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column Content */}
            <div className="space-y-6">
              {/* AI Agent Section */}
              <AIAgent />

              {/* Alerts Section - Merging Real and Mock Alerts */}
              <div className="p-6 rounded-xl border bg-white shadow-sm h-full">
                <AlertsBanner 
                  alerts={realTimeAlerts && realTimeAlerts.length > 0 
                    ? realTimeAlerts.map(a => a.title + (a.type === 'Critical' ? ' 🔴' : a.type === 'Warning' ? ' 🟡' : '')) 
                    : DASHBOARD_DATA.criticalAlerts} 
                />
              </div>

              {/* Top Employers List */}
              <div className="p-6 rounded-xl border bg-white shadow-sm space-y-4">
                <h3 className="font-bold text-lg font-headline">शीर्ष नियोक्ता (इस वर्ष)</h3>
                <div className="space-y-3">
                  {DASHBOARD_DATA.placementOverview.topEmployers.map((emp, i) => (
                    <div key={i} className="flex items-center justify-between group cursor-default">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                          {emp.rank}
                        </div>
                        <span className="text-sm font-semibold group-hover:text-primary transition-colors">{emp.company}</span>
                      </div>
                      <span className="text-xs font-bold text-muted-foreground">{emp.studentsPlaced} छात्र</span>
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

function NavItem({ icon: Icon, active = false }: { icon: any, active?: boolean }) {
  return (
    <button className={`p-3 rounded-xl transition-all duration-200 ${active ? 'bg-white text-primary shadow-lg' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}>
      <Icon className="h-6 w-6" />
    </button>
  );
}
