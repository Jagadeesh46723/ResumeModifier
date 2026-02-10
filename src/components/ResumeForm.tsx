import React from 'react';
import { ResumeData } from '../types';
import { Plus, Trash2, Eye, EyeOff, User } from 'lucide-react';

interface ResumeFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export const ResumeForm: React.FC<ResumeFormProps> = ({ data, onChange }) => {
  const handleChange = (section: keyof ResumeData, value: any) => {
    onChange({ ...data, [section]: value });
  };

  const handlePersonalInfoChange = (field: string, value: string) => {
    handleChange('personalInfo', { ...data.personalInfo, [field]: value });
  };

  const updateArrayItem = (section: 'experience' | 'education' | 'projects' | 'certifications' | 'awards', index: number, field: string, value: any) => {
    const newArray = [...(data[section] || [])];
    // @ts-ignore - dynamic access
    newArray[index] = { ...newArray[index], [field]: value };
    handleChange(section, newArray);
  };

  const deleteArrayItem = (section: 'experience' | 'education' | 'projects' | 'certifications' | 'awards', index: number) => {
    const newArray = [...(data[section] || [])];
    newArray.splice(index, 1);
    handleChange(section, newArray);
  };

  const addArrayItem = (section: 'experience' | 'education' | 'projects' | 'certifications' | 'awards') => {
    let newItem;
    switch(section) {
        case 'experience':
            newItem = { id: Date.now().toString(), company: 'New Company', position: 'Position', startDate: '', endDate: '', description: [''] };
            break;
        case 'education':
            newItem = { id: Date.now().toString(), institution: 'New School', degree: 'Degree', startDate: '', endDate: '', description: '' };
            break;
        case 'projects':
            newItem = { id: Date.now().toString(), name: 'Project Name', description: '', technologies: [], link: '' };
            break;
        case 'certifications':
            newItem = { id: Date.now().toString(), name: 'Certification Name', issuer: 'Issuer', date: '' };
            break;
        case 'awards':
            newItem = { id: Date.now().toString(), title: 'Award Title', issuer: 'Issuer', date: '', description: '' };
            break;
    }
    
    // @ts-ignore
    handleChange(section, [...(data[section] || []), newItem]);
  };

  const toggleSection = (sectionName: keyof typeof data.visibleSections) => {
    handleChange('visibleSections', {
      ...data.visibleSections,
      [sectionName]: !data.visibleSections[sectionName]
    });
  };

