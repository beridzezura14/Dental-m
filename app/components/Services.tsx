"use client";
import React from 'react';
import { 
  Scan, Sparkles, ShieldPlus, Microscope, 
  Stethoscope, Syringe, Brush, Layers 
} from 'lucide-react';

const services = [
  {
    title: "3D digital scanning",
    desc: "Fast, detailed scans replace traditional dental impressions.",
    icon: <Scan size={32} />,
    tag: "Technology",
    price: "From GEL 80"
  },
  {
    title: "Cosmetic restorations",
    desc: "Digital smile design helps us shape restorations to your features.",
    icon: <Sparkles size={32} />,
    tag: "Design",
    price: "From GEL 150"
  },
  {
    title: "Dental implants",
    desc: "Durable implants designed to replace missing teeth.",
    icon: <ShieldPlus size={32} />,
    tag: "Surgery",
    price: "From GEL 900"
  },
  {
    title: "Microscopic endodontics",
    desc: "Root canal treatment under magnification for precise care.",
    icon: <Microscope size={32} />,
    tag: "Treatment",
    price: "From GEL 200"
  },
  {
    title: "Dental fillings",
    desc: "Light-cured fillings restore the natural shape of a tooth.",
    icon: <Layers size={32} />,
    tag: "Treatment",
    price: "From GEL 100"
  },
  {
    title: "Professional cleaning",
    desc: "Air polishing and ultrasonic scaling remove plaque and tartar.",
    icon: <Brush size={32} />,
    tag: "Hygiene",
    price: "From GEL 120"
  },
  {
    title: "Tooth extraction",
    desc: "Care for simple and complex extractions, with guidance through recovery.",
    icon: <Syringe size={32} />,
    tag: "Surgery",
    price: "From GEL 70"
  },
  {
    title: "Consultation and diagnostics",
    desc: "A detailed examination, a treatment plan and 3D imaging.",
    icon: <Stethoscope size={32} />,
    tag: "Diagnostics",
    price: "Free"
  }
];

const Services = () => {
  return (
    <section id="services" className="py-32 px-6 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto">
        
        {/* სათაური */}
        <div className="mb-20">
          <h2 className="section-heading text-3xl md:text-7xl uppercase text-slate-900">
            Modern <br /> 
            <span className="text-emerald-500">dentistry</span>
          </h2>
        </div>

        {/* სერვისების ბადე */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <div 
              key={i} 
              className="group relative bg-white p-8 rounded-[3rem] border border-transparent hover:border-emerald-500/20 hover:bg-white transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10 cursor-pointer"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-900 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500 mb-8 shadow-sm">
                {s.icon}
              </div>
              
              <div className="space-y-4">
                <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                  {s.tag}
                </span>

                <h3 className="text-xl mt-2.5 font-black text-slate-900 uppercase tracking-tighter">
                  {s.title}
                </h3>
                
                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                  {s.desc}
                </p>

                <div className="pt-4 flex items-center justify-between border-t border-slate-200/50">
                  <span className="text-sm font-black text-slate-900 italic">{s.price}</span>
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-500">
                    <span className="text-xs">→</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
