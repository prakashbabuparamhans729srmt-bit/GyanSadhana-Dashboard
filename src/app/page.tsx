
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
  Home, GraduationCap, Settings, Bell, Calendar, User, 
  LogOut, University, ShieldCheck, Globe, 
  TrendingUp as TrendingIcon, Landmark, Languages, Mic, LogIn, Moon, Sun
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser, useAuth, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { signOut } from "firebase/auth";
import { collection } from "firebase/firestore";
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
 * GyanSadhanaDashboard - The primary dashboard component.
 * Fully Active Flow: Auth -> Real-time Data -> Multi-lang -> Voice AI.
 */
export default function GyanSadhanaDashboard() {
  // --- 1. HOOKS (ALL HOOKS MUST BE AT THE TOP LEVEL) ---
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const { t, language, setLanguage } = useLanguage();
  
  const [activeTab, setActiveTab] = useState("overview");
  const [isGuest, setIsGuest] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // Real-time alerts from Firestore (Must be above early returns to avoid hook count mismatch)
  const alertsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, "alerts");
  }, [db]);
  const { data: realTimeAlerts } = useCollection(alertsQuery);

  // Advanced Search Logic (Crawls through institutions data)
  const filteredInstitutions = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return DASHBOARD_DATA.topInstitutionsPerformance;
    return DASHBOARD_DATA.topInstitutionsPerformance.filter(inst => 
      inst.name.toLowerCase().includes(query) || 
      inst.status.toLowerCase().includes(query) ||
      (inst.nirfRank && inst.nirfRank.toString().includes(query)) ||
      (inst.established && inst.established.toString().includes(query))
    );
  }, [searchQuery]);

  // --- 2. HANDLERS ---
  const handleLogout = () => {
    if (isGuest) {
      setIsGuest(false);
    } else {
      signOut(auth);
    }
    toast({ title: t('logout'), description: "सफलतापूर्वक प्रस्थान।" });
  };

  const handleVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ variant: "destructive", title: "त्रुटि", description: "आपका ब्राउज़र वॉइस सपोर्ट नहीं करता।" });
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.onstart = () => {
      setIsListening(true);
      toast({ title: "सुन रहा हूँ...", description: "कृपया बोलें।" });
    };
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      toast({ title: "वॉइस इनपुट प्राप्त", description: transcript });
    };
    recognition.start();
  };

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    toast({
      title: "थीम बदली गई",
      description: `${newTheme === "dark" ? "डार्क" : "लाइट"} मोड सक्रिय।`
    });
  };

  // --- 3. RENDERING ---
  
  // Early return for loading state (Hooks are already called above, so it's safe)
  if (isUserLoading) {
    return (
      <div className="min-h-screen bg-[#070707] flex items-center justify-center font-body">
        <div className="flex flex-col items-center gap-6">
          <div className="h-20 w-20 bg-[#07F1D6]/10 rounded-[2.5rem] border border-[#07F1D6]/30 flex items-center justify-center animate-spin-slow shadow-[0_0_50px_rgba(7,241,214,0.3)]">
            <ShieldCheck className="h-10 w-10 text-[#07F1D6]" />
          </div>
          <p className="text-[#07F1D6] font-black uppercase tracking-[0.4em] text-[12px] animate-pulse">प्रणाली सक्रिय हो रही है...</p>
        </div>
      </div>
    );
  }

  // Auth Gate (After all hooks are declared to ensure stability)
  if (!user && !isGuest) {
    return <AuthPage onGuestEnter={() => setIsGuest(true)} />;
  }

  return (
    <div className={`flex min-h-screen ${theme === 'dark' ? 'bg-[#070707] text-[#FFFFFF]' : 'bg-slate-50 text-slate-900'} selection:bg-[#07F1D6]/30 font-body transition-colors duration-700`}>
      {/* Sidebar Navigation - Active Mode */}
      <aside className={`w-28 hidden lg:flex flex-col items-center py-12 ${theme === 'dark' ? 'bg-[#14181B]' : 'bg-white shadow-2xl'} border-r border-[#07F1D6]/10 shrink-0 z-50`}>
        <div className="mb-16 text-[#07F1D6] font-bold text-4xl font-headline tracking-tighter glow-text animate-pulse">GS</div>
        <nav className="flex flex-col gap-10">
          <NavItem icon={Home} label={t('home')} active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} theme={theme} />
          <NavItem icon={Microscope} label={t('research')} active={activeTab === 'research'} onClick={() => setActiveTab('research')} theme={theme} />
          <NavItem icon={Rocket} label={t('isro')} active={activeTab === 'space'} onClick={() => setActiveTab('space')} theme={theme} />
          <NavItem icon={ShieldCheck} label={t('ugc')} active={activeTab === 'regulatory'} onClick={() => setActiveTab('regulatory')} theme={theme} />
          <NavItem icon={GraduationCap} label={t('iit_nit')} active={activeTab === 'placement'} onClick={() => setActiveTab('placement')} theme={theme} />
          <NavItem icon={BarChart3} label={t('reports')} active={activeTab === 'special'} onClick={() => setActiveTab('special')} theme={theme} />
          <NavItem icon={Settings} label={t('settings')} onClick={() => toast({ title: "सेटिंग्स", description: "प्रणाली विन्यास विकल्प।" })} theme={theme} />
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto relative scrollbar-hide">
        {theme === 'dark' && <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#07F1D6]/5 blur-[250px] rounded-full -z-10 pointer-events-none animate-pulse" />}
        
        {/* Header - Advanced Futuristic */}
        <header className={`h-24 flex items-center justify-between px-10 ${theme === 'dark' ? 'bg-[#14181B]/95' : 'bg-white/95'} backdrop-blur-3xl border-b border-[#07F1D6]/10 sticky top-0 z-50`}>
          <div className="flex items-center gap-10">
            <h1 className="text-3xl font-black font-headline text-[#07F1D6] glow-text flex items-center gap-4">
              <span className="text-4xl">📚</span> {t('title')}
            </h1>
            <div className={`hidden xl:flex items-center gap-5 text-[12px] font-black text-[#07F1D6] ${theme === 'dark' ? 'bg-[#07F1D6]/5' : 'bg-[#07F1D6]/10'} px-8 py-3 rounded-full border border-[#07F1D6]/20 uppercase tracking-[0.2em]`}>
              <Calendar className="h-4 w-4" />
              {DASHBOARD_DATA.date}
              <span className="mx-2 opacity-30">|</span>
              <User className="h-4 w-4" />
              {user ? t('admin') : t('guest')}
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            {/* Theme Toggle Active */}
            <Button variant="ghost" size="icon" onClick={toggleTheme} className="text-[#07F1D6] hover:bg-[#07F1D6]/10 rounded-2xl h-14 w-14 border border-white/5 shadow-inner">
              {theme === "dark" ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}
            </Button>

            {/* Language Switcher Active (20 Languages) */}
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
                    className={`hover:bg-[#07F1D6]/20 cursor-pointer rounded-xl px-5 py-4 mb-2 transition-all ${language === lang.code ? 'text-[#07F1D6] font-black bg-[#07F1D6]/10' : 'text-white/70'}`}
                    onClick={() => {
                      setLanguage(lang.code);
                      toast({ title: "भाषा बदली गई", description: lang.native });
                    }}
                  >
                    {lang.native} <span className="ml-auto text-[10px] opacity-40 uppercase tracking-widest">{lang.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" className="text-[#07F1D6] relative h-14 w-14 bg-white/5 border border-white/5 rounded-2xl" onClick={() => toast({ title: "सूचनाएं", description: "सभी रीयल-टाइम अलर्ट अपडेटेड हैं।" })}>
              <Bell className="h-6 w-6" />
              <span className="absolute top-4 right-4 h-3 w-3 bg-[#07F1D6] rounded-full animate-ping" />
              <span className="absolute top-4 right-4 h-3 w-3 bg-[#07F1D6] rounded-full" />
            </Button>
            
            <Button variant="ghost" size="sm" onClick={handleLogout} className="h-14 px-8 gap-3 text-red-400 hover:bg-red-400/10 rounded-2xl font-black uppercase tracking-widest text-[11px] border border-red-400/20">
              <LogOut className="h-5 w-5" /> {t('logout')}
            </Button>
            
            <div className="h-14 w-14 bg-[#07F1D6] text-black rounded-2xl flex items-center justify-center border border-[#07F1D6]/50 shadow-lg shadow-[#07F1D6]/20">
              <User className="h-7 w-7" />
            </div>
          </div>
        </header>

        <div className="p-10 space-y-12 max-w-[1800px] mx-auto pb-40">
          {/* Advanced Search with Live Crawling & Voice */}
          <div className="flex flex-col md:flex-row gap-8 justify-between items-start md:items-center">
            <div className="relative w-full md:max-w-3xl group">
              <Search className="absolute left-8 top-1/2 -translate-y-1/2 h-6 w-6 text-[#07F1D6]/60 transition-colors group-focus-within:text-[#07F1D6]" />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-20 pr-20 h-20 ${theme === 'dark' ? 'bg-[#161C21]' : 'bg-white border-slate-200 shadow-lg'} border border-white/10 focus:border-[#07F1D6]/60 text-current placeholder:text-muted-foreground/40 rounded-[2rem] focus:outline-none transition-all font-bold text-lg shadow-inner`} 
                placeholder={t('search')} 
              />
              <button 
                onClick={handleVoiceSearch}
                className={`absolute right-8 top-1/2 -translate-y-1/2 p-4 rounded-2xl transition-all ${isListening ? 'bg-red-500/30 text-red-500 animate-pulse' : 'text-[#07F1D6] hover:bg-[#07F1D6]/10 bg-white/5'}`}
              >
                <Mic className="h-6 w-6" />
              </button>
            </div>
            <div className="flex items-center gap-5 w-full md:w-auto">
              <Button variant="outline" className={`h-20 ${theme === 'dark' ? 'bg-[#161C21]' : 'bg-white shadow-xl'} border-white/10 hover:border-[#07F1D6]/60 text-current gap-4 px-10 rounded-[2rem] transition-all font-black uppercase tracking-[0.2em] text-xs`}>
                <Filter className="h-5 w-5 text-[#07F1D6]" /> {t('filter')}
              </Button>
            </div>
          </div>

          {/* Metric Cards - Real-time Stats */}
          <StatCards data={DASHBOARD_DATA.mainMetrics} />

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-12">
            <div className="xl:col-span-3 space-y-12">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className={`bg-[#161C21] border border-white/10 p-3 rounded-[2.5rem] h-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 shadow-[0_30px_60px_rgba(0,0,0,0.5)]`}>
                  <TabsTrigger value="overview" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2rem] uppercase tracking-widest transition-all hover:scale-105">{t('tab_inst')}</TabsTrigger>
                  <TabsTrigger value="research" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2rem] uppercase tracking-widest transition-all hover:scale-105">{t('tab_research')}</TabsTrigger>
                  <TabsTrigger value="regulatory" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2rem] uppercase tracking-widest transition-all hover:scale-105">{t('tab_reg')}</TabsTrigger>
                  <TabsTrigger value="space" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2rem] uppercase tracking-widest transition-all hover:scale-105">{t('tab_space')}</TabsTrigger>
                  <TabsTrigger value="placement" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2rem] uppercase tracking-widest transition-all hover:scale-105">{t('tab_placement')}</TabsTrigger>
                  <TabsTrigger value="special" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2rem] uppercase tracking-widest transition-all hover:scale-105">{t('tab_special')}</TabsTrigger>
                  <TabsTrigger value="geo" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2rem] uppercase tracking-widest transition-all hover:scale-105">{t('tab_map')}</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="mt-10">
                  <InstitutionTable institutions={filteredInstitutions} />
                </TabsContent>
                
                <TabsContent value="research" className="mt-10">
                  <ResearchMonitoring organizations={DASHBOARD_DATA.researchOrganizationMonitoring} />
                </TabsContent>

                <TabsContent value="regulatory" className="mt-10">
                  <RegulatoryDetailed />
                </TabsContent>

                <TabsContent value="space" className="mt-10">
                  <IsroMissions />
                </TabsContent>

                <TabsContent value="placement" className="mt-10">
                  <PlacementAnalytics />
                </TabsContent>

                <TabsContent value="special" className="mt-10">
                  <SpecialReports />
                </TabsContent>

                <TabsContent value="geo" className="mt-10">
                  <div className={`p-20 rounded-[4rem] border border-[#07F1D6]/20 ${theme === 'dark' ? 'bg-[#161C21]' : 'bg-white shadow-3xl'} text-center space-y-12 relative overflow-hidden`}>
                    <Globe className="h-36 w-36 text-[#07F1D6] mx-auto animate-spin-slow glow-primary" />
                    <h3 className="text-5xl font-black font-headline uppercase tracking-tighter">{t('tab_map')}</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
                      {DASHBOARD_DATA.stateWiseHighEducation.map((s, i) => (
                        <div key={i} className={`p-10 rounded-[2.5rem] border border-white/10 ${theme === 'dark' ? 'bg-black/40' : 'bg-slate-100'} border-l-8 border-l-[#07F1D6] hover:bg-[#07F1D6]/20 transition-all cursor-pointer shadow-2xl`}>
                          <p className="text-[12px] font-black text-[#07F1D6] uppercase mb-4 tracking-widest">{s.state}</p>
                          <p className="text-4xl font-black">{s.universities} <span className="text-[11px] opacity-40 uppercase tracking-widest">विवि</span></p>
                          <div className="mt-5 text-3xl">{s.status}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Quick Action Buttons - Active Gate */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mt-12">
                {user ? <InstitutionForm /> : (
                  <button onClick={() => toast({variant: "destructive", title: "एक्सेस ब्लॉक", description: "डेटा प्रविष्टि के लिए एडमिन लॉगिन आवश्यक है।"})} className="flex flex-col items-center justify-center p-10 rounded-[3rem] border border-white/10 bg-[#161C21] opacity-50 grayscale cursor-not-allowed group">
                    <div className="p-6 rounded-3xl bg-white/5 mb-6">
                      <LogIn className="h-12 w-12 text-white/40" />
                    </div>
                    <span className="text-[11px] font-black text-white/40 uppercase tracking-[0.2em] text-center">लॉगिन आवश्यक</span>
                  </button>
                )}
                <ActionButton icon={Users} label={t('btn_student_data')} onClick={() => setActiveTab('overview')} theme={theme} />
                <ActionButton icon={Microscope} label={t('btn_res_proj')} onClick={() => setActiveTab('research')} theme={theme} />
                <ActionButton icon={TrendingIcon} label={t('btn_rank_upd')} onClick={() => toast({ title: "रैंकिंग अपडेट", description: "NIRF/QS रीयल-टाइम डेटा सिंक सक्रिय।" })} theme={theme} />
                <ActionButton icon={Rocket} label={t('btn_isro_miss')} onClick={() => setActiveTab('space')} theme={theme} />
              </div>
            </div>

            <div className="space-y-12">
              {/* AI Interaction Zone */}
              <AIAgent />
              
              {/* Alerts Center - Firestore Driven */}
              <div className={`rounded-[4rem] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.6)] p-12 ${theme === 'dark' ? 'bg-[#161C21]' : 'bg-white'}`}>
                <AlertsBanner 
                  alerts={realTimeAlerts && realTimeAlerts.length > 0 
                    ? realTimeAlerts.map(a => `${a.type === 'Critical' ? '🔴' : '🟡'} ${a.title}`) 
                    : DASHBOARD_DATA.criticalAlerts.map(a => a.text)} 
                />
              </div>

              {/* Status Pulse */}
              <div className={`p-8 rounded-[2.5rem] border border-[#07F1D6]/20 bg-[#07F1D6]/5 flex items-center justify-between`}>
                <div className="flex items-center gap-4">
                  <div className="h-4 w-4 bg-[#07F1D6] rounded-full animate-ping" />
                  <span className="text-[11px] font-black uppercase tracking-widest text-[#07F1D6]">सिस्टम रीयल-टाइम</span>
                </div>
                <div className="h-1.5 w-24 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#07F1D6] w-3/4 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Floating AI Sathi - Always Ready */}
      <FloatingAssistant />
    </div>
  );
}

function NavItem({ icon: Icon, active = false, label, onClick, theme }: { icon: any, active?: boolean, label: string, onClick: () => void, theme: string }) {
  return (
    <div className="relative group">
      <button 
        onClick={onClick}
        className={`p-6 rounded-[2rem] transition-all duration-700 border ${
          active 
            ? 'bg-[#07F1D6] text-black shadow-[0_0_40px_rgba(7,241,214,0.7)] scale-110 rotate-3' 
            : theme === 'dark' ? 'text-white/40 hover:bg-[#07F1D6]/10 hover:text-[#07F1D6]' : 'text-slate-400 hover:bg-[#07F1D6]/10 hover:text-[#07F1D6]'
        }`}
      >
        <Icon className="h-8 w-8" />
      </button>
      <span className="absolute left-full ml-10 px-6 py-4 bg-[#07F1D6] text-black text-[12px] font-black uppercase tracking-[0.2em] rounded-[1.5rem] opacity-0 group-hover:opacity-100 translate-x-[-20px] group-hover:translate-x-0 transition-all z-[100] pointer-events-none shadow-[0_20px_50px_rgba(7,241,214,0.4)] min-w-max">
        {label}
      </span>
    </div>
  );
}

function ActionButton({ icon: Icon, label, onClick, theme }: { icon: any, label: string, onClick: () => void, theme: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center p-10 rounded-[3.5rem] border border-white/10 ${theme === 'dark' ? 'bg-[#161C21]' : 'bg-white shadow-2xl'} hover:border-[#07F1D6]/50 hover:translate-y-[-12px] transition-all duration-700 group relative overflow-hidden`}
    >
      <div className="p-6 rounded-[2rem] bg-[#07F1D6]/10 mb-6 group-hover:bg-[#07F1D6]/20 transition-all group-hover:rotate-12">
        <Icon className="h-10 w-10 text-[#07F1D6] group-hover:scale-125 transition-transform" />
      </div>
      <span className="text-[11px] font-black opacity-60 uppercase tracking-[0.3em] group-hover:text-[#07F1D6] transition-colors text-center">{label}</span>
      <div className="absolute inset-0 bg-gradient-to-tr from-[#07F1D6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </button>
  );
}
