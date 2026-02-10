import React from 'react';
import { ResumeData, TemplateId } from '../types';
import { ResumePreview } from './ResumePreview';
import { ArrowRight, Check } from 'lucide-react';

interface TemplateSelectorProps {
  data: ResumeData;
  onSelect: (template: TemplateId) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({ data, onSelect }) => {
  const templates: { id: TemplateId; name: string; description: string; color: string }[] = [
    { 
      id: 'classic', 
      name: 'Classic', 
      description: 'Timeless and ATS-friendly.',
      color: 'bg-slate-800'
    },
    { 
      id: 'modern', 
      name: 'Modern', 
      description: 'Clean structure with subtle color.',
      color: 'bg-blue-600' 
    },
    { 
      id: 'minimal', 
      name: 'Minimal', 
      description: 'Spacious and sophisticated.',
      color: 'bg-gray-900'
    },
    { 
      id: 'bold', 
      name: 'Bold', 
      description: 'High-contrast sidebar layout.',
      color: 'bg-indigo-900'
    },
    { 
      id: 'elegant', 
      name: 'Elegant', 
      description: 'Refined serif typography.',
      color: 'bg-stone-800'
    },
    { 
      id: 'creative', 
      name: 'Creative', 
      description: 'Vibrant and unique design.',
      color: 'bg-teal-600'
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-spring-in">
        <div className="text-center mb-16 animate-slide-up-fade">
            <h2 className="text-5xl font-serif font-bold text-gray-900 mb-4">Choose Your Look</h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Select a template that fits your personal brand.
            </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {templates.map((t, index) => (
                <div 
                  key={t.id} 
                  className="flex flex-col group animate-slide-up-fade"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                    <div 
                        onClick={() => onSelect(t.id)}
                        className="relative bg-white rounded-[2rem] overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] hover:shadow-[0_30px_60px_-15px_rgba(99,102,241,0.25)] transition-all duration-500 ease-out cursor-pointer h-[420px] w-full transform group-hover:-translate-y-3 group-hover:scale-[1.02] border border-slate-100 group-hover:border-brand-100"
                    >
                         {/* 
                            Scaled Preview Wrapper 
                         */}
                         <div className="absolute top-0 left-1/2 -translate-x-1/2 mt-12 origin-top transform scale-[0.38] pointer-events-none transition-all duration-700 ease-out group-hover:scale-[0.42] group-hover:translate-y-[-10px] shadow-xl group-hover:shadow-2xl rounded-sm bg-white">
                             <div className="w-[210mm] min-h-[297mm] bg-white">
                                <ResumePreview data={data} template={t.id} />
                             </div>
                         </div>
                         
                         {/* Hover Overlay */}
                         <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-10">
                            <button className="bg-gray-900 text-white px-8 py-4 rounded-full font-bold shadow-2xl transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 cubic-bezier(0.175, 0.885, 0.32, 1.275) flex items-center gap-3 hover:scale-105 active:scale-95 text-sm uppercase tracking-wide">
                                Select <ArrowRight size={16} className="text-brand-300" />
                            </button>
                         </div>
                    </div>
                    
                    <div className="mt-8 text-center px-4 transform transition-all duration-500 group-hover:-translate-y-2">
                        <h3 className="font-serif font-bold text-gray-900 text-2xl mb-2">{t.name}</h3>
                        <p className="text-sm text-slate-500 font-medium">{t.description}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
}