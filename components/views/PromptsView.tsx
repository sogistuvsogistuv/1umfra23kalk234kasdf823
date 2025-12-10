import React from 'react';
import { GOLDEN_PROMPTS } from '../../constants';
import { GoldenPrompt } from '../../types';
import { Copy, Terminal } from 'lucide-react';

export const PromptsView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in slide-in-from-bottom duration-500 pb-10">
      <div>
        <h3 className="text-2xl font-bold text-team-dark">Golden Prompts Library</h3>
        <p className="text-slate-600">Optimiert für unseren Tech-Stack. Copy & Paste ready.</p>
      </div>

      <div className="grid gap-6">
        {GOLDEN_PROMPTS.map((prompt: GoldenPrompt) => (
          <div key={prompt.id} className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-team-light text-team-blue rounded-lg">
                        <Terminal size={18} />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-800">{prompt.title}</h4>
                        <div className="flex gap-2 mt-1">
                            {prompt.tags.map(tag => (
                                <span key={tag} className="text-[10px] uppercase font-bold tracking-wider text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
                <button 
                    onClick={() => navigator.clipboard.writeText(prompt.prompt)}
                    className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-team-accent transition-colors border border-transparent hover:border-slate-200"
                    title="Copy Prompt"
                >
                    <Copy size={20} />
                </button>
            </div>
            <div className="p-4 bg-slate-50/50">
                <p className="text-sm text-slate-500 mb-3 italic">{prompt.description}</p>
                <div className="bg-slate-800 rounded-lg p-4 relative">
                    <pre className="text-sm font-mono text-slate-300 whitespace-pre-wrap">{prompt.prompt}</pre>
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};