
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, User, LogIn, Globe, Lock, Mail, Loader2 } from "lucide-react";
import { initiateEmailSignIn } from "@/firebase/non-blocking-login";
import { useAuth } from "@/firebase";
import { toast } from "@/hooks/use-toast";

/**
 * AuthPage - A futuristic login screen for GyanSadhana.
 * Features: Admin Login and Guest Mode access.
 */
export function AuthPage({ onGuestEnter }: { onGuestEnter: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const auth = useAuth();

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({ title: "त्रुटि", description: "कृपया ईमेल और पासवर्ड भरें।" });
      return;
    }
    setLoading(true);
    initiateEmailSignIn(auth, email, password);
    // Loading state is handled by auth state change or errors
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#070707] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Cyber Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#07F1D6]/10 blur-[150px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#07F1D6]/5 blur-[150px] rounded-full animate-pulse delay-1000" />
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/bg/1920/1080')] opacity-5 mix-blend-overlay grayscale" />

      <Card className="w-full max-w-md bg-[#161C21]/80 backdrop-blur-3xl border-[#07F1D6]/30 shadow-[0_0_100px_rgba(7,241,214,0.1)] relative z-10 rounded-[2rem] overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#07F1D6] to-transparent" />
        
        <CardHeader className="text-center space-y-2 pb-8 border-b border-white/5 pt-10">
          <div className="h-20 w-20 bg-[#07F1D6]/10 rounded-[1.5rem] border border-[#07F1D6]/30 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(7,241,214,0.2)]">
            <ShieldCheck className="h-12 w-12 text-[#07F1D6]" />
          </div>
          <CardTitle className="text-4xl font-bold font-headline text-white tracking-tighter glow-text">ज्ञान साधना</CardTitle>
          <p className="text-primary/60 text-[10px] font-black uppercase tracking-[0.3em]">National Education Portal</p>
        </CardHeader>
        
        <CardContent className="pt-10 p-8 space-y-8">
          <form onSubmit={handleAdminLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-primary/70 tracking-widest ml-1">ईमेल पता</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20 group-focus-within:text-primary transition-colors" />
                <Input 
                  type="email" 
                  placeholder="admin@gs.gov.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/40 border-white/10 pl-12 h-14 rounded-xl focus:border-primary/50 text-white placeholder:text-white/20 transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-primary/70 tracking-widest ml-1">पासवर्ड</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20 group-focus-within:text-primary transition-colors" />
                <Input 
                  type="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-black/40 border-white/10 pl-12 h-14 rounded-xl focus:border-primary/50 text-white placeholder:text-white/20 transition-all"
                />
              </div>
            </div>
            <Button type="submit" disabled={loading} className="w-full bg-[#07F1D6] text-black font-black h-14 rounded-xl hover:bg-[#07F1D6]/80 transition-all shadow-[0_10px_30px_rgba(7,241,214,0.3)] uppercase tracking-widest">
              {loading ? <Loader2 className="animate-spin h-5 w-5" /> : <>एडमिन लॉगिन <LogIn className="ml-2 h-4 w-4" /></>}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/5"></span></div>
            <div className="relative flex justify-center text-[10px] font-bold uppercase"><span className="bg-[#161C21] px-4 text-white/30">अथवा</span></div>
          </div>

          <Button 
            variant="outline" 
            onClick={onGuestEnter}
            className="w-full border-white/10 bg-white/5 hover:border-primary/40 hover:bg-primary/10 text-white h-14 rounded-xl group transition-all font-bold"
          >
            अतिथि मोड (Guest Mode) <Globe className="ml-2 h-4 w-4 group-hover:rotate-12 transition-transform text-primary" />
          </Button>

          <div className="pt-4 space-y-4">
            <p className="text-[9px] text-center text-white/30 leading-relaxed uppercase tracking-tighter">
              यह पोर्टल केवल अधिकृत उपयोग के लिए है। अनधिकृत प्रवेश दंडनीय है।<br/>
              © 2026 भारत सरकार - डिजिटल इंडिया मिशन
            </p>
            <div className="flex justify-center gap-4">
              <div className="h-1 w-12 bg-primary/20 rounded-full" />
              <div className="h-1 w-4 bg-primary/40 rounded-full" />
              <div className="h-1 w-12 bg-primary/20 rounded-full" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
