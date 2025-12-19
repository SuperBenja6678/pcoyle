
import React from 'react';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-red-600/10 skew-x-12 translate-x-32"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-red-500 font-bold uppercase tracking-widest text-sm mb-4">Get In Touch</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">Start Your Journey Behind The Wheel Today</h3>
            <p className="text-slate-400 text-lg mb-12 max-w-lg">
              Whether you're starting your first EDT lesson or need a pre-test brush-up in Letterkenny, I'm here to help. Reach out via phone, email, or WhatsApp.
            </p>

            <div className="space-y-6">
              <a href="tel:0894944898" className="flex items-center gap-6 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all group">
                <div className="w-14 h-14 rounded-xl bg-[#f53333] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-medium">Call/Text</p>
                  <p className="text-xl font-bold">089 494 4898</p>
                </div>
              </a>

              <a href="mailto:coyle110@gmail.com" className="flex items-center gap-6 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all group">
                <div className="w-14 h-14 rounded-xl bg-[#f53333] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-medium">Email Address</p>
                  <p className="text-xl font-bold">coyle110@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-6 p-4 rounded-2xl bg-white/5">
                <div className="w-14 h-14 rounded-xl bg-[#f53333] flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-medium">Location</p>
                  <p className="text-xl font-bold">Letterkenny, Co. Donegal</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl text-slate-900 flex flex-col items-center justify-center text-center">
            <h4 className="text-2xl font-bold mb-6 text-slate-800">Book Your Lesson</h4>
            <p className="text-slate-600 mb-8">
              Message us on WhatsApp to view availability and book your driving lessons online.
            </p>
            <a 
              href="https://api.whatsapp.com/send?phone=353894944898"
              target="_blank"
              rel="noopener noreferrer" 
              className="w-full py-4 bg-[#25D366] text-white rounded-xl font-bold text-lg hover:bg-[#128C7E] transition-colors flex items-center justify-center gap-2 group shadow-xl shadow-green-600/20"
            >
              Message on WhatsApp <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
