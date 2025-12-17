import React from 'react';
import { Briefcase } from 'lucide-react';
import { Experience } from '../types';

const ExperienceSection: React.FC = () => {
  const history: Experience[] = [
    {
      role: "Java Developer Trainee",
      company: "CAPACITI x FNB",
      period: "Oct 2025 - Present",
      type: "work",
      description: [
        "Selected for the prestigious CAPACITI Tech Career Accelerator, focusing on Enterprise Java and AI integration.",
        "Engineered multiple AI-driven prototypes using Python and Vercel AI SDK, implementing RAG architectures for context-aware chatbots.",
        "Collaborated in agile sprints to deliver a full-stack e-commerce solution with 95% test coverage.",
        "Upskilling in advanced Java frameworks (Spring Boot) and cloud deployment strategies."
      ]
    },
    {
      role: "Junior Software Developer",
      company: "Mphoti Consulting",
      period: "Aug 2024 - Sep 2025",
      type: "work",
      description: [
        "Architected and deployed full-stack web applications using Node.js and React, improving client operational efficiency.",
        "Automated internal business workflows using Power Apps & Power Automate, reducing manual data entry by approximately 30%.",
        "Integrated third-party RESTful APIs for payment processing and data synchronization.",
        "Developed a Python-based booking algorithm to optimize resource allocation."
      ]
    }
  ];

  return (
    <section id="experience" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl font-bold text-slate-900">Career History</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4">
          <div className="relative border-l-2 border-slate-200 ml-3 md:ml-0 space-y-16 pb-4">
            {history.map((item, index) => (
              <div key={index} className="reveal relative pl-8 md:pl-16">
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-1 w-5 h-5 rounded-full bg-white border-4 border-secondary shadow-lg transition-transform hover:scale-125 z-10"></div>
                
                <div className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">
                                {item.role}
                            </h3>
                            <div className="text-lg font-medium text-secondary flex items-center gap-2 mt-1">
                                <Briefcase size={18} />
                                {item.company}
                            </div>
                        </div>
                        <span className="inline-flex w-fit items-center px-4 py-1.5 text-xs font-bold tracking-wide text-slate-600 uppercase bg-white border border-slate-200 rounded-full">
                            {item.period}
                        </span>
                    </div>

                    <ul className="space-y-3">
                    {item.description.map((desc, i) => (
                        <li key={i} className="text-slate-600 text-sm md:text-base flex items-start group leading-relaxed">
                        <span className="mr-3 mt-2 w-1.5 h-1.5 bg-slate-400 rounded-full flex-shrink-0 group-hover:bg-secondary transition-colors"></span>
                        <span>{desc}</span>
                        </li>
                    ))}
                    </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;