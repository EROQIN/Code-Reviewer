import React from 'react';
import { CodeIcon } from './icons/CodeIcon';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center p-4 bg-slate-800 border-b border-slate-700 shadow-md">
      <CodeIcon className="w-8 h-8 text-cyan-400" />
      <div className="flex items-baseline ml-3">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">
          Gemini Code Reviewer
        </h1>
        <p className="ml-4 text-xs text-slate-400">
          by Erokin (
          <a
            href="https://github.com/EROQIN"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            GitHub: EROQIN
          </a>
          )
          <span className="mx-1">|</span>
          powered by Gemini
        </p>
      </div>
    </header>
  );
};