
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, LogIn, Globe, Lock, Mail, Loader2, Sparkles, Zap } from "lucide-react";
import { initiateEmailSignIn } from "@/firebase/non-blocking-login";
import { useAuth } from "@/firebase";
import { toast } from "@/hooks/use-toast";

/**
 * AuthPage - Entrance Gate for GyanSadhana.
 * High-tech UI featuring Neon glow and Glassmorphism.
 */
export function AuthPage({ onGuestEnter }: { onGuestEnter: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const auth = useAuth();

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({ variant: "destructive", title: "त्रुटि", description: "कृपया ईमेल और पासवर्ड भरें।" });
      return;
    }
    setLoading(true);
    // Note: Success/Failure handled by FirebaseProvider state
    initiateEmailSignIn(auth, email, password);
    setTimeout(() => setLoading(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#070707] flex items-center justify-center p-6 relative overflow-hidden font-body">
      {/* Animated Cyber Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] bg-[#07F1D6]/10 blur-[200px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-[#07F1D6]/5 blur-[200px] rounded-full animate-pulse delay-1000" />
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/cyber/1920/1080')] opacity-[0.04] mix-blend-overlay grayscale pointer-events-none" />

      <Card className="w-full max-w-lg bg-[#161C21]/80 backdrop-blur-3xl border-[#07F1D6]/30 shadow-[0_0_150px_rgba(7,241,214,0.2)] relative z-10 rounded-[4rem] overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-[#07F1D6] to-transparent group-hover:scale-x-125 transition-transform duration-1000" />
        
        <CardHeader className="text-center space-y-6 pb-12 border-b border-white/5 pt-16">
          <div className="h-28 w-28 bg-[#07F1D6]/10 rounded-[3rem] border border-[#07F1D6]/30 flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(7,241,214,0.3)] animate-float">
            <ShieldCheck className="h-16 w-16 text-[#07F1D6] drop-shadow-[0_0_15px_rgba(7,241,214,0.6)]" />
          </div>
          <CardTitle className="text-6xl font-black font-headline text-white tracking-tighter glow-text uppercase">ज्ञान साधना</CardTitle>
          <div className="flex items-center justify-center gap-3">
            <Zap className="h-4 w-4 text-primary animate-pulse" />
            <p className="text-primary/60 text-[12px] font-black uppercase tracking-[0.5em]">Unified Education Hub</p>
            <Zap className="h-4 w-4 text-primary animate-pulse" />
          </div>
        </CardHeader>
        
        <CardContent className="pt-16 p-12 space-y-12">
          <form onSubmit={handleAdminLogin} className="space-y-8">
            <div className="space-y-4">
              <label className="text-[12px] font-black uppercase text-primary/70 tracking-[0.3em] ml-3">प्रशासक ईमेल (Admin Email)</label>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-white/20 group-focus-within:text-primary transition-all" />
                <Input 
                  type="email" 
                  placeholder="admin@gs.gov.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/40 border-white/10 pl-16 h-20 rounded-3xl focus:border-primary/50 text-white placeholder:text-white/10 transition-all text-base shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]"
                />
              </div>
            </div>
            <div className="space-y-4">
              <label className="text-[12px] font-black uppercase text-primary/70 tracking-[0.3em] ml-3">सुरक्षा पासवर्ड (Security Key)</label>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-white/20 group-focus-within:text-primary transition-all" />
                <Input 
                  type="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-black/40 border-white/10 pl-16 h-20 rounded-3xl focus:border-primary/50 text-white placeholder:text-white/10 transition-all text-base shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]"
                />
              </div>
            </div>
            <Button type="submit" disabled={loading} className="w-full bg-[#07F1D6] text-black font-black h-20 rounded-3xl hover:bg-[#07F1D6]/80 hover:scale-[1.03] active:scale-95 transition-all shadow-[0_20px_50px_rgba(7,241,214,0.4)] uppercase tracking-[0.2em] text-sm border-b-4 border-black/20">
              {loading ? <Loader2 className="animate-spin h-7 w-7" /> : <>एडमिन एक्सेस <LogIn className="ml-3 h-6 w-6" /></>}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10"></span></div>
            <div className="relative flex justify-center text-[12px] font-black uppercase"><span className="bg-[#161C21] px-8 text-white/30 tracking-[0.4em]">अथवा (OR)</span></div>
          </div>

          <Button 
            variant="outline" 
            onClick={() => {
              onGuestEnter();
              toast({ title: "स्वागत है", description: "आप अतिथि मोड (Guest Mode) में प्रवेश कर रहे हैं।" });
            }}
            className="w-full border-white/10 bg-white/5 hover:border-primary/40 hover:bg-primary/10 text-white h-20 rounded-3xl group transition-all font-black uppercase tracking-[0.2em] text-xs shadow-xl"
          >
            अतिथि मोड (Guest Mode) <Globe className="ml-4 h-6 w-6 group-hover:rotate-180 transition-transform duration-1000 text-primary" />
          </Button>

          <div className="pt-8 space-y-8 text-center">
            <p className="text-[11px] text-white/20 leading-relaxed uppercase tracking-[0.3em]">
              यह पोर्टल केवल अधिकृत उपयोग के लिए है। <br/>
              <span className="text-primary/30">© 2026 भारत सरकार - डिजिटल इंडिया</span>
            </p>
            <div className="flex justify-center gap-4">
              <div className="h-1.5 w-14 bg-primary/20 rounded-full" />
              <div className="h-1.5 w-4 bg-primary/50 rounded-full animate-pulse" />
              <div className="h-1.5 w-14 bg-primary/20 rounded-full" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
