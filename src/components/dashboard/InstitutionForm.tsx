
"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, FileEdit } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useFirestore } from "@/firebase";
import { collection } from "firebase/firestore";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";

export function InstitutionForm() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    establishedYear: "",
    totalStudents: "",
    totalFaculty: "",
    type: "University",
    placementPercent: "",
    nirfRank: ""
  });
  const db = useFirestore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!db) return;

    const instRef = collection(db, "institutions");
    addDocumentNonBlocking(instRef, {
      ...formData,
      id: crypto.randomUUID(),
      establishedYear: Number(formData.establishedYear),
      totalStudentsHigherEducation: Number(formData.totalStudents),
      totalFaculty: Number(formData.totalFaculty),
      latestPlacementPercentage: Number(formData.placementPercent),
      nirfRank: Number(formData.nirfRank),
      operationalStatus: "Active",
      accreditationStatus: "UGC Approved",
      stateId: "DL" // Default for prototype
    });

    toast({
      title: "✅ डेटा सबमिट हो गया",
      description: "नया संस्थान सफलतापूर्वक डेटाबेस में जोड़ दिया गया है।",
    });
    setOpen(false);
    setFormData({
      name: "",
      establishedYear: "",
      totalStudents: "",
      totalFaculty: "",
      type: "University",
      placementPercent: "",
      nirfRank: ""
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex flex-col items-center justify-center p-10 rounded-[3rem] border border-white/10 bg-[#161C21] hover:border-[#07F1D6]/50 hover:bg-[#07F1D6]/5 hover:translate-y-[-12px] transition-all duration-700 group shadow-2xl relative overflow-hidden">
          <div className="p-6 rounded-[2rem] bg-[#07F1D6]/10 mb-6 group-hover:bg-[#07F1D6]/20 transition-all group-hover:rotate-12">
            <Plus className="h-10 w-10 text-[#07F1D6] group-hover:scale-125 transition-transform" />
          </div>
          <span className="text-[11px] font-black text-[#FFFFFF]/60 uppercase tracking-[0.3em] group-hover:text-[#07F1D6] transition-colors text-center">नया संस्थान</span>
          <div className="absolute inset-0 bg-gradient-to-tr from-[#07F1D6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      </DialogTrigger>
      <DialogContent className="bg-[#14181B] border-[#07F1D6]/20 text-white max-w-2xl rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] backdrop-blur-3xl">
        <DialogHeader className="p-8">
          <DialogTitle className="text-3xl font-black font-headline text-[#07F1D6] flex items-center gap-4 glow-text uppercase tracking-tighter">
            <FileEdit className="h-8 w-8" />
            डेटा प्रविष्टि पोर्टल
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8 p-10">
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60 ml-2">संस्थान का नाम</Label>
            <Input 
              className="bg-black/40 border-white/10 h-14 rounded-2xl focus:border-[#07F1D6] placeholder:text-white/10" 
              placeholder="उदा. IIT मद्रास" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required 
            />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60 ml-2">स्थापना वर्ष</Label>
            <Input 
              type="number" 
              className="bg-black/40 border-white/10 h-14 rounded-2xl placeholder:text-white/10" 
              placeholder="उदा. 1959" 
              value={formData.establishedYear}
              onChange={(e) => setFormData({...formData, establishedYear: e.target.value})}
            />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60 ml-2">कुल छात्र संख्या</Label>
            <Input 
              type="number" 
              className="bg-black/40 border-white/10 h-14 rounded-2xl placeholder:text-white/10" 
              placeholder="उदा. 10234" 
              value={formData.totalStudents}
              onChange={(e) => setFormData({...formData, totalStudents: e.target.value})}
            />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60 ml-2">संकाय संख्या</Label>
            <Input 
              type="number" 
              className="bg-black/40 border-white/10 h-14 rounded-2xl placeholder:text-white/10" 
              placeholder="उदा. 567" 
              value={formData.totalFaculty}
              onChange={(e) => setFormData({...formData, totalFaculty: e.target.value})}
            />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60 ml-2">प्लेसमेंट प्रतिशत</Label>
            <Input 
              type="number" 
              className="bg-black/40 border-white/10 h-14 rounded-2xl placeholder:text-white/10" 
              placeholder="उदा. 95" 
              value={formData.placementPercent}
              onChange={(e) => setFormData({...formData, placementPercent: e.target.value})}
            />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60 ml-2">NIRF रैंक</Label>
            <Input 
              type="number" 
              className="bg-black/40 border-white/10 h-14 rounded-2xl placeholder:text-white/10" 
              placeholder="उदा. 1" 
              value={formData.nirfRank}
              onChange={(e) => setFormData({...formData, nirfRank: e.target.value})}
            />
          </div>
          <div className="md:col-span-2 mt-8">
            <Button type="submit" className="w-full bg-[#07F1D6] text-black font-black h-16 rounded-2xl hover:scale-[1.02] transition-all shadow-[0_20px_40px_rgba(7,241,214,0.3)] uppercase tracking-widest text-xs">
              डेटाबेस में सहेजें
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
