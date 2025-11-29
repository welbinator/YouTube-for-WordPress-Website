import React, { useState } from 'react';
import { USE_CASES } from '../constants';
import { CheckCircle2 } from 'lucide-react';

const UseCases: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="use-cases" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Built for Every Creator</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Whether you're a solo vlogger or a large organization, we have the tools to make your video content shine.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Tabs/Navigation */}
          <div className="w-full lg:w-1/3 flex flex-col gap-2">
            {USE_CASES.map((useCase, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`text-left px-6 py-4 rounded-xl transition-all duration-200 border-2 ${
                  activeTab === index
                    ? 'bg-white border-blue-600 shadow-md transform scale-105 z-10'
                    : 'bg-transparent border-transparent hover:bg-white/50 hover:border-slate-200 text-slate-500'
                }`}
              >
                <div className={`text-sm font-bold uppercase tracking-wider mb-1 ${activeTab === index ? 'text-blue-600' : 'text-slate-400'}`}>
                    {useCase.role}
                </div>
                <div className={`text-xl font-bold ${activeTab === index ? 'text-slate-900' : 'text-slate-600'}`}>
                    {useCase.title}
                </div>
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="w-full lg:w-2/3 bg-white rounded-2xl p-8 shadow-sm border border-slate-200 h-full min-h-[400px]">
            <div className="flex flex-col md:flex-row gap-8 h-full">
                <div className="flex-1 space-y-6">
                    <h3 className="text-2xl font-bold text-slate-900">{USE_CASES[activeTab].title}</h3>
                    <p className="text-slate-600 leading-relaxed text-lg">
                        {USE_CASES[activeTab].description}
                    </p>
                    <div className="space-y-3 pt-4">
                        {USE_CASES[activeTab].features.map((feature, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <CheckCircle2 className="text-green-500" size={20} />
                                <span className="font-medium text-slate-700">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="w-full md:w-1/2 flex-shrink-0 relative rounded-xl overflow-hidden bg-slate-100 group">
                    <img 
                        src={USE_CASES[activeTab].image} 
                        alt={USE_CASES[activeTab].title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;