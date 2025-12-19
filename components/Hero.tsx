
import React from 'react';
import { ArrowRight, ShieldCheck, MapPin } from 'lucide-react';
import carImage from '../images/car.jpg';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=2070&auto=format&fit=crop" 
          className="w-full h-full object-cover grayscale opacity-10"
          alt="Road Background"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-slate-50"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-700 font-bold text-xs uppercase tracking-wider mb-6">
              <ShieldCheck className="w-4 h-4" /> RSA ADI Certified Instructor
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
              Safe, Simple & <span className="text-[#f53333] italic">Stress-Free</span> Driving
            </h1>
            
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-xl">
              Pass your test with confidence at <span className="font-semibold">P. Coyle Driving School</span>. We help Letterkenny learners build lifelong skills and safe driving habits.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <a href="#contact" className="px-8 py-4 bg-[#f53333] text-white rounded-2xl font-bold text-lg hover:bg-red-700 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-red-600/30">
                Book First Lesson <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex items-center gap-2 text-slate-700 px-4 py-4">
                <MapPin className="text-[#f53333]" />
                <span className="font-medium text-lg">Letterkenny, Co. Donegal</span>
              </div>
            </div>
            
            <p className="text-slate-500 font-medium italic">"I'll help you build confidence as a driver, pass your test & drive safely for life 💯"</p>
          </div>

          <div className="relative">
            {/* Using a high-quality red car placeholder as per user image */}
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white rotate-1 hover:rotate-0 transition-transform duration-500 group">
               <img 
                src={carImage}
                className="w-full aspect-video object-cover"
                alt="P. Coyle Driving School Car"
              />
              <div className="absolute inset-0 bg-red-600/10 group-hover:bg-transparent transition-colors"></div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-red-600 rounded-[2.5rem] -z-10 translate-x-4 translate-y-4 opacity-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
