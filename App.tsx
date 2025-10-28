
import React, { useState, useCallback } from 'react';
import { SarcasmResponse } from './types';
import { detectSarcasm } from './services/geminiService';
import ResultDisplay from './components/ResultDisplay';
import Loader from './components/Loader';
import { SparklesIcon, ExclamationTriangleIcon } from '@heroicons/react/24/solid';

const App: React.FC = () => {
  const [text, setText] = useState<string>('');
  const [result, setResult] = useState<SarcasmResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const exampleTexts = [
    "Oh great, another meeting. Just what I needed to make my day perfect.",
    "I love it when my code works on the first try. So common.",
    "Wow, you figured that out all by yourself? I'm so impressed.",
    "This is a genuinely interesting and informative article."
  ];

  const handleDetectSarcasm = useCallback(async () => {
    if (!text.trim()) {
      setError('Please enter some text to analyze.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await detectSarcasm(text);
      setResult(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [text]);

  const handleExampleClick = (example: string) => {
    setText(example);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <div className="inline-block p-4 bg-purple-500/10 rounded-full mb-4">
            <SparklesIcon className="w-10 h-10 text-purple-400" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            Code-Mix Sarcasm Detector
          </h1>
          <p className="mt-4 text-lg text-slate-400">
            AI-powered sarcasm detection for mixed languages. Is it genuine or just sarcasm? Let's find out.
          </p>
        </header>

        <main className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-2xl shadow-black/20 p-6 sm:p-8">
          <div className="flex flex-col gap-4">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text here... e.g., 'Yeah, right. That's a great idea.'"
              className="w-full h-36 p-4 bg-slate-900/70 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 resize-none"
              disabled={isLoading}
            />
            <div className="flex flex-wrap gap-2">
                <span className="text-sm text-slate-400 self-center">Try an example:</span>
                {exampleTexts.map((example) => (
                    <button
                        key={example}
                        onClick={() => handleExampleClick(example)}
                        className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded-full text-xs text-slate-300 transition-colors"
                        disabled={isLoading}
                    >
                        "{example.substring(0, 20)}..."
                    </button>
                ))}
            </div>
            <button
              onClick={handleDetectSarcasm}
              disabled={isLoading || !text.trim()}
              className="w-full flex items-center justify-center gap-2 bg-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-purple-500"
            >
              {isLoading ? (
                <>
                  <Loader />
                  Analyzing...
                </>
              ) : (
                'Detect Sarcasm'
              )}
            </button>
          </div>

          <div className="mt-8">
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-300 p-4 rounded-lg flex items-center gap-3">
                <ExclamationTriangleIcon className="h-6 w-6 text-red-400" />
                <div>
                  <h3 className="font-semibold">Error</h3>
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            )}
            {result && <ResultDisplay result={result} />}
          </div>
        </main>
        
        <footer className="text-center mt-8 text-slate-500 text-sm">
          <p>Powered by Google Gemini API</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
