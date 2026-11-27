"use client";
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { 
    q: "Does implant surgery hurt?", 
    a: "We use local anesthesia during treatment. Some discomfort is common afterward." 
  },
  { 
    q: "How long does whitening take?", 
    a: "An in-office whitening session typically takes 45 to 60 minutes. Results are usually visible after the visit." 
  },
  { 
    q: "Do you offer payment plans?", 
    a: "We work with Bank of Georgia and TBC Bank to offer installment plans." 
  },
  { 
    q: "When should children see an orthodontist?", 
    a: "An initial consultation around age seven or eight can help with planning. Braces and aligners are also available for adults." 
  },
  { 
    q: "How often should I book a cleaning?", 
    a: "A visit every six months is common. Your dentist can recommend an interval based on your oral health." 
  },
  { 
    q: "How do veneers and Lumineers differ?", 
    a: "Conventional veneers often require some enamel preparation. Lumineers are thinner and may require less preparation. Your dentist can explain which suits your teeth." 
  },
  { 
    q: "Is the first consultation free?", 
    a: "Our dentists provide an initial assessment and treatment plan. Contact the clinic for details." 
  },
  { 
    q: "How long can an implant last?", 
    a: "Titanium implants are designed for long-term use. Their lifespan depends on oral hygiene and ongoing care." 
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-32 px-6 bg-slate-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-20">
        <h2 className="section-heading text-3xl md:text-6xl uppercase text-slate-900 mb-8">
            Frequently asked <br /> 
            <span className="text-emerald-500">questions</span>
        </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-8 flex items-center justify-between text-left"
              >
                <span className="text-lg font-bold text-slate-900 uppercase tracking-tighter leading-tight">{faq.q}</span>
                <div className={`transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}>
                  {openIndex === i ? <Minus className="text-emerald-500" /> : <Plus className="text-emerald-500" />}
                </div>
              </button>
              <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === i ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="p-8 pt-0 text-slate-500 font-medium leading-relaxed border-t border-slate-50">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
