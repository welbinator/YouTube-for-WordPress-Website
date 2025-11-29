import React from 'react';
import Button from './ui/Button';
import { Download, Play, Check } from 'lucide-react';
import WPMockup from './WPMockup';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-white"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text Content */}
          <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-600 text-sm font-medium mb-6 border border-red-100">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              New: Live Stream Auto-Detection
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
              Bring Your YouTube Channel to <span className="text-blue-600">WordPress</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              The all-in-one solution to import videos, manage playlists, and display beautiful feeds directly inside the Block Editor. No coding required.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto gap-2 shadow-lg shadow-red-500/20">
                <Download size={20} />
                Download Free Plugin
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2">
                <Play size={20} className="fill-slate-700" />
                View Live Demo
              </Button>
            </div>
            
            <div className="mt-8 flex items-center lg:justify-start justify-center gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-1.5"><Check size={16} className="text-green-500" /> WordPress 5.8+</div>
              <div className="flex items-center gap-1.5"><Check size={16} className="text-green-500" /> PHP 7.4+</div>
              <div className="flex items-center gap-1.5"><Check size={16} className="text-green-500" /> 10k+ Active Installs</div>
            </div>
          </div>

          {/* Right Column: Visuals */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            {/* Blob Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-100/50 rounded-full blur-3xl -z-10"></div>

            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 aspect-video transform lg:scale-105 transition-transform hover:scale-[1.02] duration-500">
              <WPMockup />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl pointer-events-none"></div>
            </div>
            
            {/* Floating Feature Badges */}
            <div className="absolute -left-4 lg:-left-12 top-10 bg-white p-4 rounded-xl shadow-xl border border-slate-100 hidden lg:block animate-bounce duration-[3000ms] z-20">
              <div className="flex items-center gap-3">
                 <div className="bg-red-100 p-2 rounded-lg text-red-600">
                   <Play size={24} />
                 </div>
                 <div>
                   <div className="text-sm font-bold text-slate-900">Auto-Sync</div>
                   <div className="text-xs text-slate-500">Updates every hour</div>
                 </div>
              </div>
            </div>

            <div className="absolute -right-4 lg:-right-8 bottom-20 bg-white p-4 rounded-xl shadow-xl border border-slate-100 hidden lg:block animate-pulse z-20">
              <div className="flex items-center gap-3">
                 <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                   <Check size={24} />
                 </div>
                 <div>
                   <div className="text-sm font-bold text-slate-900">SEO Ready</div>
                   <div className="text-xs text-slate-500">Schema.org markup</div>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;