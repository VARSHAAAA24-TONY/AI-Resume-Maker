import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#F4F1DE]/80 backdrop-blur-md border-b border-[#3D405B]/5 px-6 lg:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-[#E07A5F] flex items-center justify-center text-white font-serif italic text-lg">C</div>
          <span className="font-serif text-xl tracking-tight text-[#3D405B]">The Ceramic Studio</span>
        </div>
        <div className="hidden md:flex items-center space-x-10 text-xs font-sans uppercase tracking-[0.2em] text-[#3D405B]/70">
          <Link href="#features" className="hover:text-[#E07A5F] transition-colors">Features</Link>
          <Link href="#templates" className="hover:text-[#E07A5F] transition-colors">Templates</Link>
          <Link href="#pricing" className="hover:text-[#E07A5F] transition-colors">Pricing</Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="/login" className="text-xs font-sans uppercase tracking-widest text-[#3D405B]/60 hover:text-[#3D405B]">Log In</Link>
          <Link 
            href="/login" 
            className="pill-button bg-[#3D405B] text-[#F4F1DE] text-xs font-sans uppercase tracking-widest hover:bg-[#2d3045]"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="px-6 lg:px-12 pt-16 pb-24 grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-[#E07A5F] font-sans text-xs uppercase tracking-[0.3em] font-bold">Resumes for the Modern Professional</span>
              <h1 className="text-6xl lg:text-7xl font-serif text-[#3D405B] leading-[1.1]">
                A Beautifully Crafted <span className="italic text-[#E07A5F]">Architecture</span> for Your Career.
              </h1>
            </div>
            <p className="text-lg text-[#3D405B]/70 font-sans leading-relaxed max-w-lg">
              Sophisticated, tactile, and grounded. We help you build a professional identity that feels as premium as your work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                href="/login" 
                className="pill-button bg-[#E07A5F] text-white text-sm font-sans font-bold py-4 px-8 flex items-center justify-center space-x-3 hover:bg-[#d46d54]"
              >
                <span>Build Your Resume</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button className="pill-button border border-[#3D405B]/20 text-[#3D405B] text-sm font-sans font-bold py-4 px-8 hover:bg-[#3D405B]/5">
                View Gallery
              </button>
            </div>
            {/* Social Proof / Stats */}
            <div className="flex items-center space-x-8 pt-8 border-t border-[#3D405B]/10">
              <div>
                <p className="text-2xl font-serif text-[#3D405B]">92%</p>
                <p className="text-[10px] uppercase tracking-widest text-[#3D405B]/40">ATS Score Avg.</p>
              </div>
              <div className="h-8 w-px bg-[#3D405B]/10" />
              <div>
                <p className="text-2xl font-serif text-[#3D405B]">10k+</p>
                <p className="text-[10px] uppercase tracking-widest text-[#3D405B]/40">Architects Crafted</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-[4/5] rounded-tl-[100px] rounded-br-[100px] overflow-hidden shadow-[20px_20px_60px_rgba(61,64,91,0.15)] group">
            <Image
              src="/images/hero-art.png"
              alt="Minimalist Ceramic Art and Stationery"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[#E07A5F]/5 mix-blend-multiply" />
          </div>
        </section>

        {/* Feature Highlights */}
        <section id="features" className="bg-[#3D405B] py-24 px-6 lg:px-12 text-[#F4F1DE]">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-serif">The Studio Toolkit</h2>
              <p className="text-[#F4F1DE]/60 font-sans">Every element of our editor is designed to minimize friction and maximize quality.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Sparkles,
                  title: "AI Precision",
                  desc: "Advanced models that refine your wording, making it impactful yet grounded."
                },
                {
                  icon: ShieldCheck,
                  title: "ATS Optimization",
                  desc: "Every template is engineered to pass through automated systems with a 90%+ success rate."
                },
                {
                  icon: Zap,
                  title: "Tactile Design",
                  desc: "Our templates aren't just resumes; they are professionally typeset documents."
                }
              ].map((feature, i) => (
                <div key={i} className="p-10 border border-[#F4F1DE]/10 rounded-3xl hover:bg-[#F4F1DE]/5 transition-colors group">
                  <feature.icon className="w-8 h-8 text-[#E07A5F] mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-serif mb-4">{feature.title}</h3>
                  <p className="text-sm text-[#F4F1DE]/60 font-sans leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Templates Tease */}
        <section id="templates" className="py-24 px-6 lg:px-12 bg-[#F4F1DE]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-1 space-y-8">
              <h2 className="text-4xl lg:text-5xl font-serif text-[#3D405B]">The Stationery Collection</h2>
              <p className="text-[#3D405B]/70 font-sans leading-relaxed">
                Choose from a curated selection of layouts that prioritize clarity and sophistication. From tech disruptors to academic CVs.
              </p>
              <Link 
                href="/login" 
                className="inline-flex items-center space-x-2 text-[#E07A5F] font-sans font-bold uppercase tracking-widest text-xs hover:tracking-[0.25em] transition-all"
              >
                <span>Browse All Templates</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-2 grid grid-cols-2 gap-6">
              <div className="aspect-[3/4] bg-white shadow-sm border border-[#3D405B]/10 rounded-2xl transform -rotate-1 hover:rotate-0 transition-transform duration-500 overflow-hidden group">
                <div className="p-4 border-b border-[#3D405B]/5 bg-[#F4F1DE]/30">
                  <div className="w-12 h-1.5 bg-[#E07A5F] rounded-full mb-2" />
                  <div className="w-24 h-3 bg-[#3D405B]/10 rounded-full" />
                </div>
                <div className="p-4 space-y-4">
                  <div className="h-4 bg-[#3D405B]/5 rounded-full w-full" />
                  <div className="h-4 bg-[#3D405B]/5 rounded-full w-4/5" />
                  <div className="h-4 bg-[#3D405B]/5 rounded-full w-full" />
                </div>
                <div className="absolute inset-0 bg-[#E07A5F]/0 group-hover:bg-[#E07A5F]/5 transition-colors" />
              </div>
              <div className="aspect-[3/4] bg-white shadow-sm border border-[#3D405B]/10 rounded-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500 overflow-hidden group">
               <div className="p-4 border-b border-[#3D405B]/5 bg-[#F4F1DE]/30">
                  <div className="w-8 h-8 rounded-full bg-[#3D405B] mb-2" />
                  <div className="w-20 h-3 bg-[#3D405B]/10 rounded-full" />
                </div>
                <div className="p-4 space-y-4">
                  <div className="h-4 bg-[#3D405B]/5 rounded-full w-full" />
                  <div className="h-4 bg-[#3D405B]/5 rounded-full w-full" />
                  <div className="h-4 bg-[#3D405B]/5 rounded-full w-3/5" />
                </div>
                <div className="absolute inset-0 bg-[#E07A5F]/0 group-hover:bg-[#E07A5F]/5 transition-colors" />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-12 bg-[#F4F1DE] border-t border-[#3D405B]/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-full bg-[#E07A5F]" />
            <span className="font-serif text-lg text-[#3D405B]">The Ceramic Studio</span>
          </div>
          <div className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#3D405B]/40">
            &copy; 2026 The Ceramic Studio. Built for Architects of Progress.
          </div>
          <div className="flex space-x-8 text-[10px] font-sans uppercase tracking-widest text-[#3D405B]/60">
            <Link href="#" className="hover:text-[#E07A5F]">Privacy</Link>
            <Link href="#" className="hover:text-[#E07A5F]">Terms</Link>
            <Link href="#" className="hover:text-[#E07A5F]">Twitter</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
