import Image from "next/image";
import { Mail, Lock, ArrowRight, Globe } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex flex-col md:flex-row bg-[#F4F1DE]">
      {/* Left Side: Artistic Collage (Hidden on small screens) */}
      <div className="hidden md:flex md:w-3/5 relative overflow-hidden group">
        <Image
          src="/images/login-collage.png"
          alt="Artistic Collage of Paper Textures"
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
          priority
        />
        <div className="absolute inset-0 bg-[#3D405B]/10 mix-blend-multiply" />
        
        {/* Artistic Overlay Text */}
        <div className="absolute bottom-12 left-12 max-w-md">
          <h2 className="text-4xl lg:text-5xl font-serif text-[#F4F1DE] drop-shadow-lg leading-tight">
            Crafting the architecture of your career.
          </h2>
          <p className="mt-4 text-[#F4F1DE]/90 font-sans tracking-wide uppercase text-xs">
            The Ceramic Studio &copy; 2026
          </p>
        </div>
      </div>

      {/* Right Side: Login Form (Letterhead Style) */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-md bg-white p-10 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-[#E07A5F]/10 relative group">
          {/* Letterhead Top Accent */}
          <div className="absolute top-0 left-0 w-full h-1 bg-[#E07A5F]" />
          
          <div className="mb-10 text-center">
            <h1 className="text-3xl font-serif text-[#3D405B] mb-2">Welcome Back</h1>
            <p className="text-sm text-[#3D405B]/60 font-sans italic">Sign in to your professional workspace</p>
          </div>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-sans uppercase tracking-widest text-[#3D405B]/80 font-bold">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#3D405B]/40" />
                <input
                  type="email"
                  placeholder="name@studio.com"
                  className="w-full pl-10 pr-4 py-3 bg-[#F4F1DE]/30 border-b border-[#3D405B]/10 focus:border-[#E07A5F] outline-none transition-colors font-sans text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-sans uppercase tracking-widest text-[#3D405B]/80 font-bold">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#3D405B]/40" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-[#F4F1DE]/30 border-b border-[#3D405B]/10 focus:border-[#E07A5F] outline-none transition-colors font-sans text-sm"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="remember" className="accent-[#E07A5F]" />
                <label htmlFor="remember" className="text-xs text-[#3D405B]/60 font-sans">Remember me</label>
              </div>
              <a href="#" className="text-xs text-[#E07A5F] hover:underline font-sans">Forgot password?</a>
            </div>

            <Link
              href="/dashboard"
              className="w-full pill-button bg-[#E07A5F] text-white font-sans font-bold flex items-center justify-center space-x-2 mt-4 hover:bg-[#d46d54]"
            >
              <span>Continue Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </form>

          <div className="mt-10 pt-8 border-t border-[#3D405B]/5">
            <div className="flex items-center justify-center space-x-4">
              <Link href="/dashboard" className="flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-full border border-[#3D405B]/10 hover:bg-[#F4F1DE]/50 transition-colors text-xs font-sans text-[#3D405B]/80">
                <Globe className="w-4 h-4" />
                <span>GitHub</span>
              </Link>
              <Link href="/dashboard" className="flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-full border border-[#3D405B]/10 hover:bg-[#F4F1DE]/50 transition-colors text-xs font-sans text-[#3D405B]/80">
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.2,4.73C15.29,4.73 17.1,6.73 17.1,6.73L19.05,4.82C19.05,4.82 16.14,2 12.14,2C6.46,2 2,6.46 2,12C2,17.54 6.46,22 12,22C17.54,22 22,17.54 22,12C22,11.67 21.96,11.45 21.35,11.1Z" />
                </svg>
                <span>Google</span>
              </Link>
            </div>
          </div>
          
          {/* Bottom Letterhead Detail */}
          <div className="mt-8 text-center">
            <p className="text-[10px] text-[#3D405B]/30 uppercase tracking-[0.2em] font-sans">
              Minimalist Stationery &bull; Premium Quality
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
