
"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, FileEdit } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useFirestore } from "@/firebase";
import { collection, doc } from "firebase/firestore";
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
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex flex-col items-center justify-center p-6 rounded-[1.5rem] border border-white/5 bg-[#161C21] hover:border-[#07F1D6]/40 hover:bg-[#07F1D6]/5 hover:translate-y-[-4px] transition-all duration-300 group shadow-lg">
          <div className="p-3 rounded-xl bg-[#07F1D6]/10 mb-3 group-hover:bg-[#07F1D6]/20 transition-colors">
            <Plus className="h-7 w-7 text-[#07F1D6] group-hover:scale-110 transition-transform" />
          </div>
          <span className="text-[10px] font-black text-[#FFFFFF]/60 uppercase tracking-[0.15em] group-hover:text-[#07F1D6] transition-colors">नया संस्थान</span>
        </button>
      </DialogTrigger>
      <DialogContent className="bg-[#14181B] border-[#07F1D6]/20 text-white max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold font-headline text-[#07F1D6] flex items-center gap-2">
            <FileEdit className="h-6 w-6" />
            शिक्षा संस्थान डेटा फॉर्म
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
          <div className="space-y-2">
            <Label>संस्थान का नाम</Label>
            <Input 
              className="bg-black/40 border-white/10 focus:border-[#07F1D6]" 
              placeholder="उदा. IIT मद्रास" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required 
            />
          </div>
          <div className="space-y-2">
            <Label>स्थापना वर्ष</Label>
            <Input 
              type="number" 
              className="bg-black/40 border-white/10" 
              placeholder="उदा. 1959" 
              value={formData.establishedYear}
              onChange={(e) => setFormData({...formData, establishedYear: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <Label>कुल छात्र संख्या</Label>
            <Input 
              type="number" 
              className="bg-black/40 border-white/10" 
              placeholder="उदा. 10234" 
              value={formData.totalStudents}
              onChange={(e) => setFormData({...formData, totalStudents: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <Label>संकाय संख्या</Label>
            <Input 
              type="number" 
              className="bg-black/40 border-white/10" 
              placeholder="उदा. 567" 
              value={formData.totalFaculty}
              onChange={(e) => setFormData({...formData, totalFaculty: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <Label>प्लेसमेंट प्रतिशत</Label>
            <Input 
              type="number" 
              className="bg-black/40 border-white/10" 
              placeholder="उदा. 95" 
              value={formData.placementPercent}
              onChange={(e) => setFormData({...formData, placementPercent: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <Label>NIRF रैंक</Label>
            <Input 
              type="number" 
              className="bg-black/40 border-white/10" 
              placeholder="उदा. 1" 
              value={formData.nirfRank}
              onChange={(e) => setFormData({...formData, nirfRank: e.target.value})}
            />
          </div>
          <div className="md:col-span-2 mt-4">
            <Button type="submit" className="w-full bg-[#07F1D6] text-black font-bold h-12 hover:bg-[#07F1D6]/80 transition-all">
              सबमिट करें
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
