import React, { useState } from 'react';
import { Shield, Server, Zap, Coins, Telescope, Rocket } from 'lucide-react';

export const InfraView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-500 pb-10">
      <div className="bg-blue-50 border-l-4 border-team-blue p-6 rounded-r-lg">
        <h3 className="text-xl font-bold text-team-dark mb-2">Die Bühne gehört Thomas</h3>
        <p className="text-slate-700">
          Vorstellung des internen Setups. Warum wir nicht einfach ChatGPT Web nutzen.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-100 rounded-lg text-green-700"><Shield size={24} /></div>
                <h4 className="font-bold text-lg">Datenschutz & Sicherheit</h4>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
                <li>Zero-Data-Retention Policy?</li>
                <li><strong>KEINE</strong> echten Kundennamen in Prompts.</li>
                <li>Code Snippets sind okay (Internes Netzwerk).</li>
                <li>Interner LiteLLM Proxy als Gatekeeper.</li>
            </ul>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-100 rounded-lg text-purple-700"><Server size={24} /></div>
                <h4 className="font-bold text-lg">Modelle & Kontext</h4>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
                <li>Azure OpenAI Backend (GPT-4o / GPT-3.5?).</li>
                <li>Kontext-Fenster beachten (nicht das ganze Repo pasten).</li>
                <li>Warum LiteLLM + Plugin besser ist als Web UI.</li>
            </ul>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-yellow-100 rounded-lg text-yellow-700"><Zap size={24} /></div>
                <h4 className="font-bold text-lg">Performance</h4>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
                <li>Rate Limits bei Team-Nutzung.</li>
                <li>Latenz durch Proxy?</li>
                <li>Verfügbarkeit des Services.</li>
            </ul>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-red-100 rounded-lg text-red-700"><Coins size={24} /></div>
                <h4 className="font-bold text-lg">Kosten</h4>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
                <li>Feuer frei oder sparsam sein?</li>
                <li>Abrechnungsmodell intern.</li>
            </ul>
        </div>
      </div>

      {/* Ausblick Section */}
      <div className="mt-8 border-t border-slate-200 pt-8">
        <h3 className="text-2xl font-bold text-team-dark mb-6 flex items-center gap-3">
          <Telescope className="text-team-accent" /> Ausblick: Was kommt?
        </h3>
        
        <div className="bg-gradient-to-r from-team-dark to-[#003d73] text-white p-8 rounded-xl shadow-lg relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-10">
                <Rocket size={180} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                <div>
                    <h4 className="text-xl font-bold mb-4 text-team-accent">TeamGPT & Roadmap</h4>
                    <ul className="space-y-3 text-blue-100">
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 bg-team-accent rounded-full"></span>
                            <span><strong>Custom Agents:</strong> Spezialisierte Bots für Versicherungsprodukte (RAG auf Fachdokumenten).</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 bg-team-accent rounded-full"></span>
                            <span><strong>Knowledge Base:</strong> Anbindung an Confluence/Wiki geplant?</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 bg-team-accent rounded-full"></span>
                            <span><strong>Rechtssicherheit:</strong> Klärung offener Fragen zur Code-Generierung (IP Rights).</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-xl font-bold mb-4 text-team-accent">Modelle & API</h4>
                    <ul className="space-y-3 text-blue-100">
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 bg-team-accent rounded-full"></span>
                            <span><strong>GPT-4o / Turbo:</strong> Upgrade auf schnellere/günstigere Modelle sobald in Azure verfügbar.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 bg-team-accent rounded-full"></span>
                            <span><strong>Self-Hosted LLMs:</strong> Evaluation von Llama 3 / Mistral für hochsensible Daten (On-Prem).</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 bg-team-accent rounded-full"></span>
                            <span><strong>Copilot for M365:</strong> Abgrenzung zum Dev-Tooling.</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};