import React from 'react';
import { Youtube, Github, Twitter } from 'lucide-react';
import Button from './ui/Button';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-4 text-white">
                <Youtube size={24} />
                <span className="font-bold text-xl">YTforWP</span>
             </div>
             <p className="text-sm leading-relaxed mb-4">
                The open-source standard for WordPress video integration. Built for performance, privacy, and ease of use.
             </p>
             <div className="flex gap-4">
                <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
                <a href="#" className="hover:text-white transition-colors"><Github size={20} /></a>
             </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Download</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">API Guide</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support Forum</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Styling Recipes</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Video Tutorials</a></li>
            </ul>
          </div>

          <div>
             <h4 className="text-white font-semibold mb-4">Ready to start?</h4>
             <p className="text-xs mb-4">Download the plugin today and transform your site.</p>
             <Button variant="primary" className="w-full">Download Now</Button>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between text-xs">
            <p>&copy; {new Date().getFullYear()} YouTube for WordPress. Not affiliated with Google or YouTube.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-white">Privacy Policy</a>
                <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;