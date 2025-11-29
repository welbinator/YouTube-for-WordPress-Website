import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase">Powerful Features</h2>
          <p className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Everything you need to manage video content
          </p>
          <p className="mt-4 text-lg text-slate-600">
            Stop embedding videos one by one. Our plugin turns your WordPress site into a powerful video CMS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => (
            <div 
              key={index} 
              className="group relative p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300"
            >
              <div className="absolute top-8 right-8 text-slate-200 group-hover:text-blue-100 transition-colors">
                <feature.icon size={64} strokeWidth={1} />
              </div>
              <div className="relative">
                <div className="inline-flex items-center justify-center p-3 bg-white rounded-xl shadow-sm border border-slate-100 mb-5 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="text-blue-600" size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;