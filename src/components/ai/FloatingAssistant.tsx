
"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X, Mic, Send, Bot, Info, Loader2, Terminal, MessageSquare } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { toast } from "@/hooks/use-toast";
import { aiNaturalLanguageQuery } from "@/ai/flows/ai-natural-language-query";

/**
 * FloatingAssistant - Full Active AI helper with 20 Indian languages and Working Voice Mic.
 */
export function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const { t, language } = useLanguage();
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [response, loading]);

  const handleMic = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ variant: "destructive", title: "Error", description: "आपका ब्राउज़र वॉइस सपोर्ट नहीं करता।" });
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    
    recognition.onstart = () => {
      setIsListening(true);
      toast({ title: "सुन रहा हूँ...", description: "कृपया अपना सवाल बोलें।" });
    };
    
    recognition.onend = () => setIsListening(false);
    
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      toast({ title: "वॉइस इनपुट प्राप्त", description: transcript });
    };
    
    recognition.start();
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResponse(null);
    try {
      const result = await aiNaturalLanguageQuery(input);
      setResponse(result);
    } catch (error) {
      setResponse("क्षमा करें, मैं अभी आपकी सहायता नहीं कर पा रहा हूँ। कृपया पुनः प्रयास करें।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-10 right-10 z-[100] flex flex-col items-end font-body">
      {isOpen && (
        <Card className="w-[450px] mb-8 bg-[#161C21]/95 backdrop-blur-3xl border-[#07F1D6]/30 shadow-[0_40px_120px_rgba(0,0,0,0.9)] animate-in slide-in-from-bottom-16 rounded-[3.5rem] overflow-hidden">
          <CardHeader className="bg-[#14181B] border-b border-white/5 flex flex-row items-center justify-between py-8 px-10">
            <CardTitle className="text-xs font-black flex items-center gap-5 text-primary uppercase tracking-[0.4em]">
              <div className="relative">
                <Bot className="h-8 w-8 glow-primary" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full border-2 border-[#14181B] animate-pulse" />
              </div>
              ज्ञान सारथी (AI)
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-12 w-12 text-white/40 hover:text-white rounded-full bg-white/5 border border-white/5">
              <X className="h-6 w-6" />
            </Button>
          </CardHeader>
          
          <CardContent className="p-10 space-y-10 max-h-[550px] overflow-y-auto scrollbar-hide bg-gradient-to-b from-transparent to-primary/5">
            <div className="bg-black/40 rounded-[2.5rem] p-6 border border-white/5 text-[13px] text-white/80 leading-relaxed shadow-inner">
              <div className="flex items-center gap-3 text-primary font-black mb-4 uppercase tracking-widest text-[11px]">
                <Info className="h-4 w-4" /> सहायता केंद्र
              </div>
              नमस्ते! मैं "ज्ञान साधना" पोर्टल का उन्नत एआई सहायक हूँ। आप मुझसे संस्थानों, NIRF रैंकिंग या रीयल-टाइम डेटा के बारे में सवाल पूछ सकते हैं।
            </div>

            {response && (
              <div className="bg-primary/5 rounded-[2.5rem] p-6 border border-primary/20 text-[14px] text-white leading-relaxed animate-in fade-in slide-in-from-top-4 shadow-2xl">
                <div className="flex items-center gap-3 font-black text-primary mb-4 uppercase text-[11px] tracking-[0.3em]">
                  <Terminal className="h-4 w-4" /> AI विश्लेषण
                </div>
                {response}
              </div>
            )}

            {loading && (
              <div className="flex items-center gap-5 p-6 bg-primary/5 rounded-[2rem] animate-pulse border border-primary/10">
                <Loader2 className="h-6 w-6 text-primary animate-spin" />
                <span className="text-[12px] font-black text-primary/60 uppercase tracking-[0.3em]">एनालाइजिंग डेटा...</span>
              </div>
            )}

            <div ref={chatEndRef} />
            
            <div className="flex flex-col gap-5 sticky bottom-0 bg-[#161C21]/90 backdrop-blur-2xl pt-6">
              <div className="flex gap-4 items-center">
                <div className="flex-1 relative group">
                  <input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="लिखें या बोलें..."
                    className="w-full bg-black/60 border border-white/10 rounded-2xl py-5 px-8 text-sm focus:border-primary/50 outline-none text-white transition-all shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]"
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  />
                  <button 
                    onClick={handleMic}
                    className={`absolute right-5 top-1/2 -translate-y-1/2 p-3 rounded-xl transition-all ${isListening ? 'text-red-500 bg-red-500/10 animate-pulse scale-125' : 'text-primary hover:bg-primary/10 bg-white/5'}`}
                  >
                    <Mic className="h-6 w-6" />
                  </button>
                </div>
                <Button size="icon" className="h-16 w-16 rounded-2xl bg-primary text-black hover:bg-primary/80 shadow-[0_10px_30px_rgba(7,241,214,0.3)] shrink-0" onClick={handleSend} disabled={loading || !input.trim()}>
                  <Send className="h-7 w-7" />
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pb-4">
                <button onClick={() => { setInput("रैंकिंग विश्लेषण दिखाएं"); handleSend(); }} className="text-[10px] font-black uppercase tracking-[0.2em] bg-white/5 border border-white/5 py-5 px-4 rounded-2xl hover:border-primary/40 hover:text-primary transition-all text-white/60 shadow-lg">रैंकिंग विश्लेषण</button>
                <button onClick={() => { setInput("डेटा सबमिट कैसे करें?"); handleSend(); }} className="text-[10px] font-black uppercase tracking-[0.2em] bg-white/5 border border-white/5 py-5 px-4 rounded-2xl hover:border-primary/40 hover:text-primary transition-all text-white/60 shadow-lg">डेटा गाइड</button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="h-24 w-24 bg-[#07F1D6] text-black rounded-[3rem] shadow-[0_20px_60px_rgba(7,241,214,0.5)] flex items-center justify-center hover:scale-110 active:scale-90 transition-all group overflow-hidden relative border-4 border-black/10"
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
        {isOpen ? <X className="h-12 w-12 relative z-10" /> : <MessageSquare className="h-12 w-12 relative z-10" />}
      </button>
    </div>
  );
}
