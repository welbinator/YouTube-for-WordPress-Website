import React from 'react';
import { STEPS } from '../constants';
import { ArrowRight } from 'lucide-react';

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      {/* Abstract Shapes */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              From YouTube to WordPress in <span className="text-blue-400">Minutes</span>
            </h2>
            <p className="text-lg text-slate-400 mb-10 max-w-lg">
              We've designed the onboarding experience to be effortless. You don't need to be a developer to set up a professional video portfolio.
            </p>
            
            <div className="space-y-8">
              {STEPS.map((step, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-slate-700 bg-slate-800 font-mono text-xl font-bold text-white shadow-sm">
                      {step.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
             {/* Decorative Code Block or Config Screen */}
             <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-2xl p-6 md:p-8 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center gap-2 mb-6 border-b border-slate-700 pb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <div className="ml-auto text-xs font-mono text-slate-500">settings.json</div>
                </div>
                <div className="space-y-4 font-mono text-sm">
                    <div className="flex gap-4">
                        <span className="text-slate-500">01</span>
                        <span className="text-purple-400">const</span> <span className="text-blue-400">config</span> = <span className="text-yellow-300">{`{`}</span>
                    </div>
                    <div className="flex gap-4">
                        <span className="text-slate-500">02</span>
                        <span className="pl-4 text-sky-300">apiKey</span>: <span className="text-green-400">"**********************"</span>,
                    </div>
                    <div className="flex gap-4">
                        <span className="text-slate-500">03</span>
                        <span className="pl-4 text-sky-300">channelId</span>: <span className="text-green-400">"UC_x5XG1..."</span>,
                    </div>
                    <div className="flex gap-4">
                        <span className="text-slate-500">04</span>
                        <span className="pl-4 text-sky-300">autoSync</span>: <span className="text-red-400">true</span>,
                    </div>
                    <div className="flex gap-4">
                        <span className="text-slate-500">05</span>
                        <span className="pl-4 text-sky-300">caching</span>: <span className="text-yellow-300">{`{`}</span>
                    </div>
                    <div className="flex gap-4">
                        <span className="text-slate-500">06</span>
                        <span className="pl-8 text-sky-300">enabled</span>: <span className="text-red-400">true</span>,
                    </div>
                    <div className="flex gap-4">
                        <span className="text-slate-500">07</span>
                        <span className="pl-8 text-sky-300">strategy</span>: <span className="text-green-400">"intelligent"</span>
                    </div>
                    <div className="flex gap-4">
                        <span className="text-slate-500">08</span>
                        <span className="pl-4 text-yellow-300">{`}`}</span>
                    </div>
                    <div className="flex gap-4">
                        <span className="text-slate-500">09</span>
                        <span className="text-yellow-300">{`}`}</span>;
                    </div>
                    <div className="flex gap-4 pt-4">
                        <span className="text-slate-500">10</span>
                        <span className="text-slate-400">// Status: <span className="text-green-400">Connected</span></span>
                    </div>
                </div>
             </div>
             
             {/* Floating badge */}
             <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-4 rounded-lg shadow-lg flex items-center gap-3">
                 <div className="font-bold text-xl">100%</div>
                 <div className="text-sm leading-tight text-blue-100">Video<br/>Ownership</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;