  return (
    <div className="space-y-8">
      
      {/* Personal Info - Always Visible */}
      <div className="p-8 bg-white rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-slate-100">
        <h3 className="text-xl font-serif font-bold text-gray-900 mb-6 flex items-center gap-3">
            <div className="p-2 bg-brand-50 rounded-lg text-brand-600">
                <User size={20}/> 
            </div>
            Personal Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input label="Full Name" value={data.personalInfo?.fullName || ''} onChange={(v) => handlePersonalInfoChange('fullName', v)} />
          <Input label="Job Title" value={data.personalInfo?.title || ''} onChange={(v) => handlePersonalInfoChange('title', v)} />
          <Input label="Email" value={data.personalInfo?.email || ''} onChange={(v) => handlePersonalInfoChange('email', v)} />
          <Input label="Phone" value={data.personalInfo?.phone || ''} onChange={(v) => handlePersonalInfoChange('phone', v)} />
          <Input label="Location" value={data.personalInfo?.location || ''} onChange={(v) => handlePersonalInfoChange('location', v)} />
          <Input label="LinkedIn" value={data.personalInfo?.linkedin || ''} onChange={(v) => handlePersonalInfoChange('linkedin', v)} />
          <Input label="Website" value={data.personalInfo?.website || ''} onChange={(v) => handlePersonalInfoChange('website', v)} />
        </div>
      </div>

      {/* Sections with Toggles */}
      
      <SectionWrapper 
        title="Professional Summary" 
        isVisible={data.visibleSections.summary} 
        onToggle={() => toggleSection('summary')}
      >
        <textarea
          className="w-full p-4 border-0 bg-slate-50 rounded-xl focus:ring-2 focus:ring-brand-500 transition-all duration-300 text-gray-900 placeholder-gray-400 focus:bg-white shadow-inner resize-none leading-relaxed"
          rows={5}
          value={data.summary || ''}
          onChange={(e) => handleChange('summary', e.target.value)}
          placeholder="Briefly describe your professional background and key achievements..."
        />
      </SectionWrapper>

      <SectionWrapper 
        title="Experience" 
        isVisible={data.visibleSections.experience} 
        onToggle={() => toggleSection('experience')}
        onAdd={() => addArrayItem('experience')}
      >
         <div className="space-y-6">
          {(data.experience || []).map((exp, idx) => (
            <div key={exp.id || idx} className="p-6 bg-white rounded-2xl border border-slate-200 relative group transition-all duration-300 hover:border-brand-300 hover:shadow-lg hover:-translate-y-1 animate-spring-in">
              <button 
                onClick={() => deleteArrayItem('experience', idx)}
                className="absolute top-4 right-4 text-slate-300 hover:text-red-500 bg-transparent hover:bg-red-50 p-2 rounded-lg transition-all hover:scale-110 active:scale-90"
                title="Delete Entry"
              >
                <Trash2 size={16} />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5 pr-10">
                <Input label="Company" value={exp.company} onChange={(v) => updateArrayItem('experience', idx, 'company', v)} />
                <Input label="Position" value={exp.position} onChange={(v) => updateArrayItem('experience', idx, 'position', v)} />
                <Input label="Start Date" value={exp.startDate} onChange={(v) => updateArrayItem('experience', idx, 'startDate', v)} />
                <Input label="End Date" value={exp.endDate} onChange={(v) => updateArrayItem('experience', idx, 'endDate', v)} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-2 pl-1">Key Achievements</label>
                <textarea
                  className="w-full p-4 border-0 bg-slate-50 rounded-xl text-sm min-h-[120px] text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-brand-500 transition-all duration-300 focus:bg-white shadow-inner"
                  value={Array.isArray(exp.description) ? exp.description.join('\n') : (exp.description || '')}
                  onChange={(e) => updateArrayItem('experience', idx, 'description', e.target.value.split('\n'))}
                  placeholder="- Achieved X by doing Y..."
                />
              </div>
            </div>
          ))}
          {(data.experience || []).length === 0 && (
              <div className="text-center py-12 text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl animate-spring-in hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-500 transition-colors cursor-pointer" onClick={() => addArrayItem('experience')}>
                  <div className="mb-2 font-medium">Click to add your first role</div>
                  <Plus className="mx-auto opacity-50" />
              </div>
          )}
        </div>
      </SectionWrapper>

      <SectionWrapper 
        title="Projects" 
        isVisible={data.visibleSections.projects} 
        onToggle={() => toggleSection('projects')}
        onAdd={() => addArrayItem('projects')}
      >
        <div className="space-y-6">
          {(data.projects || []).map((proj, idx) => (
            <div key={proj.id || idx} className="p-6 bg-white rounded-2xl border border-slate-200 relative group transition-all duration-300 hover:border-brand-300 hover:shadow-lg hover:-translate-y-1 animate-spring-in">
              <button 
                onClick={() => deleteArrayItem('projects', idx)}
                className="absolute top-4 right-4 text-slate-300 hover:text-red-500 bg-transparent hover:bg-red-50 p-2 rounded-lg transition-all hover:scale-110 active:scale-90"
              >
                <Trash2 size={16} />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5 pr-10">
                <Input label="Project Name" value={proj.name} onChange={(v) => updateArrayItem('projects', idx, 'name', v)} />
                <Input label="Link (Optional)" value={proj.link || ''} onChange={(v) => updateArrayItem('projects', idx, 'link', v)} />
              </div>
              <div className="mb-5">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-2 pl-1">Technologies</label>
                <input
                  type="text"
                  className="w-full p-4 border-0 bg-slate-50 rounded-xl focus:ring-2 focus:ring-brand-500 transition-all duration-300 text-gray-900 placeholder-gray-400 focus:bg-white shadow-inner"
                  value={(proj.technologies || []).join(', ')}
                  onChange={(e) => updateArrayItem('projects', idx, 'technologies', e.target.value.split(',').map(t => t.trim()))}
                  placeholder="React, Node.js, AWS..."
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-2 pl-1">Description</label>
                <textarea
                  className="w-full p-4 border-0 bg-slate-50 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-brand-500 transition-all duration-300 focus:bg-white shadow-inner"
                  rows={3}
                  value={proj.description || ''}
                  onChange={(e) => updateArrayItem('projects', idx, 'description', e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper 
        title="Skills" 
        isVisible={data.visibleSections.skills} 
        onToggle={() => toggleSection('skills')}
      >
        <textarea
          className="w-full p-4 border-0 bg-slate-50 rounded-xl focus:ring-2 focus:ring-brand-500 transition-all duration-300 text-gray-900 placeholder-gray-400 focus:bg-white shadow-inner focus:animate-rubber-band"
          rows={3}
          value={(data.skills || []).join(', ')}
          onChange={(e) => handleChange('skills', e.target.value.split(',').map(s => s.trim()))}
          placeholder="Comma separated skills (e.g. React, Node.js, Leadership)"
        />
      </SectionWrapper>

      <SectionWrapper 
        title="Education" 
        isVisible={data.visibleSections.education} 
        onToggle={() => toggleSection('education')}
        onAdd={() => addArrayItem('education')}
      >
        <div className="space-y-6">
          {(data.education || []).map((edu, idx) => (
            <div key={edu.id || idx} className="p-6 bg-white rounded-2xl border border-slate-200 relative group transition-all duration-300 hover:border-brand-300 hover:shadow-lg hover:-translate-y-1 animate-spring-in">
              <button 
                onClick={() => deleteArrayItem('education', idx)}
                className="absolute top-4 right-4 text-slate-300 hover:text-red-500 bg-transparent hover:bg-red-50 p-2 rounded-lg transition-all hover:scale-110 active:scale-90"
              >
                <Trash2 size={16} />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pr-10">
                <Input label="Institution" value={edu.institution} onChange={(v) => updateArrayItem('education', idx, 'institution', v)} />
                <Input label="Degree" value={edu.degree} onChange={(v) => updateArrayItem('education', idx, 'degree', v)} />
                <Input label="Start Date" value={edu.startDate} onChange={(v) => updateArrayItem('education', idx, 'startDate', v)} />
                <Input label="End Date" value={edu.endDate} onChange={(v) => updateArrayItem('education', idx, 'endDate', v)} />
              </div>
              <div className="mt-5">
                 <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-2 pl-1">Description (Optional)</label>
                 <textarea
                  className="w-full p-4 border-0 bg-slate-50 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-brand-500 transition-all duration-300 focus:bg-white shadow-inner"
                  rows={2}
                  value={edu.description || ''}
                  onChange={(e) => updateArrayItem('education', idx, 'description', e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper 
        title="Certifications" 
        isVisible={data.visibleSections.certifications} 
        onToggle={() => toggleSection('certifications')}
        onAdd={() => addArrayItem('certifications')}
      >
        <div className="space-y-6">
          {(data.certifications || []).map((cert, idx) => (
            <div key={cert.id || idx} className="p-6 bg-white rounded-2xl border border-slate-200 relative group transition-all duration-300 hover:border-brand-300 hover:shadow-lg hover:-translate-y-1 animate-spring-in">
              <button 
                onClick={() => deleteArrayItem('certifications', idx)}
                className="absolute top-4 right-4 text-slate-300 hover:text-red-500 bg-transparent hover:bg-red-50 p-2 rounded-lg transition-all hover:scale-110 active:scale-90"
              >
                <Trash2 size={16} />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pr-10">
                <Input label="Certification Name" value={cert.name} onChange={(v) => updateArrayItem('certifications', idx, 'name', v)} />
                <Input label="Issuing Organization" value={cert.issuer} onChange={(v) => updateArrayItem('certifications', idx, 'issuer', v)} />
                <Input label="Date" value={cert.date} onChange={(v) => updateArrayItem('certifications', idx, 'date', v)} />
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper 
        title="Awards" 
        isVisible={data.visibleSections.awards} 
        onToggle={() => toggleSection('awards')}
        onAdd={() => addArrayItem('awards')}
      >
        <div className="space-y-6">
          {(data.awards || []).map((award, idx) => (
            <div key={award.id || idx} className="p-6 bg-white rounded-2xl border border-slate-200 relative group transition-all duration-300 hover:border-brand-300 hover:shadow-lg hover:-translate-y-1 animate-spring-in">
              <button 
                onClick={() => deleteArrayItem('awards', idx)}
                className="absolute top-4 right-4 text-slate-300 hover:text-red-500 bg-transparent hover:bg-red-50 p-2 rounded-lg transition-all hover:scale-110 active:scale-90"
              >
                <Trash2 size={16} />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5 pr-10">
                <Input label="Award Title" value={award.title} onChange={(v) => updateArrayItem('awards', idx, 'title', v)} />
                <Input label="Issuer" value={award.issuer} onChange={(v) => updateArrayItem('awards', idx, 'issuer', v)} />
                <Input label="Date" value={award.date} onChange={(v) => updateArrayItem('awards', idx, 'date', v)} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-2 pl-1">Description (Optional)</label>
                 <textarea
                  className="w-full p-4 border-0 bg-slate-50 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-brand-500 transition-all duration-300 focus:bg-white shadow-inner"
                  rows={2}
                  value={award.description || ''}
                  onChange={(e) => updateArrayItem('awards', idx, 'description', e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

    </div>
  );
};

const SectionWrapper: React.FC<{ 
    title: string; 
    isVisible: boolean; 
    onToggle: () => void; 
    onAdd?: () => void;
    children: React.ReactNode 
}> = ({ title, isVisible, onToggle, onAdd, children }) => {
    return (
        <div className={`bg-white rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border transition-all duration-500 ease-in-out ${isVisible ? 'border-slate-200 translate-y-0 opacity-100' : 'border-transparent opacity-60 hidden'}`}>
            <div className="flex items-center justify-between p-6 bg-white rounded-t-2xl border-b border-slate-50 group">
                <div 
                    className="flex items-center gap-4 cursor-pointer select-none"
                    onClick={onToggle}
                >
                    <div className={`text-slate-400 transition-all duration-500 cubic-bezier(0.175, 0.885, 0.32, 1.275) group-hover:scale-125 ${isVisible ? 'text-brand-600 rotate-0' : '-rotate-180 text-slate-300'}`}>
                        {isVisible ? <Eye size={22} /> : <EyeOff size={22} />}
                    </div>
                    <h3 className={`font-serif font-bold text-xl transition-all duration-300 ${isVisible ? 'text-gray-900 translate-x-0' : 'text-slate-400 line-through translate-x-2'}`}>
                        {title}
                    </h3>
                </div>
                
                {isVisible && onAdd && (
                    <button 
                        onClick={onAdd}
                        className="text-xs font-bold uppercase tracking-wide flex items-center gap-2 text-brand-600 bg-brand-50 hover:bg-brand-600 hover:text-white px-4 py-2 rounded-lg transition-all duration-300 active:scale-95"
                    >
                        <Plus size={16} className="transition-transform duration-300 group-hover:rotate-90" /> Add Item
                    </button>
                )}
            </div>
            
            {isVisible && (
                <div className="p-6 bg-slate-50/50 rounded-b-2xl animate-slide-up-fade">
                    {children}
                </div>
            )}
        </div>
    );
};

const Input: React.FC<{ label: string; value: string; onChange: (v: string) => void }> = ({ label, value, onChange }) => (
  <div>
    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-2 pl-1">{label}</label>
    <input
      type="text"
      className="w-full p-4 border-0 bg-slate-50 rounded-xl focus:ring-2 focus:ring-brand-500 transition-all duration-300 text-gray-900 placeholder-gray-400 focus:scale-[1.01] focus:bg-white shadow-inner outline-none"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);