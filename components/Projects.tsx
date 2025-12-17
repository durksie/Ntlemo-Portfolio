import React, { useState } from 'react';
import { ExternalLink, Github, Tag, ArrowRight, X, Layout, Maximize2 } from 'lucide-react';
import { Project } from '../types';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: "Mzansi Market AI",
      subtitle: "Capstone Project",
      description: "An AI-powered e-commerce platform designed to bridge the digital divide for South African artisans.",
      featured: true,
      type: "Capstone",
      tags: ["Next.js 14", "Vercel AI SDK", "RAG", "Redis", "HuggingFace"],
      link: "https://mzansimarket2.vercel.app/",
      github: "https://github.com/durksie/mzansi-Market",
      
      problemStatement: "Local artisans in South Africa struggle to reach global markets due to language barriers, lack of digital literacy, and the inability to effectively verify the authenticity of their cultural products online.",
      solutionOverview: "I architected a comprehensive platform that uses Multimodal AI to solve these issues. The system allows artisans to upload images of their products, which are automatically analyzed for cultural context and pricing suggestions. A RAG-based chatbot provides support in local languages.",
      aiFeatures: [
        "Retrieval-Augmented Generation (RAG) for cultural context aware customer support.",
        "Computer Vision for product verification and automated categorization.",
        "Voice-to-Text accessibility for artisans with low literacy."
      ],
      architecture: [
        "Frontend: Next.js 14 (App Router) for server-side rendering and performance.",
        "AI Layer: Vercel AI SDK integrating with OpenAI and HuggingFace models.",
        "Database: Redis (Upstash) for vector storage and session management.",
        "Authentication: Secure user management for both artisans and buyers."
      ],
      outcome: "Successfully deployed a prototype that reduces product listing time by 60% and provides verified cultural context for 100+ simulated products."
    },
    {
      title: "SentimentSphere",
      subtitle: "NLP Analytics Dashboard",
      description: "A real-time sentiment analysis dashboard enabling businesses to gauge emotional tone from user feedback.",
      featured: true,
      type: "AI/ML",
      tags: ["React", "NLP", "Python API", "Data Viz", "Transformers"],
      link: "https://sentimentsphere22.vercel.app/",
      github: "https://github.com/durksie/SentimentSphere22",
      
      problemStatement: "Businesses receive thousands of customer reviews but lack the tools to quickly aggregate emotional trends, leading to delayed responses to PR crises.",
      solutionOverview: "Developed an interactive dashboard that ingests text data and classifies it into granular emotional categories (Joy, Anger, Sadness, Neutral) using fine-tuned transformer models.",
      challenges: [
        "Handling slang and South African colloquialisms in text.",
        "Optimizing model inference time for the web interface."
      ],
      architecture: [
        "Frontend: React with Chart.js for visualization.",
        "Backend: Python Flask API serving a DistilBERT model.",
        "Integration: RESTful API communication for real-time analysis."
      ],
      outcome: "Provides instant visualization of sentiment trends, allowing for data-driven customer service strategies."
    },
    {
      title: "Modern Fintech Dashboard",
      subtitle: "Enterprise Financial System",
      description: "A secure, scalable financial management system featuring real-time transaction tracking and analytics.",
      featured: true,
      type: "Enterprise",
      tags: ["Node.js", "React", "Monorepo", "MySQL", "Clean Architecture"],
      github: "https://github.com/durksie/Fintech-Dashboard",
      
      problemStatement: "Traditional banking dashboards are often monolithic and slow. The goal was to build a modern, modular architecture that supports rapid feature deployment.",
      solutionOverview: "Implemented a monorepo architecture separating the core banking logic, user interface, and admin controls. Features include secure authentication, transaction history, and graphical spending analysis.",
      architecture: [
        "Architecture: Turborepo (Monorepo) for code sharing.",
        "Backend: Express.js with a service-repository pattern.",
        "Database: MySQL with optimized indexing for transaction queries."
      ],
      outcome: "Demonstrated 40% faster development cycles through shared types and components."
    },
    {
      title: "AI Resume Builder",
      subtitle: "Generative AI Tool",
      description: "An automated resume creation platform utilizing Generative AI to help users craft professional CVs.",
      featured: false,
      type: "AI/ML",
      tags: ["React", "Generative AI", "Tailwind CSS", "OpenAI API"],
      link: "https://cvgeneration-rho.vercel.app",
      github: "https://github.com/durksie/ATS-FREE-CV-GENERATOR-APP",
      
      problemStatement: "Job seekers often struggle to format their resumes correctly for Applicant Tracking Systems (ATS) or fail to highlight relevant skills effectively.",
      solutionOverview: "Built a React-based application that accepts raw user input and uses Generative AI to structure, format, and enhance the content into a professional, ATS-friendly resume layout.",
      aiFeatures: [
        "Natural Language Processing to rewrite bullet points for impact.",
        "Automated skill extraction and keyword optimization."
      ],
      outcome: "Simplifies the job application process by reducing resume creation time from hours to minutes."
    },
    {
      title: "Bias Audit Report",
      subtitle: "Data Science & Ethics",
      description: "A fairness analysis conducted on the Census Income dataset to detect and mitigate algorithmic bias.",
      featured: false,
      type: "AI/ML",
      tags: ["Python", "Pandas", "Scikit-learn", "AI Ethics", "Jupyter"],
      github: "https://github.com/durksie/GENDER-BIAS-AUDIT-REPORT",
      
      problemStatement: "Machine learning models trained on historical data often perpetuate societal biases, particularly regarding income prediction across different demographics.",
      solutionOverview: "Conducted a comprehensive audit using fairness metrics (Demographic Parity, Equalized Odds) to identify disparities. Implemented re-sampling and re-weighting strategies to mitigate bias without significantly sacrificing accuracy.",
      architecture: [
        "Analysis: Python & Pandas for data manipulation.",
        "Modeling: Scikit-learn for baseline and corrected models.",
        "Visualization: Matplotlib/Seaborn for disparity plotting."
      ],
      outcome: "Produced a detailed report highlighting specific bias metrics and demonstrating effective mitigation strategies."
    },
    {
      title: "Voucher Generation System",
      subtitle: "Management System",
      description: "A full-stack voucher management system for tracking and redeeming digital vouchers securely.",
      featured: false,
      type: "Enterprise",
      tags: ["Node.js", "Express", "React", "MySQL", "REST API"],
      github: "https://github.com/durksie/voucher-management-system",
      
      problemStatement: "Manual tracking of physical vouchers is prone to errors, duplication, and fraud, making reconciliation difficult for businesses.",
      solutionOverview: "Developed a digital system with a REST API backend that generates unique, cryptographically secure voucher codes. Includes a dashboard for issuing, tracking, and redeeming vouchers in real-time.",
      architecture: [
        "Backend: Node.js & Express REST API.",
        "Database: MySQL relational database for transactional integrity.",
        "Frontend: React admin dashboard."
      ],
      outcome: "Eliminated duplication errors and provided real-time tracking of promotional campaign performance."
    }
  ];

  return (
    <section id="projects" className="py-16 md:py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl font-bold text-slate-900">Featured Projects</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
             A mix of enterprise-grade software and AI innovations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="group reveal bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col h-full"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Card Header */}
              <div className={`p-1 h-2 bg-gradient-to-r ${
                project.type === 'Capstone' ? 'from-purple-500 to-indigo-500' :
                project.type === 'AI/ML' ? 'from-blue-500 to-cyan-500' :
                'from-emerald-500 to-teal-500'
              }`}></div>
              
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                    <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                      project.type === 'Capstone' ? 'bg-purple-100 text-purple-700' :
                      project.type === 'AI/ML' ? 'bg-blue-100 text-blue-700' :
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      {project.type}
                    </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-secondary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wide">
                  {project.subtitle}
                </p>
                
                <p className="text-slate-600 mb-6 leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="inline-flex items-center text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-md border border-slate-200">
                      <Tag size={10} className="mr-1.5" />
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="inline-flex items-center text-xs font-medium text-slate-500 bg-slate-50 px-2 py-1 rounded-md">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                <div className="mt-auto">
                    <button 
                        onClick={() => setSelectedProject(project)}
                        className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-slate-900 text-white font-medium hover:bg-secondary transition-colors"
                    >
                        <Maximize2 size={16} />
                        View Details
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Overlay */}
        {selectedProject && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
                <div 
                    className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                    onClick={() => setSelectedProject(null)}
                ></div>
                
                <div className="relative bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl animate-[fadeInUp_0.3s_ease-out_forwards]">
                    {/* Modal Header */}
                    <div className="sticky top-0 bg-white border-b border-slate-100 p-6 flex justify-between items-center z-10">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900">{selectedProject.title}</h2>
                            <p className="text-slate-500 font-medium">{selectedProject.subtitle}</p>
                        </div>
                        <button 
                            onClick={() => setSelectedProject(null)}
                            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500 hover:text-red-500"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    {/* Modal Content */}
                    <div className="p-6 sm:p-8 space-y-8">
                        {/* Links */}
                        <div className="flex flex-wrap gap-4">
                            {selectedProject.link && (
                                <a href={selectedProject.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-secondary text-white rounded-lg hover:bg-blue-600 transition-colors font-medium">
                                    <ExternalLink size={18} /> Live Demo
                                </a>
                            )}
                            {selectedProject.github && (
                                <a href={selectedProject.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium">
                                    <Github size={18} /> View Code
                                </a>
                            )}
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                                    <span className="w-1 h-6 bg-red-500 rounded-full"></span> Problem
                                </h3>
                                <p className="text-slate-600 leading-relaxed text-sm">{selectedProject.problemStatement || "Problem statement currently under review."}</p>
                            </div>
                             <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                                    <span className="w-1 h-6 bg-green-500 rounded-full"></span> Solution
                                </h3>
                                <p className="text-slate-600 leading-relaxed text-sm">{selectedProject.solutionOverview || "Solution details are being updated."}</p>
                            </div>
                        </div>

                        {selectedProject.aiFeatures && (
                            <div className="bg-blue-50/50 p-6 rounded-xl border border-blue-100">
                                <h3 className="text-lg font-bold text-slate-900 mb-4">AI Implementation Logic</h3>
                                <ul className="space-y-3">
                                    {selectedProject.aiFeatures.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0"></div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {selectedProject.architecture && (
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <Layout size={20} className="text-slate-400" /> System Architecture
                                </h3>
                                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                                    <ul className="space-y-3">
                                        {selectedProject.architecture?.map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 font-mono">
                                                <span className="text-secondary font-bold">{'>'}</span> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}

                        {selectedProject.outcome && (
                            <div className="border-t border-slate-100 pt-6">
                                <h3 className="text-lg font-bold text-slate-900 mb-2">Outcome & Impact</h3>
                                <p className="text-slate-600 italic">"{selectedProject.outcome}"</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        )}
      </div>
    </section>
  );
};

export default Projects;