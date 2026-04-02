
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
  Zap, TrendingUp as TrendingIcon, Landmark, Languages, Mic, LogIn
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
  // --- 1. HOOKS (MUST BE AT TOP LEVEL TO AVOID RENDER ERRORS) ---
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const { t, language, setLanguage } = useLanguage();
  
  const [activeTab, setActiveTab] = useState("overview");
  const [isGuest, setIsGuest] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isListening, setIsListening] = useState(false);

  // Firestore Real-time listener for alerts
  const alertsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, "alerts");
  }, [db]);
  const { data: realTimeAlerts } = useCollection(alertsQuery);

  // Advanced Search Logic (Crawl across institution data)
  const filteredInstitutions = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return DASHBOARD_DATA.topInstitutionsPerformance;
    return DASHBOARD_DATA.topInstitutionsPerformance.filter(inst => 
      inst.name.toLowerCase().includes(query) || 
      inst.status.toLowerCase().includes(query) ||
      (inst.nirfRank && inst.nirfRank.toString().includes(query))
    );
  }, [searchQuery]);

  // --- 2. AUTH GATE & LOADING STATE (AFTER HOOKS) ---
  if (isUserLoading) {
    return (
      <div className="min-h-screen bg-[#070707] flex items-center justify-center font-body">
        <div className="flex flex-col items-center gap-6">
          <div className="h-16 w-16 bg-[#07F1D6]/10 rounded-[2rem] border border-[#07F1D6]/30 flex items-center justify-center animate-pulse shadow-[0_0_30px_rgba(7,241,214,0.2)]">
            <ShieldCheck className="h-8 w-8 text-[#07F1D6]" />
          </div>
          <p className="text-[#07F1D6] font-black uppercase tracking-[0.3em] text-[10px] animate-pulse">सिस्टम लोड हो रहा है...</p>
        </div>
      </div>
    );
  }

  // Security Gate: Show Login if not authenticated and not in Guest mode
  if (!user && !isGuest) {
    return <AuthPage onGuestEnter={() => setIsGuest(true)} />;
  }

  // --- 3. HANDLERS ---
  const handleLogout = () => {
    if (isGuest) {
      setIsGuest(false);
    } else {
      signOut(auth);
    }
    toast({ title: t('logout'), description: "सफलतापूर्वक लॉगआउट।" });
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

  const handleSidebarAction = (tab: string, label: string) => {
    setActiveTab(tab);
    toast({
      title: `⚡ ${label} एक्टिव`,
      description: `सिस्टम अब ${label} मोड में है।`,
    });
  };

  return (
    <div className="flex min-h-screen bg-[#070707] text-[#FFFFFF] selection:bg-[#07F1D6]/30 font-body overflow-hidden">
      {/* Sidebar Navigation - ACTIVE Icons */}
      <aside className="w-24 hidden lg:flex flex-col items-center py-10 bg-[#14181B] border-r border-[#07F1D6]/10 shrink-0 shadow-[4px_0_40px_rgba(0,0,0,0.6)] z-50">
        <div className="mb-12 text-[#07F1D6] font-bold text-3xl font-headline tracking-tighter glow-text animate-pulse">GS</div>
        <nav className="flex flex-col gap-8">
          <NavItem icon={Home} label={t('home')} active={activeTab === 'overview'} onClick={() => handleSidebarAction('overview', t('home'))} />
          <NavItem icon={University} label={t('university')} active={activeTab === 'overview'} onClick={() => handleSidebarAction('overview', t('university'))} />
          <NavItem icon={GraduationCap} label={t('iit_nit')} active={activeTab === 'placement'} onClick={() => handleSidebarAction('placement', t('iit_nit'))} />
          <NavItem icon={Landmark} label={t('iim')} active={activeTab === 'placement'} onClick={() => handleSidebarAction('placement', t('iim'))} />
          <NavItem icon={Microscope} label={t('research')} active={activeTab === 'research'} onClick={() => handleSidebarAction('research', t('research'))} />
          <NavItem icon={Rocket} label={t('isro')} active={activeTab === 'space'} onClick={() => handleSidebarAction('space', t('isro'))} />
          <NavItem icon={ShieldCheck} label={t('ugc')} active={activeTab === 'regulatory'} onClick={() => handleSidebarAction('regulatory', t('ugc'))} />
          <NavItem icon={BarChart3} label={t('reports')} active={activeTab === 'special'} onClick={() => handleSidebarAction('special', t('reports'))} />
          <NavItem icon={Settings} label={t('settings')} onClick={() => toast({ title: "सेटिंग्स", description: "थीम और प्राथमिकताएं मोड सक्रिय।" })} />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-gradient-to-b from-[#070707] via-[#0a0a0a] to-[#14181B] relative scrollbar-hide">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#07F1D6]/5 blur-[180px] rounded-full -z-10 pointer-events-none" />
        
        {/* Header with Language Selector */}
        <header className="h-20 flex items-center justify-between px-8 bg-[#14181B]/90 backdrop-blur-3xl border-b border-[#07F1D6]/10 sticky top-0 z-50 shadow-2xl">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-black font-headline text-[#07F1D6] glow-text flex items-center gap-3">
              <span className="text-3xl drop-shadow-[0_0_12px_rgba(7,241,214,0.6)]">📚</span> {t('title')}
            </h1>
            <div className="hidden xl:flex items-center gap-4 text-[11px] font-black text-[#07F1D6] bg-[#07F1D6]/5 px-6 py-2.5 rounded-full border border-[#07F1D6]/20 shadow-inner uppercase tracking-widest">
              <Calendar className="h-3.5 w-3.5" />
              {DASHBOARD_DATA.date}
              <span className="mx-2 opacity-30 text-white">|</span>
              <User className="h-3.5 w-3.5" />
              {user ? t('admin') : t('guest')}
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            {/* Language Switcher Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-[#FFFFFF]/70 hover:text-[#07F1D6] glow-primary transition-all rounded-xl h-12 w-12 bg-white/5 border border-white/5 hover:border-[#07F1D6]/20">
                  <Languages className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[#161C21] border-[#07F1D6]/20 text-white max-h-[400px] overflow-y-auto scrollbar-hide rounded-2xl p-2 shadow-2xl">
                {languages.map((lang) => (
                  <DropdownMenuItem 
                    key={lang.code} 
                    className={`hover:bg-[#07F1D6]/10 cursor-pointer rounded-xl px-4 py-3 mb-1 transition-all ${language === lang.code ? 'text-[#07F1D6] font-black bg-[#07F1D6]/5' : 'text-white/70'}`}
                    onClick={() => {
                      setLanguage(lang.code);
                      toast({ title: "भाषा बदली गई", description: lang.native });
                    }}
                  >
                    {lang.native} <span className="ml-2 text-[10px] opacity-40 uppercase">{lang.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" className="text-[#FFFFFF]/70 hover:text-[#07F1D6] relative h-12 w-12 bg-white/5 border border-white/5 rounded-xl transition-all" onClick={() => toast({ title: "सूचनाएं", description: "सभी प्रणाली अलर्ट अपडेटेड हैं।" })}>
              <Bell className="h-5 w-5" />
              <span className="absolute top-3 right-3 h-2.5 w-2.5 bg-[#07F1D6] rounded-full border-2 border-[#14181B] animate-pulse shadow-[0_0_10px_#07F1D6]" />
            </Button>
            
            <Button variant="ghost" size="sm" onClick={handleLogout} className="h-12 px-6 gap-2 text-red-400 hover:bg-red-400/10 rounded-xl transition-all font-black uppercase tracking-widest text-[10px] border border-red-400/10">
              <LogOut className="h-4 w-4" /> {t('logout')}
            </Button>
            
            <div className="h-12 w-12 bg-[#07F1D6] text-black rounded-xl flex items-center justify-center border border-[#07F1D6]/40 cursor-pointer shadow-[0_0_20px_rgba(7,241,214,0.4)] hover:scale-110 active:scale-95 transition-all">
              <User className="h-6 w-6" />
            </div>
          </div>
        </header>

        <div className="p-8 space-y-10 max-w-[1700px] mx-auto pb-32">
          {/* Advanced Search Bar with Working Mic */}
          <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
            <div className="relative w-full md:max-w-2xl group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-[#07F1D6] transition-colors" />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-16 pr-16 h-16 bg-[#161C21] border border-white/5 focus:border-[#07F1D6]/40 text-[#FFFFFF] placeholder:text-[#FFFFFF]/30 rounded-2xl focus:outline-none transition-all shadow-2xl font-medium text-sm" 
                placeholder={t('search')} 
              />
              <button 
                onClick={handleVoiceSearch}
                className={`absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-xl transition-all shadow-lg ${isListening ? 'bg-red-500/20 text-red-500 animate-pulse scale-110' : 'text-[#07F1D6] hover:bg-[#07F1D6]/10 bg-white/5 border border-white/5'}`}
              >
                <Mic className="h-5 w-5" />
              </button>
            </div>
            <div className="flex items-center gap-4 w-full md:w-auto">
              <Button variant="outline" className="h-16 border-white/5 bg-[#161C21] hover:border-[#07F1D6]/40 hover:bg-[#07F1D6]/5 text-[#FFFFFF] gap-3 px-8 rounded-2xl transition-all shadow-xl font-black uppercase tracking-widest text-xs">
                <Filter className="h-4 w-4 text-[#07F1D6]" /> {t('filter')}
              </Button>
            </div>
          </div>

          {/* Metric Cards - Dynamic Data */}
          <StatCards data={DASHBOARD_DATA.mainMetrics} />

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">
            <div className="xl:col-span-3 space-y-10">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="bg-[#161C21] border border-white/5 p-2 rounded-[2rem] h-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                  <TabsTrigger value="overview" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-black h-14 rounded-[1.5rem] uppercase tracking-[0.15em] transition-all">{t('tab_inst')}</TabsTrigger>
                  <TabsTrigger value="research" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-black h-14 rounded-[1.5rem] uppercase tracking-[0.15em] transition-all">{t('tab_research')}</TabsTrigger>
                  <TabsTrigger value="regulatory" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-black h-14 rounded-[1.5rem] uppercase tracking-[0.15em] transition-all">{t('tab_reg')}</TabsTrigger>
                  <TabsTrigger value="space" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-black h-14 rounded-[1.5rem] uppercase tracking-[0.15em] transition-all">{t('tab_space')}</TabsTrigger>
                  <TabsTrigger value="placement" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-black h-14 rounded-[1.5rem] uppercase tracking-[0.15em] transition-all">{t('tab_placement')}</TabsTrigger>
                  <TabsTrigger value="special" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-black h-14 rounded-[1.5rem] uppercase tracking-[0.15em] transition-all">{t('tab_special')}</TabsTrigger>
                  <TabsTrigger value="geo" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-black h-14 rounded-[1.5rem] uppercase tracking-[0.15em] transition-all">{t('tab_map')}</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="mt-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
                  <InstitutionTable institutions={filteredInstitutions} />
                </TabsContent>
                
                <TabsContent value="research" className="mt-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
                  <ResearchMonitoring organizations={DASHBOARD_DATA.researchOrganizationMonitoring} />
                </TabsContent>

                <TabsContent value="regulatory" className="mt-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
                  <RegulatoryDetailed />
                </TabsContent>

                <TabsContent value="space" className="mt-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
                  <IsroMissions />
                </TabsContent>

                <TabsContent value="placement" className="mt-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
                  <PlacementAnalytics />
                </TabsContent>

                <TabsContent value="special" className="mt-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
                  <SpecialReports />
                </TabsContent>

                <TabsContent value="geo" className="mt-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
                  <div className="p-16 rounded-[3rem] border border-[#07F1D6]/10 bg-[#161C21] text-center space-y-10 shadow-2xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-primary/5 blur-[150px] rounded-full group-hover:bg-primary/10 transition-colors" />
                    <Globe className="h-28 w-28 text-[#07F1D6] mx-auto animate-spin-slow glow-primary relative z-10" />
                    <h3 className="text-4xl font-black font-headline text-[#FFFFFF] relative z-10 uppercase tracking-tighter">{t('tab_map')} (Interactive Map)</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
                      {DASHBOARD_DATA.stateWiseHighEducation.map((s, i) => (
                        <div key={i} className="p-8 rounded-3xl border border-white/5 bg-black/40 border-l-4 border-l-[#07F1D6] hover:bg-[#07F1D6]/10 transition-all cursor-pointer shadow-lg hover:translate-y-[-5px]">
                          <p className="text-[11px] font-black text-[#07F1D6] uppercase mb-3 tracking-widest">{s.state}</p>
                          <p className="text-3xl font-black">{s.universities} <span className="text-[10px] text-white/40 font-black uppercase">विवि</span></p>
                          <div className="mt-4 text-2xl">{s.status}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Quick Action Buttons - ACTIVE Icons */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mt-10">
                {user ? <InstitutionForm /> : (
                  <button onClick={() => toast({variant: "destructive", title: "एक्सेस ब्लॉक", description: "डेटा प्रविष्टि के लिए लॉगिन आवश्यक है।"})} className="flex flex-col items-center justify-center p-8 rounded-[2.5rem] border border-white/5 bg-[#161C21] opacity-50 grayscale transition-all shadow-2xl cursor-not-allowed group">
                    <div className="p-4 rounded-2xl bg-white/5 mb-4">
                      <LogIn className="h-10 w-10 text-white/40 group-hover:scale-110 transition-transform" />
                    </div>
                    <span className="text-[10px] font-black text-white/40 uppercase tracking-widest text-center">एडमिन लॉगिन<br/>आवश्यक</span>
                  </button>
                )}
                <ActionButton icon={Users} label={t('btn_student_data')} onClick={() => toast({ title: "छात्र डेटा", description: "नामांकन और वृद्धि विश्लेषण सक्रिय।" })} />
                <ActionButton icon={Microscope} label={t('btn_res_proj')} onClick={() => toast({ title: "शोध परियोजना", description: "प्रोजेक्ट सबमिशन पोर्टल सक्रिय।" })} />
                <ActionButton icon={TrendingIcon} label={t('btn_rank_upd')} onClick={() => toast({ title: "रैंकिंग अपडेट", description: "NIRF/QS रीयल-टाइम सिंक सक्रिय।" })} />
                <ActionButton icon={Rocket} label={t('btn_isro_miss')} onClick={() => toast({ title: "ISRO मिशन", description: "मिशन टेलीमेट्री डेटा सक्रिय।" })} />
              </div>
            </div>

            <div className="space-y-10">
              <AIAgent />
              <div className="bg-[#161C21] rounded-[3rem] border border-white/5 shadow-[0_30px_80px_rgba(0,0,0,0.6)] p-10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#07F1D6]/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <AlertsBanner 
                  alerts={realTimeAlerts && realTimeAlerts.length > 0 
                    ? realTimeAlerts.map(a => `${a.type === 'Critical' ? '🔴' : '🟡'} ${a.title}`) 
                    : DASHBOARD_DATA.criticalAlerts.map(a => a.text)} 
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* FULL ACTIVE Floating AI Assistant */}
      <FloatingAssistant />
    </div>
  );
}

function NavItem({ icon: Icon, active = false, label, onClick }: { icon: any, active?: boolean, label: string, onClick: () => void }) {
  return (
    <div className="relative group">
      <button 
        onClick={onClick}
        className={`p-5 rounded-2xl transition-all duration-500 border border-transparent ${
          active 
            ? 'bg-[#07F1D6] text-black shadow-[0_0_35px_rgba(7,241,214,0.6)] scale-110 border-[#07F1D6]/50' 
            : 'text-[#FFFFFF]/40 hover:bg-[#07F1D6]/10 hover:text-[#07F1D6] hover:scale-110 hover:border-[#07F1D6]/20'
        }`}
      >
        <Icon className="h-7 w-7" />
      </button>
      <span className="absolute left-full ml-6 px-5 py-3 bg-[#07F1D6] text-black text-[11px] font-black uppercase tracking-widest rounded-2xl opacity-0 group-hover:opacity-100 transition-all z-[100] pointer-events-none shadow-2xl border border-black/10 min-w-max whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

function ActionButton({ icon: Icon, label, onClick }: { icon: any, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center p-8 rounded-[2.5rem] border border-white/5 bg-[#161C21] hover:border-[#07F1D6]/40 hover:bg-[#07F1D6]/5 hover:translate-y-[-8px] transition-all duration-500 group shadow-2xl relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="p-5 rounded-3xl bg-[#07F1D6]/10 mb-4 group-hover:bg-[#07F1D6]/20 transition-all relative z-10 shadow-inner">
        <Icon className="h-9 w-9 text-[#07F1D6] group-hover:scale-110 transition-transform glow-primary" />
      </div>
      <span className="text-[10px] font-black text-[#FFFFFF]/60 uppercase tracking-[0.25em] group-hover:text-[#07F1D6] transition-colors relative z-10 text-center">{label}</span>
    </button>
  );
}
