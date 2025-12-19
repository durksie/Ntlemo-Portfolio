import React from 'react';
import { ArrowRight, FileText, Github, Linkedin, Cpu, Network } from 'lucide-react';
import { useTypewriter } from '../hooks/useTypewriter';

const Hero: React.FC = () => {
  const roles = [
    "Machine Learning Engineering",
    "AI Model Deployment",
    "Data Pipeline Architecture",
    "Generative AI Integration",
    "Predictive Analytics"
  ];

  const displayedText = useTypewriter(roles);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-12 relative overflow-hidden bg-slate-50">
      {/* Professional Grid Background */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-secondary/10 opacity-20 blur-[80px]"></div>
        <div className="absolute right-0 bottom-0 -z-10 h-[300px] w-[300px] rounded-full bg-accent/10 opacity-20 blur-[80px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Column: Content */}
          <div className="flex-1 text-center lg:text-left space-y-8 animate-[fadeInUp_0.8s_ease-out_forwards]">
            
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-slate-600 text-sm font-medium mx-auto lg:mx-0 transition-transform hover:scale-105">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span>Available for AI & Machine Learning Roles</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.15]">
                Hi, my name is <br className="hidden lg:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-secondary to-accent">
                  Ntlemo Durksie
                </span>
              </h1>
              
              <div className="min-h-[3rem] flex items-center justify-center lg:justify-start text-lg sm:text-xl md:text-2xl text-slate-500 font-light">
                <span className="mr-2">Specializing in</span>
                <span className="font-semibold text-slate-800 border-b-2 border-secondary/30 pb-0.5">
                  {displayedText}
                </span>
                <span className="animate-pulse text-secondary ml-1 font-bold">|</span>
              </div>
            </div>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Passionate about building <strong className="font-semibold text-slate-800">scalable backend systems</strong> and <strong className="font-semibold text-slate-800">intelligent AI-driven solutions</strong>. I blend traditional software engineering with emerging technologies to create impactful, future-ready applications.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-4">
              <a 
                href="#projects" 
                onClick={(e) => handleScroll(e, '#projects')}
                className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-xl font-semibold shadow-lg shadow-slate-900/10 hover:bg-slate-800 hover:shadow-slate-900/20 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group"
              >
                View Projects 
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="https://capeitinitiative-my.sharepoint.com/:b:/g/personal/durksie_ntlemo_capaciti_org_za/IQCVJLsCN7RtTp-90clzxFeTAUR0_TSag_4gfhGlU4LlMWA?e=caBEou"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 hover:border-slate-300 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <FileText size={20} /> Download CV
              </a>
            </div>

            {/* Social Proof */}
            <div className="pt-8 border-t border-slate-200/60 mt-8 flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
               <span className="text-sm text-slate-400 font-bold uppercase tracking-widest text-[10px]">Connect</span>
               <div className="flex gap-4">
                 <a href="https://github.com/durksie" target="_blank" rel="noreferrer" className="p-2.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all border border-transparent hover:border-slate-200">
                    <Github size={22} />
                 </a>
                 <a href="https://www.linkedin.com/in/durksie-ntlemo-29782426b/" target="_blank" rel="noreferrer" className="p-2.5 text-slate-500 hover:text-[#0077b5] hover:bg-blue-50 rounded-lg transition-all border border-transparent hover:border-blue-100">
                    <Linkedin size={22} />
                 </a>
               </div>
            </div>
          </div>

          {/* Right Column: Visuals */}
          <div className="flex-1 w-full flex justify-center lg:justify-end relative animate-[fadeInUp_1s_ease-out_0.2s_forwards] opacity-0" style={{ animationFillMode: 'forwards' }}>
            {/* Visual Container */}
            <div className="relative w-72 sm:w-80 lg:w-[26rem] aspect-[3/4] z-10">
                
                {/* Floating Badge 1 */}
                <div className="absolute -top-6 -right-6 lg:-right-12 p-4 bg-white/90 backdrop-blur-md rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-center gap-3 animate-bounce z-20" style={{ animationDuration: '3s' }}>
                    <div className="p-2.5 bg-secondary/10 text-secondary rounded-lg">
                        <Cpu size={24} />
                    </div>
                    <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Architecture</p>
                        <p className="text-sm font-bold text-slate-900">Scalable Systems</p>
                    </div>
                </div>

                {/* Floating Badge 2 */}
                <div className="absolute -bottom-6 -left-6 lg:-left-12 p-4 bg-white/90 backdrop-blur-md rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-center gap-3 animate-pulse-slow z-20">
                    <div className="p-2.5 bg-accent/10 text-accent rounded-lg">
                        <Network size={24} />
                    </div>
                    <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Models</p>
                        <p className="text-sm font-bold text-slate-900">Production Ready</p>
                    </div>
                </div>

                {/* Main Image Frame */}
                <div className="w-full h-full rounded-2xl p-2 bg-white shadow-2xl shadow-slate-200 border border-slate-100/50">
                    <div className="w-full h-full rounded-xl overflow-hidden relative bg-slate-100">
                        <img 
                            src="https://media.licdn.com/dms/image/v2/D5603AQGDaHzYCChIvQ/profile-displayphoto-crop_800_800/B56ZpKQw.kH8AI-/0/1762182503610?e=1767225600&v=beta&t=jncJHqw8KxiNQMUR0kXg3TOy4-uKq2QxJWeCPspdYiM"
                            onError={(e) => {
                                const target = e.currentTarget;
                                target.src = "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800";
                                target.onerror = null;
                            }}
                            alt="Ntlemo Durksie" 
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out hover:scale-105"
                        />
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-gradient-to-tr from-slate-200/40 to-slate-200/0 rounded-full blur-[80px] -z-10"></div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;