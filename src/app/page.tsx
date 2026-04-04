
"use client";

import { useState, useEffect, useMemo } from "react";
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
import { AuthPage } from "@/components/auth/AuthPage";
import { FloatingAssistant } from "@/components/ai/FloatingAssistant";
import { DASHBOARD_DATA } from "@/app/lib/dashboard-data";
import { Button } from "@/components/ui/button";
import { 
  Search, Filter, Users, Microscope, BarChart3, Rocket, 
  Home, GraduationCap, ShieldCheck, Globe, 
  TrendingUp as TrendingIcon, Languages, Mic, Moon, Sun,
  LogOut, Calendar, User, Bell, Activity
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { useUser, useAuth, useFirestore, useCollection, useDoc, useMemoFirebase } from "@/firebase";
import { signOut } from "firebase/auth";
import { collection, doc } from "firebase/firestore";
import { toast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/LanguageContext";
import { languages } from "@/app/lib/translations";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/**
 * GyanSadhanaDashboard - The main entry point for the "A to Z" application flow.
 * Handles Authentication, Real-time Data Sync, Voice Search, and Multi-language support.
 * All Hooks are placed at the top level to ensure a stable render cycle.
 */
export default function GyanSadhanaDashboard() {
  // --- 1. CORE HOOKS (MUST REMAIN AT TOP LEVEL) ---
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const { t, language, setLanguage } = useLanguage();
  
  const [activeTab, setActiveTab] = useState("overview");
  const [isGuest, setIsGuest] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // A. Real-time Firestore Queries (Memoized for Stability)
  const alertsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, "alerts");
  }, [db]);
  const { data: realTimeAlerts } = useCollection(alertsQuery);

  const adminDocRef = useMemoFirebase(() => {
    if (!db || !user) return null;
    return doc(db, "roles_admin", user.uid);
  }, [db, user]);
  const { data: adminRole } = useDoc(adminDocRef);

  const institutionsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, "institutions");
  }, [db]);
  const { data: firestoreInstitutions } = useCollection(institutionsQuery);

  // B. Unified Data Logic (Merging Live Firestore + Static Dashboard Data)
  const displayInstitutions = useMemo(() => {
    const staticData = DASHBOARD_DATA.topInstitutionsPerformance;
    const liveData = firestoreInstitutions ? firestoreInstitutions.map(inst => ({
      name: inst.name,
      established: inst.establishedYear,
      students: inst.totalStudentsHigherEducation || 0,
      faculty: inst.totalFaculty || 0,
      placementPercent: inst.latestPlacementPercentage || 0,
      nirfRank: inst.nirfRank || 0,
      status: inst.operationalStatus === "Active" ? "🟢" : "🔴"
    })) : [];
    
    const combined = [...liveData, ...staticData];
    const query = searchQuery.toLowerCase().trim();
    
    if (!query) return combined;
    return combined.filter(inst => 
      inst.name.toLowerCase().includes(query) || 
      (inst.status && inst.status.toLowerCase().includes(query))
    );
  }, [searchQuery, firestoreInstitutions]);

  const isAdmin = !!adminRole;

  // C. Theme & UI Effects
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const handleLogout = () => {
    if (isGuest) {
      setIsGuest(false);
    } else {
      signOut(auth);
    }
    toast({ title: t('logout'), description: "सफलतापूर्वक प्रस्थान।" });
  };

  const handleVoiceSearch = () => {
    if (typeof window === "undefined") return;
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ variant: "destructive", title: "त्रुटि", description: "वॉइस रिकग्निशन उपलब्ध नहीं है।" });
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.onstart = () => {
      setIsListening(true);
      toast({ title: "सुन रहा हूँ...", description: "संस्थान का नाम बोलें।" });
    };
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      toast({ title: "इनपुट प्राप्त", description: transcript });
    };
    recognition.start();
  };

  // --- 2. CONDITIONAL RENDER (AFTER ALL HOOKS) ---
  if (isUserLoading) {
    return (
      <div className="min-h-screen bg-[#070707] flex items-center justify-center">
        <div className="flex flex-col items-center gap-8">
          <div className="h-32 w-32 bg-[#07F1D6]/5 rounded-[3rem] border border-[#07F1D6]/20 flex items-center justify-center animate-spin-slow shadow-[0_0_80px_rgba(7,241,214,0.15)] relative">
            <ShieldCheck className="h-16 w-16 text-[#07F1D6]" />
            <div className="absolute inset-0 border-4 border-[#07F1D6] rounded-[3rem] animate-pulse opacity-20" />
          </div>
          <div className="flex flex-col items-center gap-2">
            <p className="text-[#07F1D6] font-black uppercase tracking-[0.6em] text-[12px] animate-pulse">GYAN SADHANA</p>
            <p className="text-white/20 text-[10px] font-black uppercase tracking-widest">प्रवेश द्वार खुल रहा है...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user && !isGuest) {
    return <AuthPage onGuestEnter={() => setIsGuest(true)} />;
  }

  return (
    <div className={`flex min-h-screen ${theme === 'dark' ? 'dark bg-[#070707] text-[#FFFFFF]' : 'bg-slate-50 text-slate-900'} font-body transition-colors duration-700 selection:bg-[#07F1D6]/30`}>
      {/* Dynamic Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#07F1D6]/5 blur-[250px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#07F1D6]/3 blur-[200px] rounded-full animate-pulse delay-1000" />
      </div>

      {/* Sidebar Navigation */}
      <aside className={`w-28 hidden lg:flex flex-col items-center py-12 ${theme === 'dark' ? 'bg-[#14181B]' : 'bg-white shadow-2xl'} border-r border-[#07F1D6]/10 shrink-0 z-50`}>
        <div className="mb-16 text-[#07F1D6] font-bold text-4xl font-headline tracking-tighter glow-text animate-pulse">GS</div>
        <nav className="flex flex-col gap-10">
          <NavItem icon={Home} label={t('home')} active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} theme={theme} />
          <NavItem icon={Microscope} label={t('research')} active={activeTab === 'research'} onClick={() => setActiveTab('research')} theme={theme} />
          <NavItem icon={Rocket} label={t('isro')} active={activeTab === 'space'} onClick={() => setActiveTab('space')} theme={theme} />
          <NavItem icon={ShieldCheck} label={t('ugc')} active={activeTab === 'regulatory'} onClick={() => setActiveTab('regulatory')} theme={theme} />
          <NavItem icon={GraduationCap} label={t('iit_nit')} active={activeTab === 'placement'} onClick={() => setActiveTab('placement')} theme={theme} />
          <NavItem icon={BarChart3} label={t('reports')} active={activeTab === 'special'} onClick={() => setActiveTab('special')} theme={theme} />
        </nav>
        <div className="mt-auto flex flex-col gap-6">
           <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="text-[#07F1D6] hover:bg-[#07F1D6]/10 rounded-2xl h-14 w-14">
             {theme === "dark" ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}
           </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto relative z-10">
        <header className={`h-24 flex items-center justify-between px-10 ${theme === 'dark' ? 'bg-[#14181B]/95' : 'bg-white/95'} backdrop-blur-3xl border-b border-[#07F1D6]/10 sticky top-0 z-50`}>
          <div className="flex items-center gap-10">
            <div className="flex flex-col">
              <h1 className="text-3xl font-black font-headline text-[#07F1D6] glow-text flex items-center gap-3">
                <ShieldCheck className="h-8 w-8 text-[#07F1D6]" /> {t('title')}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <div className="h-1.5 w-1.5 bg-green-500 rounded-full animate-ping" />
                <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em]">System Online: Live Data Crawling</span>
              </div>
            </div>
            
            <div className={`hidden xl:flex items-center gap-5 text-[12px] font-black text-[#07F1D6] ${theme === 'dark' ? 'bg-[#07F1D6]/5' : 'bg-[#07F1D6]/10'} px-8 py-3 rounded-full border border-[#07F1D6]/20 uppercase tracking-[0.2em]`}>
              <Calendar className="h-4 w-4" />
              {DASHBOARD_DATA.date}
              <span className="mx-2 opacity-30">|</span>
              <User className="h-4 w-4" />
              {isAdmin ? t('admin') : t('guest')}
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3 px-6 py-3 bg-black/40 border border-white/5 rounded-2xl">
              <Activity className="h-4 w-4 text-[#07F1D6]" />
              <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Node Status: <span className="text-[#07F1D6]">Active</span></span>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-[#07F1D6] hover:bg-[#07F1D6]/10 rounded-2xl h-14 w-14 border border-[#07F1D6]/20">
                  <Languages className="h-6 w-6" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[#161C21] border-[#07F1D6]/30 text-white max-h-[500px] overflow-y-auto rounded-3xl p-3 shadow-[0_30px_60px_rgba(0,0,0,0.8)]">
                {languages.map((lang) => (
                  <DropdownMenuItem 
                    key={lang.code} 
                    className={`hover:bg-[#07F1D6]/20 cursor-pointer rounded-xl px-5 py-4 mb-2 ${language === lang.code ? 'text-[#07F1D6] font-black bg-[#07F1D6]/10' : 'text-white/70'}`}
                    onClick={() => setLanguage(lang.code)}
                  >
                    {lang.native} <span className="ml-auto text-[10px] opacity-40 uppercase tracking-widest">{lang.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="sm" onClick={handleLogout} className="h-14 px-8 gap-3 text-red-400 hover:bg-red-400/10 rounded-2xl font-black uppercase tracking-widest text-[11px] border border-red-400/20 shadow-[0_0_20px_rgba(239,68,68,0.1)]">
              <LogOut className="h-5 w-5" /> {t('logout')}
            </Button>
          </div>
        </header>

        <div className="p-10 space-y-12 max-w-[1800px] mx-auto pb-40">
          {/* Futuristic Search & Filter */}
          <div className="flex flex-col md:flex-row gap-8 justify-between items-start md:items-center">
            <div className="relative w-full md:max-w-4xl group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#07F1D6]/20 to-transparent rounded-[2.5rem] blur opacity-25 group-focus-within:opacity-100 transition duration-1000" />
              <Search className="absolute left-8 top-1/2 -translate-y-1/2 h-7 w-7 text-[#07F1D6]/60 transition-colors group-focus-within:text-[#07F1D6]" />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-20 pr-20 h-24 ${theme === 'dark' ? 'bg-[#161C21]' : 'bg-white border-slate-200 shadow-xl'} border border-white/10 focus:border-[#07F1D6]/60 text-current placeholder:text-muted-foreground/30 rounded-[2.5rem] focus:outline-none transition-all font-bold text-xl`} 
                placeholder={t('search')} 
              />
              <button 
                onClick={handleVoiceSearch}
                className={`absolute right-8 top-1/2 -translate-y-1/2 p-5 rounded-2xl transition-all ${isListening ? 'bg-red-500/30 text-red-500 animate-pulse scale-110 shadow-[0_0_30px_rgba(239,68,68,0.4)]' : 'text-[#07F1D6] hover:bg-[#07F1D6]/10 bg-white/5 border border-white/10'}`}
              >
                <Mic className="h-7 w-7" />
              </button>
            </div>
            <Button variant="outline" className={`h-24 ${theme === 'dark' ? 'bg-[#161C21]' : 'bg-white shadow-xl'} border-white/10 hover:border-[#07F1D6]/60 text-current gap-5 px-12 rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-xs transition-transform hover:translate-y-[-4px]`}>
              <Filter className="h-6 w-6 text-[#07F1D6]" /> {t('filter')}
            </Button>
          </div>

          {/* Core Analytics Sections */}
          <StatCards data={DASHBOARD_DATA.mainMetrics} />

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-12">
            <div className="xl:col-span-3 space-y-12">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className={`bg-[#161C21] border border-white/10 p-3 rounded-[3rem] h-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 shadow-[0_30px_80px_rgba(0,0,0,0.6)] relative overflow-hidden`}>
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#07F1D6]/20 to-transparent" />
                  <TabsTrigger value="overview" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2.2rem] uppercase tracking-widest transition-all">{t('tab_inst')}</TabsTrigger>
                  <TabsTrigger value="research" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2.2rem] uppercase tracking-widest transition-all">{t('tab_research')}</TabsTrigger>
                  <TabsTrigger value="regulatory" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2.2rem] uppercase tracking-widest transition-all">{t('tab_reg')}</TabsTrigger>
                  <TabsTrigger value="space" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2.2rem] uppercase tracking-widest transition-all">{t('tab_space')}</TabsTrigger>
                  <TabsTrigger value="placement" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2.2rem] uppercase tracking-widest transition-all">{t('tab_placement')}</TabsTrigger>
                  <TabsTrigger value="special" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2.2rem] uppercase tracking-widest transition-all">{t('tab_special')}</TabsTrigger>
                  <TabsTrigger value="geo" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2.2rem] uppercase tracking-widest transition-all">{t('tab_map')}</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="mt-12">
                  <InstitutionTable institutions={displayInstitutions} />
                </TabsContent>
                
                <TabsContent value="research" className="mt-12">
                  <ResearchMonitoring organizations={DASHBOARD_DATA.researchOrganizationMonitoring} />
                </TabsContent>

                <TabsContent value="regulatory" className="mt-12">
                  <RegulatoryDetailed />
                </TabsContent>

                <TabsContent value="space" className="mt-12">
                  <IsroMissions />
                </TabsContent>

                <TabsContent value="placement" className="mt-12">
                  <PlacementAnalytics />
                </TabsContent>

                <TabsContent value="special" className="mt-12">
                  <SpecialReports />
                </TabsContent>

                <TabsContent value="geo" className="mt-12">
                  <div className={`p-24 rounded-[5rem] border border-[#07F1D6]/20 ${theme === 'dark' ? 'bg-[#161C21]' : 'bg-white shadow-3xl'} text-center space-y-16 relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-b from-[#07F1D6]/5 to-transparent opacity-50" />
                    <Globe className="h-48 w-48 text-[#07F1D6] mx-auto animate-spin-slow glow-primary relative" />
                    <div className="relative">
                      <h3 className="text-6xl font-black font-headline uppercase tracking-tighter mb-4">{t('tab_map')}</h3>
                      <p className="text-white/30 font-black uppercase tracking-[0.4em] text-xs">National Higher Education Grid</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 relative">
                      {DASHBOARD_DATA.stateWiseHighEducation.map((s, i) => (
                        <div key={i} className={`p-10 rounded-[3rem] border border-white/10 ${theme === 'dark' ? 'bg-black/40' : 'bg-slate-100'} border-l-8 border-l-[#07F1D6] hover:bg-[#07F1D6]/10 hover:scale-105 transition-all cursor-pointer shadow-xl`}>
                          <p className="text-[12px] font-black text-[#07F1D6] uppercase mb-5 tracking-widest">{s.state}</p>
                          <p className="text-5xl font-black">{s.universities} <span className="text-[12px] opacity-40">विवि</span></p>
                          <div className="mt-6 text-4xl">{s.status}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Action Toolbar */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mt-16">
                {isAdmin ? <InstitutionForm /> : (
                  <button onClick={() => toast({variant: "destructive", title: "एक्सेस ब्लॉक", description: "डेटा प्रविष्टि के लिए एडमिन क्रेडेंशियल्स आवश्यक हैं।"})} className="flex flex-col items-center justify-center p-12 rounded-[3.5rem] border border-white/10 bg-[#161C21] opacity-50 grayscale cursor-not-allowed group">
                    <ShieldCheck className="h-14 w-14 text-white/40 mb-8" />
                    <span className="text-[11px] font-black text-white/40 uppercase tracking-[0.3em] text-center">Admin Mode Required</span>
                  </button>
                )}
                <ActionButton icon={Users} label={t('btn_student_data')} onClick={() => setActiveTab('overview')} theme={theme} />
                <ActionButton icon={Microscope} label={t('btn_res_proj')} onClick={() => setActiveTab('research')} theme={theme} />
                <ActionButton icon={TrendingIcon} label={t('btn_rank_upd')} onClick={() => toast({ title: "NIRF Sync", description: "रैंकिंग डेटा रीयल-टाइम में अपडेटेड है।" })} theme={theme} />
                <ActionButton icon={Rocket} label={t('btn_isro_miss')} onClick={() => setActiveTab('space')} theme={theme} />
              </div>
            </div>

            {/* Sidebar Widgets (AI & Alerts) */}
            <div className="space-y-12">
              <AIAgent />
              <div className={`rounded-[4rem] border border-white/10 shadow-[0_50px_120px_rgba(0,0,0,0.7)] p-12 ${theme === 'dark' ? 'bg-[#161C21]' : 'bg-white'} relative overflow-hidden group`}>
                <div className="absolute top-0 right-0 w-2 h-full bg-primary/20 group-hover:bg-primary transition-colors" />
                <AlertsBanner alerts={realTimeAlerts && realTimeAlerts.length > 0 ? realTimeAlerts.map(a => `${a.type === 'Critical' ? '🔴' : '🟡'} ${a.title}`) : DASHBOARD_DATA.criticalAlerts.map(a => a.text)} />
              </div>
              
              <div className="p-8 rounded-[3rem] border border-white/5 bg-[#161C21]/50 backdrop-blur-md">
                 <div className="flex items-center gap-4 mb-6">
                   <div className="h-3 w-3 bg-blue-500 rounded-full animate-pulse" />
                   <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Quick Report Index</span>
                 </div>
                 <div className="space-y-3">
                   <div className="p-4 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-between hover:border-[#07F1D6]/30 transition-all cursor-pointer">
                      <span className="text-[11px] font-bold">GER Analyis 2026</span>
                      <Activity className="h-4 w-4 text-[#07F1D6]" />
                   </div>
                   <div className="p-4 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-between hover:border-[#07F1D6]/30 transition-all cursor-pointer">
                      <span className="text-[11px] font-bold">NIRF Prediction Map</span>
                      <TrendingIcon className="h-4 w-4 text-[#07F1D6]" />
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Universal Floating Assistant */}
      <FloatingAssistant />
    </div>
  );
}

