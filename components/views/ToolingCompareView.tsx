import React, { useState, useEffect } from 'react';
import { Download, Save, PenTool, Box } from 'lucide-react';

export const ToolingCompareView: React.FC = () => {
  const [notes, setNotes] = useState(() => {
    return localStorage.getItem('team_workshop_notes') || '';
  });
  const [savedStatus, setSavedStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    const timer = setTimeout(() => {
        localStorage.setItem('team_workshop_notes', notes);
        setSavedStatus('saved');
        setTimeout(() => setSavedStatus('idle'), 2000);
    }, 1000);
    return () => clearTimeout(timer);
  }, [notes]);

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value);
    setSavedStatus('saving');
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([notes], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "workshop_notes.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="h-full flex flex-col gap-6 animate-in slide-in-from-bottom duration-500 pb-2">
        <div className="flex justify-between items-center">
            <h3 className="text-2xl font-bold text-team-dark">Tooling Check: Der Vergleich</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 min-h-0">
            {/* Left Column: Comparison */}
            <div className="space-y-4 overflow-y-auto pr-2">
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><Box size={20}/></div>
                        <h4 className="font-bold text-slate-800">Continue.dev</h4>
                    </div>
                    <ul className="space-y-2 text-sm text-slate-600">
                        <li className="flex items-start gap-2">
                            <span className="text-green-500 font-bold">+</span>
                            <span>Open Source & kostenlos</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-green-500 font-bold">+</span>
                            <span>Volle Kontrolle via <code>config.json</code></span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-green-500 font-bold">+</span>
                            <span>Einfaches Umschalten von Modellen (LiteLLM)</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-red-500 font-bold">-</span>
                            <span>UI fühlt sich teils "fremd" in IntelliJ an</span>
                        </li>
                    </ul>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-purple-100 text-purple-600 rounded-lg"><PenTool size={20}/></div>
                        <h4 className="font-bold text-slate-800">IntelliJ AI Assistant</h4>
                    </div>
                    <ul className="space-y-2 text-sm text-slate-600">
                        <li className="flex items-start gap-2">
                            <span className="text-green-500 font-bold">+</span>
                            <span>Perfekte native Integration (Diff View, Commit Msgs)</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-green-500 font-bold">+</span>
                            <span>Kontext-Awareness oft besser "out of box"</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-red-500 font-bold">-</span>
                            <span>Benötigt oft Abo / Lizenz</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-red-500 font-bold">-</span>
                            <span>Custom Endpoint (LiteLLM) Config teils tricky</span>
                        </li>
                    </ul>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <h5 className="font-bold text-sm text-team-dark mb-2">Team Diskussion:</h5>
                    <p className="text-xs text-slate-500">
                        Diskutiert: Welches Tool bevorzugt ihr? Welche Features fehlen?
                    </p>
                </div>
            </div>

            {/* Right Column: Notes */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 flex flex-col overflow-hidden shadow-inner">
                <div className="bg-white px-4 py-3 border-b border-slate-200 flex justify-between items-center">
                    <span className="font-bold text-slate-700 flex items-center gap-2">
                        📝 Team Notizen
                        {savedStatus === 'saving' && <span className="text-xs text-slate-400 font-normal animate-pulse">saving...</span>}
                        {savedStatus === 'saved' && <span className="text-xs text-green-500 font-normal">saved</span>}
                    </span>
                    <button 
                        onClick={handleDownload}
                        className="text-xs flex items-center gap-1 bg-team-light text-team-blue hover:bg-blue-100 px-3 py-1.5 rounded transition-colors"
                    >
                        <Download size={14}/> Save to Disk
                    </button>
                </div>
                <textarea 
                    className="flex-1 w-full p-4 bg-transparent resize-none focus:outline-none text-slate-700 font-mono text-sm leading-relaxed"
                    placeholder="Hier Wünsche, Kritik und Entscheidungsgrundlagen notieren..."
                    value={notes}
                    onChange={handleNotesChange}
                />
                <div className="bg-slate-100 px-4 py-2 text-[10px] text-slate-400 border-t border-slate-200">
                    Auto-save enabled (LocalStorage)
                </div>
            </div>
        </div>
    </div>
  );
};