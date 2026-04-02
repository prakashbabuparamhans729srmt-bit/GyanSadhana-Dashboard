
"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X, Mic, Send, Bot, Info, Loader2, Terminal, MessageSquare } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { toast } from "@/hooks/use-toast";
import { aiNaturalLanguageQuery } from "@/ai/flows/ai-natural-language-query";

/**
 * FloatingAssistant - A futuristic AI chatbot with real-time voice recognition.
 * Supports 20 Indian languages and features a Cyan-Neon theme.
 */
export function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const { t, language } = useLanguage();
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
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
    // Dynamically set language based on app context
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
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end font-body">
      {isOpen && (
        <Card className="w-[400px] mb-6 bg-[#161C21]/95 backdrop-blur-3xl border-[#07F1D6]/30 shadow-[0_30px_100px_rgba(0,0,0,0.9)] animate-in slide-in-from-bottom-12 rounded-[3rem] overflow-hidden">
          <CardHeader className="bg-[#14181B] border-b border-white/5 flex flex-row items-center justify-between py-6 px-8">
            <CardTitle className="text-xs font-black flex items-center gap-4 text-primary uppercase tracking-[0.3em]">
              <div className="relative">
                <Bot className="h-6 w-6 glow-primary" />
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 bg-green-500 rounded-full border-2 border-[#14181B] animate-pulse" />
              </div>
              ज्ञान सारथी (AI Assistant)
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-10 w-10 text-white/40 hover:text-white hover:bg-white/5 rounded-full transition-all">
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>
          
          <CardContent className="p-8 space-y-8 max-h-[500px] overflow-y-auto scrollbar-hide bg-gradient-to-b from-transparent to-primary/5">
            <div className="bg-black/40 rounded-[2rem] p-5 border border-white/5 text-[12px] text-white/80 leading-relaxed shadow-inner">
              <div className="flex items-center gap-2 text-primary font-black mb-3 uppercase tracking-widest text-[10px]">
                <Info className="h-3 w-3" /> हेल्प सेंटर
              </div>
              नमस्ते! मैं "ज्ञान साधना" पोर्टल का उन्नत एआई सहायक हूँ। आप मुझसे संस्थानों, NIRF रैंकिंग या किसी भी रीयल-टाइम डेटा के बारे में सवाल पूछ सकते हैं।
            </div>

            {response && (
              <div className="bg-primary/5 rounded-[2rem] p-5 border border-primary/20 text-[13px] text-white leading-relaxed animate-in fade-in slide-in-from-top-2 shadow-2xl">
                <div className="flex items-center gap-2 font-black text-primary mb-3 uppercase text-[10px] tracking-[0.2em]">
                  <Terminal className="h-3 w-3" /> AI रिस्पॉन्स
                </div>
                {response}
              </div>
            )}

            {loading && (
              <div className="flex items-center gap-4 p-5 bg-primary/5 rounded-3xl animate-pulse">
                <Loader2 className="h-5 w-5 text-primary animate-spin" />
                <span className="text-[11px] font-black text-primary/60 uppercase tracking-[0.2em]">एनालाइजिंग डेटा...</span>
              </div>
            )}

            <div ref={chatEndRef} />
            
            <div className="flex flex-col gap-4 sticky bottom-0 bg-[#161C21]/80 backdrop-blur-xl pt-4">
              <div className="flex gap-3 items-center">
                <div className="flex-1 relative group">
                  <input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="लिखें या बोलें..."
                    className="w-full bg-black/60 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-primary/50 outline-none text-white transition-all shadow-inner group-focus-within:bg-black/80"
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  />
                  <button 
                    onClick={handleMic}
                    className={`absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-xl transition-all ${isListening ? 'text-red-500 bg-red-500/10 animate-pulse scale-110 shadow-[0_0_15px_rgba(239,68,68,0.3)]' : 'text-primary hover:bg-primary/10'}`}
                  >
                    <Mic className="h-5 w-5" />
                  </button>
                </div>
                <Button size="icon" className="h-14 w-14 rounded-2xl bg-primary text-black hover:bg-primary/80 hover:scale-105 active:scale-95 glow-primary shrink-0 transition-all" onClick={handleSend} disabled={loading || !input.trim()}>
                  <Send className="h-6 w-6" />
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-3 pb-2">
                <button onClick={() => { setInput("रैंकिंग विश्लेषण दिखाएं"); handleSend(); }} className="text-[10px] font-black uppercase tracking-widest bg-white/5 border border-white/5 py-4 px-4 rounded-2xl hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all text-white/60">रैंकिंग विश्लेषण</button>
                <button onClick={() => { setInput("डेटा सबमिट कैसे करें?"); handleSend(); }} className="text-[10px] font-black uppercase tracking-widest bg-white/5 border border-white/5 py-4 px-4 rounded-2xl hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all text-white/60">डेटा गाइड</button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Assistant Trigger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="h-20 w-20 bg-[#07F1D6] text-black rounded-[2.5rem] shadow-[0_15px_50px_rgba(7,241,214,0.4)] flex items-center justify-center hover:scale-110 active:scale-90 transition-all group overflow-hidden relative"
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
        {isOpen ? <X className="h-10 w-10 relative z-10" /> : <MessageSquare className="h-10 w-10 relative z-10" />}
      </button>
    </div>
  );
}
