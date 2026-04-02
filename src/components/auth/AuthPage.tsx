
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, LogIn, Globe, Lock, Mail, Loader2, Sparkles } from "lucide-react";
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
    initiateEmailSignIn(auth, email, password);
    // Success/Failure is handled by auth state observer in Root Layout/Provider
    setTimeout(() => setLoading(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#070707] flex items-center justify-center p-4 relative overflow-hidden font-body">
      {/* Animated Cyber Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#07F1D6]/10 blur-[180px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#07F1D6]/5 blur-[180px] rounded-full animate-pulse delay-1000" />
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/cyber/1920/1080')] opacity-[0.03] mix-blend-overlay grayscale pointer-events-none" />

      <Card className="w-full max-w-md bg-[#161C21]/80 backdrop-blur-3xl border-[#07F1D6]/30 shadow-[0_0_120px_rgba(7,241,214,0.15)] relative z-10 rounded-[3rem] overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#07F1D6] to-transparent group-hover:scale-x-110 transition-transform duration-1000" />
        
        <CardHeader className="text-center space-y-4 pb-10 border-b border-white/5 pt-12">
          <div className="h-24 w-24 bg-[#07F1D6]/10 rounded-[2.5rem] border border-[#07F1D6]/30 flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(7,241,214,0.2)] animate-float">
            <ShieldCheck className="h-14 w-14 text-[#07F1D6] drop-shadow-[0_0_10px_rgba(7,241,214,0.5)]" />
          </div>
          <CardTitle className="text-5xl font-black font-headline text-white tracking-tighter glow-text">ज्ञान साधना</CardTitle>
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="h-3 w-3 text-primary animate-pulse" />
            <p className="text-primary/60 text-[11px] font-black uppercase tracking-[0.4em]">Unified Education Hub</p>
            <Sparkles className="h-3 w-3 text-primary animate-pulse" />
          </div>
        </CardHeader>
        
        <CardContent className="pt-12 p-10 space-y-10">
          <form onSubmit={handleAdminLogin} className="space-y-6">
            <div className="space-y-3">
              <label className="text-[11px] font-black uppercase text-primary/70 tracking-[0.2em] ml-2">प्रशासक ईमेल (Admin Email)</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-white/20 group-focus-within:text-primary transition-all" />
                <Input 
                  type="email" 
                  placeholder="admin@gs.gov.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/40 border-white/10 pl-14 h-16 rounded-2xl focus:border-primary/50 text-white placeholder:text-white/10 transition-all text-sm shadow-inner"
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[11px] font-black uppercase text-primary/70 tracking-[0.2em] ml-2">सुरक्षा पासवर्ड (Security Key)</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-white/20 group-focus-within:text-primary transition-all" />
                <Input 
                  type="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-black/40 border-white/10 pl-14 h-16 rounded-2xl focus:border-primary/50 text-white placeholder:text-white/10 transition-all text-sm shadow-inner"
                />
              </div>
            </div>
            <Button type="submit" disabled={loading} className="w-full bg-[#07F1D6] text-black font-black h-16 rounded-2xl hover:bg-[#07F1D6]/80 hover:scale-[1.02] active:scale-95 transition-all shadow-[0_15px_40px_rgba(7,241,214,0.3)] uppercase tracking-widest text-sm">
              {loading ? <Loader2 className="animate-spin h-6 w-6" /> : <>एडमिन एक्सेस <LogIn className="ml-2 h-5 w-5" /></>}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10"></span></div>
            <div className="relative flex justify-center text-[11px] font-black uppercase"><span className="bg-[#161C21] px-6 text-white/30 tracking-widest">अथवा (OR)</span></div>
          </div>

          <Button 
            variant="outline" 
            onClick={() => {
              onGuestEnter();
              toast({ title: "स्वागत है", description: "आप अतिथि मोड (Guest Mode) में प्रवेश कर रहे हैं।" });
            }}
            className="w-full border-white/10 bg-white/5 hover:border-primary/40 hover:bg-primary/10 text-white h-16 rounded-2xl group transition-all font-black uppercase tracking-widest text-xs"
          >
            अतिथि मोड (Guest Mode) <Globe className="ml-3 h-5 w-5 group-hover:rotate-180 transition-transform duration-700 text-primary" />
          </Button>

          <div className="pt-6 space-y-6 text-center">
            <p className="text-[10px] text-white/25 leading-relaxed uppercase tracking-widest">
              यह पोर्टल केवल अधिकृत उपयोग के लिए है। <br/>
              <span className="text-primary/40">© 2026 भारत सरकार - डिजिटल इंडिया</span>
            </p>
            <div className="flex justify-center gap-3">
              <div className="h-1 w-10 bg-primary/20 rounded-full" />
              <div className="h-1 w-3 bg-primary/50 rounded-full animate-pulse" />
              <div className="h-1 w-10 bg-primary/20 rounded-full" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
