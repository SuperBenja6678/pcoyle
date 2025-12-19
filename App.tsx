
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Contact from './components/Contact';
import { Facebook, Check, BadgeEuro } from 'lucide-react';
import Logo from './components/Logo';

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative bg-slate-50">
      <Navbar />
      
      <main>
        <Hero />
        
        <Features />

        {/* Pricing Section */}
        <section id="pricing" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-red-600 font-bold uppercase tracking-widest text-sm mb-4">Investment</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Simple, Fair Pricing</h3>
              <p className="text-slate-600 text-lg">Professional instruction shouldn't be complicated. One flat rate for high-quality, focused lessons.</p>
            </div>

            <div className="flex justify-center">
              <div className="w-full max-w-md bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                {/* Background glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/20 blur-[60px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
                
                <div className="relative z-10 text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-red-600 rounded-2xl mb-6 shadow-xl shadow-red-600/20">
                    <BadgeEuro className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold mb-2">Individual Lesson</h4>
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-5xl font-black">€45</span>
                    <span className="text-slate-400 font-medium">/ hour</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-10">
                  {[
                    "1-on-1 Certified Instruction",
                    "Letterkenny Test Routes Coverage",
                    "Dual-Control Vehicle Use"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-emerald-500" />
                      </div>
                      <span className="text-slate-300 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>

                <a 
                  href="#contact" 
                  className="block w-full py-4 bg-white text-slate-900 rounded-2xl font-bold text-center hover:bg-red-600 hover:text-white transition-all duration-300"
                >
                  Book A Lesson
                </a>
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <footer className="bg-slate-950 text-slate-500 py-12 border-t border-slate-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <Logo className="h-10 w-auto" />
            </div>
            
            <div className="flex gap-6">
              <a 
                href="https://www.facebook.com/profile.php?id=61579817214994" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-red-500 transition-colors bg-white/5 p-3 rounded-full hover:bg-white/10"
                aria-label="Facebook Profile"
              >
                <Facebook className="w-6 h-6" />
              </a>
            </div>

            <p className="text-sm">
              &copy; {new Date().getFullYear()} P. Coyle Driving School. All rights reserved.
            </p>
          </div>
          <div className="mt-8 text-center text-xs max-w-2xl mx-auto border-t border-slate-900 pt-8">
            <p>Letterkenny, Co. Donegal, Ireland | ADI Certified Instructor | Safe, Simple, Stress-Free</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
