"use client";

import { useState, useEffect } from "react";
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
  LogIn, LogOut, University, ShieldCheck, Globe, 
  Zap, TrendingUp as TrendingIcon, Landmark, Languages, Mic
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

export default function GyanSadhanaDashboard() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const { t, language, setLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState("overview");
  const [isGuest, setIsGuest] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isListening, setIsListening] = useState(false);

  // Hook defined at the very top to avoid "Rendered fewer hooks" error
  const alertsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, "alerts");
  }, [db]);
  const { data: realTimeAlerts } = useCollection(alertsQuery);

  // Auth Gate - MUST be after hooks
  if (!user && !isGuest && !isUserLoading) {
    return <AuthPage onGuestEnter={() => setIsGuest(true)} />;
  }

  const handleLogout = () => {
    if (isGuest) {
      setIsGuest(false);
    } else {
      signOut(auth);
    }
  };

  const handleVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ title: "Error", description: "आपका ब्राउज़र वॉइस सर्च सपोर्ट नहीं करता।" });
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      toast({ title: "वॉइस इनपुट प्राप्त", description: transcript });
    };
    recognition.start();
  };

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
        <header className="h-16 flex items-center justify-between px-6 bg-[#14181B]/90 backdrop-blur-2xl border-b border-[#07F1D6]/10 sticky top-0 z-50">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold font-headline text-[#07F1D6] glow-text flex items-center gap-2">
              <span className="text-2xl">📚</span> {t('title')}
            </h1>
            <div className="hidden xl:flex items-center gap-3 text-[10px] font-bold text-[#07F1D6] bg-[#07F1D6]/5 px-4 py-2 rounded-full border border-[#07F1D6]/20">
              <Calendar className="h-3 w-3" />
              {DASHBOARD_DATA.date}
              <span className="mx-2 opacity-30">|</span>
              <User className="h-3 w-3" />
              {user ? t('admin') : t('guest')}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-[#FFFFFF]/70 hover:text-[#07F1D6]">
                  <Languages className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[#161C21] border-[#07F1D6]/20 text-white max-h-[400px] overflow-y-auto">
                {languages.map((lang) => (
                  <DropdownMenuItem 
                    key={lang.code} 
                    className={`hover:bg-[#07F1D6]/10 ${language === lang.code ? 'text-[#07F1D6] font-bold' : ''}`}
                    onClick={() => setLanguage(lang.code)}
                  >
                    {lang.native} ({lang.name})
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" className="text-[#FFFFFF]/70 hover:text-[#07F1D6] relative group" onClick={() => handleIconAction("अलर्ट्स")}>
              <Bell className="h-5 w-5" />
              <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-[#07F1D6] rounded-full border-2 border-[#14181B] animate-pulse" />
            </Button>
            
            <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2 text-red-400 hover:bg-red-400/10">
              <LogOut className="h-4 w-4" /> {t('logout')}
            </Button>
            
            <div className="h-10 w-10 bg-[#07F1D6] text-black rounded-xl flex items-center justify-center border border-[#07F1D6]/40 cursor-pointer" onClick={() => handleIconAction("प्रोफ़ाइल")}>
              <User className="h-5 w-5" />
            </div>
          </div>
        </header>

        <div className="p-6 space-y-8 max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            <div className="relative w-full md:max-w-xl group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-[#07F1D6]" />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-12 h-14 bg-[#161C21] border border-white/5 focus:border-[#07F1D6]/40 text-[#FFFFFF] placeholder:text-[#FFFFFF]/30 rounded-2xl focus:outline-none transition-all" 
                placeholder={t('search')} 
              />
              <button 
                onClick={handleVoiceSearch}
                className={`absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors ${isListening ? 'bg-red-500/20 text-red-500 animate-pulse' : 'text-primary hover:bg-primary/10'}`}
              >
                <Mic className="h-5 w-5" />
              </button>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <Button variant="outline" className="h-14 border-white/5 bg-[#161C21] hover:bg-[#07F1D6]/5 text-[#FFFFFF] gap-2 px-6 rounded-2xl transition-all" onClick={() => handleIconAction("फ़िल्टर")}>
                <Filter className="h-4 w-4 text-[#07F1D6]" /> {t('filter')}
              </Button>
            </div>
          </div>

          <StatCards data={DASHBOARD_DATA.mainMetrics} />

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            <div className="xl:col-span-3 space-y-8">
              <Tabs defaultValue="overview" className="w-full" onValueChange={setActiveTab}>
                <TabsList className="bg-[#161C21] border border-white/5 p-1.5 rounded-2xl h-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-1.5 shadow-xl">
                  <TabsTrigger value="overview" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold h-12 rounded-xl">{t('tab_inst')}</TabsTrigger>
                  <TabsTrigger value="research" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold h-12 rounded-xl">{t('tab_research')}</TabsTrigger>
                  <TabsTrigger value="regulatory" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold h-12 rounded-xl">{t('tab_reg')}</TabsTrigger>
                  <TabsTrigger value="space" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold h-12 rounded-xl">{t('tab_space')}</TabsTrigger>
                  <TabsTrigger value="placement" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold h-12 rounded-xl">{t('tab_placement')}</TabsTrigger>
                  <TabsTrigger value="special" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold h-12 rounded-xl">{t('tab_special')}</TabsTrigger>
                  <TabsTrigger value="geo" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[10px] font-bold h-12 rounded-xl">{t('tab_map')}</TabsTrigger>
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
                  <div className="p-12 rounded-[2rem] border border-[#07F1D6]/10 bg-[#161C21] text-center space-y-8 shadow-2xl relative">
                    <Globe className="h-20 w-20 text-[#07F1D6] mx-auto animate-pulse glow-primary" />
                    <h3 className="text-3xl font-bold font-headline text-[#FFFFFF]">भारत का शिक्षा मानचित्र (Interactive Map)</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                      {DASHBOARD_DATA.stateWiseHighEducation.map((s, i) => (
                        <div key={i} className="p-6 rounded-2xl border border-white/5 bg-black/40 border-l-4 border-l-[#07F1D6] hover:bg-[#07F1D6]/5 transition-all cursor-pointer">
                          <p className="text-xs font-bold text-[#07F1D6] uppercase mb-2">{s.state}</p>
                          <p className="text-2xl font-bold">{s.universities} <span className="text-xs text-white/40">विवि</span></p>
                          <div className="mt-3 text-xl">{s.status}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-8">
                {user ? <InstitutionForm /> : (
                  <button onClick={() => toast({title: "एक्सेस ब्लॉक", description: "डेटा एंट्री के लिए लॉगिन आवश्यक है।"})} className="flex flex-col items-center justify-center p-6 rounded-[1.5rem] border border-white/5 bg-[#161C21] opacity-50 grayscale">
                    <LogIn className="h-7 w-7 text-white/40" />
                    <span className="text-[10px] mt-3 font-black text-white/40 uppercase">लॉगिन आवश्यक</span>
                  </button>
                )}
                <ActionButton icon={Users} label={t('btn_student_data')} onClick={() => handleIconAction(t('btn_student_data'))} />
                <ActionButton icon={Microscope} label={t('btn_res_proj')} onClick={() => handleIconAction(t('btn_res_proj'))} />
                <ActionButton icon={TrendingIcon} label={t('btn_rank_upd')} onClick={() => handleIconAction(t('btn_rank_upd'))} />
                <ActionButton icon={Rocket} label={t('btn_isro_miss')} onClick={() => handleIconAction(t('btn_isro_miss'))} />
              </div>
            </div>

            <div className="space-y-8">
              <AIAgent />
              <div className="bg-[#161C21] rounded-[2rem] border border-white/5 shadow-2xl p-8">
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
      <FloatingAssistant />
    </div>
  );
}

function NavItem({ icon: Icon, active = false, label, onClick }: { icon: any, active?: boolean, label: string, onClick: () => void }) {
  return (
    <div className="relative group">
      <button 
        onClick={onClick}
        className={`p-4 rounded-2xl transition-all duration-300 ${
          active 
            ? 'bg-[#07F1D6] text-black shadow-[0_0_20px_rgba(7,241,214,0.4)] scale-110' 
            : 'text-[#FFFFFF]/40 hover:bg-[#07F1D6]/10 hover:text-[#07F1D6]'
        }`}
      >
        <Icon className="h-6 w-6" />
      </button>
      <span className="absolute left-full ml-4 px-4 py-2 bg-[#07F1D6] text-black text-[10px] font-black uppercase tracking-widest rounded-xl opacity-0 group-hover:opacity-100 transition-all z-50 pointer-events-none">
        {label}
      </span>
    </div>
  );
}

function ActionButton({ icon: Icon, label, onClick }: { icon: any, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center p-6 rounded-[1.5rem] border border-white/5 bg-[#161C21] hover:border-[#07F1D6]/40 hover:bg-[#07F1D6]/5 hover:translate-y-[-4px] transition-all duration-300 group"
    >
      <div className="p-3 rounded-xl bg-[#07F1D6]/10 mb-3 group-hover:bg-[#07F1D6]/20 transition-colors">
        <Icon className="h-7 w-7 text-[#07F1D6] group-hover:scale-110 transition-transform" />
      </div>
      <span className="text-[10px] font-black text-[#FFFFFF]/60 uppercase tracking-[0.15em] group-hover:text-[#07F1D6]">{label}</span>
    </button>
  );
}