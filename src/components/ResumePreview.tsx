import React from 'react';
import { ResumeData, TemplateId } from '../types';
import { MapPin, Mail, Phone, Globe, Linkedin, ExternalLink, Award, Code, Briefcase, GraduationCap, FileBadge } from 'lucide-react';

interface ResumePreviewProps {
  data: ResumeData;
  template: TemplateId;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data, template }) => {
  const containerClass = "w-full h-full bg-white shadow-lg print:shadow-none min-h-[297mm] print:min-h-0 print:h-auto overflow-hidden print:overflow-visible text-sm relative";
  
  // Safe array access helpers
  const getArray = (arr: any) => Array.isArray(arr) ? arr : [];

  // Visual Page Break Guide (Hidden during PDF generation via class 'preview-only')
  const PageBreakGuide = () => (
      <div 
        className="absolute inset-0 pointer-events-none z-50 preview-only" 
        style={{
            backgroundImage: 'repeating-linear-gradient(to bottom, transparent, transparent calc(297mm - 1px), #94a3b8 calc(297mm - 1px), #94a3b8 297mm)'
        }}
      ></div>
  );

  // --- BOLD TEMPLATE ---
  if (template === 'bold') {
    return (
      <div className={`${containerClass} font-sans flex flex-row print:flex-row min-h-[297mm]`} id="resume-preview">
        <PageBreakGuide />
        {/* Sidebar */}
        <aside className="w-[32%] bg-slate-900 text-white p-8 flex flex-col gap-8 print:bg-slate-900 print:text-white">
           <div className="mb-4 break-inside-avoid">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center text-2xl font-bold mb-6">
                  {(data.personalInfo?.fullName || '').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-700 pb-2">Contact</h2>
              <div className="space-y-3 text-sm text-slate-300">
                {data.personalInfo?.email && <div className="flex items-center gap-2"><Mail size={14}/> <span className="break-all">{data.personalInfo.email}</span></div>}
                {data.personalInfo?.phone && <div className="flex items-center gap-2"><Phone size={14}/> <span>{data.personalInfo.phone}</span></div>}
                {data.personalInfo?.location && <div className="flex items-center gap-2"><MapPin size={14}/> <span>{data.personalInfo.location}</span></div>}
                {data.personalInfo?.linkedin && <div className="flex items-center gap-2"><Linkedin size={14}/> <span className="truncate">{data.personalInfo.linkedin.replace(/^https?:\/\//, '')}</span></div>}
                {data.personalInfo?.website && <div className="flex items-center gap-2"><Globe size={14}/> <span className="truncate">{data.personalInfo.website.replace(/^https?:\/\//, '')}</span></div>}
              </div>
           </div>

           {data.visibleSections?.education && getArray(data.education).length > 0 && (
             <div className="break-inside-avoid">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-700 pb-2">Education</h2>
                <div className="space-y-4">
                   {getArray(data.education).map((edu, i) => (
                      <div key={i} className="break-inside-avoid">
                         <div className="font-bold text-white">{edu.institution}</div>
                         <div className="text-slate-400 text-xs mb-1">{edu.degree}</div>
                         <div className="text-slate-500 text-xs italic">{edu.startDate} – {edu.endDate}</div>
                      </div>
                   ))}
                </div>
             </div>
           )}

           {data.visibleSections?.skills && getArray(data.skills).length > 0 && (
             <div className="break-inside-avoid">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-700 pb-2">Skills</h2>
                <div className="flex flex-wrap gap-2">
                   {getArray(data.skills).map((skill, i) => (
                      <span key={i} className="bg-slate-800 px-2 py-1 rounded text-xs text-slate-200 border border-slate-700 break-inside-avoid">
                         {skill}
                      </span>
                   ))}
                </div>
             </div>
           )}

           {data.visibleSections?.certifications && getArray(data.certifications).length > 0 && (
              <div className="break-inside-avoid">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-700 pb-2">Certifications</h2>
                  <div className="space-y-3">
                      {getArray(data.certifications).map((cert, i) => (
                          <div key={i} className="break-inside-avoid">
                              <div className="font-bold text-white text-sm">{cert.name}</div>
                              <div className="text-slate-400 text-xs">{cert.issuer}</div>
                              <div className="text-slate-500 text-[10px]">{cert.date}</div>
                          </div>
                      ))}
                  </div>
              </div>
           )}
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-10 space-y-8 bg-white">
            <header className="break-inside-avoid">
               <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight uppercase leading-none mb-2">{data.personalInfo?.fullName}</h1>
               <p className="text-xl text-blue-600 font-medium tracking-wide">{data.personalInfo?.title}</p>
            </header>

            {data.visibleSections?.summary && data.summary && (
              <section className="break-inside-avoid">
                 <p className="text-slate-600 leading-relaxed text-justify">{data.summary}</p>
              </section>
            )}

            {data.visibleSections?.experience && getArray(data.experience).length > 0 && (
               <section>
                  <h3 className="text-lg font-bold text-slate-900 uppercase tracking-widest border-b-2 border-slate-100 pb-2 mb-6 flex items-center gap-2">
                     <span className="text-blue-600"><Briefcase size={20}/></span> Experience
                  </h3>
                  <div className="space-y-8">
                     {getArray(data.experience).map((exp, i) => (
                        <div key={i} className="relative border-l-2 border-slate-200 pl-6 pb-2 break-inside-avoid">
                           <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-100 border-2 border-blue-500"></div>
                           <div className="flex justify-between items-baseline mb-1">
                              <h4 className="font-bold text-slate-900 text-lg">{exp.position}</h4>
                              <span className="text-xs font-bold text-slate-400 uppercase bg-slate-50 px-2 py-1 rounded">{exp.startDate} – {exp.endDate}</span>
                           </div>
                           <div className="text-blue-600 font-semibold text-sm mb-3">{exp.company}</div>
                           <ul className="space-y-2">
                              {getArray(exp.description).map((d: string, j: number) => (
                                 <li key={j} className="text-sm text-slate-600 leading-relaxed flex items-start gap-2 break-inside-avoid">
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0"></span>
                                    <span>{d}</span>
                                 </li>
                              ))}
                           </ul>
                        </div>
                     ))}
                  </div>
               </section>
            )}

            {data.visibleSections?.projects && getArray(data.projects).length > 0 && (
               <section>
                  <h3 className="text-lg font-bold text-slate-900 uppercase tracking-widest border-b-2 border-slate-100 pb-2 mb-6 flex items-center gap-2">
                     <span className="text-blue-600"><Code size={20}/></span> Projects
                  </h3>
                  <div className="grid grid-cols-1 gap-6">
                     {getArray(data.projects).map((proj, i) => (
                        <div key={i} className="bg-slate-50 p-4 rounded-lg border border-slate-100 break-inside-avoid">
                           <div className="flex justify-between items-center mb-2">
                              <h4 className="font-bold text-slate-900">{proj.name}</h4>
                              {proj.link && <span className="text-xs text-blue-500 underline">{proj.link}</span>}
                           </div>
                           <p className="text-sm text-slate-600 mb-3">{proj.description}</p>
                           <div className="flex flex-wrap gap-2">
                              {getArray(proj.technologies).map((t, k) => (
                                 <span key={k} className="text-[10px] font-bold uppercase tracking-wider bg-white text-slate-500 px-2 py-1 rounded border border-slate-200">{t}</span>
                              ))}
                           </div>
                        </div>
                     ))}
                  </div>
               </section>
            )}

            {data.visibleSections?.awards && getArray(data.awards).length > 0 && (
                <section>
                    <h3 className="text-lg font-bold text-slate-900 uppercase tracking-widest border-b-2 border-slate-100 pb-2 mb-6 flex items-center gap-2">
                        <span className="text-blue-600"><Award size={20}/></span> Honors & Awards
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                        {getArray(data.awards).map((award, i) => (
                            <div key={i} className="flex flex-col break-inside-avoid">
                                <div className="flex justify-between items-baseline">
                                    <h4 className="font-bold text-slate-900">{award.title}</h4>
                                    <span className="text-xs text-slate-400 font-bold">{award.date}</span>
                                </div>
                                <div className="text-sm text-blue-600 font-medium">{award.issuer}</div>
                                {award.description && <p className="text-sm text-slate-600 mt-1">{award.description}</p>}
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </main>
      </div>
    );
  }

  // --- ELEGANT TEMPLATE ---
  if (template === 'elegant') {
    return (
      <div className={`${containerClass} font-serif p-14 bg-[#faf9f6]`} id="resume-preview">
         <PageBreakGuide />
         <header className="text-center mb-10 break-inside-avoid">
            <h1 className="text-5xl text-stone-800 mb-4 font-normal tracking-tight">{data.personalInfo?.fullName}</h1>
            <div className="flex items-center justify-center gap-3 text-stone-600 italic mb-6">
               <span className="h-px w-8 bg-stone-300"></span>
               <span className="text-lg">{data.personalInfo?.title}</span>
               <span className="h-px w-8 bg-stone-300"></span>
            </div>
            <div className="flex justify-center flex-wrap gap-4 text-xs font-sans tracking-widest uppercase text-stone-500">
                {data.personalInfo?.location && <span>{data.personalInfo.location}</span>}
                {data.personalInfo?.phone && <span>{data.personalInfo.phone}</span>}
                {data.personalInfo?.email && <span>{data.personalInfo.email}</span>}
                {data.personalInfo?.linkedin && <span>{data.personalInfo.linkedin.replace(/^https?:\/\//, '')}</span>}
            </div>
         </header>

         {data.visibleSections?.summary && data.summary && (
            <section className="mb-10 text-center max-w-2xl mx-auto break-inside-avoid">
               <p className="text-stone-700 leading-8">{data.summary}</p>
            </section>
         )}

         {/* Two Column Layout for Main Content */}
         <div className="grid grid-cols-12 gap-10">
             
             {/* Left Col - Experience & Projects & Awards */}
             <div className="col-span-8 space-y-10">
                {data.visibleSections?.experience && getArray(data.experience).length > 0 && (
                   <section>
                      <h3 className="text-center font-sans text-xs font-bold uppercase tracking-[0.2em] text-stone-400 mb-6 flex items-center gap-4">
                         <span className="flex-1 h-px bg-stone-200"></span> Experience <span className="flex-1 h-px bg-stone-200"></span>
                      </h3>
                      <div className="space-y-8">
                         {getArray(data.experience).map((exp, i) => (
                            <div key={i} className="break-inside-avoid">
                               <div className="flex justify-between items-baseline mb-1">
                                  <h4 className="text-lg font-bold text-stone-800">{exp.company}</h4>
                                  <span className="font-sans text-xs text-stone-500">{exp.startDate} – {exp.endDate}</span>
                               </div>
                               <div className="text-stone-600 italic mb-3">{exp.position}</div>
                               <ul className="list-disc ml-5 space-y-1 text-stone-700 text-sm leading-relaxed marker:text-stone-300">
                                  {getArray(exp.description).map((d: string, j: number) => <li key={j} className="break-inside-avoid">{d}</li>)}
                               </ul>
                            </div>
                         ))}
                      </div>
                   </section>
                )}

                {data.visibleSections?.projects && getArray(data.projects).length > 0 && (
                   <section>
                      <h3 className="text-center font-sans text-xs font-bold uppercase tracking-[0.2em] text-stone-400 mb-6 flex items-center gap-4">
                         <span className="flex-1 h-px bg-stone-200"></span> Projects <span className="flex-1 h-px bg-stone-200"></span>
                      </h3>
                      <div className="space-y-6">
                         {getArray(data.projects).map((proj, i) => (
                            <div key={i} className="break-inside-avoid">
                               <div className="flex justify-between items-baseline mb-1">
                                  <h4 className="font-bold text-stone-800">{proj.name}</h4>
                                  {proj.link && <span className="text-xs font-sans text-stone-400">{proj.link}</span>}
                               </div>
                               <p className="text-sm text-stone-700 mb-2">{proj.description}</p>
                               <p className="text-xs font-sans text-stone-500">Stack: {getArray(proj.technologies).join(', ')}</p>
                            </div>
                         ))}
                      </div>
                   </section>
                )}

                {data.visibleSections?.awards && getArray(data.awards).length > 0 && (
                   <section>
                       <h3 className="text-center font-sans text-xs font-bold uppercase tracking-[0.2em] text-stone-400 mb-6 flex items-center gap-4">
                           <span className="flex-1 h-px bg-stone-200"></span> Awards <span className="flex-1 h-px bg-stone-200"></span>
                       </h3>
                       <div className="space-y-4">
                           {getArray(data.awards).map((award, i) => (
                               <div key={i} className="break-inside-avoid">
                                   <div className="flex justify-between items-baseline">
                                       <h4 className="font-bold text-stone-800">{award.title}</h4>
                                       <span className="font-sans text-xs text-stone-500">{award.date}</span>
                                   </div>
                                   <div className="text-sm text-stone-600 italic">{award.issuer}</div>
                                   {award.description && <p className="text-sm text-stone-700 mt-1">{award.description}</p>}
                               </div>
                           ))}
                       </div>
                   </section>
                )}
             </div>

             {/* Right Col - Education & Skills & Certs */}
             <div className="col-span-4 space-y-10 pt-2 border-l border-stone-200 pl-8">
                {data.visibleSections?.education && getArray(data.education).length > 0 && (
                   <section>
                      <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-stone-400 mb-6">Education</h3>
                      <div className="space-y-6">
                         {getArray(data.education).map((edu, i) => (
                            <div key={i} className="break-inside-avoid">
                               <div className="font-bold text-stone-800">{edu.institution}</div>
                               <div className="text-sm text-stone-600 italic mt-1">{edu.degree}</div>
                               <div className="text-xs font-sans text-stone-400 mt-2">{edu.startDate} – {edu.endDate}</div>
                            </div>
                         ))}
                      </div>
                   </section>
                )}

                {data.visibleSections?.certifications && getArray(data.certifications).length > 0 && (
                   <section>
                      <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-stone-400 mb-6">Certifications</h3>
                      <div className="space-y-4">
                          {getArray(data.certifications).map((cert, i) => (
                              <div key={i} className="break-inside-avoid">
                                  <div className="font-bold text-stone-800 text-sm">{cert.name}</div>
                                  <div className="text-xs text-stone-600 mt-0.5">{cert.issuer}</div>
                                  <div className="text-[10px] font-sans text-stone-400 mt-1">{cert.date}</div>
                              </div>
                          ))}
                      </div>
                   </section>
                )}

                {data.visibleSections?.skills && getArray(data.skills).length > 0 && (
                   <section>
                      <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-stone-400 mb-6">Skills</h3>
                      <div className="flex flex-wrap gap-x-2 gap-y-3">
                         {getArray(data.skills).map((skill, i) => (
                            <span key={i} className="text-sm text-stone-700 border-b border-stone-200 pb-0.5 break-inside-avoid">{skill}</span>
                         ))}
                      </div>
                   </section>
                )}
             </div>
         </div>
      </div>
    );
  }

  // --- CREATIVE TEMPLATE ---
  if (template === 'creative') {
    return (
      <div className={`${containerClass} font-sans bg-white`} id="resume-preview">
         <PageBreakGuide />
         {/* Top Banner */}
         <header className="bg-teal-600 text-white p-10 print:bg-teal-600 print:text-white break-inside-avoid">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
               <div>
                  <h1 className="text-5xl font-bold tracking-tight mb-2">{data.personalInfo?.fullName}</h1>
                  <p className="text-xl text-teal-100 font-light">{data.personalInfo?.title}</p>
               </div>
               <div className="text-right text-sm text-teal-50 space-y-1">
                  {data.personalInfo?.email && <div className="font-medium">{data.personalInfo.email}</div>}
                  {data.personalInfo?.phone && <div>{data.personalInfo.phone}</div>}
                  {data.personalInfo?.location && <div>{data.personalInfo.location}</div>}
                  {data.personalInfo?.website && <div className="opacity-80">{data.personalInfo.website.replace(/^https?:\/\//, '')}</div>}
               </div>
            </div>
         </header>

         <div className="p-10 grid grid-cols-12 gap-10">
            {/* Main Column */}
            <div className="col-span-8 space-y-10">
               {data.visibleSections?.summary && data.summary && (
                  <section className="break-inside-avoid">
                     <h3 className="text-teal-600 font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-teal-600"></span> Profile
                     </h3>
                     <p className="text-slate-600 leading-7">{data.summary}</p>
                  </section>
               )}

               {data.visibleSections?.experience && getArray(data.experience).length > 0 && (
                  <section>
                     <h3 className="text-teal-600 font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-teal-600"></span> Work History
                     </h3>
                     <div className="space-y-8 border-l-2 border-teal-100 pl-6 ml-1">
                        {getArray(data.experience).map((exp, i) => (
                           <div key={i} className="relative break-inside-avoid">
                              <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-teal-600 bg-white"></span>
                              <div className="flex justify-between items-baseline mb-1">
                                 <h4 className="text-xl font-bold text-slate-800">{exp.company}</h4>
                              </div>
                              <div className="flex items-center gap-3 mb-3 text-sm">
                                 <span className="font-bold text-teal-600">{exp.position}</span>
                                 <span className="text-slate-400">•</span>
                                 <span className="text-slate-500 italic">{exp.startDate} – {exp.endDate}</span>
                              </div>
                              <ul className="space-y-2">
                                 {getArray(exp.description).map((d: string, j: number) => (
                                    <li key={j} className="text-slate-600 text-sm leading-relaxed break-inside-avoid">{d}</li>
                                 ))}
                              </ul>
                           </div>
                        ))}
                     </div>
                  </section>
               )}

               {data.visibleSections?.projects && getArray(data.projects).length > 0 && (
                  <section>
                     <h3 className="text-teal-600 font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-teal-600"></span> Projects
                     </h3>
                     <div className="grid grid-cols-2 gap-4">
                        {getArray(data.projects).map((proj, i) => (
                           <div key={i} className="bg-slate-50 p-4 rounded-lg border-t-4 border-teal-400 shadow-sm break-inside-avoid">
                              <h4 className="font-bold text-slate-800 mb-1">{proj.name}</h4>
                              {proj.link && <div className="text-xs text-teal-600 mb-2 truncate">{proj.link}</div>}
                              <p className="text-xs text-slate-600 line-clamp-3 mb-3">{proj.description}</p>
                              <div className="flex flex-wrap gap-1">
                                 {getArray(proj.technologies).slice(0, 4).map((t: string, k: number) => (
                                    <span key={k} className="text-[10px] bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-500">{t}</span>
                                 ))}
                              </div>
                           </div>
                        ))}
                     </div>
                  </section>
               )}

               {data.visibleSections?.awards && getArray(data.awards).length > 0 && (
                   <section>
                       <h3 className="text-teal-600 font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                           <span className="w-2 h-2 rounded-full bg-teal-600"></span> Awards
                       </h3>
                       <div className="space-y-4">
                           {getArray(data.awards).map((award, i) => (
                               <div key={i} className="bg-slate-50 p-4 rounded-xl border border-teal-50 break-inside-avoid">
                                   <div className="flex justify-between items-start">
                                       <div>
                                           <h4 className="font-bold text-slate-800">{award.title}</h4>
                                           <div className="text-sm text-teal-700">{award.issuer}</div>
                                       </div>
                                       <span className="text-xs font-bold text-slate-400 bg-white px-2 py-1 rounded">{award.date}</span>
                                   </div>
                                   {award.description && <p className="text-sm text-slate-600 mt-2">{award.description}</p>}
                               </div>
                           ))}
                       </div>
                   </section>
               )}
            </div>

            {/* Side Column */}
            <div className="col-span-4 space-y-10">
               {data.visibleSections?.skills && getArray(data.skills).length > 0 && (
                  <section className="bg-slate-50 p-6 rounded-2xl break-inside-avoid">
                     <h3 className="text-teal-600 font-bold uppercase tracking-wider mb-4">Skills</h3>
                     <div className="flex flex-wrap gap-2">
                        {getArray(data.skills).map((skill, i) => (
                           <span key={i} className="bg-white px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-700 shadow-sm border border-slate-100 break-inside-avoid">
                              {skill}
                           </span>
                        ))}
                     </div>
                  </section>
               )}

               {data.visibleSections?.education && getArray(data.education).length > 0 && (
                  <section>
                     <h3 className="text-teal-600 font-bold uppercase tracking-wider mb-4 pl-2">Education</h3>
                     <div className="space-y-6">
                        {getArray(data.education).map((edu, i) => (
                           <div key={i} className="bg-slate-50 p-4 rounded-xl border-l-4 border-teal-200 break-inside-avoid">
                              <div className="font-bold text-slate-800 leading-tight">{edu.institution}</div>
                              <div className="text-sm text-teal-700 mt-1 font-medium">{edu.degree}</div>
                              <div className="text-xs text-slate-400 mt-2 uppercase tracking-wide">{edu.startDate} – {edu.endDate}</div>
                           </div>
                        ))}
                     </div>
                  </section>
               )}

               {data.visibleSections?.certifications && getArray(data.certifications).length > 0 && (
                   <section>
                       <h3 className="text-teal-600 font-bold uppercase tracking-wider mb-4 pl-2">Certifications</h3>
                       <div className="space-y-4">
                           {getArray(data.certifications).map((cert, i) => (
                               <div key={i} className="border-b border-slate-100 pb-3 last:border-0 break-inside-avoid">
                                   <div className="font-bold text-slate-800 text-sm">{cert.name}</div>
                                   <div className="text-xs text-teal-600">{cert.issuer}</div>
                                   <div className="text-xs text-slate-400 mt-1">{cert.date}</div>
                               </div>
                           ))}
                       </div>
                   </section>
               )}
            </div>
         </div>
      </div>
    );
  }
  
  // --- MODERN TEMPLATE (Existing) ---
  if (template === 'modern') {
    return (
      <div className={`${containerClass} font-sans flex flex-col print:block`} id="resume-preview">
        <PageBreakGuide />
        {/* Header */}
        <header className="bg-slate-800 text-white p-8 print:bg-slate-800 print:text-white break-inside-avoid">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold uppercase tracking-wide">{data.personalInfo?.fullName}</h1>
              <p className="text-lg text-blue-300 mt-1">{data.personalInfo?.title}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm text-slate-300">
            {data.personalInfo?.email && <span className="flex items-center gap-1.5"><Mail size={14}/> {data.personalInfo.email}</span>}
            {data.personalInfo?.phone && <span className="flex items-center gap-1.5"><Phone size={14}/> {data.personalInfo.phone}</span>}
            {data.personalInfo?.location && <span className="flex items-center gap-1.5"><MapPin size={14}/> {data.personalInfo.location}</span>}
            {data.personalInfo?.linkedin && <span className="flex items-center gap-1.5"><Linkedin size={14}/> {data.personalInfo.linkedin.replace(/^https?:\/\//, '')}</span>}
            {data.personalInfo?.website && <span className="flex items-center gap-1.5"><Globe size={14}/> {data.personalInfo.website.replace(/^https?:\/\//, '')}</span>}
          </div>
        </header>

        {/* Content */}
        <div className="p-8 space-y-6 text-slate-700 flex-1">
          {data.visibleSections?.summary && data.summary && (
            <section className="break-inside-avoid">
              <h2 className="text-lg font-bold text-slate-800 border-b-2 border-blue-500 pb-1 mb-3 uppercase tracking-wider">Professional Summary</h2>
              <p className="leading-relaxed text-justify">{data.summary}</p>
            </section>
          )}

          {data.visibleSections?.experience && getArray(data.experience).length > 0 && (
            <section>
                <h2 className="text-lg font-bold text-slate-800 border-b-2 border-blue-500 pb-1 mb-4 uppercase tracking-wider">Experience</h2>
                <div className="space-y-5">
                {getArray(data.experience).map((exp, i) => (
                    <div key={i} className="break-inside-avoid">
                    <div className="flex justify-between items-baseline mb-1">
                        <h3 className="font-bold text-slate-900 text-base">{exp.position}</h3>
                        <span className="text-slate-500 text-sm font-medium whitespace-nowrap">{exp.startDate} – {exp.endDate}</span>
                    </div>
                    <div className="text-blue-700 font-semibold text-sm mb-2">{exp.company}</div>
                    <ul className="list-disc list-outside ml-4 space-y-1.5">
                        {getArray(exp.description).map((point: string, j: number) => (
                        <li key={j} className="text-sm leading-relaxed break-inside-avoid">{point}</li>
                        ))}
                    </ul>
                    </div>
                ))}
                </div>
            </section>
          )}

          {data.visibleSections?.projects && getArray(data.projects).length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-slate-800 border-b-2 border-blue-500 pb-1 mb-4 uppercase tracking-wider">Key Projects</h2>
              <div className="grid grid-cols-1 gap-4">
                {getArray(data.projects).map((proj, i) => (
                  <div key={i} className="border-l-4 border-slate-200 pl-4 break-inside-avoid">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="font-bold text-slate-900">{proj.name}</h3>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noreferrer" className="text-blue-600 flex items-center gap-1 text-xs hover:underline">
                          Link <ExternalLink size={10} />
                        </a>
                      )}
                    </div>
                    <p className="text-sm mb-2">{proj.description}</p>
                    <div className="flex flex-wrap gap-2">
                       {getArray(proj.technologies).map((tech: string, t: number) => (
                         <span key={t} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200">{tech}</span>
                       ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
          
          {data.visibleSections?.awards && getArray(data.awards).length > 0 && (
             <section>
                 <h2 className="text-lg font-bold text-slate-800 border-b-2 border-blue-500 pb-1 mb-4 uppercase tracking-wider">Awards & Achievements</h2>
                 <div className="space-y-4">
                     {getArray(data.awards).map((award, i) => (
                         <div key={i} className="flex flex-col break-inside-avoid">
                             <div className="flex justify-between font-bold text-slate-900">
                                 <span>{award.title}</span>
                                 <span className="text-sm font-normal text-slate-500">{award.date}</span>
                             </div>
                             <div className="text-sm text-blue-600 mb-1">{award.issuer}</div>
                             {award.description && <div className="text-sm text-slate-600">{award.description}</div>}
                         </div>
                     ))}
                 </div>
             </section>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.visibleSections?.education && getArray(data.education).length > 0 && (
                <section>
                <h2 className="text-lg font-bold text-slate-800 border-b-2 border-blue-500 pb-1 mb-4 uppercase tracking-wider">Education</h2>
                <div className="space-y-4">
                    {getArray(data.education).map((edu, i) => (
                    <div key={i} className="break-inside-avoid">
                        <div className="font-bold text-slate-900">{edu.institution}</div>
                        <div className="text-sm text-slate-800 font-medium">{edu.degree}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{edu.startDate} – {edu.endDate}</div>
                    </div>
                    ))}
                </div>
                </section>
            )}

            {data.visibleSections?.certifications && getArray(data.certifications).length > 0 && (
                <section>
                    <h2 className="text-lg font-bold text-slate-800 border-b-2 border-blue-500 pb-1 mb-4 uppercase tracking-wider">Certifications</h2>
                    <div className="space-y-3">
                        {getArray(data.certifications).map((cert, i) => (
                            <div key={i} className="break-inside-avoid">
                                <div className="font-bold text-slate-900 text-sm">{cert.name}</div>
                                <div className="text-xs text-slate-600">{cert.issuer}</div>
                                <div className="text-xs text-slate-400">{cert.date}</div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {data.visibleSections?.skills && getArray(data.skills).length > 0 && (
                <section className="break-inside-avoid">
                <h2 className="text-lg font-bold text-slate-800 border-b-2 border-blue-500 pb-1 mb-4 uppercase tracking-wider">Skills</h2>
                <div className="flex flex-wrap gap-2">
                    {getArray(data.skills).map((skill, i) => (
                    <span key={i} className="bg-slate-100 px-3 py-1.5 rounded text-sm font-medium text-slate-700 print:bg-slate-100 print:text-slate-700 border border-slate-200">
                        {skill}
                    </span>
                    ))}
                </div>
                </section>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- MINIMAL TEMPLATE (Existing) ---
  if (template === 'minimal') {
    return (
      <div className={`${containerClass} font-sans p-10 md:p-14`} id="resume-preview">
        <PageBreakGuide />
        <header className="border-b-2 border-gray-900 pb-8 mb-8 break-inside-avoid">
          <h1 className="text-5xl font-light tracking-tight text-gray-900 mb-3">{data.personalInfo?.fullName}</h1>
          <p className="text-xl font-medium text-gray-600 mb-4">{data.personalInfo?.title}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500 font-medium">
            {data.personalInfo?.email && <span className="hover:text-gray-900">{data.personalInfo.email}</span>}
            {data.personalInfo?.phone && <span className="hover:text-gray-900">{data.personalInfo.phone}</span>}
            {data.personalInfo?.location && <span className="hover:text-gray-900">{data.personalInfo.location}</span>}
            {data.personalInfo?.linkedin && <span className="hover:text-gray-900">{data.personalInfo.linkedin.replace(/^https?:\/\//, '')}</span>}
            {data.personalInfo?.website && <span className="hover:text-gray-900">{data.personalInfo.website.replace(/^https?:\/\//, '')}</span>}
          </div>
        </header>

        <div className="grid grid-cols-12 gap-10">
            {/* Left Column (Main) */}
            <div className="col-span-12 md:col-span-8 space-y-8">
                {data.visibleSections?.summary && data.summary && (
                    <section className="break-inside-avoid">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Profile</h3>
                        <p className="text-sm leading-7 text-gray-800 text-justify">{data.summary}</p>
                    </section>
                )}
                 
                 {data.visibleSections?.experience && getArray(data.experience).length > 0 && (
                    <section>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-5">Experience</h3>
                        <div className="space-y-8">
                            {getArray(data.experience).map((exp, i) => (
                                <div key={i} className="break-inside-avoid">
                                    <div className="flex justify-between items-baseline mb-1.5">
                                        <h4 className="font-bold text-gray-900 text-lg">{exp.company}</h4>
                                        <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">{exp.startDate} – {exp.endDate}</span>
                                    </div>
                                    <div className="text-sm font-medium text-gray-700 mb-3 italic">{exp.position}</div>
                                    <ul className="list-disc list-outside ml-4 space-y-2">
                                        {getArray(exp.description).map((point: string, j: number) => (
                                        <li key={j} className="text-sm text-gray-600 leading-relaxed pl-1 break-inside-avoid">{point}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                 )}

                {data.visibleSections?.projects && getArray(data.projects).length > 0 && (
                   <section>
                      <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-5">Projects</h3>
                      <div className="space-y-6">
                          {getArray(data.projects).map((proj, i) => (
                              <div key={i} className="break-inside-avoid">
                                  <div className="flex justify-between items-baseline mb-1">
                                      <h4 className="font-bold text-gray-900 text-base">{proj.name}</h4>
                                      {proj.link && <span className="text-xs text-blue-500">{proj.link}</span>}
                                  </div>
                                  <p className="text-sm text-gray-600 mb-2">{proj.description}</p>
                                  <div className="text-xs text-gray-500">
                                      <span className="font-semibold">Stack:</span> {getArray(proj.technologies).join(', ')}
                                  </div>
                              </div>
                          ))}
                      </div>
                   </section>
                )}
                
                {data.visibleSections?.awards && getArray(data.awards).length > 0 && (
                    <section>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-5">Awards</h3>
                        <div className="space-y-4">
                            {getArray(data.awards).map((award, i) => (
                                <div key={i} className="break-inside-avoid">
                                    <div className="flex justify-between">
                                        <h4 className="font-bold text-gray-900 text-sm">{award.title}</h4>
                                        <span className="text-xs text-gray-500">{award.date}</span>
                                    </div>
                                    <div className="text-sm text-gray-600">{award.issuer}</div>
                                    {award.description && <div className="text-xs text-gray-500 mt-1">{award.description}</div>}
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {/* Right Column (Sidebar) */}
            <div className="col-span-12 md:col-span-4 space-y-8">
                 {data.visibleSections?.education && getArray(data.education).length > 0 && (
                    <section>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-5">Education</h3>
                        <div className="space-y-6">
                            {getArray(data.education).map((edu, i) => (
                                <div key={i} className="break-inside-avoid">
                                    <div className="font-bold text-gray-900 text-sm">{edu.institution}</div>
                                    <div className="text-sm text-gray-700 mt-1">{edu.degree}</div>
                                    <div className="text-xs text-gray-400 mt-1">{edu.startDate} – {edu.endDate}</div>
                                    {edu.description && <p className="text-xs text-gray-500 mt-2 leading-relaxed">{edu.description}</p>}
                                </div>
                            ))}
                        </div>
                    </section>
                 )}

                {data.visibleSections?.skills && getArray(data.skills).length > 0 && (
                    <section className="break-inside-avoid">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-5">Skills</h3>
                        <div className="space-y-2">
                            {getArray(data.skills).map((skill, i) => (
                                <div key={i} className="text-sm text-gray-700 border-b border-gray-100 pb-1.5 break-inside-avoid">{skill}</div>
                            ))}
                        </div>
                    </section>
                )}

                {data.visibleSections?.certifications && getArray(data.certifications).length > 0 && (
                    <section>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-5">Certifications</h3>
                        <div className="space-y-4">
                            {getArray(data.certifications).map((cert, i) => (
                                <div key={i} className="break-inside-avoid">
                                    <div className="font-bold text-gray-900 text-sm">{cert.name}</div>
                                    <div className="text-xs text-gray-600 mt-0.5">{cert.issuer}</div>
                                    <div className="text-xs text-gray-400 mt-0.5">{cert.date}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
      </div>
    );
  }

  // --- CLASSIC TEMPLATE (Default) ---
  return (
    <div className={`${containerClass} font-serif p-12`} id="resume-preview">
      <PageBreakGuide />
      <header className="text-center border-b-2 border-gray-900 pb-6 mb-8 break-inside-avoid">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">{data.personalInfo?.fullName}</h1>
        <p className="text-xl italic text-gray-700 mb-3">{data.personalInfo?.title}</p>
        <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 text-sm text-gray-700">
          {data.personalInfo?.location && <span>{data.personalInfo.location}</span>}
          {data.personalInfo?.phone && <span>• {data.personalInfo.phone}</span>}
          {data.personalInfo?.email && <span>• {data.personalInfo.email}</span>}
          {data.personalInfo?.linkedin && <span>• {data.personalInfo.linkedin.replace(/^https?:\/\//, '')}</span>}
        </div>
      </header>

      {data.visibleSections?.summary && data.summary && (
        <section className="mb-8 break-inside-avoid">
            <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-3 tracking-widest text-gray-900">Professional Summary</h2>
            <p className="text-sm text-gray-800 leading-relaxed text-justify">{data.summary}</p>
        </section>
      )}

      {data.visibleSections?.experience && getArray(data.experience).length > 0 && (
        <section className="mb-8">
            <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-4 tracking-widest text-gray-900">Experience</h2>
            <div className="space-y-6">
            {getArray(data.experience).map((exp, i) => (
                <div key={i} className="break-inside-avoid">
                <div className="flex justify-between font-bold text-gray-900 mb-1">
                    <span className="text-base">{exp.company}</span>
                    <span className="text-sm font-normal">{exp.startDate} – {exp.endDate}</span>
                </div>
                <div className="italic text-gray-800 mb-2">{exp.position}</div>
                <ul className="list-disc list-outside ml-5 space-y-1">
                    {getArray(exp.description).map((point: string, j: number) => (
                    <li key={j} className="text-sm text-gray-700 leading-relaxed break-inside-avoid">{point}</li>
                    ))}
                </ul>
                </div>
            ))}
            </div>
        </section>
      )}

      {data.visibleSections?.projects && getArray(data.projects).length > 0 && (
         <section className="mb-8">
          <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-4 tracking-widest text-gray-900">Projects</h2>
          <div className="space-y-4">
            {getArray(data.projects).map((proj, i) => (
              <div key={i} className="break-inside-avoid">
                <div className="flex justify-between items-baseline mb-1">
                   <h3 className="font-bold text-gray-900 text-sm">{proj.name}</h3>
                   {proj.link && <span className="text-xs italic text-gray-500">{proj.link}</span>}
                </div>
                <p className="text-sm text-gray-800 mb-1">{proj.description}</p>
                <p className="text-xs text-gray-600 italic">Technologies: {getArray(proj.technologies).join(', ')}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.visibleSections?.awards && getArray(data.awards).length > 0 && (
          <section className="mb-8">
              <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-4 tracking-widest text-gray-900">Awards & Honors</h2>
              <div className="space-y-4">
                  {getArray(data.awards).map((award, i) => (
                      <div key={i} className="break-inside-avoid">
                          <div className="flex justify-between items-baseline mb-1">
                              <h3 className="font-bold text-gray-900 text-sm">{award.title}</h3>
                              <span className="text-xs text-gray-500">{award.date}</span>
                          </div>
                          <div className="text-sm text-gray-800 italic">{award.issuer}</div>
                          {award.description && <p className="text-sm text-gray-700 mt-1">{award.description}</p>}
                      </div>
                  ))}
              </div>
          </section>
      )}

      {data.visibleSections?.education && getArray(data.education).length > 0 && (
        <section className="mb-8">
            <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-4 tracking-widest text-gray-900">Education</h2>
            <div className="space-y-4">
            {getArray(data.education).map((edu, i) => (
                <div key={i} className="break-inside-avoid">
                <div className="flex justify-between font-bold text-gray-900 mb-1">
                    <span>{edu.institution}</span>
                    <span className="text-sm font-normal">{edu.startDate} – {edu.endDate}</span>
                </div>
                <div className="text-sm">{edu.degree}</div>
                {edu.description && <div className="text-xs text-gray-600 mt-1">{edu.description}</div>}
                </div>
            ))}
            </div>
        </section>
      )}

      {data.visibleSections?.certifications && getArray(data.certifications).length > 0 && (
          <section className="mb-8">
              <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-4 tracking-widest text-gray-900">Certifications</h2>
              <div className="space-y-3">
                  {getArray(data.certifications).map((cert, i) => (
                      <div key={i} className="break-inside-avoid">
                          <div className="flex justify-between items-baseline mb-1">
                              <span className="font-bold text-gray-900 text-sm">{cert.name}</span>
                              <span className="text-xs text-gray-500">{cert.date}</span>
                          </div>
                          <div className="text-sm text-gray-700">{cert.issuer}</div>
                      </div>
                  ))}
              </div>
          </section>
      )}

      {data.visibleSections?.skills && getArray(data.skills).length > 0 && (
        <section className="break-inside-avoid">
            <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-3 tracking-widest text-gray-900">Skills</h2>
            <p className="text-sm text-gray-800 leading-7">{getArray(data.skills).join(' • ')}</p>
        </section>
      )}
    </div>
  );
};