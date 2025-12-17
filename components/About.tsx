import React from 'react';
import { Target, Rocket, Lightbulb, User, Crosshair, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-10 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl font-bold text-slate-900">Professional Profile</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
            
          {/* Main Biography & Objectives - Left Column */}
          <div className="lg:col-span-2 space-y-12 reveal delay-100">
            
            {/* Career Objective - Featured Section */}
            <div className="bg-gradient-to-r from-slate-50 to-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-secondary"></div>
                <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-secondary/10 text-secondary rounded-xl">
                        <Crosshair size={28} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">Career Objective</h3>
                        <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Vision & Focus</p>
                    </div>
                </div>
                <p className="text-slate-700 leading-relaxed font-medium text-lg">
                    Passionate about building scalable backend systems and intelligent AI-driven solutions. Skilled in Java, Spring, Python, Node.js, and modern AI technologies, with additional experience in React for building dynamic front-end interfaces. Strong focus on clean architecture, problem-solving, and high-quality engineering practices. Driven to create impactful, efficient, and future-ready applications that blend traditional software engineering with emerging intelligent technologies.
                </p>
            </div>

            {/* Professional Biography */}
            <div className="pl-2 md:pl-4 border-l-2 border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-slate-100 text-slate-600 rounded-lg">
                        <User size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">Professional Biography</h3>
                </div>
                <div className="prose prose-lg text-slate-600 leading-relaxed space-y-6">
                    <p>
                        I am a motivated and detail-oriented <strong>Junior Software Developer</strong> with an exceptional academic track record. I hold <strong>Cum Laude</strong> distinctions in my Postgraduate Diploma, Advanced Diploma, and Diploma in Information Technology, all specializing in Software Development.
                    </p>
                    <p>
                        With over a year of hands-on experience in building and maintaining robust software solutions, I am proficient in full-stack development, software design, and debugging. I have practical experience with <strong>Java, Python, Node.js, React.js, and Express.js</strong>, as well as <strong>Power Apps (Power Fx)</strong> and <strong>Adobe Experience Manager (AEM)</strong>.
                    </p>
                    <p>
                        I have a demonstrated ability to write secure, scalable code and deliver high-quality applications through strong analytical and problem-solving skills. I am eager to contribute to innovative development teams and grow within a dynamic tech environment, particularly in <strong>Java Development</strong>.
                    </p>
                </div>
            </div>

            {/* Core Competencies Highlights */}
            <div className="grid sm:grid-cols-3 gap-6 pt-4">
              <div className="p-5 bg-white shadow-sm rounded-xl border border-slate-100 hover:border-secondary/30 transition-colors">
                <div className="text-secondary mb-3"><Rocket size={28} /></div>
                <h4 className="font-bold text-slate-900 mb-2">Backend & Scale</h4>
                <p className="text-sm text-slate-600">Architecting robust Java & Node.js systems.</p>
              </div>
              <div className="p-5 bg-white shadow-sm rounded-xl border border-slate-100 hover:border-secondary/30 transition-colors">
                <div className="text-secondary mb-3"><Target size={28} /></div>
                <h4 className="font-bold text-slate-900 mb-2">Clean Code</h4>
                <p className="text-sm text-slate-600">Focusing on maintainable, secure architecture.</p>
              </div>
              <div className="p-5 bg-white shadow-sm rounded-xl border border-slate-100 hover:border-secondary/30 transition-colors">
                <div className="text-secondary mb-3"><Lightbulb size={28} /></div>
                <h4 className="font-bold text-slate-900 mb-2">AI Integration</h4>
                <p className="text-sm text-slate-600">Merging software with modern AI capability.</p>
              </div>
            </div>
          </div>

          {/* Education Timeline - Right Column */}
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 h-fit reveal delay-200 sticky top-24">
            <div className="flex items-center gap-3 mb-8">
                <Award size={24} className="text-accent" />
                <h3 className="text-xl font-bold text-slate-900">
                  Academic Excellence
                </h3>
            </div>
            
            <div className="space-y-12 border-l-2 border-slate-200 ml-3">
              
              <div className="relative pl-8 group">
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-secondary border-4 border-white shadow-sm group-hover:scale-110 transition-transform"></div>
                <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-1">Jan 2025 - Dec 2025</span>
                <h4 className="font-bold text-slate-900 text-lg leading-tight">Postgraduate Diploma in IT</h4>
                <p className="text-sm text-slate-800 font-medium mt-1">Vaal University of Technology</p>
                <div className="flex flex-wrap items-center gap-2 mt-2 mb-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full border border-green-200">
                        Cum Laude
                    </span>
                    <span className="text-xs text-slate-500 font-medium">Specialization: Software Development</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                    One-year NQF Level 8 programme designed to advance technical expertise and research skills. Covered advanced software engineering, business intelligence, database administration, IT strategy, and research in IT systems.
                </p>
              </div>

              <div className="relative pl-8 group">
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-300 border-4 border-white shadow-sm group-hover:scale-110 transition-transform"></div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Jan 2024 - Dec 2024</span>
                <h4 className="font-bold text-slate-900 text-lg leading-tight">Advanced Diploma in IT</h4>
                <p className="text-sm text-slate-800 font-medium mt-1">Vaal University of Technology</p>
                <div className="flex flex-wrap items-center gap-2 mt-2 mb-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full border border-green-200">
                        Cum Laude
                    </span>
                    <span className="text-xs text-slate-500 font-medium">Specialization: Software Development</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                    Focused one-year NQF Level 7 programme enhancing software design, emerging technologies, IT management, and user experience. Emphasized practical problem-solving bridging diploma knowledge and postgraduate study.
                </p>
              </div>

              <div className="relative pl-8 group">
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-300 border-4 border-white shadow-sm group-hover:scale-110 transition-transform"></div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Jan 2021 - Dec 2023</span>
                <h4 className="font-bold text-slate-900 text-lg leading-tight">Diploma in IT</h4>
                <p className="text-sm text-slate-800 font-medium mt-1">Vaal University of Technology</p>
                <div className="flex flex-wrap items-center gap-2 mt-2 mb-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full border border-green-200">
                        Cum Laude
                    </span>
                    <span className="text-xs text-slate-500 font-medium">Specialization: Software Development</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                    Three-year NQF Level 6 undergraduate programme. Programming, Systems Analysis, Web & Database Development. IT Management and Business Analysis.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;