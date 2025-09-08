import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Loader } from './Loader';

interface ReviewOutputProps {
  review: string;
  isLoading: boolean;
  error: string | null;
}

export const ReviewOutput: React.FC<ReviewOutputProps> = ({ review, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full">
          <Loader />
          <p className="mt-4 text-slate-400">Analyzing your code...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex items-center justify-center h-full text-center">
          <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-md">
            <strong className="font-bold">Error:</strong>
            <span className="block sm:inline ml-2">{error}</span>
          </div>
        </div>
      );
    }

    if (!review) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center text-slate-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            <h3 className="mt-2 text-lg font-medium">Awaiting Code for Review</h3>
            <p className="mt-1 text-sm">Paste your code in the editor, select the language, and click "Review Code" to get started.</p>
        </div>
      );
    }

    return (
       <ReactMarkdown
        children={review}
        remarkPlugins={[remarkGfm]}
        components={{
          h3: ({node, ...props}) => <h3 className="text-xl font-semibold mt-6 mb-3 border-b border-slate-600 pb-2 text-slate-100" {...props} />,
          p: ({node, ...props}) => <p className="mb-4 leading-relaxed" {...props} />,
          ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-4 space-y-2" {...props} />,
          ol: ({node, ...props}) => <ol className="list-decimal pl-6 mb-4 space-y-2" {...props} />,
          li: ({node, ...props}) => <li className="text-slate-300" {...props} />,
          code: ({node, inline, className, children, ...props}) => {
            return inline ? (
              <code className="bg-slate-700 text-cyan-300 font-mono text-sm px-1.5 py-1 rounded" {...props}>
                {children}
              </code>
            ) : (
              <code className={className} {...props}>
                {children}
              </code>
            );
          },
          pre: ({node, ...props}) => <pre className="bg-slate-900/70 p-4 rounded-lg overflow-x-auto my-4 text-sm" {...props} />,
          strong: ({node, ...props}) => <strong className="font-bold text-slate-200" {...props} />,
        }}
      />
    );
  };

  return (
    <div className="flex flex-col bg-slate-800 rounded-lg border border-slate-700 shadow-lg overflow-hidden">
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-lg font-semibold text-slate-200">Review Feedback</h2>
      </div>
      <div className="flex-grow p-6 overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
};