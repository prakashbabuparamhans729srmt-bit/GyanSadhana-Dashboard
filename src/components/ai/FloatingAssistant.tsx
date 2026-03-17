
"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, MessageSquare, X, Mic, Send, Bot, Info, ShieldCheck, Loader2, Languages, Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { toast } from "@/hooks/use-toast";
import { aiNaturalLanguageQuery } from "@/ai/flows/ai-natural-language-query";

/**
 * FloatingAssistant - A multi-language AI chatbot with voice support.
 * It uses Web Speech API for the Mic and Genkit for responses.
 */
export function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const { t, language } = useLanguage();
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [response, loading]);

  const handleMic = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ title: "Error", description: "आपका ब्राउज़र वॉइस सपोर्ट नहीं करता।" });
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
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      {isOpen && (
        <Card className="w-[380px] mb-4 bg-[#161C21]/95 backdrop-blur-2xl border-[#07F1D6]/30 shadow-[0_20px_80px_rgba(0,0,0,0.8)] animate-in slide-in-from-bottom-10 rounded-[2rem] overflow-hidden">
          <CardHeader className="bg-[#14181B] border-b border-white/5 flex flex-row items-center justify-between py-5 px-6">
            <CardTitle className="text-sm font-bold flex items-center gap-3 text-primary uppercase tracking-widest">
              <div className="relative">
                <Bot className="h-5 w-5 glow-primary" />
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-green-500 rounded-full border border-[#14181B] animate-pulse" />
              </div>
              ज्ञान सारथी (AI Assistant)
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-8 w-8 text-white/40 hover:text-white hover:bg-white/5 rounded-full">
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          
          <CardContent className="p-6 space-y-6 max-h-[450px] overflow-y-auto scrollbar-hide">
            {/* Intro Bubble */}
            <div className="bg-black/40 rounded-[1.5rem] p-4 border border-white/5 text-[11px] text-white/80 leading-relaxed shadow-inner">
              <div className="flex items-center gap-2 text-primary font-black mb-2 uppercase tracking-tighter">
                <Info className="h-3 w-3" /> सहायता केंद्र
              </div>
              नमस्ते! मैं "ज्ञान साधना" पोर्टल का उन्नत एआई सहायक हूँ। आप मुझसे संस्थानों, NIRF रैंकिंग या किसी भी रीयल-टाइम डेटा के बारे में सवाल पूछ सकते हैं। मैं 20+ भाषाओं में आपकी मदद कर सकता हूँ।
            </div>

            {/* AI Response Bubble */}
            {response && (
              <div className="bg-primary/5 rounded-[1.5rem] p-4 border border-primary/20 text-[12px] text-white leading-relaxed animate-in fade-in slide-in-from-top-2 shadow-lg">
                <div className="flex items-center gap-2 font-black text-primary mb-2 uppercase text-[10px] tracking-widest">
                  <Terminal className="h-3 w-3" /> AI रिस्पॉन्स
                </div>
                {response}
              </div>
            )}

            {/* Loading Animation */}
            {loading && (
              <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-2xl animate-pulse">
                <Loader2 className="h-4 w-4 text-primary animate-spin" />
                <span className="text-[10px] font-bold text-primary/60 uppercase tracking-widest">प्रोसेसिंग...</span>
              </div>
            )}

            <div ref={chatEndRef} />
            
            {/* Input Area */}
            <div className="flex flex-col gap-4 sticky bottom-0 bg-[#161C21]/50 backdrop-blur-md pt-2">
              <div className="flex gap-2 items-center">
                <div className="flex-1 relative group">
                  <input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="अपना सवाल बोलें या लिखें..."
                    className="w-full bg-black/60 border border-white/10 rounded-xl py-3 px-4 text-xs focus:border-primary/50 outline-none text-white transition-all shadow-inner group-focus-within:bg-black/80"
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  />
                  <button 
                    onClick={handleMic}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-all ${isListening ? 'text-red-500 bg-red-500/10 animate-pulse scale-110' : 'text-primary hover:bg-primary/10'}`}
                  >
                    <Mic className="h-4 w-4" />
                  </button>
                </div>
                <Button size="icon" className="h-12 w-12 rounded-xl bg-primary text-black hover:bg-primary/80 glow-primary shrink-0" onClick={handleSend} disabled={loading || !input.trim()}>
                  <Send className="h-5 w-5" />
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <QuickAction label="रैंकिंग कैसे देखें?" icon={TrendingUp} onClick={() => { setInput("रैंकिंग कैसे देखें?"); handleSend(); }} />
                <QuickAction label="नया कॉलेज जोड़ें" icon={Plus} onClick={() => { setInput("नया कॉलेज कैसे जोड़ें?"); handleSend(); }} />
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Trigger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="h-16 w-16 bg-[#07F1D6] text-black rounded-[1.5rem] shadow-[0_10px_40px_rgba(7,241,214,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all group overflow-hidden relative"
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
        {isOpen ? <X className="h-8 w-8 relative z-10" /> : <MessageSquare className="h-8 w-8 relative z-10" />}
      </button>
    </div>
  );
}

function QuickAction({ label, icon: Icon, onClick }: { label: string, icon?: any, onClick: () => void }) {
  return (
    <button onClick={onClick} className="text-[9px] font-black uppercase tracking-widest bg-white/5 border border-white/5 py-3 px-3 rounded-xl hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all text-white/60 flex items-center justify-center gap-2">
      {label}
    </button>
  );
}

// Minimal icons for internal use
function TrendingUp(props: any) { return <TrendingIcon {...props} /> }
function Plus(props: any) { return <Zap {...props} /> }
import { TrendingUp as TrendingIcon, Zap } from "lucide-react";
