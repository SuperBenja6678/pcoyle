
import React from 'react';
import { BadgeCheck, Clock, Calendar, Banknote, Shield, Award } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <BadgeCheck className="w-8 h-8 text-[#f53333]" />,
      title: "ADI Certified",
      description: "Fully qualified Approved Driving Instructor (ADI) ensuring professional standards and safe instruction."
    },
    {
      icon: <Clock className="w-8 h-8 text-[#f53333]" />,
      title: "Self-Paced Learning",
      description: "Everyone learns differently. We tailor every lesson to your confidence level and pace."
    },
    {
      icon: <Calendar className="w-8 h-8 text-[#f53333]" />,
      title: "Flexible Scheduling",
      description: "Fitting lessons around work, school, or family. Evening and weekend slots available."
    },
    {
      icon: <Banknote className="w-8 h-8 text-[#f53333]" />,
      title: "Fair Pricing",
      description: "Competitive rates for quality instruction. No hidden fees, just honest, valuable driving education."
    },
    {
      icon: <Shield className="w-8 h-8 text-[#f53333]" />,
      title: "Safety Focused",
      description: "Go beyond just passing the test. We teach defensive driving for a lifetime of safety."
    },
    {
      icon: <Award className="w-8 h-8 text-[#f53333]" />,
      title: "Test Ready",
      description: "Full mock tests and deep knowledge of the Letterkenny test center routes."
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-red-600 font-bold uppercase tracking-widest text-sm mb-4">Why Choose Us</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Expert Driving Instruction Tailored To You</h3>
          <p className="text-slate-600 text-lg">We don't just teach you to pass a test; we teach you to be a confident, skilled driver for life.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="group p-8 rounded-3xl border border-slate-200 bg-white hover:border-red-100 hover:shadow-2xl hover:shadow-red-900/5 hover:-translate-y-1 transition-all duration-300">
              <div className="mb-6 bg-red-50 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                {f.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h4>
              <p className="text-slate-600 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
