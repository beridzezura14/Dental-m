"use client";
import React from 'react';

const Lab = () => {
  return (
    <section className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-50 rounded-full blur-3xl opacity-60"></div>
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070" 
              className="rounded-[3rem] relative z-10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" 
              alt="Digital Lab" 
            />
            <div className="absolute bottom-8 right-8 bg-emerald-500 text-white p-8 rounded-3xl z-20 shadow-xl max-w-[200px]">
              <p className="text-3xl font-black italic leading-none">100%</p>
              <p className="text-[10px] uppercase font-bold tracking-widest mt-2 leading-tight">Digital precision</p>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="section-heading text-3xl md:text-6xl uppercase text-slate-900 mb-8">
              Our in-house <br /> 
              <span className="text-emerald-500">digital lab</span>
            </h2>
            <p className="text-slate-500 text-lg font-medium leading-relaxed mb-6">
              Our on-site laboratory helps us shorten treatment times and make restorations that fit precisely.
            </p>
            <ul className="space-y-4">
              {["CAD/CAM technology", "3D printing", "Intraoral scanning"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-900 font-black uppercase tracking-tighter italic text-xl">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Lab;
