
"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X, Mic, Send, Bot, Info, Loader2, Terminal, MessageSquare } from "lucide-react";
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
      toast({ variant: "destructive", title: "Error", description: "वॉइस सपोर्ट उपलब्ध नहीं है।" });
      return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    
    recognition.onstart = () => {
      setIsListening(true);
      toast({ title: "सुन रहा हूँ...", description: "अपना सवाल बोलें।" });
    };
    
    recognition.onend = () => setIsListening(false);
    
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      toast({ title: "वॉइस कैप्चर", description: transcript });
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
      setMessages(prev => [...prev, {role: 'bot', text: "क्षमा करें, रीयल-टाइम एरर हुआ है। पुनः प्रयास करें।"}]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-10 right-10 z-[100] flex flex-col items-end font-body">
      {isOpen && (
        <Card className="w-[400px] mb-6 bg-[#161C21]/95 backdrop-blur-3xl border-[#07F1D6]/30 shadow-[0_40px_120px_rgba(0,0,0,0.8)] rounded-[2.5rem] overflow-hidden animate-in slide-in-from-bottom-10">
          <CardHeader className="bg-[#14181B] border-b border-white/5 flex flex-row items-center justify-between py-6 px-8">
            <CardTitle className="text-[10px] font-black flex items-center gap-3 text-primary uppercase tracking-[0.3em]">
              <Bot className="h-6 w-6 glow-primary" />
              ज्ञान सारथी (AI)
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-10 w-10 text-white/40 hover:text-white rounded-full">
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>
          
          <CardContent className="p-8 space-y-6 max-h-[500px] overflow-y-auto scrollbar-hide">
            <div className="bg-black/40 rounded-2xl p-4 border border-white/5 text-[12px] text-white/70">
              <Info className="h-4 w-4 text-primary mb-2" />
              नमस्ते! मैं डैशबोर्ड का उन्नत एआई सहायक हूँ। आप मुझसे किसी भी भारतीय भाषा में डेटा, संस्थानों और रिपोर्टों के बारे में पूछ सकते हैं।
            </div>

            {messages.map((m, i) => (
              <div key={i} className={`p-4 rounded-2xl text-[13px] leading-relaxed animate-in fade-in slide-in-from-top-2 flex flex-col ${m.role === 'user' ? 'bg-primary/10 border border-primary/20 text-white self-end ml-8' : 'bg-black/40 border border-white/5 text-white/90 mr-8'}`}>
                {m.role === 'bot' && <div className="text-[9px] font-black text-primary uppercase tracking-widest mb-2 flex items-center gap-2"><Terminal className="h-3 w-3" /> AI उत्तर</div>}
                <span>{m.text}</span>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-xl border border-primary/10 animate-pulse">
                <Loader2 className="h-4 w-4 text-primary animate-spin" />
                <span className="text-[10px] font-black text-primary/60 uppercase tracking-widest">विश्लेषण हो रहा है...</span>
              </div>
            )}

            <div ref={chatEndRef} />
            
            <div className="flex flex-col gap-4 sticky bottom-0 bg-[#161C21]/90 backdrop-blur-xl pt-4">
              <div className="flex gap-3 items-center">
                <div className="flex-1 relative">
                  <input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="लिखें या बोलें..."
                    className="w-full bg-black/60 border border-white/10 rounded-xl py-4 px-6 text-sm focus:border-primary/50 outline-none text-white shadow-inner"
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  />
                  <button 
                    onClick={handleMic}
                    className={`absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-all ${isListening ? 'text-red-500 bg-red-500/10 animate-pulse' : 'text-primary hover:bg-primary/10'}`}
                  >
                    <Mic className="h-5 w-5" />
                  </button>
                </div>
                <Button size="icon" className="h-14 w-14 rounded-xl bg-primary text-black hover:bg-primary/80 shadow-lg shrink-0" onClick={handleSend} disabled={loading || !input.trim()}>
                  <Send className="h-6 w-6" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="h-20 w-20 bg-[#07F1D6] text-black rounded-[2.5rem] shadow-[0_15px_45px_rgba(7,241,214,0.4)] flex items-center justify-center hover:scale-110 transition-all group border-4 border-black/10"
      >
        {isOpen ? <X className="h-10 w-10" /> : <MessageSquare className="h-10 w-10" />}
      </button>
    </div>
  );
}
