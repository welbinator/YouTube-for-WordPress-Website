import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import UseCases from './components/UseCases';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <UseCases />
        <HowItWorks />
        
        {/* Templates Teaser Section */}
        <section className="py-24 bg-white text-center">
             <div className="max-w-4xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-6">Designed to Match Your Theme</h2>
                <p className="text-slate-600 mb-12">
                    Includes 5+ professionally designed templates that inherit your theme's fonts and colors automatically.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 opacity-75 hover:opacity-100 transition-opacity">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="aspect-[4/3] bg-slate-100 rounded-lg border border-slate-200 overflow-hidden relative group">
                            <div className={`w-full h-full bg-slate-200 ${i % 2 === 0 ? 'bg-slate-800' : ''}`}></div>
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/20 transition-opacity">
                                <span className="bg-white text-xs font-bold px-2 py-1 rounded shadow-sm">Preview</span>
                            </div>
                        </div>
                    ))}
                </div>
             </div>
        </section>

        <FAQ />

        {/* Final CTA */}
        <section className="py-24 bg-blue-600 text-white text-center relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
             <div className="max-w-3xl mx-auto px-4 relative z-10">
                <h2 className="text-4xl font-bold mb-6">Ready to upgrade your WordPress site?</h2>
                <p className="text-blue-100 text-lg mb-8">Join thousands of creators using the most robust YouTube integration plugin available.</p>
                <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-bold text-lg shadow-xl transition-transform hover:-translate-y-1">
                    Download for Free
                </button>
                <p className="mt-6 text-sm text-blue-200">Available on the WordPress.org Plugin Directory</p>
             </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};

export default App;