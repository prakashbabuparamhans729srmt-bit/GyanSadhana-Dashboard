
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
  Search, Users, Microscope, BarChart3, Rocket, 
  Home, GraduationCap, ShieldCheck, Globe, 
  TrendingUp as TrendingIcon, Languages, Mic, Moon, Sun,
  LogOut, Calendar, Activity, Sparkles, Loader2, FileText
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser, useAuth, useFirestore, useCollection, useDoc, useMemoFirebase } from "@/firebase";
import { signOut } from "firebase/auth";
import { collection, doc } from "firebase/firestore";
import { toast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/LanguageContext";
import { languages } from "@/app/lib/translations";
import { aiDashboardSummary } from "@/ai/flows/ai-dashboard-summary";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/**
 * GyanSadhanaDashboard - The main entry point for the "A to Z" application flow.
 * Manages Authentication, Real-time Firestore sync, AI analysis, and futuristic UI.
 */
export default function GyanSadhanaDashboard() {
  // --- 1. CORE HOOKS (Top-level and Unconditional) ---
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const { t, language, setLanguage } = useLanguage();
  
  // Local State
  const [activeTab, setActiveTab] = useState("overview");
  const [isGuest, setIsGuest] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);

  // Memoized Firestore Queries (Must be stable)
  const alertsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, "alerts");
  }, [db]);
  const { data: realTimeAlerts } = useCollection(alertsQuery);

  const adminDocRef = useMemoFirebase(() => {
    if (!db || !user) return null;
    return doc(db, "roles_admin", user?.uid || "placeholder");
  }, [db, user]);
  const { data: adminRole } = useDoc(adminDocRef);

  const institutionsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, "institutions");
  }, [db]);
  const { data: firestoreInstitutions } = useCollection(institutionsQuery);

  // Derived State
  const isAdmin = !!adminRole;

  // Memoized derived data to prevent unnecessary re-renders
  const displayInstitutions = useMemo(() => {
    const staticData = DASHBOARD_DATA.topInstitutionsPerformance;
    const liveData = firestoreInstitutions ? firestoreInstitutions.map(inst => ({
      name: inst.name || "Unknown",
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

  const liveMetrics = useMemo(() => {
    const metrics = { ...DASHBOARD_DATA.mainMetrics };
    if (firestoreInstitutions) {
      metrics.totalInstitutions = DASHBOARD_DATA.mainMetrics.totalInstitutions + firestoreInstitutions.length;
    }
    return metrics;
  }, [firestoreInstitutions]);

  // Effects for Theme
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  // Handlers
  const handleGenerateSummary = async () => {
    setIsGeneratingSummary(true);
    try {
      const summaryInput = {
        date: DASHBOARD_DATA.date,
        mainMetrics: liveMetrics,
        stateWiseHighEducation: DASHBOARD_DATA.stateWiseHighEducation,
        topInstitutionsPerformance: displayInstitutions.slice(0, 5).map(inst => ({
          name: inst.name,
          nirfRank: inst.nirfRank || null,
          placementPercent: inst.placementPercent || null,
          students: inst.students,
          status: inst.status === "🟢" ? "🟢" : inst.status === "🟡" ? "🟡" : "🔴" as '🟢' | '🟡' | '🔴'
        })),
        researchOrganizationMonitoring: DASHBOARD_DATA.researchOrganizationMonitoring,
        regulatoryOversight: {
          ugcRecognizedUniversities: 987,
          aicteRecognizedInstitutes: 10456,
          ugcApprovalCancelledThisYear: 12,
          aicteApprovalCancelledThisYear: 234,
          engineeringVacantSeatsLakhs: 6,
          centralUnivVacantSeatsLakhs: 4
        },
        isroMissionUpdates: {
          gaganyaan: DASHBOARD_DATA.isroMissionUpdates.gaganyaan,
          chandrayaan4: DASHBOARD_DATA.isroMissionUpdates.chandrayaan4,
          adityaL1: DASHBOARD_DATA.isroMissionUpdates.adityaL1,
          shukraMission: DASHBOARD_DATA.isroMissionUpdates.shukraMission,
          launchesPlanned: DASHBOARD_DATA.isroMissionUpdates.launchesPlanned,
          launchesSuccessful: DASHBOARD_DATA.isroMissionUpdates.launchesSuccessful,
          launchesFailed: DASHBOARD_DATA.isroMissionUpdates.launchesFailed
        },
        placementOverview: {
          topEmployers: DASHBOARD_DATA.topEmployers.map((e, i) => ({ company: e.company, studentsPlaced: e.students, rank: i + 1 })),
          averagePackageIIT: 24.5,
          averagePackageIIM: 28.9,
          averagePackageNIT: 12.3,
          averagePackageCentralUniv: 6.8
        },
        criticalAlerts: DASHBOARD_DATA.criticalAlerts.map(a => a.text),
        gerReport: DASHBOARD_DATA.gerReport,
        womenEnrollmentIITNIT: DASHBOARD_DATA.womenEnrollment.map(e => ({ group: e.group, womenPercent: e.percent, targetStatus: e.status as '🟢' | '🟡' | '🔴' })),
        researchFundingBySector: DASHBOARD_DATA.fundingSectors.map(s => ({ sector: s.sector, fundingCrores: s.amount, percentage: s.percent }))
      };
      const result = await aiDashboardSummary(summaryInput);
      setAiSummary(result);
      toast({ title: "सारांश तैयार", description: "AI द्वारा डैशबोर्ड का संक्षिप्त विश्लेषण तैयार है।" });
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "त्रुटि", description: "AI सारांश जनरेट करने में विफल।" });
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  const handleLogout = async () => {
    try {
      if (isGuest) {
        setIsGuest(false);
      } else {
        await signOut(auth);
      }
      toast({ title: t('logout'), description: "सफलतापूर्वक प्रस्थान।" });
    } catch (error) {
      toast({ variant: "destructive", title: "त्रुटि", description: "लॉगआउट विफल रहा।" });
    }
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

  // --- 2. CONDITIONAL RENDERING (Must be after all hooks) ---
  if (isUserLoading) {
    return (
      <div className="min-h-screen bg-[#070707] flex items-center justify-center">
        <div className="flex flex-col items-center gap-8">
          <div className="h-32 w-32 bg-[#07F1D6]/5 rounded-[3rem] border border-[#07F1D6]/20 flex items-center justify-center animate-spin-slow shadow-[0_0_80px_rgba(7,241,214,0.15)] relative">
            <ShieldCheck className="h-16 w-16 text-[#07F1D6]" />
            <div className="absolute inset-0 border-4 border-[#07F1D6] rounded-[3rem] animate-pulse opacity-20" />
          </div>
          <p className="text-[#07F1D6] font-black uppercase tracking-[0.6em] text-[12px] animate-pulse">GYAN SADHANA</p>
        </div>
      </div>
    );
  }

  // Show AuthPage if not logged in and not guest
  if (!user && !isGuest) {
    return <AuthPage onGuestEnter={() => setIsGuest(true)} />;
  }

  return (
    <div className={`flex min-h-screen ${theme === 'dark' ? 'dark bg-[#070707] text-[#FFFFFF]' : 'bg-slate-50 text-slate-900'} font-body transition-colors duration-700`}>
      {/* Side Navigation */}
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

      {/* Main App Content */}
      <main className="flex-1 overflow-auto relative z-10">
        <header className={`h-24 flex items-center justify-between px-10 ${theme === 'dark' ? 'bg-[#14181B]/95' : 'bg-white/95'} backdrop-blur-3xl border-b border-[#07F1D6]/10 sticky top-0 z-50`}>
          <div className="flex items-center gap-10">
            <h1 className="text-3xl font-black font-headline text-[#07F1D6] glow-text flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-[#07F1D6]" /> {t('title')}
            </h1>
            <div className={`hidden xl:flex items-center gap-5 text-[12px] font-black text-[#07F1D6] ${theme === 'dark' ? 'bg-[#07F1D6]/5' : 'bg-[#07F1D6]/10'} px-8 py-3 rounded-full border border-[#07F1D6]/20 uppercase tracking-[0.2em]`}>
              <Calendar className="h-4 w-4" />
              {DASHBOARD_DATA.date}
              <span className="mx-2 opacity-30">|</span>
              <Activity className="h-4 w-4" />
              {isAdmin ? t('admin') : t('guest')}
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-[#07F1D6] hover:bg-[#07F1D6]/10 rounded-2xl h-14 w-14 border border-[#07F1D6]/20">
                  <Languages className="h-6 w-6" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[#161C21] border-[#07F1D6]/30 text-white max-h-[500px] overflow-y-auto rounded-3xl p-3">
                {languages.map((lang) => (
                  <DropdownMenuItem 
                    key={lang.code} 
                    className={`hover:bg-[#07F1D6]/20 cursor-pointer rounded-xl px-5 py-4 ${language === lang.code ? 'text-[#07F1D6] font-black bg-[#07F1D6]/10' : 'text-white/70'}`}
                    onClick={() => setLanguage(lang.code)}
                  >
                    {lang.native}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="sm" onClick={handleLogout} className="h-14 px-8 gap-3 text-red-400 hover:bg-red-400/10 rounded-2xl font-black uppercase tracking-widest text-[11px] border border-red-400/20">
              <LogOut className="h-5 w-5" /> {t('logout')}
            </Button>
          </div>
        </header>

        <div className="p-10 space-y-12 max-w-[1800px] mx-auto pb-40">
          {/* AI Dashboard Summary Banner */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#07F1D6]/20 to-transparent blur-xl rounded-[4rem] opacity-50 group-hover:opacity-100 transition-opacity" />
            <div className={`relative p-8 md:p-12 rounded-[4rem] border border-[#07F1D6]/20 ${theme === 'dark' ? 'bg-[#161C21]/80' : 'bg-white shadow-xl'} backdrop-blur-3xl overflow-hidden`}>
              <div className="flex flex-col md:flex-row items-center gap-10">
                <div className="h-32 w-32 shrink-0 bg-[#07F1D6]/10 rounded-[2.5rem] border border-[#07F1D6]/30 flex items-center justify-center relative">
                  <Sparkles className="h-16 w-16 text-[#07F1D6] glow-primary animate-pulse" />
                </div>
                <div className="flex-1 space-y-6">
                  <h2 className="text-4xl font-black font-headline uppercase tracking-tighter flex items-center gap-4">
                    AI ज्ञान सारथी <span className="text-[12px] bg-[#07F1D6]/10 text-[#07F1D6] px-4 py-1 rounded-full border border-[#07F1D6]/20">Neural Engine Active</span>
                  </h2>
                  <p className="text-lg text-muted-foreground font-medium leading-relaxed max-w-4xl">
                    नमस्ते! मैं डैशबोर्ड के डेटा का विश्लेषण करके आपको महत्वपूर्ण अंतर्दृष्टि (Insights) प्रदान कर सकता हूँ।
                  </p>
                  <div className="flex gap-6">
                    <Button 
                      onClick={handleGenerateSummary} 
                      disabled={isGeneratingSummary}
                      className="bg-[#07F1D6] text-black font-black h-16 px-10 rounded-2xl hover:scale-105 transition-all shadow-[0_15px_30px_rgba(7,241,214,0.3)] uppercase tracking-widest text-xs"
                    >
                      {isGeneratingSummary ? <Loader2 className="h-5 w-5 animate-spin mr-3" /> : <Activity className="h-5 w-5 mr-3" />}
                      एनालिटिक्स सारांश प्राप्त करें
                    </Button>
                  </div>
                </div>
              </div>

              {aiSummary && (
                <div className="mt-12 p-10 bg-black/40 rounded-[3rem] border border-[#07F1D6]/10 animate-in fade-in slide-in-from-top-6 duration-700">
                  <div className="flex items-center gap-4 mb-6 text-[#07F1D6] font-black uppercase tracking-[0.3em] text-[10px] border-b border-[#07F1D6]/10 pb-4">
                    <FileText className="h-4 w-4" /> AI जनरेटेड रिपोर्ट - {DASHBOARD_DATA.date}
                  </div>
                  <p className="text-lg leading-loose text-white/80 whitespace-pre-wrap font-medium">
                    {aiSummary}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Search bar */}
          <div className="flex flex-col md:flex-row gap-8 justify-between items-start md:items-center">
            <div className="relative w-full md:max-w-4xl">
              <Search className="absolute left-8 top-1/2 -translate-y-1/2 h-7 w-7 text-[#07F1D6]/60" />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-20 pr-20 h-24 ${theme === 'dark' ? 'bg-[#161C21]' : 'bg-white shadow-xl'} border border-white/10 focus:border-[#07F1D6]/60 text-current placeholder:text-muted-foreground/30 rounded-[2.5rem] focus:outline-none transition-all font-bold text-xl`} 
                placeholder={t('search')} 
              />
              <button 
                onClick={handleVoiceSearch}
                className={`absolute right-8 top-1/2 -translate-y-1/2 p-5 rounded-2xl transition-all ${isListening ? 'bg-red-500/30 text-red-500 animate-pulse' : 'text-[#07F1D6] hover:bg-[#07F1D6]/10 bg-white/5'}`}
              >
                <Mic className="h-7 w-7" />
              </button>
            </div>
          </div>

          <StatCards data={liveMetrics} />

          {/* Tabs Sections */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-12">
            <div className="xl:col-span-3 space-y-12">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="bg-[#161C21] border border-white/10 p-3 rounded-[3rem] h-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                  <TabsTrigger value="overview" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2.2rem] uppercase tracking-widest">{t('tab_inst')}</TabsTrigger>
                  <TabsTrigger value="research" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2.2rem] uppercase tracking-widest">{t('tab_research')}</TabsTrigger>
                  <TabsTrigger value="regulatory" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2.2rem] uppercase tracking-widest">{t('tab_reg')}</TabsTrigger>
                  <TabsTrigger value="space" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2.2rem] uppercase tracking-widest">{t('tab_space')}</TabsTrigger>
                  <TabsTrigger value="placement" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2.2rem] uppercase tracking-widest">{t('tab_placement')}</TabsTrigger>
                  <TabsTrigger value="special" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2.2rem] uppercase tracking-widest">{t('tab_special')}</TabsTrigger>
                  <TabsTrigger value="geo" className="data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black text-[11px] font-black h-16 rounded-[2.2rem] uppercase tracking-widest">{t('tab_map')}</TabsTrigger>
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
                  <div className={`p-24 rounded-[5rem] border border-[#07F1D6]/20 ${theme === 'dark' ? 'bg-[#161C21]' : 'bg-white'} text-center space-y-16 shadow-2xl`}>
                    <Globe className="h-48 w-48 text-[#07F1D6] mx-auto animate-spin-slow glow-primary" />
                    <h3 className="text-6xl font-black font-headline uppercase tracking-tighter">{t('tab_map')}</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
                      {DASHBOARD_DATA.stateWiseHighEducation.map((s, i) => (
                        <div key={i} className={`p-10 rounded-[3rem] border border-white/10 ${theme === 'dark' ? 'bg-black/40' : 'bg-slate-100'} border-l-8 border-l-[#07F1D6] transition-all hover:scale-105`}>
                          <p className="text-[12px] font-black text-[#07F1D6] uppercase mb-5">{s.state}</p>
                          <p className="text-5xl font-black">{s.universities} <span className="text-[12px] opacity-40">विवि</span></p>
                          <div className="mt-6 text-4xl">{s.status}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mt-16">
                {isAdmin ? <InstitutionForm /> : (
                  <button onClick={() => toast({variant: "destructive", title: "एडमिन एक्सेस आवश्यक है", description: "संस्थान जोड़ने के लिए लॉगिन करें।"})} className="flex flex-col items-center justify-center p-12 rounded-[3.5rem] border border-white/10 bg-[#161C21] opacity-50 cursor-not-allowed">
                    <ShieldCheck className="h-14 w-14 text-white/40 mb-8" />
                    <span className="text-[11px] font-black text-white/40 uppercase tracking-[0.3em] text-center">Admin Mode Required</span>
                  </button>
                )}
                <ActionButton icon={Users} label={t('btn_student_data')} onClick={() => setActiveTab('overview')} theme={theme} />
                <ActionButton icon={Microscope} label={t('btn_res_proj')} onClick={() => setActiveTab('research')} theme={theme} />
                <ActionButton icon={TrendingIcon} label={t('btn_rank_upd')} onClick={() => toast({ title: "NIRF Sync", description: "डेटा रीयल-टाइम अपडेटेड है।" })} theme={theme} />
                <ActionButton icon={Rocket} label={t('btn_isro_miss')} onClick={() => setActiveTab('space')} theme={theme} />
              </div>
            </div>

            {/* Sidebar Alerts & AI Assistant */}
            <div className="space-y-12">
              <AIAgent />
              <div className={`rounded-[4rem] border border-white/10 shadow-2xl p-12 ${theme === 'dark' ? 'bg-[#161C21]' : 'bg-white'} relative overflow-hidden group`}>
                <AlertsBanner alerts={realTimeAlerts && realTimeAlerts.length > 0 ? realTimeAlerts.map(a => `${a.type === 'Critical' ? '🔴' : '🟡'} ${a.title}`) : DASHBOARD_DATA.criticalAlerts.map(a => a.text)} />
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Floating Persistent AI */}
      <FloatingAssistant />
    </div>
  );
}

// --- SUB-COMPONENTS ---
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
      <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 bg-black text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] border border-[#07F1D6]/20">
        {label}
      </div>
    </div>
  );
}

function ActionButton({ icon: Icon, label, onClick, theme }: { icon: any, label: string, onClick: () => void, theme: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center p-12 rounded-[4rem] border border-white/10 ${theme === 'dark' ? 'bg-[#161C21]' : 'bg-white shadow-2xl'} hover:border-[#07F1D6]/60 transition-all duration-700 group shadow-2xl`}
    >
      <div className="p-7 rounded-[2.2rem] bg-[#07F1D6]/10 mb-8 group-hover:bg-[#07F1D6]/30 transition-all">
        <Icon className="h-12 w-12 text-[#07F1D6]" />
      </div>
      <span className="text-[12px] font-black opacity-60 uppercase tracking-[0.4em] text-center">{label}</span>
    </button>
  );
}
