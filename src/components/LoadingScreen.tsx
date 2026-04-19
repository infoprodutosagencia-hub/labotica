import { useEffect, useState } from "react";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const texts = [
    "INICIANDO CONEXIÓN SEGURA...",
    "VERIFICANDO ACCESO...",
    "CARGANDO ARCHIVO CLASIFICADO...",
    "ACCESO CONCEDIDO ✓"
  ];

  useEffect(() => {
    const sequence = [
      { step: 1, time: 500, pg: 25 },
      { step: 2, time: 1200, pg: 60 },
      { step: 3, time: 2000, pg: 100 },
    ];

    const timeouts = sequence.map(s => setTimeout(() => {
      setStep(s.step);
      setProgress(s.pg);
    }, s.time));

    const final = setTimeout(() => {
      onComplete();
    }, 2800);

    return () => {
      timeouts.forEach(clearTimeout);
      clearTimeout(final);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[99999] bg-black-void flex flex-col items-center justify-center font-mono text-green-core">
      <div className="w-full max-w-md px-6">
         <div className="mb-4 min-h-[120px] flex flex-col gap-2 items-start">
           {texts.slice(0, step + 1).map((t, idx) => (
             <div key={idx} className="animate-type-in overflow-hidden whitespace-nowrap">
               {t}
             </div>
           ))}
         </div>
         <div className="w-full h-1 bg-black-surface border border-green-dim/30 relative">
           <div 
             className="absolute top-0 left-0 h-full bg-green-core transition-all duration-300 ease-out shadow-[0_0_10px_rgba(0,255,136,0.5)]"
             style={{ width: `${progress}%` }}
           />
         </div>
      </div>
    </div>
  );
}
