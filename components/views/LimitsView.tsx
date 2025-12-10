import React, { useState } from 'react';
import { AlertTriangle, XCircle, Search } from 'lucide-react';

export const LimitsView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <h3 className="text-3xl font-bold text-team-dark">Grenzen & Halluzinationen</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-red-50 border border-red-100 p-6 rounded-xl">
            <div className="text-red-500 mb-4"><XCircle size={32}/></div>
            <h4 className="text-xl font-bold text-red-900 mb-2">Architektur</h4>
            <p className="text-red-800 text-sm leading-relaxed">
                KI versteht nicht den "Big Picture" Kontext unserer Legacy-Systeme. Patterns ja, komplexe Systemabhängigkeiten nein.
            </p>
        </div>

        <div className="bg-orange-50 border border-orange-100 p-6 rounded-xl">
            <div className="text-orange-500 mb-4"><AlertTriangle size={32}/></div>
            <h4 className="text-xl font-bold text-orange-900 mb-2">Veraltetes Wissen</h4>
            <p className="text-orange-800 text-sm leading-relaxed">
                Spring Boot entwickelt sich schnell. Die KI nutzt oft veraltete Annotationen (`@EnableGlobalMethodSecurity` vs `@EnableMethodSecurity`).
            </p>
        </div>

        <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl">
            <div className="text-team-blue mb-4"><Search size={32}/></div>
            <h4 className="text-xl font-bold text-team-dark mb-2">Camunda XML</h4>
            <p className="text-slate-700 text-sm leading-relaxed">
                Generiere keine BPMN-XML Dateien direkt. Das geht fast immer schief. Nutze den Modeler. Generiere nur die Delegates.
            </p>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-xl text-center shadow-xl">
        <h4 className="text-2xl font-bold mb-2">Die Goldene Regel</h4>
        <p className="text-lg text-slate-300">
            "Code Review ist bei KI-Code <span className="text-team-accent font-bold underline decoration-wavy">wichtiger</span> als bei Kollegen-Code."
        </p>
      </div>
    </div>
  );
};