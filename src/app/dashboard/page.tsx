"use client";

import { Plus, Search, MoreHorizontal, FileText, Clock, Download, Edit2, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const mockResumes = [
  { id: "1", title: "Senior Architect CV", lastModified: "2 hours ago", status: "Draft" },
  { id: "2", title: "Visual Designer Resume", lastModified: "Yesterday", status: "Published" },
  { id: "3", title: "Junior Developer Portfolio", lastModified: "3 days ago", status: "Archived" },
];

export default function Dashboard() {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-[#F4F1DE] flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-[#3D405B]/10 hidden lg:flex flex-col bg-white">
        <div className="p-8 pb-12">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-[#E07A5F]" />
            <span className="font-serif text-lg text-[#3D405B]">The Studio</span>
          </div>
        </div>
        
        <nav className="flex-1 space-y-1 px-4">
          <Link href="/dashboard" className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-[#F4F1DE] text-[#3D405B] font-sans font-bold text-xs uppercase tracking-widest">
            <FileText className="w-4 h-4" />
            <span>My Resumes</span>
          </Link>
          <Link href="/templates" className="flex items-center space-x-3 px-4 py-3 rounded-xl text-[#3D405B]/60 hover:bg-[#F4F1DE]/50 transition-colors font-sans font-bold text-xs uppercase tracking-widest">
            <Plus className="w-4 h-4" />
            <span>Templates</span>
          </Link>
        </nav>

        <div className="p-8 border-t border-[#3D405B]/5">
          <div className="p-4 bg-[#E07A5F]/5 rounded-2xl space-y-3">
            <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#E07A5F] font-bold">Premium Workspace</p>
            <p className="text-xs text-[#3D405B]/60 font-sans leading-relaxed">Upgrade for unlimited AI credits.</p>
            <button className="w-full py-2 bg-[#E07A5F] text-white rounded-full text-[10px] uppercase tracking-widest font-bold">Upgrade Now</button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="px-8 py-6 flex items-center justify-between border-b border-[#3D405B]/5 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
          <h2 className="text-2xl font-serif text-[#3D405B]">My Workbase</h2>
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#3D405B]/30 group-focus-within:text-[#E07A5F] transition-colors" />
              <input 
                type="text" 
                placeholder="Search resumes..."
                className="pl-10 pr-4 py-2 bg-[#F4F1DE]/50 border border-[#3D405B]/10 rounded-full text-xs font-sans focus:outline-none focus:border-[#E07A5F] transition-all w-64"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="w-8 h-8 rounded-full bg-[#3D405B] text-[#F4F1DE] flex items-center justify-center text-[10px] font-sans font-bold">RN</div>
          </div>
        </header>

        <section className="p-8 max-w-7xl mx-auto space-y-12">
          {/* Action Bar */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-sm font-sans uppercase tracking-[0.3em] text-[#3D405B]/40 font-bold">Workspace Overview</h3>
              <p className="text-xl font-serif text-[#3D405B]">You have {mockResumes.length} active drafts.</p>
            </div>
            <Link 
              href="/editor/new" 
              className="pill-button bg-[#E07A5F] text-white flex items-center space-x-2 font-sans font-bold text-xs uppercase tracking-widest shadow-[0_10px_30px_rgba(224,122,95,0.3)] transition-all hover:scale-105 active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Resume</span>
            </Link>
          </div>

          {/* Resumes Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockResumes.map((resume) => (
              <div 
                key={resume.id} 
                className="group relative bg-white rounded-[2rem] border border-[#3D405B]/10 p-2 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all duration-500 overflow-hidden"
              >
                {/* Visual Preview Placeholder */}
                <div className="aspect-[4/3] bg-[#F4F1DE]/50 rounded-[1.5rem] flex items-center justify-center relative overflow-hidden group-hover:bg-[#F4F1DE]/80 transition-colors">
                  <FileText className="w-12 h-12 text-[#3D405B]/10 group-hover:text-[#E07A5F]/20 transition-colors" />
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full border border-[#3D405B]/5">
                    <p className="text-[9px] font-sans uppercase tracking-widest text-[#3D405B]/60">{resume.status}</p>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-lg font-serif text-[#3D405B] group-hover:text-[#E07A5F] transition-colors">{resume.title}</h4>
                      <div className="flex items-center space-x-2 text-[10px] font-sans uppercase tracking-widest text-[#3D405B]/40 mt-1">
                        <Clock className="w-3 h-3" />
                        <span>Modified {resume.lastModified}</span>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-[#F4F1DE] rounded-full transition-colors text-[#3D405B]/30 hover:text-[#3D405B]">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link 
                      href={`/editor/${resume.id}`}
                      className="flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-full bg-[#3D405B] text-[#F4F1DE] text-[10px] font-sans font-bold uppercase tracking-widest hover:bg-[#E07A5F] transition-all"
                    >
                      <Edit2 className="w-3 h-3" />
                      <span>Edit</span>
                    </Link>
                    <button className="p-2.5 rounded-full border border-[#3D405B]/10 hover:bg-[#3D405B]/5 transition-colors text-[#3D405B]/60">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-2.5 rounded-full border border-[#3D405B]/10 hover:bg-red-50 transition-colors text-red-300 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Empty State / Add New */}
            <Link 
              href="/editor/new"
              className="group border-2 border-dashed border-[#3D405B]/10 rounded-[2rem] flex flex-col items-center justify-center space-y-4 hover:border-[#E07A5F]/40 hover:bg-[#E07A5F]/5 transition-all p-12 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#3D405B]/5 flex items-center justify-center group-hover:bg-[#E07A5F]/10 transition-colors">
                <Plus className="w-8 h-8 text-[#3D405B]/20 group-hover:text-[#E07A5F] transition-colors" />
              </div>
              <div className="space-y-1">
                <p className="font-serif text-[#3D405B] text-lg">New Document</p>
                <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#3D405B]/30">Craft from blank paper</p>
              </div>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
