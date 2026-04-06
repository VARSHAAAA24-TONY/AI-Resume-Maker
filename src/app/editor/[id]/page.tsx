"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { 
  ChevronLeft, 
  Download, 
  Save, 
  Sparkles, 
  Plus, 
  Trash2, 
  Eye, 
  Edit3,
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderKanban,
  Languages,
  Heart,
  Palette,
  MapPin,
  ExternalLink,
  Award,
  Globe,
  Mail,
  PlusCircle,
  MinusCircle,
  Type
} from "lucide-react";

type ResumeData = {
  templateId: string;
  fontSize: number;
  fontPairing: "serif" | "sans" | "elegant" | "modern" | "mono";
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    title: string;
    summary: string;
  };
  experience: { id: string; company: string; position: string; duration: string; description: string }[];
  education: { id: string; school: string; degree: string; year: string; percentage: string }[];
  skills: { id: string; name: string }[];
  projects: { id: string; name: string; description: string; link: string; duration: string }[];
  languages: { id: string; name: string; level: string }[];
  interests: { id: string; name: string }[];
};

const initialData: ResumeData = {
  templateId: "classic",
  fontSize: 1.0,
  fontPairing: "serif",
  personalInfo: {
    fullName: "Rakesh N",
    email: "rakesh@studio.com",
    phone: "+91 98765 43210",
    address: "Bangalore, KA, India",
    title: "Senior Visual Designer",
    summary: "Dedicated to the architecture of visual communication. Specializing in tactile identity and high-end digital experiences.",
  },
  experience: [
    { id: "1", company: "The Design House", position: "Lead Designer", duration: "2022 - Present", description: "Spearheaded the visual transition of the studio to a more grounded and material-first aesthetic." },
  ],
  education: [
    { id: "1", school: "National Institute of Design", degree: "B.Des in Communication Design", year: "2018 - 2022", percentage: "8.9 CGPA" },
  ],
  skills: [
    { id: "1", name: "Art Direction" },
    { id: "2", name: "Typesetting" },
    { id: "3", name: "Ceramic Product Design" },
  ],
  projects: [
    { id: "1", name: "Earthenware UI Kit", description: "A comprehensive design system based on ceramic textures.", link: "github.com/rakesh/earthenware", duration: "2023" },
  ],
  languages: [
    { id: "1", name: "English", level: "Native" },
    { id: "2", name: "Hindi", level: "Fluent" },
  ],
  interests: [
    { id: "1", name: "Macro Photography" },
    { id: "2", name: "Pottery" },
  ],
};

