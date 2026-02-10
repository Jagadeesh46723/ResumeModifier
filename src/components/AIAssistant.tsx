import React from 'react';
import { Wand2, Zap, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { OptimizationResult, BoostLevel } from '../types';
import { Spinner } from './Spinner';

interface AIAssistantProps {
  jobDescription: string;
  onJdChange: (jd: string) => void;
  boostLevel: BoostLevel;
  setBoostLevel: (level: BoostLevel) => void;
  onOptimize: () => void;
  isOptimizing: boolean;
  result: OptimizationResult | null;
  error: string | null;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({
  jobDescription,
  onJdChange,
  boostLevel,
  setBoostLevel,
  onOptimize,
  isOptimizing,
  result,
  error
}) => {
  return (
    <div className="space-y-6">
       {/* Score Header */}
       {result && (
         <div className="flex items-center justify-between bg-slate-50 p-4 rounded-lg border border-slate-200">
            <div>
                <h4 className="font-bold text-gray-900">Current ATS Score</h4>
                <p className="text-xs text-gray-500">Based on content & structure</p>
            </div>
            <div className={`text-3xl font-extrabold ${result.score >= 80 ? 'text-green-600' : result.score >= 50 ? 'text-orange-500' : 'text-red-500'}`}>
                {result.score}/100
            </div>
         </div>
       )}

       {/* Job Description Input */}
       <div>
         <label className="block text-sm font-bold text-gray-700 mb-2">Target Job Description</label>
         <textarea
            className="w-full h-32 p-3 text-sm bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none transition-all text-gray-900 placeholder-gray-400"
            placeholder="Paste the job description here to help our AI tailor your resume keywords..."
            value={jobDescription}
            onChange={(e) => onJdChange(e.target.value)}
         />
         <p className="text-xs text-gray-500 mt-1">Leave empty for general optimization.</p>
       </div>

       {/* Optimization Level */}
       <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Optimization Strategy</label>
          <div className="grid grid-cols-3 gap-3">
            {(['mild', 'moderate', 'strong'] as const).map((l) => (
                <button
                key={l}
                onClick={() => setBoostLevel(l)}
                className={`
                    py-3 px-2 text-sm font-bold rounded-xl border-2 transition-all capitalize
                    ${boostLevel === l 
                    ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-sm' 
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                    }
                `}
                >
                {l}
                </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2 p-3 bg-gray-50 rounded-lg border border-gray-100">
            <span className="font-bold">Strategy: </span>
            {boostLevel === 'mild' && "Focuses on grammar, clarity, and professional tone. Keeps your original content structure."}
            {boostLevel === 'moderate' && "Enhances impact with action verbs and adds essential skills found in the job description."}
            {boostLevel === 'strong' && "Aggressively targets ATS keywords. May rewrite sections to strictly align with the role."}
          </p>
       </div>

       {/* Action Button */}
       <button 
          onClick={onOptimize}
          disabled={isOptimizing}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
        >
            {isOptimizing ? <Spinner className="w-5 h-5 text-white" /> : <Zap size={20} />}
            {isOptimizing ? 'Optimizing Resume...' : result ? 'Re-Optimize Resume' : 'Run AI Analysis'}
        </button>

        {/* Feedback Section */}
        {result?.feedback && result.feedback.length > 0 && (
            <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                <h5 className="font-bold text-blue-900 mb-3 flex items-center gap-2"><Wand2 size={16}/> AI Feedback</h5>
                <ul className="space-y-2">
                    {(result.feedback || []).map((f, i) => (
                    <li key={i} className="text-sm text-blue-800 flex gap-2 items-start">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0"></span>
                        {f}
                    </li>
                    ))}
                </ul>
            </div>
        )}

        {/* Missing Keywords */}
        {result?.missingKeywords && result.missingKeywords.length > 0 && (
            <div className="bg-red-50 rounded-xl p-5 border border-red-100">
                <h5 className="font-bold text-red-900 mb-3 flex items-center gap-2"><AlertCircle size={16}/> Missing Keywords</h5>
                <div className="flex flex-wrap gap-2">
                    {(result.missingKeywords || []).map(k => (
                        <span key={k} className="text-xs font-bold bg-white text-red-600 px-3 py-1 rounded-full border border-red-100 shadow-sm">
                            {k}
                        </span>
                    ))}
                </div>
            </div>
        )}

        {error && (
            <div className="p-4 bg-red-100 text-red-700 rounded-xl flex items-center gap-2 text-sm font-medium">
                <AlertCircle size={18}/> {error}
            </div>
        )}
    </div>
  );
};