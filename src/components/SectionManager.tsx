import React from 'react';
import { Eye, EyeOff, Check, Plus } from 'lucide-react';

interface SectionManagerProps {
  visibleSections: {
    summary: boolean;
    experience: boolean;
    education: boolean;
    skills: boolean;
    projects: boolean;
    certifications: boolean;
    awards: boolean;
  };
  onToggle: (section: string) => void;
}

export const SectionManager: React.FC<SectionManagerProps> = ({ visibleSections, onToggle }) => {
  const sections = [
    { id: 'summary', label: 'Professional Summary', description: 'A brief overview of your career and goals.' },
    { id: 'experience', label: 'Work Experience', description: 'Your job history and professional achievements.' },
    { id: 'projects', label: 'Projects', description: 'Key projects, side hustles, or case studies.' },
    { id: 'education', label: 'Education', description: 'Degrees, certifications, and academic info.' },
    { id: 'skills', label: 'Skills', description: 'Technical and soft skills relevant to the role.' },
    { id: 'certifications', label: 'Certifications', description: 'Professional certificates and licenses.' },
    { id: 'awards', label: 'Awards & Honors', description: 'Job performance awards, scholarships, etc.' },
  ];

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600 mb-6 animate-slide-up-fade">
        Select which sections you want to include in your resume. Hidden sections are preserved but won't appear on the final PDF.
      </p>
      
      <div className="grid grid-cols-1 gap-3">
        {sections.map((section, index) => {
          const isVisible = visibleSections[section.id as keyof typeof visibleSections];
          return (
            <button
              key={section.id}
              onClick={() => onToggle(section.id)}
              className={`
                flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-300 text-left group animate-slide-up-fade hover:scale-[1.02] active:scale-95
                ${isVisible 
                  ? 'border-blue-600 bg-blue-50 shadow-md translate-x-1' 
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                }
              `}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-center gap-4">
                <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 cubic-bezier(0.175, 0.885, 0.32, 1.275)
                    ${isVisible ? 'bg-blue-100 text-blue-600 scale-110 rotate-0 shadow-inner' : 'bg-gray-100 text-gray-400 -rotate-180'}
                `}>
                    {isVisible ? <Eye size={24}/> : <EyeOff size={24}/>}
                </div>
                <div>
                    <h4 className={`font-bold text-lg transition-colors duration-300 ${isVisible ? 'text-gray-900' : 'text-gray-500 line-through'}`}>{section.label}</h4>
                    <p className="text-xs text-gray-500">{section.description}</p>
                </div>
              </div>
              
              <div className={`
                w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-500 cubic-bezier(0.175, 0.885, 0.32, 1.275)
                ${isVisible ? 'border-blue-600 bg-blue-600 text-white scale-110' : 'border-gray-300 scale-90'}
              `}>
                {isVisible && <Check size={16} className="animate-spring-in" />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};