export default function ResumeEditor({ params }: { params: { id: string } }) {
  const [data, setData] = useState<ResumeData>(initialData);
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");
  const [activeSection, setActiveSection] = useState<"personal" | "experience" | "education" | "skills" | "projects" | "languages" | "interests" | "templates">("personal");
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  
  const resumeRef = useRef<HTMLDivElement>(null);

  const handleExportPDF = async () => {
    if (!resumeRef.current) return;
    setIsGeneratingPDF(true);
    
    try {
      const canvas = await html2canvas(resumeRef.current, {
        scale: 3, // High quality
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });
      
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });
      
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${data.personalInfo.fullName.replace(/\s+/g, "_")}_Resume.pdf`);
    } catch (error) {
      console.error("PDF Generation failed:", error);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleAISuggest = async (type: "summary" | "experience", id?: string) => {
    setIsRefining(true);
    // Simulate AI Processing Delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    if (type === "summary") {
      updatePersonalInfo("summary", "Senior Visual Designer with over 5 years of experience in the architecture of visual communication. I specialize in tactile identity and high-end digital experiences, grounded in the principles of minimalist stationery and premium materiality.");
    } else if (type === "experience" && id) {
       updateExperience(id, "description", "Spearheaded the visual transition of the studio to a more grounded and material-first aesthetic. Improved client retention by 35% through the implementation of tactile design systems and sophisticated print-ready collateral.");
    }
    
    setIsRefining(false);
  };

  const updatePersonalInfo = (field: string, value: string) => {
    setData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const addExperience = () => {
    setData((prev) => ({
      ...prev,
      experience: [...prev.experience, { id: Math.random().toString(), company: "", position: "", duration: "", description: "" }],
    }));
  };

  const updateExperience = (id: string, field: string, value: string) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)),
    }));
  };

  const removeExperience = (id: string) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.filter((exp) => exp.id !== id),
    }));
  };

  const updateEducation = (id: string, field: string, value: string) => {
    setData((prev) => ({
      ...prev,
      education: prev.education.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)),
    }));
  };

  const addProject = () => {
    setData((prev) => ({
      ...prev,
      projects: [...prev.projects, { id: Math.random().toString(), name: "", description: "", link: "", duration: "" }],
    }));
  };

  const updateProject = (id: string, field: string, value: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    }));
  };

  const removeProject = (id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const addLanguage = () => {
    setData((prev) => ({
      ...prev,
      languages: [...prev.languages, { id: Math.random().toString(), name: "", level: "" }],
    }));
  };

  const updateLanguage = (id: string, field: string, value: string) => {
    setData((prev) => ({
      ...prev,
      languages: prev.languages.map((l) => (l.id === id ? { ...l, [field]: value } : l)),
    }));
  };

  const removeLanguage = (id: string) => {
    setData((prev) => ({
      ...prev,
      languages: prev.languages.filter((l) => l.id !== id),
    }));
  };

  const addInterest = () => {
    setData((prev) => ({
      ...prev,
      interests: [...prev.interests, { id: Math.random().toString(), name: "" }],
    }));
  };

  const updateInterest = (id: string, value: string) => {
    setData((prev) => ({
      ...prev,
      interests: prev.interests.map((i) => (i.id === id ? { ...i, name: value } : i)),
    }));
  };

  const removeInterest = (id: string) => {
    setData((prev) => ({
      ...prev,
      interests: prev.interests.filter((i) => i.id !== id),
    }));
  };

  const switchTemplate = (id: string) => {
    setData((prev) => ({ ...prev, templateId: id }));
  };

  const updateFontSize = (delta: number) => {
    setData((prev) => ({ ...prev, fontSize: Math.max(0.5, Math.min(1.5, prev.fontSize + delta)) }));
  };

  const switchFont = (pairing: ResumeData["fontPairing"]) => {
    setData((prev) => ({ ...prev, fontPairing: pairing }));
  };

  const addSkill = () => {
    setData((prev) => ({
      ...prev,
      skills: [...prev.skills, { id: Math.random().toString(), name: "" }],
    }));
  };

  const updateSkill = (id: string, value: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, name: value } : s)),
    }));
  };

  const removeSkill = (id: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  };

  return (
    <div className="h-screen bg-[#F4F1DE] flex flex-col font-sans overflow-hidden">
      {/* Editor Header */}
      <header className="px-6 py-4 bg-white border-b border-[#3D405B]/10 flex items-center justify-between z-50">
        <div className="flex items-center space-x-6">
          <Link href="/dashboard" className="p-2 hover:bg-[#F4F1DE] rounded-full transition-colors text-[#3D405B]/60 group">
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </Link>
          <div className="space-y-0.5">
            <h1 className="text-lg font-serif text-[#3D405B]">{data.personalInfo.fullName || "Untitled Resume"}</h1>
            <p className="text-[9px] uppercase tracking-widest text-[#E07A5F] font-bold">Draft &bull; Last saved just now</p>
          </div>
        </div>

        <div className="flex items-center p-1 bg-[#F4F1DE]/80 rounded-full border border-[#3D405B]/5">
          <button 
            onClick={() => setActiveTab("edit")}
            className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold flex items-center space-x-2 transition-all ${
              activeTab === "edit" ? "bg-white text-[#3D405B] shadow-sm" : "text-[#3D405B]/40 hover:text-[#3D405B]/60"
            }`}
          >
            <Edit3 className="w-3 h-3" />
            <span>Edit</span>
          </button>
          <button 
             onClick={() => setActiveTab("preview")}
            className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold flex items-center space-x-2 transition-all ${
              activeTab === "preview" ? "bg-white text-[#3D405B] shadow-sm" : "text-[#3D405B]/40 hover:text-[#3D405B]/60"
            }`}
          >
            <Eye className="w-3 h-3" />
            <span>Preview</span>
          </button>
        </div>

        <div className="flex items-center space-x-3">
          <button className="p-3 bg-white border border-[#3D405B]/10 rounded-full text-[#3D405B] hover:bg-[#F4F1DE]/50 transition-colors">
            <Save className="w-4 h-4" />
          </button>
          <button 
            onClick={handleExportPDF}
            disabled={isGeneratingPDF}
            className="pill-button bg-[#E07A5F] text-white flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold shadow-[0_10px_20px_rgba(224,122,95,0.2)] disabled:opacity-50 disabled:cursor-not-allowed min-w-[140px] justify-center"
          >
            {isGeneratingPDF ? (
              <span className="flex items-center space-x-2">
                <span className="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                <span>Crafting...</span>
              </span>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </>
            )}
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: Editor Panels */}
        <aside className={`md:flex-shrink-0 md:w-[480px] bg-white border-r border-[#3D405B]/10 flex-col transition-all duration-500 ${
          activeTab === "preview" ? "hidden md:-ml-[480px]" : "flex"
        }`}>
          {/* Section Selector */}
          <div className="flex border-b border-[#3D405B]/5">
            {[
              { id: "personal", icon: User },
              { id: "experience", icon: Briefcase },
              { id: "education", icon: GraduationCap },
              { id: "skills", icon: Wrench },
              { id: "projects", icon: FolderKanban },
              { id: "languages", icon: Languages },
              { id: "interests", icon: Heart },
              { id: "templates", icon: Palette },
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id as any)}
                className={`flex-1 py-4 flex flex-col items-center justify-center space-y-1 transition-all border-b-2 ${
                  activeSection === section.id 
                    ? "border-[#E07A5F] bg-[#E07A5F]/5 text-[#E07A5F]" 
                    : "border-transparent text-[#3D405B]/40 hover:text-[#3D405B]/60 hover:bg-[#F4F1DE]/30"
                }`}
              >
                <section.icon className="w-4 h-4" />
                <span className="text-[7px] uppercase tracking-[0.1em] font-bold text-center leading-tight">{section.id}</span>
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-10 scrollbar-thin scrollbar-thumb-[#3D405B]/5">
            {activeSection === "personal" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-2">
                  <h3 className="text-xl font-serif text-[#3D405B]">Personal Details</h3>
                  <p className="text-xs text-[#3D405B]/40 italic">Tell us who you are.</p>
                </div>
                <div className="grid gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-[#3D405B]/60 font-bold">Full Name</label>
                    <input 
                      type="text" 
                      value={data.personalInfo.fullName}
                      onChange={(e) => updatePersonalInfo("fullName", e.target.value)}
                      className="w-full bg-[#F4F1DE]/30 p-3 rounded-lg border-b border-transparent focus:border-[#E07A5F] focus:bg-white transition-all outline-none" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-[#3D405B]/60 font-bold">Email</label>
                      <input type="text" value={data.personalInfo.email} onChange={(e) => updatePersonalInfo("email", e.target.value)} className="w-full bg-[#F4F1DE]/30 p-3 rounded-lg outline-none focus:bg-white transition-all" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-[#3D405B]/60 font-bold">Phone</label>
                      <input type="text" value={data.personalInfo.phone} onChange={(e) => updatePersonalInfo("phone", e.target.value)} className="w-full bg-[#F4F1DE]/30 p-3 rounded-lg outline-none focus:bg-white transition-all" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-[#3D405B]/60 font-bold">Professional Title</label>
                    <input type="text" value={data.personalInfo.title} onChange={(e) => updatePersonalInfo("title", e.target.value)} className="w-full bg-[#F4F1DE]/30 p-3 rounded-lg outline-none focus:bg-white transition-all" />
                  </div>
                  <div className="space-y-1 relative">
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-[10px] uppercase tracking-widest text-[#3D405B]/60 font-bold">Professional Summary</label>
                      <button 
                        onClick={() => handleAISuggest("summary")}
                        className="flex items-center space-x-1 text-[9px] uppercase tracking-widest text-[#E07A5F] bg-[#E07A5F]/10 px-2 py-1 rounded-full font-bold hover:bg-[#E07A5F]/20 transition-all disabled:opacity-50"
                        disabled={isRefining}
                      >
                        {isRefining ? <span className="w-2 h-2 border border-current border-t-transparent rounded-full animate-spin" /> : <Sparkles className="w-2 h-2" />}
                        <span>{isRefining ? "Refining..." : "AI Suggest"}</span>
                      </button>
                    </div>
                    <textarea 
                      value={data.personalInfo.summary}
                      onChange={(e) => updatePersonalInfo("summary", e.target.value)}
                      rows={4}
                      className="w-full bg-[#F4F1DE]/30 p-3 rounded-lg border-b border-transparent focus:border-[#E07A5F] focus:bg-white transition-all outline-none resize-none text-sm leading-relaxed" 
                    />
                  </div>
                </div>
              </div>
            )}

            {activeSection === "experience" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex justify-between items-end">
                   <div className="space-y-2">
                    <h3 className="text-xl font-serif text-[#3D405B]">Work Experience</h3>
                    <p className="text-xs text-[#3D405B]/40 italic">Outline your professional journey.</p>
                  </div>
                  <button 
                    onClick={addExperience}
                    className="p-2 rounded-full bg-[#E07A5F]/10 text-[#E07A5F] hover:bg-[#E07A5F] hover:text-white transition-all"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="space-y-10">
                  {data.experience.map((exp, idx) => (
                    <div key={exp.id} className="p-6 bg-[#F4F1DE]/20 border border-[#3D405B]/5 rounded-2xl relative group">
                      <button 
                        onClick={() => removeExperience(exp.id)}
                        className="absolute -top-3 -right-3 p-2 bg-white text-[#3D405B]/20 hover:text-red-400 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                      <div className="grid gap-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase tracking-widest text-[#3D405B]/40 font-bold">Company</label>
                            <input type="text" value={exp.company} onChange={(e) => updateExperience(exp.id, "company", e.target.value)} placeholder="Company Ltd." className="w-full bg-transparent border-b border-[#3D405B]/10 p-1 outline-none text-sm focus:border-[#E07A5F] transition-all" />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase tracking-widest text-[#3D405B]/40 font-bold">Position</label>
                            <input type="text" value={exp.position} onChange={(e) => updateExperience(exp.id, "position", e.target.value)} placeholder="Role Name" className="w-full bg-transparent border-b border-[#3D405B]/10 p-1 outline-none text-sm focus:border-[#E07A5F] transition-all" />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] uppercase tracking-widest text-[#3D405B]/40 font-bold">Duration</label>
                          <input type="text" value={exp.duration} onChange={(e) => updateExperience(exp.id, "duration", e.target.value)} placeholder="2020 - 2023" className="w-full bg-transparent border-b border-[#3D405B]/10 p-1 outline-none text-sm focus:border-[#E07A5F] transition-all" />
                        </div>
                        <div className="space-y-1 pt-2">
                           <div className="flex justify-between items-center mb-1">
                             <label className="text-[9px] uppercase tracking-widest text-[#3D405B]/40 font-bold">Description</label>
                             <button 
                                onClick={() => handleAISuggest("experience", exp.id)}
                                disabled={isRefining}
                                className="flex items-center space-x-1 text-[8px] uppercase tracking-widest text-[#E07A5F] font-bold disabled:opacity-50"
                              >
                                {isRefining ? <span className="w-2 h-2 border border-current border-t-transparent rounded-full animate-spin" /> : <Sparkles className="w-2 h-2" />}
                                <span>{isRefining ? "Refining..." : "Optimize Wording"}</span>
                             </button>
                           </div>
                           <textarea value={exp.description} onChange={(e) => updateExperience(exp.id, "description", e.target.value)} rows={3} className="w-full bg-transparent text-sm leading-relaxed outline-none resize-none" placeholder="Describe your achievements..." />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "education" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex justify-between items-end">
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif text-[#3D405B]">Education</h3>
                    <p className="text-xs text-[#3D405B]/40 italic">Academic achievements.</p>
                  </div>
                  <button 
                    onClick={() => setData(prev => ({ ...prev, education: [...prev.education, { id: Math.random().toString(), school: "", degree: "", year: "", percentage: "" }] }))}
                    className="p-2 rounded-full bg-[#E07A5F]/10 text-[#E07A5F] hover:bg-[#E07A5F] hover:text-white transition-all"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-10">
                  {data.education.map((edu) => (
                    <div key={edu.id} className="p-6 bg-[#F4F1DE]/20 border border-[#3D405B]/5 rounded-2xl relative group">
                      <button 
                        onClick={() => setData(prev => ({ ...prev, education: prev.education.filter(e => e.id !== edu.id) }))}
                        className="absolute -top-3 -right-3 p-2 bg-white text-[#3D405B]/20 hover:text-red-400 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                      <div className="grid gap-4">
                        <div className="space-y-1">
                          <label className="text-[9px] uppercase tracking-widest text-[#3D405B]/40 font-bold">School / College</label>
                          <input type="text" value={edu.school} onChange={(e) => updateEducation(edu.id, "school", e.target.value)} placeholder="University Name" className="w-full bg-transparent border-b border-[#3D405B]/10 p-1 outline-none text-sm focus:border-[#E07A5F] transition-all" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase tracking-widest text-[#3D405B]/40 font-bold">Degree</label>
                            <input type="text" value={edu.degree} onChange={(e) => updateEducation(edu.id, "degree", e.target.value)} placeholder="B.Com, B.Tech..." className="w-full bg-transparent border-b border-[#3D405B]/10 p-1 outline-none text-sm focus:border-[#E07A5F] transition-all" />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase tracking-widest text-[#3D405B]/40 font-bold">Percentage / CGPA</label>
                            <input type="text" value={edu.percentage} onChange={(e) => updateEducation(edu.id, "percentage", e.target.value)} placeholder="90% or 9.0" className="w-full bg-transparent border-b border-[#3D405B]/10 p-1 outline-none text-sm focus:border-[#E07A5F] transition-all" />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] uppercase tracking-widest text-[#3D405B]/40 font-bold">Year</label>
                          <input type="text" value={edu.year} onChange={(e) => updateEducation(edu.id, "year", e.target.value)} placeholder="2018 - 2022" className="w-full bg-transparent border-b border-[#3D405B]/10 p-1 outline-none text-sm focus:border-[#E07A5F] transition-all" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {activeSection === "skills" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex justify-between items-end">
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif text-[#3D405B]">Expertise</h3>
                    <p className="text-xs text-[#3D405B]/40 italic">Your professional toolkit.</p>
                  </div>
                  <button onClick={addSkill} className="p-2 rounded-full bg-[#E07A5F]/10 text-[#E07A5F] hover:bg-[#E07A5F] hover:text-white transition-all">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  {data.skills.map((skill) => (
                    <div key={skill.id} className="flex items-center space-x-3 group animate-in fade-in slide-in-from-left-2 duration-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#E07A5F]/40" />
                      <input 
                        type="text" 
                        value={skill.name} 
                        onChange={(e) => updateSkill(skill.id, e.target.value)} 
                        placeholder="Skill name..." 
                        className="flex-1 bg-transparent border-b border-[#3D405B]/10 p-1 outline-none text-sm focus:border-[#E07A5F] transition-all" 
                      />
                      <button onClick={() => removeSkill(skill.id)} className="p-2 text-[#3D405B]/10 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "projects" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex justify-between items-end">
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif text-[#3D405B]">Key Projects</h3>
                    <p className="text-xs text-[#3D405B]/40 italic">Showcase your best work.</p>
                  </div>
                  <button onClick={addProject} className="p-2 rounded-full bg-[#E07A5F]/10 text-[#E07A5F] hover:bg-[#E07A5F] hover:text-white transition-all">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-8">
                  {data.projects.map((proj) => (
                    <div key={proj.id} className="p-6 bg-[#F4F1DE]/20 border border-[#3D405B]/5 rounded-2xl relative group">
                      <button onClick={() => removeProject(proj.id)} className="absolute -top-3 -right-3 p-2 bg-white text-[#3D405B]/20 hover:text-red-400 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 className="w-3 h-3" />
                      </button>
                      <div className="grid gap-4">
                        <div className="space-y-1">
                          <label className="text-[9px] uppercase tracking-widest text-[#3D405B]/40 font-bold">Project Name</label>
                          <input type="text" value={proj.name} onChange={(e) => updateProject(proj.id, "name", e.target.value)} placeholder="Project Alpha" className="w-full bg-transparent border-b border-[#3D405B]/10 p-1 outline-none text-sm focus:border-[#E07A5F] transition-all" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase tracking-widest text-[#3D405B]/40 font-bold">Link (Optional)</label>
                            <input type="text" value={proj.link} onChange={(e) => updateProject(proj.id, "link", e.target.value)} placeholder="github.com/..." className="w-full bg-transparent border-b border-[#3D405B]/10 p-1 outline-none text-sm focus:border-[#E07A5F] transition-all" />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase tracking-widest text-[#3D405B]/40 font-bold">Duration</label>
                            <input type="text" value={proj.duration} onChange={(e) => updateProject(proj.id, "duration", e.target.value)} placeholder="Jan 2023 - Mar 2023" className="w-full bg-transparent border-b border-[#3D405B]/10 p-1 outline-none text-sm focus:border-[#E07A5F] transition-all" />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] uppercase tracking-widest text-[#3D405B]/40 font-bold">Description</label>
                          <textarea value={proj.description} onChange={(e) => updateProject(proj.id, "description", e.target.value)} rows={2} className="w-full bg-transparent text-sm leading-relaxed outline-none resize-none px-1" placeholder="Briefly explain your impact..." />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "languages" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex justify-between items-end">
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif text-[#3D405B]">Languages</h3>
                    <p className="text-xs text-[#3D405B]/40 italic">Global communication.</p>
                  </div>
                  <button onClick={addLanguage} className="p-2 rounded-full bg-[#E07A5F]/10 text-[#E07A5F] hover:bg-[#E07A5F] hover:text-white transition-all">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid gap-4">
                  {data.languages.map((lang) => (
                    <div key={lang.id} className="flex items-center space-x-3 group">
                      <input type="text" value={lang.name} onChange={(e) => updateLanguage(lang.id, "name", e.target.value)} placeholder="English" className="flex-1 bg-[#F4F1DE]/30 p-2 rounded-lg outline-none text-sm focus:bg-white transition-all" />
                      <input type="text" value={lang.level} onChange={(e) => updateLanguage(lang.id, "level", e.target.value)} placeholder="Native / Fluent" className="w-32 bg-[#F4F1DE]/30 p-2 rounded-lg outline-none text-[10px] uppercase tracking-widest font-bold focus:bg-white transition-all text-[#E07A5F]" />
                      <button onClick={() => removeLanguage(lang.id)} className="p-2 text-[#3D405B]/10 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "interests" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex justify-between items-end">
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif text-[#3D405B]">Interests</h3>
                    <p className="text-xs text-[#3D405B]/40 italic">Personal passions.</p>
                  </div>
                  <button onClick={addInterest} className="p-2 rounded-full bg-[#E07A5F]/10 text-[#E07A5F] hover:bg-[#E07A5F] hover:text-white transition-all">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {data.interests.map((interest) => (
                    <div key={interest.id} className="flex items-center bg-[#F4F1DE]/50 border border-[#3D405B]/5 rounded-full px-4 py-1.5 space-x-2 group">
                      <input type="text" value={interest.name} onChange={(e) => updateInterest(interest.id, e.target.value)} placeholder="Interest" className="bg-transparent outline-none text-xs text-[#3D405B]/80 w-24" />
                      <button onClick={() => removeInterest(interest.id)} className="text-[#3D405B]/20 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "templates" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-2">
                  <h3 className="text-xl font-serif text-[#3D405B]">Stationery Collection</h3>
                  <p className="text-xs text-[#3D405B]/40 italic">Select your professional architecture.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: "classic", name: "Classic Studio", desc: "Balanced and timeless" },
                    { id: "modern", name: "Modern Architect", desc: "Sleek sidebar layout" },
                    { id: "executive", name: "Executive Elegant", desc: "Dense and professional" },
                    { id: "tech", name: "Tech Monospace", desc: "Developer-focused style" },
                    { id: "creative", name: "Creative Terracotta", desc: "Artistic and bold" },
                    { id: "academic", name: "Academic CV", desc: "Detailed and structured" },
                    { id: "minimal", name: "Minimalist Letterhead", desc: "Ultra-clean and quiet" },
                    { id: "onyx", name: "Onyx Dark", desc: "Sophisticated dark mode" },
                  ].map((tpl) => (
                    <button
                      key={tpl.id}
                      onClick={() => switchTemplate(tpl.id)}
                      className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                        data.templateId === tpl.id 
                          ? "border-[#E07A5F] bg-[#E07A5F]/5" 
                          : "border-[#3D405B]/10 bg-white hover:border-[#E07A5F]/30 hover:bg-[#F4F1DE]/30"
                      }`}
                    >
                      <div className={`w-full h-2 rounded-full mb-3 ${data.templateId === tpl.id ? "bg-[#E07A5F]" : "bg-[#3D405B]/10"}`} />
                      <h4 className={`text-xs font-serif font-bold ${data.templateId === tpl.id ? "text-[#E07A5F]" : "text-[#3D405B]"}`}>{tpl.name}</h4>
                      <p className="text-[9px] text-[#3D405B]/40 font-sans mt-1">{tpl.desc}</p>
                      {data.templateId === tpl.id && (
                        <div className="absolute top-2 right-2">
                           <div className="w-1.5 h-1.5 rounded-full bg-[#E07A5F]" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="space-y-4 pt-4 border-t border-[#3D405B]/10">
                   <div className="flex items-center justify-between px-2">
                      <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#3D405B]/40">Typography Scaling</h4>
                      <span className="text-[10px] font-serif font-bold text-[#E07A5F]">{Math.round(data.fontSize * 100)}%</span>
                   </div>
                   <div className="flex items-center space-x-2 bg-[#F4F1DE]/30 p-2 rounded-2xl">
                      <button 
                        onClick={() => updateFontSize(-0.05)} 
                        className="flex-1 flex items-center justify-center space-x-2 py-3 bg-white border border-[#3D405B]/5 rounded-xl text-[#3D405B] hover:text-[#E07A5F] hover:border-[#E07A5F]/20 transition-all shadow-sm active:scale-95"
                      >
                        <MinusCircle className="w-4 h-4" />
                        <span className="text-[9px] font-bold uppercase tracking-widest">Smaller</span>
                      </button>
                      <button 
                        onClick={() => updateFontSize(0.05)} 
                        className="flex-1 flex items-center justify-center space-x-2 py-3 bg-white border border-[#3D405B]/5 rounded-xl text-[#3D405B] hover:text-[#E07A5F] hover:border-[#E07A5F]/20 transition-all shadow-sm active:scale-105"
                      >
                        <PlusCircle className="w-4 h-4" />
                        <span className="text-[9px] font-bold uppercase tracking-widest">Bigger</span>
                      </button>
                   </div>
                   <p className="text-[8px] text-[#3D405B]/30 italic text-center">Reflow your professional architecture with ease.</p>
                </div>

                <div className="space-y-4 pt-8 border-t border-[#3D405B]/10">
                   <div className="flex items-center justify-between px-2">
                      <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#3D405B]/40">Typography Collection</h4>
                   </div>
                   <div className="grid grid-cols-1 gap-2">
                      {[
                        { id: "serif", name: "Earthen Serif", desc: "Playfair Display + Inter" },
                        { id: "sans", name: "Studio Sans", desc: "Outfit + Inter" },
                        { id: "elegant", name: "Classic Academy", desc: "Lora + Inter" },
                        { id: "modern", name: "Modern Architect", desc: "Montserrat + Inter" },
                        { id: "mono", name: "System Mono", desc: "JetBrains Mono + Inter" },
                      ].map((fp) => (
                        <button
                          key={fp.id}
                          onClick={() => switchFont(fp.id as any)}
                          className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                            data.fontPairing === fp.id 
                              ? "border-[#E07A5F] bg-[#E07A5F]/5" 
                              : "border-[#3D405B]/10 bg-white hover:border-[#E07A5F]/30 hover:bg-[#F4F1DE]/30"
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                             <div className="p-2 bg-[#F4F1DE] rounded-lg"><Type className="w-4 h-4 text-[#3D405B]" /></div>
                             <div>
                                <h4 className={`text-[11px] font-bold ${data.fontPairing === fp.id ? "text-[#E07A5F]" : "text-[#3D405B]"}`}>{fp.name}</h4>
                                <p className="text-[9px] text-[#3D405B]/40 font-sans">{fp.desc}</p>
                             </div>
                          </div>
                          {data.fontPairing === fp.id && <div className="w-1.5 h-1.5 rounded-full bg-[#E07A5F]" />}
                        </button>
                      ))}
                   </div>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Right Side: Virtual Preview Table */}
        <main className="flex-1 bg-[#F4F1DE] overflow-auto p-12 lg:p-24 flex items-center justify-center relative">
          {/* Studio Props Overlay */}
          <div className="absolute top-12 left-12 w-32 h-32 rounded-full border-4 border-[#3D405B]/5 opacity-20 pointer-events-none" />
          <div className="absolute bottom-12 right-12 w-48 h-48 bg-[#E07A5F]/5 rounded-full blur-3xl pointer-events-none" />

          <div 
            ref={resumeRef}
            style={{ 
              fontSize: `${data.fontSize}rem`,
              fontFamily: data.fontPairing === "serif" ? "var(--font-playfair), serif" : 
                          data.fontPairing === "sans" ? "var(--font-outfit), sans-serif" :
                          data.fontPairing === "elegant" ? "var(--font-lora), serif" :
                          data.fontPairing === "modern" ? "var(--font-montserrat), sans-serif" :
                          "var(--font-mono), monospace"
            }}
            className={`w-full max-w-[800px] aspect-[1/1.4142] shadow-[0_45px_100px_-20px_rgba(0,0,0,0.15)] ring-1 ring-black/5 relative overflow-hidden animate-in zoom-in-95 duration-700 ${
              data.templateId === "onyx" ? "bg-[#3D405B] text-[#F4F1DE]" : "bg-white text-[#3D405B]"
            }`}
          >
             {/* Dynamic Template Rendering */}
             {(() => {
               const { personalInfo, experience, education, skills, projects, languages, interests, templateId } = data;
               
               const SectionHeader = ({ title, light = false }: { title: string; light?: boolean }) => (
                 <h5 className={`text-[10px] uppercase tracking-[0.3em] font-bold border-b pb-2 mb-4 ${
                   light ? "text-[#F4F1DE]/40 border-[#F4F1DE]/10" : "text-[#3D405B]/30 border-[#3D405B]/10"
                 }`}>{title}</h5>
               );

               const renderClassic = () => (
                 <div className="relative h-full flex flex-col p-16 lg:p-20">
                    <div className="mb-12 space-y-4">
                      <div className="w-12 h-1 bg-[#E07A5F]" />
                      <h1 className="text-5xl font-serif tracking-tight">{personalInfo.fullName || "NAME"}</h1>
                      <p className="text-xs font-sans uppercase tracking-[0.4em] text-[#E07A5F] font-bold">{personalInfo.title || "TITLE"}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-12 flex-1 overflow-hidden">
                      <div className="col-span-1 space-y-10">
                         <section><SectionHeader title="Contact" /><div className="space-y-2 text-[10px] opacity-70 font-sans"><p>{personalInfo.email}</p><p>{personalInfo.phone}</p><p className="whitespace-pre-line">{personalInfo.address}</p></div></section>
                         {skills.length > 0 && <section><SectionHeader title="Expertise" /><div className="flex flex-wrap gap-2">{skills.map(s => <span key={s.id} className="text-[9px] border border-[#3D405B]/10 px-2 py-1 rounded-sm">{s.name}</span>)}</div></section>}
                         {languages.length > 0 && <section><SectionHeader title="Languages" />{languages.map(l => <p key={l.id} className="text-[9px] opacity-70">{l.name} &bull; {l.level}</p>)}</section>}
                      </div>
                      <div className="col-span-2 space-y-10">
                         <section><SectionHeader title="Profile" /><p className="text-[11px] leading-loose italic font-serif opacity-80">{personalInfo.summary || "No summary..."}</p></section>
                         {experience.length > 0 && <section><SectionHeader title="Experience" /><div className="space-y-6">{experience.map(exp => (<div key={exp.id} className="space-y-1"><div className="flex justify-between items-baseline"><h4 className="text-xs font-serif font-bold">{exp.position}</h4><span className="text-[8px] opacity-40 font-sans tracking-widest">{exp.duration}</span></div><p className="text-[9px] uppercase tracking-widest text-[#E07A5F] font-bold">{exp.company}</p><p className="text-[10px] opacity-70 leading-relaxed">{exp.description}</p></div>))}</div></section>}
                         {projects.length > 0 && <section><SectionHeader title="Projects" /><div className="space-y-4">{projects.map(p => (<div key={p.id} className="space-y-1"><div className="flex justify-between items-baseline"><h4 className="text-xs font-serif font-bold">{p.name}</h4><span className="text-[8px] opacity-40">{p.duration}</span></div><p className="text-[10px] opacity-70 leading-relaxed font-sans">{p.description}</p></div>))}</div></section>}
                         {education.length > 0 && <section><SectionHeader title="Education" />{education.map(edu => (<div key={edu.id} className="mb-2"><p className="text-xs font-serif font-bold">{edu.degree}</p><p className="text-[9px] opacity-60">{edu.school} &bull; {edu.year} &bull; {edu.percentage}</p></div>))}</section>}
                      </div>
                    </div>
                 </div>
               );

               const renderModern = () => (
                 <div className="h-full flex overflow-hidden">
                    <div className="w-[280px] bg-[#3D405B] text-[#F4F1DE] p-12 flex flex-col space-y-10">
                       <div className="w-16 h-16 bg-[#E07A5F] rounded-full flex items-center justify-center text-3xl font-serif">{personalInfo.fullName?.[0]}</div>
                       <section><SectionHeader title="Contact" light /><div className="space-y-3 text-[10px] opacity-70 font-sans"><div className="flex items-center space-x-2"><Mail className="w-3 h-3" /> <span>{personalInfo.email}</span></div><div className="flex items-center space-x-2"><Globe className="w-3 h-3" /> <span>{personalInfo.phone}</span></div><div className="flex items-start space-x-2"><MapPin className="w-3 h-3 mt-0.5" /> <span>{personalInfo.address}</span></div></div></section>
                       <section><SectionHeader title="Skills" light /><div className="flex flex-wrap gap-1.5">{skills.map(s => <span key={s.id} className="text-[8px] bg-white/10 px-2 py-1 rounded-sm">{s.name}</span>)}</div></section>
                       <section><SectionHeader title="Details" light />{languages.map(l => <p key={l.id} className="text-[9px] opacity-60 mb-1">{l.name} - {l.level}</p>)}</section>
                    </div>
                    <div className="flex-1 p-16 flex flex-col space-y-10 overflow-hidden">
                       <div className="space-y-2">
                          <h1 className="text-4xl font-serif tracking-tight">{personalInfo.fullName}</h1>
                          <p className="text-xs uppercase tracking-[0.4em] text-[#E07A5F] font-bold">{personalInfo.title}</p>
                       </div>
                       <section><SectionHeader title="About Me" /><p className="text-xs leading-relaxed opacity-80">{personalInfo.summary}</p></section>
                       <section className="flex-1"><SectionHeader title="Exp & Projects" /><div className="space-y-6">{experience.slice(0,2).map(exp => (<div key={exp.id}><h4 className="text-sm font-bold">{exp.position} @ {exp.company}</h4><p className="text-[10px] opacity-50 mb-1">{exp.duration}</p><p className="text-[10px] leading-relaxed opacity-70">{exp.description}</p></div>))}</div></section>
                    </div>
                 </div>
               );

               const renderMinimal = () => (
                 <div className="p-20 flex flex-col space-y-12 h-full">
                   <div className="flex justify-between items-center border-b border-[#3D405B]/10 pb-8">
                     <div><h1 className="text-4xl font-sans font-thin tracking-widest uppercase">{personalInfo.fullName}</h1><p className="text-[10px] uppercase tracking-[0.5em] text-[#E07A5F] mt-2">{personalInfo.title}</p></div>
                     <div className="text-[9px] text-right space-y-1 opacity-50 font-sans uppercase tracking-widest"><p>{personalInfo.email}</p><p>{personalInfo.phone}</p></div>
                   </div>
                   <div className="grid grid-cols-12 gap-12">
                     <div className="col-span-8 space-y-12">
                       <section className="space-y-4"><h2 className="text-[10px] uppercase font-bold tracking-widest border-l-2 border-[#E07A5F] pl-3">Profile</h2><p className="text-xs leading-loose opacity-70">{personalInfo.summary}</p></section>
                       <section className="space-y-8"><h2 className="text-[10px] uppercase font-bold tracking-widest border-l-2 border-[#E07A5F] pl-3">Experience</h2>{experience.map(exp => (<div key={exp.id} className="space-y-2"><div className="flex justify-between font-bold text-xs"><span>{exp.position}</span><span className="opacity-40">{exp.duration}</span></div><p className="text-[10px] opacity-80 italic">{exp.company}</p><p className="text-[11px] opacity-60 leading-relaxed font-serif">{exp.description}</p></div>))}</section>
                     </div>
                     <div className="col-span-4 space-y-12">
                        <section className="space-y-4"><h2 className="text-[10px] uppercase font-bold tracking-widest">Expertise</h2><div className="space-y-2">{skills.map(s => <p key={s.id} className="text-[10px] opacity-60 tracking-wide font-sans">{s.name}</p>)}</div></section>
                        <section className="space-y-4"><h2 className="text-[10px] uppercase font-bold tracking-widest">Education</h2>{education.map(e => <div key={e.id} className="text-[10px] opacity-60 font-sans"><p className="font-bold">{e.degree}</p><p>{e.school}</p></div>)}</section>
                     </div>
                   </div>
                 </div>
               );

               const renderExecutive = () => (
                 <div className="p-16 h-full flex flex-col font-serif">
                   <div className="text-center space-y-2 mb-10 pb-8 border-b-4 border-[#3D405B]">
                     <h1 className="text-5xl font-bold italic">{personalInfo.fullName}</h1>
                     <p className="text-sm uppercase tracking-widest text-[#E07A5F]">{personalInfo.title}</p>
                     <p className="text-[10px] font-sans opacity-60">{personalInfo.email} &bull; {personalInfo.phone} &bull; {personalInfo.address}</p>
                   </div>
                   <div className="flex-1 space-y-8 overflow-hidden">
                     <section className="space-y-2"><SectionHeader title="EXECUTIVE SUMMARY" /><p className="text-xs leading-loose italic opacity-90">{personalInfo.summary}</p></section>
                     <section className="space-y-6"><SectionHeader title="PROFESSIONAL EXPERIENCE" />{experience.map(exp => (<div key={exp.id}><div className="flex justify-between items-baseline font-bold text-sm"><span>{exp.position}, {exp.company}</span><span>{exp.duration}</span></div><p className="text-[11px] leading-relaxed mt-2 opacity-80">{exp.description}</p></div>))}</section>
                   </div>
                 </div>
               );

               const renderTech = () => (
                 <div className="p-16 h-full font-mono text-[11px] leading-relaxed">
                   <div className="mb-10 text-green-700"><p>// sudo get developer_data</p><h1 className="text-3xl font-bold uppercase mt-2 text-[#3D405B]">{personalInfo.fullName}</h1><p className="opacity-60">{personalInfo.title} // {personalInfo.email}</p></div>
                   <div className="grid grid-cols-3 gap-10">
                     <div className="col-span-1 space-y-8">
                        <section><p className="font-bold text-[#E07A5F] mb-2">[SKILLS]</p><div className="flex flex-wrap gap-2">{skills.map(s => <span key={s.id}>#{s.name.replace(/\s+/g, '')}</span>)}</div></section>
                        <section><p className="font-bold text-[#E07A5F] mb-2">[LANGS]</p>{languages.map(l => <p key={l.id}>$ {l.name}: {l.level}</p>)}</section>
                     </div>
                     <div className="col-span-2 space-y-8">
                        <section><p className="font-bold text-[#E07A5F] mb-2">[HISTORY]</p>{experience.map(exp => <div key={exp.id} className="mb-4"><p className="font-bold">-- {exp.position} @ {exp.company} ({exp.duration})</p><p className="opacity-70 mt-1">&gt; {exp.description}</p></div>)}</section>
                        <section><p className="font-bold text-[#E07A5F] mb-2">[EDUCATION]</p>{education.map(e => <p key={e.id}>* {e.degree} // {e.school} ({e.percentage})</p>)}</section>
                     </div>
                   </div>
                 </div>
               );

               const renderCreative = () => (
                 <div className="h-full flex flex-col">
                    <div className="h-[250px] bg-[#E07A5F] p-20 flex justify-between items-end text-white relative overflow-hidden"><div className="absolute top-[-20px] left-[-20px] w-64 h-64 border-[40px] border-white/10 rounded-full" /><div className="relative z-10"><h1 className="text-6xl font-serif italic mb-2 leading-none">{personalInfo.fullName.split(' ')[0]}<br/>{personalInfo.fullName.split(' ').slice(1).join(' ')}</h1><p className="text-sm font-sans uppercase tracking-[0.4em] font-bold opacity-80">{personalInfo.title}</p></div><div className="relative z-10 text-right text-[10px] space-y-1 font-bold opacity-80 uppercase tracking-widest"><p>{personalInfo.email}</p><p>{personalInfo.phone}</p></div></div>
                    <div className="flex-1 p-20 grid grid-cols-2 gap-20">
                       <section className="space-y-6"><SectionHeader title="The Ethos" /><p className="text-xl font-serif text-[#3D405B] leading-snug">{personalInfo.summary}</p><div className="pt-8 grid grid-cols-2 gap-4">{interests.map(i => <div key={i.id} className="aspect-square bg-[#F4F1DE] flex items-center justify-center p-4 text-center text-[10px] font-bold uppercase tracking-widest">{i.name}</div>)}</div></section>
                       <section className="space-y-10"><SectionHeader title="The Path" />{experience.map(exp => (<div key={exp.id} className="space-y-2 border-l-4 border-[#E07A5F] pl-6 py-1"><h4 className="text-sm font-bold uppercase tracking-tighter">{exp.position}</h4><p className="text-[10px] font-bold text-[#E07A5F]">{exp.company}</p><p className="text-[11px] opacity-60 leading-relaxed">{exp.description}</p></div>))}</section>
                    </div>
                 </div>
               );

               const renderAcademic = () => (
                 <div className="p-16 h-full font-serif text-[#3D405B] text-[11px] leading-relaxed">
                    <div className="text-center space-y-2 mb-12"><h1 className="text-4xl uppercase tracking-widest">{personalInfo.fullName}</h1><div className="flex justify-center space-x-4 opacity-70 italic"><span>{personalInfo.email}</span><span>{personalInfo.phone}</span><span>{personalInfo.address}</span></div></div>
                    <div className="space-y-10">
                       <section><SectionHeader title="RESEARCH INTERESTS" /> <div className="flex flex-wrap gap-4">{interests.map(i => <span key={i.id}>{i.name}</span>)}</div></section>
                       <section className="space-y-4"><SectionHeader title="ACADEMIC BACKGROUND" /> {education.map(e => <div key={e.id} className="flex justify-between italic"><p><span className="font-bold">{e.school}</span>, {e.degree}</p><span>{e.year}</span></div>)}</section>
                       <section className="space-y-6"><SectionHeader title="PROFESSIONAL APPOINTMENTS" /> {experience.map(exp => <div key={exp.id} className="space-y-2"><div className="flex justify-between font-bold"><span>{exp.position}, {exp.company}</span><span>{exp.duration}</span></div><p className="opacity-80 italic">{exp.description}</p></div>)}</section>
                       <section className="space-y-4"><SectionHeader title="KEY PROJECTS & PUBLICATIONS" /> {projects.map(p => <div key={p.id} className="flex justify-between italic"><p><span className="font-bold">{p.name}</span>, {p.description}</p><span>{p.duration}</span></div>)}</section>
                    </div>
                 </div>
               );

               const renderOnyx = () => (
                 <div className="p-20 flex flex-col h-full bg-[#3D405B] text-[#F4F1DE]">
                    <div className="flex justify-between items-start mb-20"><div className="space-y-4"><h1 className="text-5xl font-serif italic text-[#E07A5F]">{personalInfo.fullName}</h1><p className="text-xs uppercase tracking-[0.6em] opacity-60">{personalInfo.title}</p></div><div className="text-right text-[10px] space-y-1 opacity-40 font-mono"><p>&gt; {personalInfo.email}</p><p>&gt; {personalInfo.phone}</p></div></div>
                    <div className="grid grid-cols-3 gap-20 flex-1 overflow-hidden">
                       <div className="col-span-2 space-y-12">
                          <section><h2 className="text-xs font-bold uppercase tracking-widest text-[#E07A5F] mb-6">Experience_Log</h2>{experience.map(exp => (<div key={exp.id} className="mb-8 border-l border-[#F4F1DE]/20 pl-8 relative"><div className="absolute top-0 left-[-4px] w-2 h-2 rounded-full bg-[#E07A5F]" /><h4 className="text-sm font-bold">{exp.position}</h4><p className="text-[10px] opacity-40 mb-2">{exp.company} // {exp.duration}</p><p className="text-[11px] opacity-60 leading-relaxed font-serif italic">{exp.description}</p></div>))}</section>
                       </div>
                       <div className="col-span-1 space-y-12">
                          <section><h2 className="text-xs font-bold uppercase tracking-widest text-[#E07A5F] mb-6">Core_Stack</h2><div className="grid grid-cols-2 gap-4">{skills.map(s => <span key={s.id} className="text-[10px] opacity-60 underline decoration-[#E07A5F]">{s.name}</span>)}</div></section>
                          <section><h2 className="text-xs font-bold uppercase tracking-widest text-[#E07A5F] mb-6">Education_Archive</h2>{education.map(e => <div key={e.id} className="mb-4 text-[10px] opacity-60"><p className="font-bold">{e.degree}</p><p>{e.school}</p></div>)}</section>
                       </div>
                    </div>
                 </div>
               );

               switch(templateId) {
                 case "modern": return renderModern();
                 case "minimal": return renderMinimal();
                 case "executive": return renderExecutive();
                 case "tech": return renderTech();
                 case "creative": return renderCreative();
                 case "academic": return renderAcademic();
                 case "onyx": return renderOnyx();
                 default: return renderClassic();
               }
             })()}

             {/* Texture Overlays on the Paper */}
             <div className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-[0.03] bg-repeat" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/natural-paper.png')" }}></div>
          </div>
        </main>
      </div>
    </div>
  );
}
