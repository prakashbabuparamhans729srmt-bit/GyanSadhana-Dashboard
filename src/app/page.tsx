
"use client";

import { useState } from "react";
import { StatCards } from "@/components/dashboard/StatCards";
import { InstitutionTable } from "@/components/dashboard/InstitutionTable";
import { ResearchMonitoring } from "@/components/dashboard/ResearchMonitoring";
import { IsroMissions } from "@/components/dashboard/IsroMissions";
import { RegulatoryDetailed } from "@/components/dashboard/RegulatoryDetailed";
import { PlacementAnalytics } from "@/components/dashboard/PlacementAnalytics";
import { SpecialReports } from "@/components/dashboard/SpecialReports";
import { AlertsBanner } from "@/components/dashboard/AlertsBanner";
import { AIAgent } from "@/components/ai/AIAgent";
import { InstitutionForm } from "@/components/dashboard/InstitutionForm";
import { DASHBOARD_DATA } from "@/app/lib/dashboard-data";
import { Button } from "@/components/ui/button";
import { 
  Search, Filter, Users, Microscope, BarChart3, Rocket, 
  Home, GraduationCap, Settings, Bell, Calendar, User, 
  LogIn, LogOut, University, ShieldCheck, Globe, 
  Zap, TrendingUp as TrendingIcon, Landmark, Languages
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser, useAuth, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { collection } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { toast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/LanguageContext";
import { languages, Language } from "@/app/lib/translations";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function GyanSadhanaDashboard() {
  const { user } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const { t, language, setLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState("overview");

  const alertsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, "alerts");
  }, [db]);
  const { data: realTimeAlerts } = useCollection(alertsQuery);

  const handleLogin = () => initiateAnonymousSignIn(auth);
  const handleLogout = () => signOut(auth);

  const handleIconAction = (name: string) => {
    toast({
      title: `⚡ ${name} एक्टिव मोड में है`,
      description: `सिस्टम वर्तमान में इस अनुभाग को मॉनिटर कर रहा है।`,
    });
  };

  return (
    <div className="flex min-h-screen bg-[#070707] text-[#FFFFFF] selection:bg-[#07F1D6]/30 font-body">
      {/* Sidebar Navigation */}
      <aside className="w-20 hidden lg:flex flex-col items-center py-8 bg-[#14181B] border-r border-[#07F1D6]/10 shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.5)]">
        <div className="mb-10 text-[#07F1D6] font-bold text-2xl font-headline tracking-tighter glow-text">GS</div>
        <nav className="flex flex-col gap-6">
          <NavItem icon={Home} label={t('home')} active onClick={() => handleIconAction(t('home'))} />
          <NavItem icon={University} label={t('university')} onClick={() => handleIconAction(t('university'))} />
          <NavItem icon={GraduationCap} label={t('iit_nit')} onClick={() => handleIconAction(t('iit_nit'))} />
          <NavItem icon={Landmark} label={t('iim')} onClick={() => handleIconAction(t('iim'))} />
          <NavItem icon={Microscope} label={t('research')} onClick={() => handleIconAction(t('research'))} />
          <NavItem icon={Rocket} label={t('isro')} onClick={() => handleIconAction(t('isro'))} />
          <NavItem icon={ShieldCheck} label={t('ugc')} onClick={() => handleIconAction(t('ugc'))} />
          <NavItem icon={BarChart3} label={t('reports')} onClick={() => handleIconAction(t('reports'))} />
          <NavItem icon={Settings} label={t('settings')} onClick={() => handleIconAction(t('settings'))} />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-gradient-to-b from-[#070707] via-[#0a0a0a] to-[#14181B]">
        {/* Header Area */}
        <header className="h-16 flex items-center justify-between px-6 bg-[#14181B]/90 backdrop-blur-2xl border-b border-[#07F1D6]/10 sticky top-0 z-50">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold font-headline text-[#07F1D6] glow-text flex items-center gap-2">
              <span className="text-2xl">📚</span> {t('title')}
            </h1>
            <div className="hidden xl:flex items-center gap-3 text-[10px] font-bold text-[#07F1D6] bg-[#07F1D6]/5 px-4 py-2 rounded-full border border-[#07F1D6]/20 shadow-[0_0_10px_rgba(7,241,214,0.1)]">
              <Calendar className="h-3 w-3" />
              {DASHBOARD_DATA.date}
              <span className="mx-2 opacity-30">|</span>
              <User className="h-3 w-3" />
              {user ? t('admin') : t('guest')}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-[#FFFFFF]/70 hover:text-[#07F1D6] transition-all">
                  <Languages className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[#161C21] border-[#07F1D6]/20 text-white max-h-[400px] overflow-y-auto">
                {languages.map((lang) => (
                  <DropdownMenuItem 
                    key={lang.code} 
                    className={`hover:bg-[#07F1D6]/10 cursor-pointer ${language === lang.code ? 'text-[#07F1D6] font-bold' : ''}`}
                    onClick={() => {
                      setLanguage(lang.code);
                      toast({
                        title: `🌐 भाषा बदली गई: ${lang.native}`,
                        description: `अब सिस्टम ${lang.native} में सक्रिय है।`,
                      });
                    }}
                  >
                    {lang.native} ({lang.name})
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" className="text-[#FFFFFF]/70 hover:text-[#07F1D6] transition-all relative group" onClick={() => handleIconAction("सूचनाएं")}>
              <Bell className="h-5 w-5 group-hover:scale-110 transition-transform" />
              <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-[#07F1D6] rounded-full border-2 border-[#14181B] glow-primary animate-pulse" />
            </Button>
            
            {!user ? (
              <Button variant="outline" size="sm" onClick={handleLogin} className="gap-2 border-[#07F1D6]/30 text-[#07F1D6] hover:bg-[#07F1D6]/10 hover:border-[#07F1D6] transition-all">
                <LogIn className="h-4 w-4" /> {t('login')}
              </Button>
            ) : (
              <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2 text-red-400 hover:bg-red-400/10 hover:text-red-300">
                <LogOut className="h-4 w-4" /> {t('logout')}
              </Button>
            )}
            
            <div className="h-10 w-10 bg-[#07F1D6] text-black rounded-xl flex items-center justify-center border border-[#07F1D6]/40 cursor-pointer hover:shadow-[0_0_20px_#07F1D6] hover:scale-105 transition-all duration-300" onClick={() => handleIconAction("प्रोफ़ाइल")}>
              <User className="h-5 w-5" />
            </div>
          </div>
        </header>

        {/* Dynamic Action Bar */}
        <div className="p-6 space-y-8 max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            <div className="relative w-full md:max-w-xl group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-[#07F1D6] transition-colors" />
              <input 
                className="w-full pl-12 h-14 bg-[#161C21] border border-white/5 focus:border-[#07F1D6]/40 text-[#FFFFFF] placeholder:text-[#FFFFFF]/30 rounded-2xl shadow-inner focus:outline-none transition-all" 
                placeholder={t('search')} 
              />
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <Button variant="outline" className="h-14 border-white/5 bg-[#161C21] hover:bg-[#07F1D6]/5 hover:border-[#07F1D6]/30 text-[#FFFFFF] gap-2 px-6 rounded-2xl transition-all" onClick={() => handleIconAction("फ़िल्टर")}>
                <Filter className="h-4 w-4 text-[#07F1D6]" /> {t('filter')}
              </Button>
            </div>
          </div>

          {/* Core Metrics Grid */}
          <StatCards data={DASHBOARD_DATA.mainMetrics} />

          {/* Main Content Tabs & Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            <div className="xl:col-span-3 space-y-8">
              <Tabs defaultValue="overview" className="w-full" onValueChange={setActiveTab}>
                <TabsList className="bg-[#161C21] border border-white/5 p-1.5 rounded-2xl h-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-1.5 shadow-xl">
                  <TabsTrigger value="overview" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold h-12 rounded-xl transition-all">{t('tab_inst')}</TabsTrigger>
                  <TabsTrigger value="research" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold h-12 rounded-xl transition-all">{t('tab_research')}</TabsTrigger>
                  <TabsTrigger value="regulatory" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold h-12 rounded-xl transition-all">{t('tab_reg')}</TabsTrigger>
                  <TabsTrigger value="space" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold h-12 rounded-xl transition-all">{t('tab_space')}</TabsTrigger>
                  <TabsTrigger value="placement" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold h-12 rounded-xl transition-all">{t('tab_placement')}</TabsTrigger>
                  <TabsTrigger value="special" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold h-12 rounded-xl transition-all">{t('tab_special')}</TabsTrigger>
                  <TabsTrigger value="geo" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold h-12 rounded-xl transition-all">{t('tab_map')}</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <InstitutionTable institutions={DASHBOARD_DATA.topInstitutionsPerformance} />
                </TabsContent>
                
                <TabsContent value="research" className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <ResearchMonitoring organizations={DASHBOARD_DATA.researchOrganizationMonitoring} />
                </TabsContent>

                <TabsContent value="regulatory" className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <RegulatoryDetailed />
                </TabsContent>

                <TabsContent value="space" className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <IsroMissions />
                </TabsContent>

                <TabsContent value="placement" className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <PlacementAnalytics />
                </TabsContent>

                <TabsContent value="special" className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <SpecialReports />
                </TabsContent>

                <TabsContent value="geo" className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="p-12 rounded-[2rem] border border-[#07F1D6]/10 bg-[#161C21] text-center space-y-8 shadow-2xl overflow-hidden relative group">
                    <div className="absolute inset-0 bg-[#07F1D6]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <Globe className="h-20 w-20 text-[#07F1D6] mx-auto animate-pulse glow-primary cursor-pointer" onClick={() => handleIconAction("मैप इंटरैक्शन")} />
                    <h3 className="text-3xl font-bold font-headline text-[#FFFFFF] tracking-tight">भारत का शिक्षा मानचित्र (Interactive Map)</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                      {DASHBOARD_DATA.stateWiseHighEducation.map((s, i) => (
                        <div key={i} className="p-6 rounded-2xl border border-white/5 bg-black/40 border-l-4 border-l-[#07F1D6] hover:bg-[#07F1D6]/5 transition-all cursor-pointer group/item" onClick={() => handleIconAction(`${s.state} डेटा`)}>
                          <p className="text-xs font-bold text-[#07F1D6] uppercase tracking-widest mb-2">{s.state}</p>
                          <p className="text-2xl font-bold text-[#FFFFFF]">{s.universities} <span className="text-xs font-medium text-[#FFFFFF]/40">विवि</span></p>
                          <div className="flex justify-center mt-3 text-xl group-hover:scale-125 transition-transform">{s.status}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Quick Action Grid */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-8">
                <InstitutionForm />
                <ActionButton icon={Users} label={t('btn_student_data')} onClick={() => handleIconAction(t('btn_student_data'))} />
                <ActionButton icon={Microscope} label={t('btn_res_proj')} onClick={() => handleIconAction(t('btn_res_proj'))} />
                <ActionButton icon={TrendingIcon} label={t('btn_rank_upd')} onClick={() => handleIconAction(t('btn_rank_upd'))} />
                <ActionButton icon={Rocket} label={t('btn_isro_miss')} onClick={() => handleIconAction(t('btn_isro_miss'))} />
              </div>
            </div>

            {/* Sidebar Columns */}
            <div className="space-y-8">
              <AIAgent />
              
              <div className="bg-[#161C21] rounded-[2rem] border border-white/5 shadow-2xl p-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Bell className="h-12 w-12 text-[#07F1D6]" />
                </div>
                <AlertsBanner 
                  alerts={realTimeAlerts && realTimeAlerts.length > 0 
                    ? realTimeAlerts.map(a => `${a.type === 'Critical' ? '🔴' : '🟡'} ${a.title}`) 
                    : DASHBOARD_DATA.criticalAlerts.map(a => a.text)} 
                />
              </div>

              {/* Mini Stats Card */}
              <div className="p-8 rounded-[2rem] border border-[#07F1D6]/20 bg-[#161C21] shadow-2xl space-y-6 relative overflow-hidden">
                <div className="absolute -top-4 -right-4 h-24 w-24 bg-[#07F1D6]/5 rounded-full blur-3xl" />
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#07F1D6] border-b border-white/5 pb-4 flex items-center gap-2">
                  <Zap className="h-3 w-3 animate-pulse" /> {t('live_feed')}
                </h4>
                <div className="space-y-6">
                  <div className="flex items-start gap-4 group cursor-pointer" onClick={() => handleIconAction("लाइव समाचार 1")}>
                    <div className="h-2 w-2 bg-[#07F1D6] rounded-full mt-2 animate-ping" />
                    <p className="text-xs leading-relaxed text-[#FFFFFF]/80 group-hover:text-[#07F1D6] transition-colors">IIT मद्रास ने NIRF 2026 में शीर्ष स्थान बरकरार रखा।</p>
                  </div>
                  <div className="flex items-start gap-4 group cursor-pointer" onClick={() => handleIconAction("लाइव समाचार 2")}>
                    <div className="h-2 w-2 bg-yellow-400 rounded-full mt-2" />
                    <p className="text-xs leading-relaxed text-[#FFFFFF]/80 group-hover:text-yellow-400 transition-colors">UGC की नई गाइडलाइन्स: ऑनलाइन डिग्री को मान्यता।</p>
                  </div>
                  <div className="flex items-start gap-4 group cursor-pointer" onClick={() => handleIconAction("लाइव समाचार 3")}>
                    <div className="h-2 w-2 bg-blue-400 rounded-full mt-2" />
                    <p className="text-xs leading-relaxed text-[#FFFFFF]/80 group-hover:text-blue-400 transition-colors">ISRO ने गगनयान के लिए नए परीक्षण सफलतापूर्वक पूरे किए।</p>
                  </div>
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
        className={`p-4 rounded-2xl transition-all duration-300 relative z-10 ${
          active 
            ? 'bg-[#07F1D6] text-black shadow-[0_0_20px_rgba(7,241,214,0.4)] scale-110' 
            : 'text-[#FFFFFF]/40 hover:bg-[#07F1D6]/10 hover:text-[#07F1D6] hover:scale-105'
        }`}
      >
        <Icon className="h-6 w-6" />
      </button>
      <span className="absolute left-full ml-4 px-4 py-2 bg-[#07F1D6] text-black text-[10px] font-black uppercase tracking-widest rounded-xl opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap z-50 pointer-events-none shadow-2xl translate-x-[-10px] group-hover:translate-x-0">
        {label}
      </span>
    </div>
  );
}

function ActionButton({ icon: Icon, label, onClick }: { icon: any, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center p-6 rounded-[1.5rem] border border-white/5 bg-[#161C21] hover:border-[#07F1D6]/40 hover:bg-[#07F1D6]/5 hover:translate-y-[-4px] transition-all duration-300 group shadow-lg"
    >
      <div className="p-3 rounded-xl bg-[#07F1D6]/10 mb-3 group-hover:bg-[#07F1D6]/20 transition-colors">
        <Icon className="h-7 w-7 text-[#07F1D6] group-hover:scale-110 transition-transform" />
      </div>
      <span className="text-[10px] font-black text-[#FFFFFF]/60 uppercase tracking-[0.15em] group-hover:text-[#07F1D6] transition-colors">{label}</span>
    </button>
  );
}
