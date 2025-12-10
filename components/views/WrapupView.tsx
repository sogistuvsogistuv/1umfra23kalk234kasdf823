import React from 'react';
import { MessageSquare, BookOpen, GitMerge } from 'lucide-react';

export const WrapupView: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-center space-y-8 animate-in slide-in-from-bottom duration-500">
      <h3 className="text-3xl font-bold text-team-dark text-center">Diskussion & Agreement</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto w-full">
        <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-team-accent">
            <h4 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <MessageSquare className="text-team-accent"/> Offene Fragen
            </h4>
            <ul className="space-y-4 text-slate-600">
                <li className="flex items-start gap-3">
                    <span className="bg-slate-100 text-slate-500 font-bold px-2 rounded">?</span>
                    Sollen wir eine Prompt Library im Wiki anlegen?
                </li>
                <li className="flex items-start gap-3">
                    <span className="bg-slate-100 text-slate-500 font-bold px-2 rounded">?</span>
                    Markieren wir KI-Code im Review?
                </li>
                <li className="flex items-start gap-3">
                    <span className="bg-slate-100 text-slate-500 font-bold px-2 rounded">?</span>
                    Wer hatte Probleme bei der Installation?
                </li>
                <li className="flex items-start gap-3">
                    <span className="bg-slate-100 text-slate-500 font-bold px-2 rounded">?</span>
                    Wie gehen wir mit Coding Agents um?
                </li>
            </ul>
        </div>

        <div className="bg-team-light p-8 rounded-xl border border-team-blue/20">
            <h4 className="text-xl font-bold text-team-dark mb-6 flex items-center gap-2">
                <GitMerge className="text-team-blue"/> Next Steps
            </h4>
            <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-5 h-5 text-team-blue rounded" checked readOnly/>
                    <span className="text-slate-800">Email mit Config & Prompts (sendet Organisator)</span>
                </div>
                <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-5 h-5 text-team-blue rounded" />
                    <span className="text-slate-800">Support Channel beitreten</span>
                </div>
                <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-5 h-5 text-team-blue rounded" />
                    <span className="text-slate-800">Erstes "AI Refactoring" im aktuellen Sprint</span>
                </div>
                <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-5 h-5 text-team-blue rounded" />
                    <span className="text-slate-800">AGENTS.md erstellen</span>
                </div>
            </div>
        </div>
      </div>
      
      <div className="text-center mt-12">
        <p className="text-slate-400">Vielen Dank für die Teilnahme!</p>
      </div>
    </div>
  );
};