
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, LogIn, Globe, Lock, Mail, Loader2, Zap } from "lucide-react";
import { initiateEmailSignIn } from "@/firebase/non-blocking-login";
import { useAuth } from "@/firebase";
import { toast } from "@/hooks/use-toast";

export function AuthPage({ onGuestEnter }: { onGuestEnter: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const auth = useAuth();

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({ variant: "destructive", title: "त्रुटि", description: "ईमेल और पासवर्ड आवश्यक हैं।" });
      return;
    }
    setLoading(true);
    initiateEmailSignIn(auth, email, password);
    // Loading stays true for a bit to show transition, but auth listener in page.tsx will handle the gate
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#070707] flex items-center justify-center p-6 relative overflow-hidden font-body">
      {/* Dynamic Glow Backgrounds */}
      <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] bg-[#07F1D6]/10 blur-[200px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-[#07F1D6]/5 blur-[200px] rounded-full animate-pulse delay-1000" />

      <Card className="w-full max-w-lg bg-[#161C21]/80 backdrop-blur-3xl border-[#07F1D6]/30 shadow-[0_0_100px_rgba(7,241,214,0.1)] relative z-10 rounded-[4rem] overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#07F1D6] to-transparent" />
        
        <CardHeader className="text-center space-y-6 pb-12 pt-16">
          <div className="h-24 w-24 bg-[#07F1D6]/10 rounded-[2.5rem] border border-[#07F1D6]/30 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(7,241,214,0.2)]">
            <ShieldCheck className="h-12 w-12 text-[#07F1D6] glow-primary" />
          </div>
          <CardTitle className="text-5xl font-black font-headline text-white tracking-tighter uppercase">ज्ञान साधना</CardTitle>
          <div className="flex items-center justify-center gap-3">
            <Zap className="h-4 w-4 text-primary animate-pulse" />
            <p className="text-primary/60 text-[10px] font-black uppercase tracking-[0.5em]">Unified Education Monitoring</p>
          </div>
        </CardHeader>
        
        <CardContent className="p-12 space-y-10">
          <form onSubmit={handleAdminLogin} className="space-y-6">
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase text-primary/70 tracking-widest ml-2">प्रशासक ईमेल</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-white/20 group-focus-within:text-primary transition-all" />
                <Input 
                  type="email" 
                  placeholder="admin@gs.gov.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/40 border-white/10 pl-14 h-16 rounded-2xl focus:border-primary/50 text-white placeholder:text-white/10"
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase text-primary/70 tracking-widest ml-2">सुरक्षा पासवर्ड</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-white/20 group-focus-within:text-primary transition-all" />
                <Input 
                  type="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-black/40 border-white/10 pl-14 h-16 rounded-2xl focus:border-primary/50 text-white placeholder:text-white/10"
                />
              </div>
            </div>
            <Button type="submit" disabled={loading} className="w-full bg-[#07F1D6] text-black font-black h-16 rounded-2xl hover:scale-[1.02] transition-all shadow-[0_15px_30px_rgba(7,241,214,0.3)] uppercase tracking-widest text-xs">
              {loading ? <Loader2 className="animate-spin h-6 w-6" /> : "प्रवेश करें"}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10"></span></div>
            <div className="relative flex justify-center text-[10px] font-black uppercase"><span className="bg-[#161C21] px-6 text-white/20 tracking-[0.4em]">अथवा</span></div>
          </div>

          <Button 
            variant="outline" 
            onClick={() => {
              onGuestEnter();
              toast({ title: "स्वागत है", description: "आप अतिथि मोड में प्रवेश कर रहे हैं।" });
            }}
            className="w-full border-white/10 bg-white/5 hover:border-primary/40 text-white h-16 rounded-2xl font-black uppercase tracking-widest text-xs group"
          >
            अतिथि मोड <Globe className="ml-3 h-5 w-5 text-primary group-hover:rotate-90 transition-transform duration-500" />
          </Button>

          <p className="text-[10px] text-white/20 text-center uppercase tracking-widest pt-4">
            © 2026 भारत सरकार - डिजिटल इंडिया
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
