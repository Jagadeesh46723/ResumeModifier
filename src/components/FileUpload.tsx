import React, { useRef, useState } from 'react';
import { Upload, FileText, CheckCircle, X, AlertCircle, Scan, ArrowUp } from 'lucide-react';
import { extractTextFromFile } from '../services/fileParser';
import { Spinner } from './Spinner';

interface FileUploadProps {
  onTextExtracted: (text: string, fileName: string) => void;
  currentText: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onTextExtracted, currentText }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      await processFile(files[0]);
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await processFile(e.target.files[0]);
    }
  };

  const processFile = async (file: File) => {
    setError(null);
    setIsParsing(true);
    setFileName(file.name);
    
    try {
      const text = await extractTextFromFile(file);
      if (!text || text.trim().length === 0) {
        throw new Error("Could not extract any text from this file. If this is an image, please ensure the text is legible.");
      }
      onTextExtracted(text, file.name);
      setShowPreview(false); // Hide preview by default on new upload
    } catch (err: any) {
      setError(err.message || "Failed to parse file");
      setFileName(null);
    } finally {
      setIsParsing(false);
    }
  };

  const clearFile = () => {
    setFileName(null);
    onTextExtracted('', '');
    setShowPreview(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  if (fileName && !isParsing) {
    return (
      <div className="border border-green-200 bg-green-50/50 rounded-2xl p-6 h-full flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg text-green-600">
              <FileText size={24} />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-sm truncate max-w-[180px]">{fileName}</p>
              <p className="text-xs text-green-700 font-medium">Ready for analysis</p>
            </div>
          </div>
          <button 
            onClick={clearFile}
            className="text-gray-400 hover:text-rose-500 transition-colors p-1"
            title="Remove file"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-auto">
           <button 
             onClick={() => setShowPreview(!showPreview)}
             className="text-xs font-bold text-brand-600 hover:text-brand-700 hover:underline"
           >
             {showPreview ? "Hide Content" : "View Extracted Content"}
           </button>
        </div>

        {showPreview && (
          <div className="mt-4 animate-slide-up-fade">
            <textarea
              className="w-full h-40 p-3 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white text-gray-700 placeholder-gray-400 resize-none"
              value={currentText}
              onChange={(e) => onTextExtracted(e.target.value, fileName)}
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="h-full">
       <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept=".pdf,.docx,.png,.jpg,.jpeg"
        className="hidden"
      />
      
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          h-80 w-full border-2 border-dashed rounded-3xl flex flex-col items-center justify-center p-8 transition-all duration-300 cursor-pointer group
          ${isDragging 
            ? 'border-brand-500 bg-brand-50' 
            : 'border-slate-200 bg-slate-50/50 hover:border-brand-300 hover:bg-white'
          }
        `}
      >
        {isParsing ? (
          <div className="text-center animate-pulse-scale">
            <div className="relative mx-auto mb-4 w-16 h-16 flex items-center justify-center">
               <Spinner className="w-12 h-12 text-brand-600" />
            </div>
            <p className="text-lg font-bold text-gray-900">Parsing...</p>
            <p className="text-xs text-slate-500 mt-1 uppercase tracking-wide font-medium">Extracting Text & OCR</p>
          </div>
        ) : (
          <>
            <div className="p-5 bg-white rounded-2xl shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:shadow-md">
              <Upload className="text-brand-600" size={32} />
            </div>
            <p className="text-lg font-serif font-bold text-gray-900 mb-2">
              Drop resume here
            </p>
            <p className="text-sm text-slate-500 mb-8 text-center max-w-xs leading-relaxed font-medium">
              Accepts PDF, DOCX, PNG, JPG
            </p>
            <button className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 shadow-sm transition-all hover:scale-105 active:scale-95 group-hover:border-brand-200 group-hover:text-brand-700">
              Browse Files
            </button>
          </>
        )}
      </div>

      {error && (
        <div className="mt-4 p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-3 text-rose-600 text-sm animate-shake font-medium">
          <AlertCircle size={18} />
          {error}
        </div>
      )}
    </div>
  );
};