"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, User, LogIn, Globe, Lock, Mail } from "lucide-react";
import { initiateAnonymousSignIn, initiateEmailSignIn } from "@/firebase/non-blocking-login";
import { useAuth } from "@/firebase";
import { toast } from "@/hooks/use-toast";

export function AuthPage({ onGuestEnter }: { onGuestEnter: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const auth = useAuth();

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({ title: "त्रुटि", description: "कृपया ईमेल और पासवर्ड भरें।" });
      return;
    }
    initiateEmailSignIn(auth, email, password);
  };

  return (
    <div className="min-h-screen bg-[#070707] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#07F1D6]/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#07F1D6]/5 blur-[120px] rounded-full" />

      <Card className="w-full max-w-md bg-[#161C21] border-[#07F1D6]/20 shadow-[0_0_50px_rgba(7,241,214,0.1)] relative z-10">
        <CardHeader className="text-center space-y-2 pb-8 border-b border-white/5">
          <div className="h-16 w-16 bg-[#07F1D6]/10 rounded-2xl border border-[#07F1D6]/30 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <ShieldCheck className="h-10 w-10 text-[#07F1D6]" />
          </div>
          <CardTitle className="text-3xl font-bold font-headline text-white tracking-tight">ज्ञान साधना</CardTitle>
          <p className="text-muted-foreground text-sm font-medium uppercase tracking-[0.2em]">National Education Portal</p>
        </CardHeader>
        
        <CardContent className="pt-8 space-y-6">
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-primary tracking-widest ml-1">ईमेल पता</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                <Input 
                  type="email" 
                  placeholder="admin@gs.gov.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/40 border-white/10 pl-10 h-12 focus:border-primary text-white"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-primary tracking-widest ml-1">पासवर्ड</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                <Input 
                  type="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-black/40 border-white/10 pl-10 h-12 focus:border-primary text-white"
                />
              </div>
            </div>
            <Button type="submit" className="w-full bg-[#07F1D6] text-black font-bold h-12 hover:bg-[#07F1D6]/80 transition-all shadow-[0_0_20px_rgba(7,241,214,0.3)]">
              एडमिन लॉगिन <LogIn className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/5"></span></div>
            <div className="relative flex justify-center text-[10px] font-bold uppercase"><span className="bg-[#161C21] px-4 text-muted-foreground">अथवा</span></div>
          </div>

          <Button 
            variant="outline" 
            onClick={onGuestEnter}
            className="w-full border-white/10 hover:border-primary/40 hover:bg-primary/5 text-white h-12 rounded-xl group transition-all"
          >
            अतिथि मोड (Guest Mode) <Globe className="ml-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
          </Button>

          <p className="text-[10px] text-center text-muted-foreground leading-relaxed">
            यह पोर्टल केवल अधिकृत उपयोग के लिए है।<br/>
            © 2026 भारत सरकार - डिजिटल इंडिया मिशन
          </p>
        </CardContent>
      </Card>
    </div>
  );
}