
"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X, Mic, Send, Bot, Info, Loader2, Terminal, MessageSquare, Sparkles, Activity } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { toast } from "@/hooks/use-toast";
import { aiNaturalLanguageQuery } from "@/ai/flows/ai-natural-language-query";

export function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([]);
  const { language } = useLanguage();
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const handleMic = () => {
    if (typeof window === "undefined") return;
    
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ variant: "destructive", title: "त्रुटि", description: "वॉइस रिकग्निशन आपके ब्राउज़र में उपलब्ध नहीं है।" });
      return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    
    recognition.onstart = () => {
      setIsListening(true);
      toast({ title: "ज्ञान सारथी सक्रिय", description: "मैं सुन रहा हूँ, कृपया प्रश्न बोलें।" });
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
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, {role: 'user', text: userMsg}]);
    setLoading(true);
    
    try {
      const result = await aiNaturalLanguageQuery(userMsg);
      setMessages(prev => [...prev, {role: 'bot', text: result}]);
    } catch (error) {
      setMessages(prev => [...prev, {role: 'bot', text: "क्षमा करें, रीयल-टाइम डेटा प्रोसेसिंग में कुछ तकनीकी बाधा आई है। कृपया पुनः प्रयास करें।"}]);
      toast({ variant: "destructive", title: "एआई त्रुटि", description: "प्रतिक्रिया उत्पन्न करने में विफल।" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-12 right-12 z-[100] flex flex-col items-end font-body">
      {isOpen && (
        <Card className="w-[450px] mb-8 bg-[#161C21]/95 backdrop-blur-3xl border-[#07F1D6]/40 shadow-[0_60px_150px_rgba(0,0,0,0.9)] rounded-[3rem] overflow-hidden animate-in slide-in-from-bottom-12 duration-500">
          <CardHeader className="bg-[#14181B] border-b border-white/5 flex flex-row items-center justify-between py-8 px-10">
            <div className="flex flex-col">
              <CardTitle className="text-[12px] font-black flex items-center gap-4 text-primary uppercase tracking-[0.4em]">
                <div className="relative">
                   <Bot className="h-8 w-8 glow-primary" />
                   <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full border-2 border-black animate-pulse" />
                </div>
                ज्ञान सारथी (Advanced AI)
              </CardTitle>
              <span className="text-[8px] text-white/20 uppercase tracking-widest mt-1 ml-12">Neural Data Engine V2.6</span>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-12 w-12 text-white/30 hover:text-white rounded-full transition-colors">
              <X className="h-6 w-6" />
            </Button>
          </CardHeader>
          
          <CardContent className="p-10 space-y-8 max-h-[550px] overflow-y-auto scrollbar-hide">
            <div className="bg-black/60 rounded-[2rem] p-6 border border-[#07F1D6]/10 text-[13px] text-white/80 leading-relaxed relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary/40 group-hover:bg-primary transition-colors" />
              <div className="flex items-center gap-3 mb-3 text-primary font-black uppercase text-[10px] tracking-widest">
                <Sparkles className="h-4 w-4" />
                System Intelligence
              </div>
              नमस्ते! मैं ज्ञान साधना का उन्नत एआई सहायक हूँ। आप मुझसे किसी भी विश्वविद्यालय, अनुसंधान केंद्र या प्लेसमेंट डेटा के बारे में सवाल पूछ सकते हैं।
            </div>

            {messages.map((m, i) => (
              <div key={i} className={`p-6 rounded-[2rem] text-[14px] leading-relaxed animate-in fade-in slide-in-from-top-4 flex flex-col relative ${m.role === 'user' ? 'bg-[#07F1D6]/10 border border-[#07F1D6]/20 text-white self-end ml-12' : 'bg-black/40 border border-white/10 text-white/90 mr-12'}`}>
                {m.role === 'bot' && (
                  <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-3 flex items-center gap-3 border-b border-primary/10 pb-2">
                    <Terminal className="h-4 w-4" /> GS-INTELLIGENCE OUTPUT
                  </div>
                )}
                <span className="font-medium">{m.text}</span>
                <div className={`absolute top-4 ${m.role === 'user' ? '-right-2' : '-left-2'} w-4 h-4 bg-inherit transform rotate-45 border-t border-l border-inherit opacity-0`} />
              </div>
            ))}

            {loading && (
              <div className="flex flex-col gap-4 p-6 bg-primary/5 rounded-[2rem] border border-primary/20 animate-pulse">
                <div className="flex items-center gap-4">
                  <Loader2 className="h-5 w-5 text-primary animate-spin" />
                  <span className="text-[11px] font-black text-primary uppercase tracking-[0.3em]">Processing Query...</span>
                </div>
                <div className="h-2 w-full bg-primary/10 rounded-full overflow-hidden">
                   <div className="h-full bg-primary w-1/3 animate-[shimmer_2s_infinite]" />
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
            
            <div className="flex flex-col gap-5 sticky bottom-0 bg-[#161C21]/95 backdrop-blur-3xl pt-6">
              <div className="flex gap-4 items-center">
                <div className="flex-1 relative group">
                  <div className="absolute -inset-1 bg-primary/10 rounded-2xl blur-sm opacity-0 group-focus-within:opacity-100 transition-opacity" />
                  <input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="प्रश्न लिखें या माइक का प्रयोग करें..."
                    className="w-full bg-black/70 border border-white/10 rounded-2xl py-5 px-8 text-sm focus:border-primary/60 outline-none text-white shadow-inner relative z-10"
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  />
                  <button 
                    onClick={handleMic}
                    className={`absolute right-5 top-1/2 -translate-y-1/2 p-3 rounded-xl transition-all z-20 ${isListening ? 'text-red-500 bg-red-500/10 animate-pulse scale-110 shadow-lg' : 'text-primary hover:bg-primary/10'}`}
                  >
                    <Mic className="h-6 w-6" />
                  </button>
                </div>
                <Button size="icon" className="h-16 w-16 rounded-2xl bg-primary text-black hover:bg-primary/80 shadow-[0_15px_30px_rgba(7,241,214,0.3)] shrink-0 transition-all hover:translate-y-[-4px]" onClick={handleSend} disabled={loading || !input.trim()}>
                  <Send className="h-7 w-7" />
                </Button>
              </div>
              <div className="flex items-center justify-center gap-3 pb-2 opacity-30">
                 <Activity className="h-3 w-3 text-primary" />
                 <span className="text-[9px] font-black uppercase tracking-widest">Neural Link Synchronized</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      
      <div className="relative group">
        <div className="absolute -inset-4 bg-primary/20 rounded-[3rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 animate-pulse" />
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`h-24 w-24 rounded-[3rem] shadow-[0_25px_60px_rgba(7,241,214,0.4)] flex items-center justify-center transition-all duration-700 relative z-10 border-4 border-black/20 ${isOpen ? 'bg-red-500 text-white rotate-90' : 'bg-[#07F1D6] text-black hover:scale-110 hover:rotate-6'}`}
        >
          {isOpen ? <X className="h-12 w-12" /> : <MessageSquare className="h-12 w-12" />}
        </button>
        {!isOpen && (
          <div className="absolute -top-3 -right-3 h-8 w-8 bg-red-500 border-4 border-[#070707] rounded-full flex items-center justify-center animate-bounce z-20">
            <span className="text-[10px] font-black text-white">AI</span>
          </div>
        )}
      </div>
    </div>
  );
}