function NavItem({ icon: Icon, active = false, label, onClick, theme }: { icon: any, active?: boolean, label: string, onClick: () => void, theme: string }) {
  return (
    <div className="relative group">
      <button 
        onClick={onClick}
        className={`p-7 rounded-[2.5rem] transition-all duration-700 border ${
          active 
            ? 'bg-[#07F1D6] text-black shadow-[0_0_50px_rgba(7,241,214,0.6)] scale-110' 
            : theme === 'dark' ? 'text-white/30 hover:bg-[#07F1D6]/10 hover:text-[#07F1D6] border-white/5' : 'text-slate-400 hover:bg-[#07F1D6]/10 hover:text-[#07F1D6] border-slate-200'
        }`}
      >
        <Icon className="h-9 w-9" />
      </button>
      <span className="absolute left-full ml-12 px-8 py-5 bg-[#07F1D6] text-black text-[13px] font-black uppercase tracking-[0.3em] rounded-[1.8rem] opacity-0 group-hover:opacity-100 transition-all z-[100] pointer-events-none shadow-2xl min-w-max">
        {label}
      </span>
    </div>
  );
}

function ActionButton({ icon: Icon, label, onClick, theme }: { icon: any, label: string, onClick: () => void, theme: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center p-12 rounded-[4rem] border border-white/10 ${theme === 'dark' ? 'bg-[#161C21]' : 'bg-white shadow-2xl'} hover:border-[#07F1D6]/60 hover:translate-y-[-15px] transition-all duration-700 group relative overflow-hidden shadow-2xl`}
    >
      <div className="p-7 rounded-[2.2rem] bg-[#07F1D6]/10 mb-8 group-hover:bg-[#07F1D6]/30 transition-all group-hover:rotate-12 group-hover:scale-110 shadow-lg">
        <Icon className="h-12 w-12 text-[#07F1D6] group-hover:scale-110 transition-transform" />
      </div>
      <span className="text-[12px] font-black opacity-60 uppercase tracking-[0.4em] group-hover:text-[#07F1D6] transition-colors text-center">{label}</span>
      <div className="absolute inset-0 bg-gradient-to-tr from-[#07F1D6]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-4 right-8 h-1 w-1 bg-[#07F1D6] rounded-full opacity-0 group-hover:opacity-100 animate-ping" />
    </button>
  );
}
