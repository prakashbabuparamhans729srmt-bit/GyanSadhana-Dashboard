"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Send, Loader2, BrainCircuit } from "lucide-react";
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
      setResponse("क्षमस्व! कुछ त्रुटि हुई।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-accent/20 shadow-lg bg-gradient-to-br from-background to-accent/5">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <CardTitle className="text-lg font-bold font-headline flex items-center gap-2">
          <BrainCircuit className="h-5 w-5 text-accent" />
          AI ज्ञान सहायक
        </CardTitle>
        <div className="flex gap-1">
          <Button 
            size="sm" 
            variant={mode === "query" ? "default" : "ghost"}
            onClick={() => { setMode("query"); setResponse(null); }}
          >
            प्रश्न पूछें
          </Button>
          <Button 
            size="sm" 
            variant={mode === "analysis" ? "default" : "ghost"}
            onClick={() => { setMode("analysis"); setResponse(null); handleAction(); }}
          >
            पूर्वानुमान
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        {mode === "query" && (
          <div className="flex gap-2">
            <Textarea
              placeholder="संस्थानों, प्लेसमेंट या मिशनों के बारे में पूछें..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-h-[60px] resize-none"
            />
            <Button size="icon" className="h-[60px] w-[60px] shrink-0" onClick={handleAction} disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : <Send />}
            </Button>
          </div>
        )}

        {response && (
          <div className="p-4 rounded-lg bg-white border border-accent/10 shadow-inner text-sm leading-relaxed animate-in fade-in slide-in-from-top-2 duration-500">
            <div className="flex items-center gap-2 mb-2 text-accent font-bold uppercase text-[10px] tracking-widest">
              <Sparkles className="h-3 w-3" />
              AI प्रतिक्रिया
            </div>
            {response}
          </div>
        )}

        {!response && !loading && mode === "query" && (
          <div className="text-center py-8 text-muted-foreground text-sm">
            आप पूछ सकते हैं: "IIT मद्रास का प्लेसमेंट कैसा है?"
          </div>
        )}
        
        {loading && !response && (
          <div className="flex flex-col items-center justify-center py-12 gap-3">
            <Loader2 className="h-8 w-8 text-accent animate-spin" />
            <p className="text-sm text-muted-foreground font-medium">डेटा का विश्लेषण किया जा रहा है...</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}