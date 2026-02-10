import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, icon }) => {
  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col animate-spring-in border border-gray-100 transform origin-center">
         <div className="flex justify-between items-center p-6 border-b border-gray-100 shrink-0 bg-gray-50/50 rounded-t-3xl">
            <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <span className="bg-white p-2 rounded-lg shadow-sm text-primary animate-pulse-scale">{icon}</span>
                {title}
            </h3>
            <button 
                onClick={onClose} 
                className="p-2 hover:bg-gray-200 rounded-full transition-all duration-300 text-gray-400 hover:text-gray-900 hover:scale-110 active:scale-90"
            >
               <X size={24} />
            </button>
         </div>
         
         <div className="p-8 overflow-y-auto">
            {children}
         </div>
      </div>
    </div>
  );
};