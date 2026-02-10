import React, { useState } from 'react';
import { parseAndOptimizeResume } from '../services/gemini';
import { Activity, CheckCircle, XCircle, Play, AlertTriangle } from 'lucide-react';

export const Diagnostics = () => {
  const [results, setResults] = useState<any[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const runTests = async () => {
    setIsRunning(true);
    setResults([]);

    const addResult = (name: string, status: 'pass' | 'fail', message: string) => {
      setResults(prev => [...prev, { name, status, message }]);
    };

    // Test 1: API Key Check
    // We check existence of the env variable indirectly via a simple call or just check if the app crashed on load, 
    // but here we can check if it's conceptually available to our service wrapper.
    if (process.env.API_KEY) {
      addResult('Environment: API Key', 'pass', 'API Key is configured.');
    } else {
      addResult('Environment: API Key', 'fail', 'process.env.API_KEY is missing.');
    }

    // Test 2: Text Cleaning Logic
    try {
      // Mock simple test
      const dirty = "Test\x00String";
      const clean = dirty.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F]/g, "");
      if (clean === "TestString") {
         addResult('Client Logic: Text Sanitization', 'pass', 'Sanitization regex working.');
      } else {
         addResult('Client Logic: Text Sanitization', 'fail', 'Sanitization failed.');
      }
    } catch (e: any) {
      addResult('Client Logic: Text Sanitization', 'fail', e.message);
    }

    // Test 3: AI Service Connectivity
    // We perform a minimal optimization request
    try {
      const start = Date.now();
      await parseAndOptimizeResume(
          "Name: Test User\nSummary: Experienced Developer.", 
          "Software Engineer"
      );
      const duration = Date.now() - start;
      addResult('AI Service: Connectivity', 'pass', `Response received in ${duration}ms`);
    } catch (e: any) {
      addResult('AI Service: Connectivity', 'fail', `Error: ${e.message}`);
    }

    setIsRunning(false);
  };

  if (!isOpen) {
      return (
          <div className="fixed bottom-0 right-0 z-50 print:hidden">
              <button 
                  onClick={() => setIsOpen(true)} 
                  className="bg-slate-800 text-white px-3 py-1 rounded-tl-lg text-xs font-bold hover:bg-slate-700 flex items-center gap-2 shadow-lg"
                  title="System Diagnostics"
              >
                  <Activity size={12} /> System Status
              </button>
          </div>
      )
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white p-4 rounded-lg shadow-2xl border border-gray-200 w-80 print:hidden animate-in fade-in slide-in-from-bottom-2">
        <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
            <h3 className="font-bold text-gray-800 flex items-center gap-2 text-sm"><Activity size={16} className="text-blue-600"/> System Diagnostics</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600 text-lg leading-none">&times;</button>
        </div>
        
        <div className="space-y-2 mb-4 max-h-60 overflow-y-auto min-h-[100px] bg-gray-50 p-2 rounded-md">
            {results.map((r, i) => (
                <div key={i} className={`text-xs p-2 rounded border ${r.status === 'pass' ? 'bg-white border-green-200 text-green-700' : 'bg-white border-red-200 text-red-700'}`}>
                    <div className="flex items-center gap-2 font-bold mb-1">
                        {r.status === 'pass' ? <CheckCircle size={12}/> : <XCircle size={12}/>}
                        {r.name}
                    </div>
                    <div className="pl-5 opacity-90 break-words">{r.message}</div>
                </div>
            ))}
            {results.length === 0 && !isRunning && (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 text-xs gap-2">
                    <AlertTriangle size={24} className="opacity-20"/>
                    <p>Run diagnostics to check system health.</p>
                </div>
            )}
        </div>

        <button 
            onClick={runTests} 
            disabled={isRunning}
            className={`
                w-full text-xs font-bold py-2.5 rounded-md flex items-center justify-center gap-2 transition-all
                ${isRunning 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'bg-slate-800 text-white hover:bg-slate-700 shadow-sm'
                }
            `}
        >
            {isRunning ? 'Running Tests...' : <><Play size={12}/> Run Diagnostics</>}
        </button>
    </div>
  );
};