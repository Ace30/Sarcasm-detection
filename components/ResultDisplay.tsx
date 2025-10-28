
import React from 'react';
import { SarcasmResponse } from '../types';
import { CheckCircleIcon, FaceSmileIcon, HandThumbUpIcon, HandThumbDownIcon, MinusCircleIcon } from '@heroicons/react/24/outline';
import { AcademicCapIcon } from '@heroicons/react/24/solid';

const ResultDisplay: React.FC<{ result: SarcasmResponse }> = ({ result }) => {
  const { is_sarcastic, explanation, confidence_score, sentiment } = result;
  const confidencePercent = (confidence_score * 100).toFixed(0);

  const cardClass = is_sarcastic
    ? 'bg-amber-500/10 border-amber-500/30'
    : 'bg-green-500/10 border-green-500/30';
  
  const iconClass = is_sarcastic
    ? 'text-amber-400'
    : 'text-green-400';

  const progressBg = is_sarcastic ? 'bg-amber-500' : 'bg-green-500';

  const renderSentiment = () => {
    let IconComponent;
    let colorClass;
    let text;

    switch (sentiment) {
        case 'positive':
            IconComponent = HandThumbUpIcon;
            colorClass = 'text-green-400';
            text = 'Positive';
            break;
        case 'negative':
            IconComponent = HandThumbDownIcon;
            colorClass = 'text-red-400';
            text = 'Negative';
            break;
        default:
            IconComponent = MinusCircleIcon;
            colorClass = 'text-slate-400';
            text = 'Neutral';
            break;
    }

    return (
        <div className="mt-4">
             <div className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm bg-slate-800/50 border border-slate-700 w-fit">
                <IconComponent className={`h-5 w-5 ${colorClass}`} />
                <span className="font-medium text-slate-300">Underlying Sentiment: <span className={`font-bold ${colorClass}`}>{text}</span></span>
            </div>
        </div>
    );
  }

  return (
    <div className={`border rounded-lg p-6 animate-fade-in ${cardClass}`}>
      <div className="flex items-start gap-4">
        <div className={`p-2 rounded-full ${is_sarcastic ? 'bg-amber-500/10' : 'bg-green-500/10'}`}>
          {is_sarcastic ? (
            <FaceSmileIcon className={`h-8 w-8 -rotate-90 transform ${iconClass}`} />
          ) : (
            <CheckCircleIcon className={`h-8 w-8 ${iconClass}`} />
          )}
        </div>
        <div>
          <h2 className={`text-2xl font-bold ${is_sarcastic ? 'text-amber-300' : 'text-green-300'}`}>
            {is_sarcastic ? 'Sarcastic' : 'Not Sarcastic'}
          </h2>
          <p className="text-slate-400">The model is {confidencePercent}% confident in its assessment.</p>
        </div>
      </div>

      {renderSentiment()}
      
      <div className="w-full bg-slate-700 rounded-full h-2.5 my-5">
        <div className={progressBg + " h-2.5 rounded-full"} style={{ width: `${confidencePercent}%` }}></div>
      </div>
      
      <div className="mt-4 border-t border-slate-700 pt-4">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-200 mb-2">
            <AcademicCapIcon className="h-6 w-6 text-purple-400" />
            AI Explanation
        </h3>
        <p className="text-slate-300 text-base">{explanation}</p>
      </div>
    </div>
  );
};

export default ResultDisplay;