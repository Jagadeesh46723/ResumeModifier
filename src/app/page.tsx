"use client";

import React, { useState } from 'react';
import { ResumeData, AppState, TemplateId, OptimizationResult, BoostLevel } from '../types';
import { INITIAL_RESUME, SAMPLE_RESUME_TEXT, PLACEHOLDER_RESUME } from '../constants';
import { parseAndOptimizeResume, boostResumeCompatibility } from '../services/gemini';
import { ResumeForm } from '../components/ResumeForm';
import { ResumePreview } from '../components/ResumePreview';
import { TemplateSelector } from '../components/TemplateSelector';
import { FileUpload } from '../components/FileUpload';
import { Spinner } from '../components/Spinner';
import { Diagnostics } from '../components/Diagnostics';
import { Modal } from '../components/Modal';
import { AIAssistant } from '../components/AIAssistant';
import { SectionManager } from '../components/SectionManager';
import { FileText, Wand2, Download, CheckCircle, AlertCircle, Layout, ArrowRight, ArrowLeft, PenTool, Upload, Eye, Edit3, Printer, Sparkles, Settings } from 'lucide-react';

const App = () => {
  const [state, setState] = useState<AppState>({
    step: 'start',
    editorMode: 'edit',
    flow: null,
    originalResumeText: '',
    jobDescription: '',
    currentResume: INITIAL_RESUME,
    optimizationResult: null,
    selectedTemplate: 'classic',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Boost State
  const [boostLevel, setBoostLevel] = useState<BoostLevel>('moderate');
  const [isBoosting, setIsBoosting] = useState(false);

  // Modals
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [isSectionsModalOpen, setIsSectionsModalOpen] = useState(false);

  const handleOptimize = async () => {
    if (!state.originalResumeText.trim()) {
      setError("Please upload a resume or enter resume text first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const result = await parseAndOptimizeResume(state.originalResumeText, state.jobDescription);
      setState(prev => ({
        ...prev,
        step: 'templates', // Move to template selection first
        currentResume: result.optimizedResume,
        optimizationResult: result
      }));
    } catch (err: any) {
      setError(err.message || "Something went wrong during optimization.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBoostScore = async () => {
    setIsBoosting(true);
    setError(null);

    try {
      const result = await boostResumeCompatibility(
        state.currentResume,
        state.jobDescription,
        boostLevel
      );

      setState(prev => ({
        ...prev,
        currentResume: result.optimizedResume,
        optimizationResult: result
      }));
    } catch (err: any) {
      setError(err.message || "Failed to boost score.");
    } finally {
      setIsBoosting(false);
    }
  };

  const handleTemplateSelect = (template: TemplateId) => {
    setState(prev => ({
      ...prev,
      selectedTemplate: template,
      step: 'editor',
      editorMode: 'edit' // Default to edit mode so they can refine data
    }));
  };

  const handleStartOption = (option: 'upload' | 'create') => {
    if (option === 'upload') {
      setState(prev => ({ ...prev, step: 'input', flow: 'optimize' }));
    } else {
      // Create from scratch: Pre-fill with placeholder data so templates look good
      setState(prev => ({
        ...prev,
        currentResume: PLACEHOLDER_RESUME,
        optimizationResult: null, // No AI feedback for new resume
        step: 'templates',
        flow: 'create'
      }));
    }
  };

  const resetToStart = () => {
    setState(prev => ({ ...prev, step: 'start', flow: null }));
  };

  const loadSample = () => {
    setState(prev => ({
      ...prev,
      originalResumeText: SAMPLE_RESUME_TEXT.trim(),
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async () => {
    const element = document.getElementById('resume-preview');
    if (!element) return;

    setIsDownloading(true);
    setError(null);

    try {
      const filename = `${state.currentResume.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`;

      // Import libraries dynamically
      const { toPng } = await import('html-to-image');
      const { jsPDF } = await import('jspdf');

      const imgDataUrl = await toPng(element, {
        quality: 0.98,
        pixelRatio: 2,
        skipFonts: true, // Bypass font embedding to fix 'font is undefined' error
        // Filter out elements with the 'preview-only' class
        filter: (node) => {
          if (node.classList && node.classList.contains('preview-only')) {
            return false;
          }
          return true;
        }
      });

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm

      // Calculate image height based on aspect ratio of the captured image
      // We need to load the image to get its dimensions first, or use the element's dimensions
      // html-to-image returns a data URL, so we can creates an Image object to get dimensions
      const imgProps = new Image();
      imgProps.src = imgDataUrl;
      await new Promise((resolve) => { imgProps.onload = resolve; });

      const imgHeight = (imgProps.height * imgWidth) / imgProps.width;

      let heightLeft = imgHeight;
      let position = 0;

      // Add first page
      pdf.addImage(imgDataUrl, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add subsequent pages if content overflows
      while (heightLeft > 0) {
        position -= pageHeight;
        pdf.addPage();
        pdf.addImage(imgDataUrl, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(filename);

    } catch (e: any) {
      console.error("Download error:", e);
      setError("Download failed. Please try the 'Print / Save PDF' button instead.");
    } finally {
      setIsDownloading(false);
    }
  };

  // Helper to toggle visible sections
  const handleSectionToggle = (section: string) => {
    setState(prev => ({
      ...prev,
      currentResume: {
        ...prev.currentResume,
        visibleSections: {
          ...prev.currentResume.visibleSections,
          [section]: !prev.currentResume.visibleSections[section as keyof typeof prev.currentResume.visibleSections]
        }
      }
    }));
  };

  const isOptimizeDisabled = isLoading || !state.originalResumeText.trim();

  // Dynamic Stepper Component
  const Stepper = () => {
    if (state.step === 'start') return null;

    let steps = [];

    if (state.flow === 'create') {
      steps = [
        {
          num: 1,
          label: 'Template',
          active: state.step === 'templates',
          completed: state.step === 'editor'
        },
        {
          num: 2,
          label: 'Build',
          active: state.step === 'editor' && state.editorMode === 'edit',
          completed: state.step === 'editor' && state.editorMode === 'preview'
        },
        {
          num: 3,
          label: 'Export',
          active: state.step === 'editor' && state.editorMode === 'preview',
          completed: false
        }
      ];
    } else {
      // Optimize Flow
      steps = [
        {
          num: 1,
          label: 'Upload',
          active: state.step === 'input',
          completed: state.step === 'templates' || state.step === 'editor'
        },
        {
          num: 2,
          label: 'Template',
          active: state.step === 'templates',
          completed: state.step === 'editor'
        },
        {
          num: 3,
          label: 'Refine & Export',
          active: state.step === 'editor',
          completed: false
        }
      ];
    }

    return (
      <div className="flex items-center gap-6 text-sm font-medium animate-slide-up-fade">
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            <div className={`flex items-center gap-2 transition-all duration-300 ${s.active ? 'text-brand-600 font-bold scale-105' : s.completed ? 'text-green-600' : 'text-gray-400'}`}>
              <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs transition-all duration-300 ${s.completed ? 'border-green-600 bg-green-50 scale-100' : s.active ? 'border-brand-600 bg-brand-50' : 'border-gray-300 bg-white'}`}>
                {s.completed ? <CheckCircle size={14} className="animate-spring-in" /> : s.num}
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </div>
            {i < steps.length - 1 && <div className={`w-8 h-0.5 rounded-full ${s.completed ? 'bg-green-300' : 'bg-gray-200'}`} />}
          </React.Fragment>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 print:bg-white relative overflow-x-hidden">

      {/* Ambient Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '4s' }}></div>
      </div>

      <Diagnostics />

      {/* Floating Glass Navigation */}
      <div className="px-4 print:hidden sticky top-6 z-50">
        <nav className="max-w-7xl mx-auto rounded-2xl bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] transition-all duration-500">
          <div className="px-6 h-16 flex items-center justify-between">
            <div
              className="flex items-center gap-3 cursor-pointer group"
              onClick={resetToStart}
            >
              <div className="bg-gradient-to-tr from-brand-600 to-brand-400 text-white p-2 rounded-xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <FileText size={20} className="" />
              </div>
              <span className="font-serif font-black text-xl tracking-tight text-gray-900 group-hover:text-brand-600 transition-colors">ResuMate<span className="text-brand-500">.</span></span>
            </div>

            <Stepper />
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <main className="flex-1 mt-10 print:mt-0 print:p-0">

        {/* Step 0: Start Screen */}
        {state.step === 'start' && (
          <div className="max-w-7xl mx-auto px-4 py-20 animate-spring-in">
            <div className="text-center mb-20 animate-slide-up-fade" style={{ animationDelay: '0.1s' }}>
              <h1 className="text-6xl font-serif font-black text-slate-900 mb-6 leading-tight tracking-tight">
                Craft Your Legacy <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-500 inline-block animate-float" style={{ animationDelay: '1s' }}>Without The Hassle</span>
              </h1>
              <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                The AI-powered resume builder designed for professionals.
                Upload your old CV or start fresh with our editorial templates.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <button
                onClick={() => handleStartOption('upload')}
                className="group relative bg-white p-10 rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-white/50 hover:border-brand-200 transition-all duration-300 text-left hover:-translate-y-2 hover:shadow-[0_20px_60px_-10px_rgba(99,102,241,0.15)] active:scale-95 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                  <Upload size={140} className="text-brand-600 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500" />
                </div>
                <div className="bg-brand-50 w-16 h-16 rounded-2xl flex items-center justify-center text-brand-600 mb-6 group-hover:scale-110 transition-all duration-500 shadow-inner group-hover:bg-brand-600 group-hover:text-white">
                  <Upload size={28} className="" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors">Upload & Optimize</h3>
                <p className="text-slate-500 leading-relaxed font-medium">
                  Transform your existing PDF/Docx into a polished, ATS-ready document in seconds.
                </p>
              </button>

              <button
                onClick={() => handleStartOption('create')}
                className="group relative bg-white p-10 rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-white/50 hover:border-accent-200 transition-all duration-300 text-left hover:-translate-y-2 hover:shadow-[0_20px_60px_-10px_rgba(244,63,94,0.15)] active:scale-95 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                  <PenTool size={140} className="text-accent-600 transform group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500" />
                </div>
                <div className="bg-rose-50 w-16 h-16 rounded-2xl flex items-center justify-center text-accent-500 mb-6 group-hover:scale-110 transition-all duration-500 shadow-inner group-hover:bg-accent-500 group-hover:text-white">
                  <PenTool size={28} className="" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2 group-hover:text-accent-600 transition-colors">Create from Scratch</h3>
                <p className="text-slate-500 leading-relaxed font-medium">
                  Build a professional narrative using our structured editor and editorial templates.
                </p>
              </button>
            </div>
          </div>
        )}

        {/* Step 1: Input (Upload & JD) */}
        {state.step === 'input' && (
          <div className="max-w-7xl mx-auto px-4 py-8 animate-spring-in">
            <button
              onClick={resetToStart}
              className="mb-8 flex items-center gap-2 text-slate-500 hover:text-brand-600 transition-colors font-bold text-sm uppercase tracking-wide hover:-translate-x-1 duration-300"
            >
              <ArrowLeft size={16} /> Back
            </button>

            <div className="text-center mb-12 animate-slide-up-fade">
              <h1 className="text-4xl font-serif font-bold text-gray-900 mb-3">AI Analysis</h1>
              <p className="text-slate-500 max-w-xl mx-auto">
                Let our engine read your resume and compare it against the job description to find gaps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 flex flex-col h-full hover:shadow-xl hover:border-brand-200 transition-all duration-300 group">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-serif font-bold text-xl flex items-center gap-3">
                    <div className="p-2.5 bg-brand-50 rounded-xl text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                      <FileText size={20} />
                    </div>
                    Resume
                  </h2>
                  <button onClick={loadSample} className="text-xs bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full text-slate-600 font-bold transition-colors">
                    Load Sample
                  </button>
                </div>

                <div className="flex-1">
                  <FileUpload
                    currentText={state.originalResumeText}
                    onTextExtracted={(text) => setState(prev => ({ ...prev, originalResumeText: text }))}
                  />
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 flex flex-col h-full hover:shadow-xl hover:border-green-200 transition-all duration-300 group">
                <h2 className="font-serif font-bold text-xl mb-6 flex items-center gap-3">
                  <div className="p-2.5 bg-green-50 rounded-xl text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <CheckCircle size={20} />
                  </div>
                  Job Description
                </h2>
                <textarea
                  className="w-full h-80 p-5 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-green-50 focus:border-green-500 resize-none text-sm flex-1 bg-slate-50/50 text-gray-900 placeholder-slate-400 transition-all duration-300 outline-none hover:bg-white"
                  placeholder="Paste the job description here..."
                  value={state.jobDescription}
                  onChange={(e) => setState(prev => ({ ...prev, jobDescription: e.target.value }))}
                ></textarea>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-center animate-slide-up-fade" style={{ animationDelay: '0.2s' }}>
              {error && (
                <div className="flex items-center gap-2 text-rose-600 bg-rose-50 px-5 py-3 rounded-xl mb-6 animate-shake border border-rose-100 text-sm font-medium shadow-sm">
                  <AlertCircle size={18} /> {error}
                </div>
              )}

              <button
                onClick={handleOptimize}
                disabled={isOptimizeDisabled}
                className={`
                  group flex items-center gap-3 px-12 py-5 rounded-full text-lg font-bold shadow-xl shadow-brand-500/20 transition-all duration-300
                  ${isOptimizeDisabled
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none scale-100'
                    : 'bg-gradient-to-r from-brand-600 to-accent-600 text-white hover:shadow-2xl hover:scale-105 active:scale-95'
                  }
                `}
              >
                {isLoading ? (
                  <>
                    <Spinner className="w-5 h-5 text-white/90" /> Analyzing...
                  </>
                ) : (
                  <>
                    <Wand2 size={20} className={!isOptimizeDisabled ? "group-hover:scale-125 transition-transform duration-500" : ""} /> Generate Resume
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Template Selection */}
        {state.step === 'templates' && (
          <div className="animate-spring-in">
            <div className="max-w-7xl mx-auto px-4 pt-4">
              <button
                onClick={() => setState(prev => ({ ...prev, step: state.optimizationResult ? 'input' : 'start', flow: state.optimizationResult ? 'optimize' : null }))}
                className="flex items-center gap-2 text-slate-500 hover:text-brand-600 transition-colors font-bold text-sm uppercase tracking-wide hover:-translate-x-1 duration-300"
              >
                <ArrowLeft size={16} /> Back
              </button>
            </div>

            <TemplateSelector
              data={state.currentResume}
              onSelect={handleTemplateSelect}
            />
          </div>
        )}

        {/* Step 3: Editor & Preview Modes */}
        {state.step === 'editor' && (
          <div className="animate-spring-in min-h-[calc(100vh-64px)] pb-20">

            {/* --- EDITOR MODE --- */}
            {state.editorMode === 'edit' && (
              <div className="max-w-7xl mx-auto px-4 py-8">
                {/* 1. Header Navigation */}
                <div className="flex justify-between items-center mb-6">
                  <button
                    onClick={() => setState(prev => ({ ...prev, step: 'templates' }))}
                    className="flex items-center gap-2 text-slate-500 hover:text-brand-600 transition-colors font-bold text-sm uppercase tracking-wide hover:-translate-x-1 duration-300"
                  >
                    <ArrowLeft size={16} /> Change Template
                  </button>
                </div>

                {/* 2. Floating Toolbar */}
                <div className="sticky top-24 z-30 bg-white/80 backdrop-blur-lg border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl p-2 mb-8 flex items-center justify-between gap-4 transition-all animate-slide-up-fade ring-1 ring-black/5 hover:bg-white duration-300">
                  <div className="flex items-center gap-2 pl-2">
                    <button
                      onClick={() => setIsAIModalOpen(true)}
                      className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-brand-500 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-brand-500/20 hover:shadow-brand-500/40 transition-all hover:scale-105 active:scale-95 group text-sm"
                    >
                      <Sparkles size={16} className="group-hover:scale-110 transition-transform" /> AI Assistant
                    </button>
                    <div className="w-px h-6 bg-gray-200 mx-2"></div>
                    <button
                      onClick={() => setIsSectionsModalOpen(true)}
                      className="flex items-center gap-2 bg-slate-50 border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl font-bold hover:bg-white hover:border-slate-300 hover:shadow-md transition-all active:scale-95 group text-sm"
                    >
                      <Settings size={16} className="text-slate-500 group-hover:scale-110 transition-transform" /> Sections
                    </button>
                  </div>

                  <button
                    onClick={() => setState(prev => ({ ...prev, editorMode: 'preview' }))}
                    className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 group text-sm"
                  >
                    <Eye size={16} className="group-hover:scale-110 transition-transform" /> Preview PDF
                  </button>
                </div>

                {/* 3. Main Form Area */}
                <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-white animate-slide-up-fade relative overflow-hidden" style={{ animationDelay: '0.1s' }}>
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-400 via-accent-500 to-brand-600"></div>
                  <div className="p-8 border-b border-slate-100">
                    <h2 className="text-2xl font-serif font-bold text-slate-900">Resume Editor</h2>
                    <p className="text-slate-500 text-sm mt-2">
                      Refine your details below. Use the AI Assistant to improve phrasing.
                    </p>
                  </div>
                  <div className="p-8 bg-slate-50/30">
                    <ResumeForm
                      data={state.currentResume}
                      onChange={(newData) => setState(prev => ({ ...prev, currentResume: newData }))}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* --- PREVIEW MODE --- */}
            {state.editorMode === 'preview' && (
              <div className="max-w-7xl mx-auto px-4 py-8 print:p-0 print:max-w-none">
                {/* Toolbar - Hidden when printing */}
                <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl border border-white/50 p-3 mb-8 flex flex-col md:flex-row justify-between items-center gap-4 print:hidden sticky top-24 z-40 animate-slide-up-fade ring-1 ring-black/5">
                  <div className="flex items-center gap-2 pl-2">
                    <button
                      onClick={() => setState(prev => ({ ...prev, editorMode: 'edit' }))}
                      className="flex items-center gap-2 text-slate-700 hover:bg-slate-100 px-4 py-2.5 rounded-xl font-bold transition-all active:scale-95 text-sm"
                    >
                      <Edit3 size={16} /> Edit Data
                    </button>
                    <div className="h-6 w-px bg-slate-200 mx-2"></div>
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500 px-3 bg-slate-50 py-2 rounded-lg border border-slate-100 uppercase tracking-wide">
                      <Layout size={14} />
                      <span>Template: <span className="text-brand-600">{state.selectedTemplate}</span></span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pr-1">
                    <button
                      onClick={() => setState(prev => ({ ...prev, step: 'templates' }))}
                      className="text-sm font-bold text-brand-600 hover:text-brand-700 hover:bg-brand-50 px-4 py-2 rounded-lg transition-colors"
                    >
                      Switch Template
                    </button>

                    <button
                      onClick={handlePrint}
                      className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-sm hover:shadow active:scale-95 text-sm"
                    >
                      <Printer size={16} /> Print
                    </button>

                    <button
                      onClick={handleDownload}
                      disabled={isDownloading}
                      className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none text-sm"
                    >
                      {isDownloading ? <Spinner className="w-4 h-4 text-white" /> : <Download size={16} />}
                      {isDownloading ? 'Generating...' : 'Download PDF'}
                    </button>
                  </div>
                </div>

                {/* Resume Paper */}
                <div className="flex justify-center animate-spring-in" style={{ animationDelay: '0.1s' }}>
                  <div className="w-[210mm] min-h-[297mm] bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] print:shadow-none print:w-full print:m-0 transition-all duration-500 hover:-translate-y-2 ring-1 ring-black/5 relative">
                    <ResumePreview data={state.currentResume} template={state.selectedTemplate} />
                  </div>
                </div>

                {error && (
                  <div className="mt-6 p-4 bg-rose-50 text-rose-700 border border-rose-100 rounded-xl flex items-center justify-center gap-2 animate-shake shadow-sm font-medium">
                    <AlertCircle size={18} /> {error}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

      </main>

      {/* --- MODALS --- */}

      {/* AI Assistant Modal */}
      <Modal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        title="AI Assistant"
        icon={<Sparkles size={20} className="text-brand-600" />}
      >
        <AIAssistant
          jobDescription={state.jobDescription}
          onJdChange={(jd) => setState(prev => ({ ...prev, jobDescription: jd }))}
          boostLevel={boostLevel}
          setBoostLevel={setBoostLevel}
          onOptimize={handleBoostScore}
          isOptimizing={isBoosting}
          result={state.optimizationResult}
          error={error}
        />
      </Modal>

      {/* Sections Modal */}
      <Modal
        isOpen={isSectionsModalOpen}
        onClose={() => setIsSectionsModalOpen(false)}
        title="Manage Sections"
        icon={<Settings size={20} className="text-slate-600" />}
      >
        <SectionManager
          visibleSections={state.currentResume.visibleSections}
          onToggle={handleSectionToggle}
        />
      </Modal>

    </div>
  );
};

export default App;