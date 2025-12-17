import React from 'react';
import { Code2, BrainCircuit, Database, Container, Users, Layers } from 'lucide-react';
import { SkillCategory } from '../types';

const Skills: React.FC = () => {
  const categories: SkillCategory[] = [
    {
      title: "Programming Languages",
      icon: Code2,
      skills: ["Java (SE/EE)", "Python", "TypeScript", "JavaScript (ES6+)", "SQL", "PHP"]
    },
    {
      title: "AI / ML Tools & Concepts",
      icon: BrainCircuit,
      skills: ["Vercel AI SDK", "RAG Architecture", "HuggingFace", "Pandas & NumPy", "Scikit-learn", "Prompt Engineering", "NLP"]
    },
    {
      title: "Frameworks & Libraries",
      icon: Layers,
      skills: ["Spring Boot", "Next.js 14", "React.js", "Express.js", "Node.js", "Tailwind CSS", "Hibernate"]
    },
    {
      title: "Databases & Storage",
      icon: Database,
      skills: ["MySQL", "PostgreSQL", "Redis (Vector DB)", "MongoDB", "Firebase"]
    },
    {
      title: "DevOps & Tools",
      icon: Container,
      skills: ["Git & GitHub", "Docker", "Postman", "Vercel Deployment", "Adobe Experience Manager", "Agile/Scrum"]
    },
    {
      title: "Soft Skills",
      icon: Users,
      skills: ["Problem Solving", "Technical Communication", "Project Management", "Team Collaboration", "Critical Thinking", "Adaptability"]
    }
  ];

  return (
    <section id="skills" className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl font-bold text-slate-900">Technical Competencies</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-base">
            A comprehensive overview of my technical arsenal, focused on building scalable, intelligent, and production-ready systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div 
              key={index} 
              className={`reveal bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-slate-50 text-secondary rounded-xl border border-slate-100 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  <category.icon size={26} />
                </div>
                <h3 className="font-bold text-xl text-slate-900">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-slate-50 text-slate-700 text-sm font-medium rounded-lg border border-slate-200 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;