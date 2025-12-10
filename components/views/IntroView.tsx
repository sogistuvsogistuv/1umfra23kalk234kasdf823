import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Meh, QrCode } from 'lucide-react';

export const IntroView: React.FC = () => {
  const [votes, setVotes] = useState({ pro: 0, mid: 0, no: 0 });
  const [showRemote, setShowRemote] = useState(false);

  const vote = (type: 'pro' | 'mid' | 'no') => {
    setVotes(prev => ({ ...prev, [type]: prev[type] + 1 }));
  };

  const total = votes.pro + votes.mid + votes.no;
  const getHeight = (val: number) => total === 0 ? '0%' : `${(val / total) * 100}%`;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      <header className="text-center mb-12">
        <h2 className="text-4xl font-bold text-team-dark mb-4">Willkommen im Team!</h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Ziel heute: Vom "Herumspielen" zum produktiven, standardisierten Einsatz von KI in unserem Tech-Stack (Kotlin/Spring/Camunda).
        </p>
      </header>

      <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200 relative overflow-hidden">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-team-dark flex items-center gap-2">
            Blitzumfrage: Wer nutzt schon KI beim Coden?
            </h3>
            <button 
                onClick={() => setShowRemote(!showRemote)}
                className="text-slate-400 hover:text-team-blue flex items-center gap-1 text-xs px-2 py-1 rounded hover:bg-slate-50 transition-colors"
            >
                <QrCode size={14}/> {showRemote ? 'Hide Remote Info' : 'Show Remote Code'}
            </button>
        </div>

        {showRemote && (
            <div className="absolute inset-0 bg-white/95 z-10 flex flex-col items-center justify-center animate-in fade-in duration-300">
                <div className="bg-white p-4 rounded-xl shadow-lg border border-slate-200 text-center">
                    <div className="w-48 h-48 bg-slate-100 mb-4 mx-auto flex items-center justify-center rounded-lg border-2 border-dashed border-slate-300">
                        <span className="text-slate-400 text-sm">Platzhalter für<br/>MS Forms / Slido<br/>QR Code</span>
                    </div>
                    <p className="font-bold text-team-dark text-lg">Scan to Vote</p>
                    <p className="text-slate-500 text-sm">menti.com / slido.com</p>
                    <button 
                        onClick={() => setShowRemote(false)}
                        className="mt-4 text-sm text-team-blue hover:underline"
                    >
                        Zurück zur lokalen Ansicht
                    </button>
                </div>
            </div>
        )}
        
        <div className="flex justify-center gap-12 h-64 items-end mb-8 px-12">
          {/* Bar 1 */}
          <div className="w-24 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer" onClick={() => vote('pro')}>
            <div className="text-sm font-bold text-team-blue">{votes.pro}</div>
            <div 
              className="w-full bg-green-100 border-2 border-green-500 rounded-t-lg transition-all duration-500 group-hover:bg-green-200"
              style={{ height: votes.pro === 0 ? '4px' : getHeight(votes.pro) }}
            ></div>
            <div className="text-center text-sm text-slate-500 mt-2">Täglich / Oft</div>
            <ThumbsUp className="text-green-600" />
          </div>

          {/* Bar 2 */}
          <div className="w-24 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer" onClick={() => vote('mid')}>
             <div className="text-sm font-bold text-team-blue">{votes.mid}</div>
            <div 
              className="w-full bg-orange-100 border-2 border-orange-400 rounded-t-lg transition-all duration-500 group-hover:bg-orange-200"
              style={{ height: votes.mid === 0 ? '4px' : getHeight(votes.mid) }}
            ></div>
             <div className="text-center text-sm text-slate-500 mt-2">Ab und zu</div>
             <Meh className="text-orange-500" />
          </div>

           {/* Bar 3 */}
           <div className="w-24 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer" onClick={() => vote('no')}>
             <div className="text-sm font-bold text-team-blue">{votes.no}</div>
            <div 
              className="w-full bg-slate-100 border-2 border-slate-400 rounded-t-lg transition-all duration-500 group-hover:bg-slate-200"
              style={{ height: votes.no === 0 ? '4px' : getHeight(votes.no) }}
            ></div>
             <div className="text-center text-sm text-slate-500 mt-2">Noch nie</div>
             <ThumbsDown className="text-slate-500" />
          </div>
        </div>
        <p className="text-center text-slate-400 text-sm italic">
          Klicke auf die Balken, um das Stimmungsbild zu simulieren (oder nutze den QR Code).
        </p>
      </div>
    </div>
  );
};