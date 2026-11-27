"use client";
import React from 'react';
import { ShieldCheck, Zap, HeartPulse, Sparkles } from 'lucide-react';

const features = [
  {
    title: "Digital technology",
    desc: "Our digital scanners and 3D modeling tools support precise treatment planning.",
    icon: <Zap className="w-8 h-8" />,
  },
  {
    title: "Quality assurance",
    desc: "We use certified European materials and provide a quality guarantee for our procedures.",
    icon: <ShieldCheck className="w-8 h-8" />,
  },
  {
    title: "Comfortable treatment",
    desc: "Modern anesthesia helps keep you comfortable during treatment.",
    icon: <HeartPulse className="w-8 h-8" />,
  },
  {
    title: "Individual care",
    desc: "Your treatment plan takes your needs and budget into account.",
    icon: <Sparkles className="w-8 h-8" />,
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-32 px-6 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* მარცხენა მხარე: ტექსტი */}
          <div>
            <h2 className="section-heading text-3xl md:text-6xl uppercase text-slate-900 mb-8">
              Why choose <br /> 
              <span className="text-emerald-500">Dental M</span>?
            </h2>
            <p className="text-slate-500 text-lg max-w-md font-medium leading-relaxed mb-10">
              Our team combines digital dentistry with attentive, personal care.
            </p>
            
            {/* პატარა სტატისტიკა */}
            <div className="flex gap-10">
              <div>
                <p className="text-4xl font-black text-slate-900 tracking-tighter italic">99%</p>
                <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mt-1">Satisfied <br/> patients</p>
              </div>
              <div>
                <p className="text-4xl font-black text-slate-900 tracking-tighter italic">10+</p>
                <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mt-1">Years of <br/> experience</p>
              </div>
            </div>
          </div>

          {/* მარჯვენა მხარე: ბარათების Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((item, index) => (
              <div 
                key={index} 
                className={`p-8 rounded-[2.5rem] transition-all duration-500 group ${
                  index % 2 !== 0 ? 'md:translate-y-12 bg-white shadow-xl shadow-slate-200/50' : 'bg-emerald-500 text-white shadow-xl shadow-emerald-200/20'
                }`}
              >
                <div className={`mb-6 p-3 inline-block rounded-2xl ${
                  index % 2 !== 0 ? 'bg-emerald-50 text-emerald-500' : 'bg-white/20 text-white'
                }`}>
                  {item.icon}
                </div>
                <h4 className="text-xl font-black uppercase tracking-tighter mb-4">
                  {item.title}
                </h4>
                <p className={`text-sm leading-relaxed font-medium ${
                  index % 2 !== 0 ? 'text-slate-500' : 'text-emerald-50/80'
                }`}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
