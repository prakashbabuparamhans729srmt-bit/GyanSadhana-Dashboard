
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, LogIn, Globe, Lock, Mail, Loader2, Zap, Activity, Info } from "lucide-react";
import { initiateEmailSignIn } from "@/firebase/non-blocking-login";
import { useAuth } from "@/firebase";
import { toast } from "@/hooks/use-toast";

export function AuthPage({ onGuestEnter }: { onGuestEnter: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const auth = useAuth();

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({ variant: "destructive", title: "त्रुटि", description: "ईमेल और सुरक्षा पासवर्ड अनिवार्य हैं।" });
      return;
    }
    setLoading(true);
    try {
      // initiateEmailSignIn is non-blocking but triggers onAuthStateChanged
      initiateEmailSignIn(auth, email, password);
      toast({ title: "प्रवेश प्रक्रिया", description: "प्रमाणीकरण जांच जारी है..." });
    } catch (error: any) {
      toast({ variant: "destructive", title: "लॉगिन विफल", description: error.message });
      setLoading(false);
    }
    
    // Safety timeout to reset button if no state change occurs
    setTimeout(() => setLoading(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#070707] flex items-center justify-center p-8 relative overflow-hidden font-body">
      {/* Cyberpunk Grid Background */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #07F1D6 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: '0.05' }} />
      
      {/* Dynamic Glow Orbs */}
      <div className="absolute top-[-15%] left-[-10%] w-[80%] h-[80%] bg-[#07F1D6]/10 blur-[250px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[60%] h-[60%] bg-[#07F1D6]/5 blur-[200px] rounded-full animate-pulse delay-1000" />

      <Card className="w-full max-w-xl bg-[#161C21]/90 backdrop-blur-3xl border-[#07F1D6]/30 shadow-[0_0_120px_rgba(7,241,214,0.15)] relative z-10 rounded-[5rem] overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#07F1D6] to-transparent shadow-[0_0_20px_rgba(7,241,214,0.8)]" />
        
        <CardHeader className="text-center space-y-8 pb-14 pt-20">
          <div className="h-28 w-28 bg-[#07F1D6]/10 rounded-[3rem] border border-[#07F1D6]/30 flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(7,241,214,0.3)] group hover:scale-110 transition-transform duration-700">
            <ShieldCheck className="h-14 w-14 text-[#07F1D6] glow-primary animate-pulse" />
          </div>
          <div className="space-y-3">
            <CardTitle className="text-6xl font-black font-headline text-white tracking-tighter uppercase leading-none">ज्ञान साधना</CardTitle>
            <div className="flex items-center justify-center gap-4">
              <Activity className="h-4 w-4 text-primary animate-ping" />
              <p className="text-primary/70 text-[11px] font-black uppercase tracking-[0.6em]">Unified Education Monitoring</p>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-16 space-y-12">
          <form onSubmit={handleAdminLogin} className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between ml-2">
                <label className="text-[11px] font-black uppercase text-primary/70 tracking-widest">प्रशासक ईमेल</label>
                <Info className="h-3 w-3 text-white/10" />
              </div>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-white/20 group-focus-within:text-primary transition-all" />
                <Input 
                  type="email" 
                  placeholder="admin@gs.gov.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/50 border-white/10 pl-16 h-20 rounded-2xl focus:border-primary/60 text-white text-lg placeholder:text-white/10 transition-all"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between ml-2">
                <label className="text-[11px] font-black uppercase text-primary/70 tracking-widest">सुरक्षा पासवर्ड</label>
                <Lock className="h-3 w-3 text-white/10" />
              </div>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-white/20 group-focus-within:text-primary transition-all" />
                <Input 
                  type="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-black/50 border-white/10 pl-16 h-20 rounded-2xl focus:border-primary/60 text-white text-lg placeholder:text-white/10 transition-all"
                />
              </div>
            </div>

            <Button type="submit" disabled={loading} className="w-full bg-[#07F1D6] text-black font-black h-20 rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_20px_50px_rgba(7,241,214,0.4)] uppercase tracking-[0.3em] text-xs">
              {loading ? (
                <div className="flex items-center gap-4">
                  <Loader2 className="animate-spin h-7 w-7" />
                  <span>सिस्टम प्रवेश...</span>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <LogIn className="h-6 w-6" />
                  प्रवेश करें
                </div>
              )}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/5"></span></div>
            <div className="relative flex justify-center text-[11px] font-black uppercase"><span className="bg-[#161C21] px-8 text-white/20 tracking-[0.5em]">OR</span></div>
          </div>

          <Button 
            variant="outline" 
            onClick={() => {
              onGuestEnter();
              toast({ title: "स्वागत है", description: "आप वर्तमान में अतिथि मोड (Read-Only) में प्रवेश कर रहे हैं।" });
            }}
            className="w-full border-white/10 bg-white/5 hover:border-primary/50 hover:bg-[#07F1D6]/5 text-white h-20 rounded-2xl font-black uppercase tracking-[0.3em] text-xs group transition-all"
          >
            अतिथि मोड प्रवेश <Globe className="ml-4 h-6 w-6 text-primary group-hover:rotate-180 transition-transform duration-1000" />
          </Button>

          <div className="pt-6 flex flex-col items-center gap-3">
             <p className="text-[10px] text-white/10 text-center uppercase tracking-[0.5em]">
               © 2026 भारत सरकार - डिजिटल इंडिया विजन
             </p>
             <div className="h-1 w-20 bg-primary/20 rounded-full" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
