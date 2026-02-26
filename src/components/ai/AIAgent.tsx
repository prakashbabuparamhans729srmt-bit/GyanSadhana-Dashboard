"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Send, Loader2, BrainCircuit, Terminal } from "lucide-react";
import { aiNaturalLanguageQuery } from "@/ai/flows/ai-natural-language-query";
import { aiPredictiveAnalysisAndSuggestions } from "@/ai/flows/ai-predictive-analysis-suggestions";
import { DASHBOARD_DATA } from "@/app/lib/dashboard-data";

export function AIAgent() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"query" | "analysis">("query");

  const handleAction = async () => {
    if (mode === "query" && !query.trim()) return;
    setLoading(true);
    try {
      if (mode === "query") {
        const result = await aiNaturalLanguageQuery(query);
        setResponse(result);
      } else {
        const result = await aiPredictiveAnalysisAndSuggestions({
          dashboardData: JSON.stringify(DASHBOARD_DATA)
        });
        setResponse(result.analysis.overallSummary);
      }
    } catch (error) {
      setResponse("सिस्टम एरर! कृपया पुनः प्रयास करें।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-primary/20 shadow-2xl bg-[#161C21] overflow-hidden relative group">
      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 pb-4 relative z-10">
        <CardTitle className="text-lg font-bold font-headline flex items-center gap-2 text-primary">
          <BrainCircuit className="h-5 w-5 glow-primary" />
          AI ज्ञान सहायक
        </CardTitle>
        <div className="flex gap-1">
          <Button 
            size="sm" 
            variant={mode === "query" ? "default" : "ghost"}
            className={mode === "query" ? "bg-primary text-black font-bold" : "text-white hover:bg-white/5"}
            onClick={() => { setMode("query"); setResponse(null); }}
          >
            प्रश्न
          </Button>
          <Button 
            size="sm" 
            variant={mode === "analysis" ? "default" : "ghost"}
            className={mode === "analysis" ? "bg-primary text-black font-bold" : "text-white hover:bg-white/5"}
            onClick={() => { setMode("analysis"); setResponse(null); handleAction(); }}
          >
            एनालिटिक्स
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-4 relative z-10">
        {mode === "query" && (
          <div className="flex gap-2">
            <Textarea
              placeholder="डाटा के बारे में पूछें..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-h-[60px] resize-none bg-black/40 border-white/5 focus-visible:ring-primary/40 text-white"
            />
            <Button size="icon" className="h-[60px] w-[60px] shrink-0 bg-primary text-black hover:bg-primary/90 glow-primary" onClick={handleAction} disabled={loading}>
              {loading ? <Loader2 className="animate-spin h-5 w-5" /> : <Send className="h-5 w-5" />}
            </Button>
          </div>
        )}

        {response && (
          <div className="p-4 rounded-lg bg-black/40 border border-primary/10 shadow-inner text-sm leading-relaxed animate-in fade-in slide-in-from-top-2 duration-500 font-medium text-white/90">
            <div className="flex items-center gap-2 mb-2 text-primary font-bold uppercase text-[10px] tracking-widest border-b border-primary/10 pb-1">
              <Terminal className="h-3 w-3" />
              एनालिटिक्स रिपोर्ट
            </div>
            {response}
          </div>
        )}

        {!response && !loading && mode === "query" && (
          <div className="text-center py-6 text-muted-foreground text-xs font-medium border border-white/5 rounded-lg bg-black/20">
            सिस्टम रेडी है। पूछें: "IIT मद्रास का प्रदर्शन कैसा है?"
          </div>
        )}
        
        {loading && !response && (
          <div className="flex flex-col items-center justify-center py-10 gap-4">
            <div className="relative">
              <Loader2 className="h-10 w-10 text-primary animate-spin" />
              <div className="absolute inset-0 blur-md bg-primary/20 rounded-full animate-pulse" />
            </div>
            <p className="text-xs text-primary font-bold animate-pulse tracking-widest uppercase">डेटा प्रोसेसिंग...</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}