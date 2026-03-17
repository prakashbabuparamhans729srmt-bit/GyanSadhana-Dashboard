
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, MessageSquare, X, Mic, Send, Bot, Info, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { toast } from "@/hooks/use-toast";

export function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [input, setInput] = useState("");
  const { t, language } = useLanguage();

  const handleMic = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ title: "Error", description: "आपका ब्राउज़र वॉइस सपोर्ट नहीं करता।" });
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };
    recognition.start();
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      {isOpen && (
        <Card className="w-[350px] mb-4 bg-[#161C21] border-[#07F1D6]/30 shadow-[0_10px_50px_rgba(0,0,0,0.5)] animate-in slide-in-from-bottom-10">
          <CardHeader className="bg-[#14181B] border-b border-white/5 flex flex-row items-center justify-between py-4">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-primary">
              <Bot className="h-4 w-4" /> ज्ञान सारथी (AI Assistant)
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-8 w-8 text-white/40 hover:text-white">
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            <div className="bg-black/40 rounded-xl p-3 border border-white/5 text-xs text-white/80 leading-relaxed">
              <div className="flex items-center gap-2 text-primary font-bold mb-1"><Info className="h-3 w-3" /> सहायता केंद्र</div>
              नमस्ते! मैं "ज्ञान साधना" पोर्टल का एआई सहायक हूँ। आप मुझसे इस ऐप के बारे में, कॉलेजों की रैंकिंग, या शोध परियोजनाओं के बारे में कुछ भी पूछ सकते हैं।
            </div>
            
            <div className="flex gap-2 items-center">
              <div className="flex-1 relative">
                <input 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="अपना सवाल बोलें या लिखें..."
                  className="w-full bg-black/60 border border-white/10 rounded-lg py-2 px-3 text-xs focus:border-primary outline-none"
                />
                <button 
                  onClick={handleMic}
                  className={`absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full ${isListening ? 'text-red-500 animate-pulse' : 'text-primary'}`}
                >
                  <Mic className="h-4 w-4" />
                </button>
              </div>
              <Button size="icon" className="h-9 w-9 bg-primary text-black hover:bg-primary/80">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <QuickAction label="रैंकिंग कैसे देखें?" />
              <QuickAction label="नया कॉलेज जोड़ें" />
            </div>
          </CardContent>
        </Card>
      )}
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="h-16 w-16 bg-[#07F1D6] text-black rounded-2xl shadow-[0_0_30px_#07F1D6/40] flex items-center justify-center hover:scale-110 transition-all group overflow-hidden relative"
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
        {isOpen ? <X className="h-8 w-8 relative z-10" /> : <MessageSquare className="h-8 w-8 relative z-10" />}
      </button>
    </div>
  );
}

function QuickAction({ label }: { label: string }) {
  return (
    <button className="text-[9px] font-bold uppercase tracking-wider bg-white/5 border border-white/10 py-2 px-2 rounded-md hover:border-primary/40 hover:text-primary transition-all">
      {label}
    </button>
  );
}
