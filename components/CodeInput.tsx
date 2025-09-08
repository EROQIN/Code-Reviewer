
import React from 'react';
import { PROGRAMMING_LANGUAGES } from '../constants';

interface CodeInputProps {
  code: string;
  setCode: (code: string) => void;
  language: string;
  setLanguage: (language: string) => void;
  onReview: () => void;
  isLoading: boolean;
}

export const CodeInput: React.FC<CodeInputProps> = ({
  code,
  setCode,
  language,
  setLanguage,
  onReview,
  isLoading,
}) => {
  return (
    <div className="flex flex-col bg-slate-800 rounded-lg border border-slate-700 shadow-lg overflow-hidden">
      <div className="flex-grow flex flex-col p-4">
        <label htmlFor="code-textarea" className="sr-only">
          Code Input
        </label>
        <textarea
          id="code-textarea"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your code here..."
          className="w-full flex-grow bg-slate-900 text-slate-300 font-mono p-4 rounded-md border border-slate-700 focus:ring-2 focus:ring-cyan-500 focus:outline-none resize-none"
          spellCheck="false"
        />
      </div>
      <div className="flex items-center justify-between p-4 bg-slate-800 border-t border-slate-700">
        <div className="flex items-center">
          <label htmlFor="language-select" className="mr-2 text-sm font-medium text-slate-400">
            Language:
          </label>
          <select
            id="language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-slate-700 text-slate-200 border border-slate-600 rounded-md py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
          >
            {PROGRAMMING_LANGUAGES.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={onReview}
          disabled={isLoading}
          className="px-6 py-2 bg-cyan-600 text-white font-semibold rounded-md hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isLoading ? 'Reviewing...' : 'Review Code'}
        </button>
      </div>
    </div>
  );
};
