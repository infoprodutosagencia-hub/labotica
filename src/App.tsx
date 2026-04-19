/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AlertTriangle, Home, Leaf, Lock, Shield, Star, Folder, FolderOpen, HeartPulse, Sparkles, AlertCircle, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { Cursor } from "./components/Cursor";
import { LoadingScreen } from "./components/LoadingScreen";
import { Countdown } from "./components/Countdown";
import { ScrollReveal } from "./components/ScrollReveal";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [glitchActive, setGlitchActive] = useState(false);

  useEffect(() => {
    // Random glitch effect trigger
    const glitchInterval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 300);
    }, Math.random() * 10000 + 10000); // every 10-20 seconds
    
    return () => clearInterval(glitchInterval);
  }, []);

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <Cursor />
      
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        
        {/* Global Textures */}
        <div className="texture-grain pointer-events-none" />

        {/* 01. BARRA DE ALERTA STICKY */}
        <div className="animate-alert-blink fixed top-0 w-full h-[42px] z-[1000] flex items-center justify-center border-b border-red-dark/50">
          <div className="font-mono text-[10px] md:text-xs text-white uppercase tracking-widest flex items-center gap-2 px-4 text-center">
            <AlertTriangle size={14} />
            <span className="hidden md:inline">ATENCIÓN: ALTA DEMANDA — STOCK LIMITADO — DESCUENTO POR TIEMPO LIMITADO</span>
            <span className="inline md:hidden">STOCK LIMITADO — DESCUENTO ACTIVO</span>
            <AlertTriangle size={14} className="hidden md:block" />
            <span className="w-2 h-2 rounded-full bg-green-core animate-flicker shadow-[0_0_8px_#00ff88]" />
          </div>
        </div>

        {/* 02. HERO SECTION */}
        <header className="relative min-h-screen flex flex-col items-center pt-[140px] pb-10 px-4 texture-vignette overflow-hidden">
          {/* Background specific layers */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.03)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute top-0 left-0 w-full animate-scan-line h-[2px] bg-green-glow/30 shadow-[0_0_30px_rgba(0,255,136,0.2)] pointer-events-none z-10" />
          
          {/* Decorative SVGs */}
          <div className="absolute -bottom-20 -left-20 opacity-15 pointer-events-none">
            <Leaf size={400} strokeWidth={0.5} className="text-gold-mid rotate-45" />
          </div>
          <div className="absolute top-20 -right-20 opacity-10 pointer-events-none">
            <HeartPulse size={300} strokeWidth={0.5} className="text-gold-mid -rotate-12" />
          </div>

          <div className="z-10 flex flex-col items-center text-center max-w-4xl w-full mx-auto animate-fade-up">
            <div className="font-mono text-[11px] text-red-alert uppercase tracking-[0.25em] border border-red-alert/50 px-4 py-1.5 rounded-sm mb-8 inline-block shadow-[inset_0_0_10px_rgba(255,59,59,0.1)]">
              [ DOCUMENTO CLASIFICADO — NIVEL MÁXIMO ]
            </div>

            <h1 className={`font-heading text-4xl md:text-[58px] leading-[1.1] text-gold-bright tracking-wide mb-6 animate-gold-shimmer ${glitchActive ? 'animate-glitch-active' : ''} drop-shadow-[0_0_15px_rgba(240,192,64,0.3)]`}>
              Los remedios que la industria farmacéutica <br className="hidden md:block" /> no quiere que conozcas
            </h1>

            <hr className="w-[60px] border-t border-gold-mid my-6 opacity-60" />

            <p className="font-body italic text-xl md:text-2xl text-text-secondary max-w-2xl mb-12">
              El conocimiento que fue silenciado durante décadas... hoy está disponible nuevamente. Por tiempo limitado.
            </p>

            <a href="https://pay.hotmart.com/C105456824R" className="group relative inline-block">
              <div className="absolute inset-0 bg-green-core blur-md opacity-20 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />
              <button className="relative bg-green-core px-8 md:px-12 py-4 md:py-5 rounded-sm font-subheading text-black-void font-bold text-sm md:text-base uppercase tracking-[0.15em] animate-pulse-glow hover:bg-green-dark hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
                [ ▶ ACCEDER AL ARCHIVO SECRETO ]
              </button>
            </a>
            
            <div className="font-mono text-[11px] text-text-muted mt-4 flex items-center justify-center gap-2">
              <Lock size={12} className="inline" /> Acceso seguro · Pago único · Descuento disponible ahora
            </div>
          </div>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold-dark animate-bounce pointer-events-none opacity-50">
            <div className="rotate-90">»»</div>
          </div>
        </header>

        {/* 03. COUNTDOWN URGÊNCIA */}
        <div className="w-full h-20 bg-red-dim border-y border-red-alert/30 flex items-center justify-center relative z-20 shadow-[0_0_30px_rgba(255,59,59,0.1)]">
          <div className="max-w-4xl w-full px-4 grid grid-cols-1 md:grid-cols-3 items-center gap-2 md:gap-0">
            <div className="font-mono text-xs md:text-sm text-red-alert text-center md:text-right md:pr-8 uppercase tracking-widest hidden md:block">
              ⚠ STOCK LIMITADO
            </div>
            <div className="flex justify-center border-x-0 md:border-x border-red-alert/20 py-2">
              <Countdown />
            </div>
            <div className="font-mono text-xs md:text-sm text-red-alert text-center md:text-left md:pl-8 uppercase tracking-widest hidden md:block">
              DESCUENTO EXCLUSIVO ⚠
            </div>
          </div>
        </div>

        {/* 04. SEÇÃO DE CONSPIRAÇÃO */}
        <section className="texture-paper texture-confidential py-24 md:py-32 px-4 relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto flex flex-col items-center">
              <div className="font-typewriter text-3xl md:text-4xl text-red-alert border-4 border-red-alert px-6 py-2 rounded-md animate-stamp-in mb-12 shadow-[0_0_20px_rgba(255,59,59,0.2)]">
                CONFIDENCIAL
              </div>
              
              <h2 className="font-subheading text-3xl md:text-[38px] text-gold-mid mb-10 text-center">
                Lo que ellos no quieren que sepas
              </h2>

              <div className="font-body text-lg md:text-[19px] leading-[1.9] text-text-primary text-center max-w-2xl">
                <p className="mb-6">
                  Hace no mucho tiempo, existían lugares donde podías encontrar una solución natural para casi cualquier problema de salud...
                </p>
                <p className="mb-6 font-semibold">
                  Sin químicos. Sin recetas caras. Sin depender de farmacias.
                </p>
                <p className="mb-6">
                  Hoy, ese conocimiento prácticamente <span className="text-red-alert font-bold">desapareció</span>.
                </p>
                <p className="mb-12">
                  Y no fue por <span className="text-red-alert font-bold">casualidad</span>.
                </p>
              </div>

              <div className="w-full flex flex-col gap-8">
                {[
                  { id: "001", icon: <Folder className="text-gold-mid font-light" strokeWidth={1} size={32} />, text: "Las pequeñas boticas familiares fueron reemplazadas por grandes industrias que ganan miles de millones..." },
                  { id: "002", icon: <AlertCircle className="text-gold-mid font-light" strokeWidth={1} size={32} />, text: "Los remedios naturales fueron deliberadamente olvidados, sus recetas perdidas o suprimidas..." },
                  { id: "003", icon: <Lock className="text-gold-mid font-light" strokeWidth={1} size={32} />, text: "Las personas perdieron el control sobre su propia salud, volviéndose dependientes de un sistema diseñado para lucrar." }
                ].map((item, idx) => (
                  <div key={item.id} className="flex gap-6 items-start pb-6 border-b border-dashed border-gold-dark/40 relative group">
                    <div className="absolute inset-0 bg-gold-glow opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
                    <div className="mt-1">{item.icon}</div>
                    <div>
                      <div className="font-mono text-[11px] text-red-alert mb-2">[ARCHIVO-{item.id}]</div>
                      <div className="font-body text-lg text-text-primary leading-relaxed">{item.text}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-16 font-typewriter text-xl md:text-2xl text-text-highlight border-l-4 border-gold-bright pl-6 max-w-2xl italic leading-relaxed shadow-[-10px_0_20px_rgba(201,168,76,0.05)]">
                "Mientras una pastilla promedio cuesta $15... la planta que la reemplaza cuesta $0."
              </div>
            </div>
          </ScrollReveal>
          
          <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black-deep to-transparent pointer-events-none" />
        </section>

        {/* 05. APRESENTAÇÃO DO PRODUTO */}
        <section id="comprar" className="bg-black-deep texture-crt py-24 md:py-32 px-4 relative">
          <ScrollReveal className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
            
            {/* Bloco Esquerdo - 3D Mockup */}
            <div className="w-full lg:w-1/2 flex justify-center book-mockup-container">
              <div className="relative w-full max-w-[320px] aspect-[3/4] book-cover cursor-pointer">
                {/* Lateral do livro */}
                <div className="absolute top-0 -left-[10px] w-[10px] h-full bg-gradient-to-r from-gold-dark to-gold-mid origin-right transform skew-y-[-15deg] shadow-lg" />
                
                {/* Capa */}
                <div className="absolute inset-0 bg-black-card border-2 border-gold-mid rounded-r-md shadow-[20px_0_40px_rgba(0,255,136,0.1),_inset_0_0_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col items-center justify-center p-6 text-center">
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-10" />
                  <div className="font-heading text-3xl text-gold-bright mb-4 opacity-90 drop-shadow-md">La Botica<br/>Casera<br/>Olvidada</div>
                  <div className="w-16 h-[1px] bg-gold-dark mb-4" />
                  <Leaf size={40} strokeWidth={1} className="text-green-core/70 mb-4" />
                </div>
                
                {/* Badge no livro */}
                <div className="absolute -top-4 -right-4 bg-green-dim border border-green-core text-green-core font-mono text-[11px] px-3 py-1 shadow-[0_0_15px_rgba(0,255,136,0.3)] rotate-12 z-20 uppercase">
                  + DE 250 REMEDIOS
                </div>
              </div>
            </div>

            {/* Bloco Direito - Texto */}
            <div className="w-full lg:w-1/2 flex flex-col gap-8">
              <div>
                <div className="font-mono text-[11px] text-red-alert uppercase border border-red-alert/40 px-3 py-1 inline-block mb-4 shadow-[0_0_10px_rgba(255,59,59,0.1)]">
                  [ MANUAL CLASIFICADO — CONOCIMIENTO ANCESTRAL ]
                </div>
                <h2 className="font-heading text-4xl md:text-[42px] text-gold-bright animate-gold-shimmer leading-tight mb-6">
                  La Botica Casera Olvidada
                </h2>
                <p className="font-body text-[19px] text-text-primary leading-relaxed">
                  Un manual completo que rescata más de 250 remedios naturales utilizados durante generaciones. Recetas simples. Ingredientes accesibles. Resultados reales.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: <Leaf size={28} className="text-green-core" strokeWidth={1.5} />, text: "Crear tus propios remedios en casa" },
                  { icon: <Shield size={28} className="text-green-core" strokeWidth={1.5} />, text: "Reducir tu dependencia de medicamentos" },
                  { icon: <Sparkles size={28} className="text-green-core" strokeWidth={1.5} />, text: "Ahorrar dinero en farmacia" },
                  { icon: <Home size={28} className="text-green-core" strokeWidth={1.5} />, text: "Soluciones naturales siempre a tu alcance" }
                ].map((item, i) => (
                  <div key={i} className="bg-black-card border border-gold-dark/40 p-5 hover:border-green-core hover:shadow-[0_0_12px_rgba(0,255,136,0.15)] transition-all duration-300 flex flex-col gap-3 group">
                    <div className="group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                    <div className="font-body text-base md:text-[16px] text-text-primary leading-snug">{item.text}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <a href="https://pay.hotmart.com/C105456824R" className="group relative inline-block w-full sm:w-auto">
                  <div className="absolute inset-0 bg-green-core blur-md opacity-20 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />
                  <button className="w-full relative bg-green-core px-8 py-4 rounded-sm font-subheading text-black-void font-bold text-[15px] uppercase tracking-[0.15em] hover:bg-green-dark hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
                    [ ▶ OBTENER MANUAL AHORA ]
                  </button>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 06. SEÇÃO DE AUTORIDADE */}
        <section className="bg-black-surface texture-paper py-24 px-4 relative z-10 border-y border-gold-dark/20">
          <ScrollReveal className="max-w-[800px] mx-auto relative">
            <div className="absolute -top-6 -right-6 font-typewriter text-2xl text-green-core border-4 border-green-core px-4 py-1 rotate-6 z-20 bg-black-surface shadow-[0_0_15px_rgba(0,255,136,0.1)] opacity-90 animate-stamp-in">
              VERIFICADO
            </div>
            
            <div className="border border-gold-dark p-8 md:p-12 relative bg-black-deep/50 backdrop-blur-sm">
              <div className="flex flex-col md:flex-row items-center gap-8 border-b border-gold-dark/30 pb-8 mb-8">
                <div className="w-24 h-24 rounded-full bg-black-card border-2 border-gold-mid flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(201,168,76,0.1)]">
                  <span className="font-heading text-[32px] text-gold-bright">NA</span>
                </div>
                <div className="font-mono flex flex-col gap-2 w-full">
                  <div className="text-xs text-text-secondary border-b border-text-muted/30 pb-1 mb-1">[ EXPEDIENTE — INVESTIGADORA PRINCIPAL ]</div>
                  <div className="text-xl md:text-2xl text-text-primary tracking-widest">APELIAN, Nicole <span className="text-sm text-text-secondary">— PhD Etnobotánica</span></div>
                  <div className="text-green-core text-sm mt-2 flex justify-between">
                    <span>AÑOS DE INVESTIGACIÓN: 30+</span>
                    <span>STATUS: <span className="animate-flicker">ACTIVA</span></span>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="relative w-full max-w-lg mx-auto mb-10 hidden sm:block">
                <div className="absolute top-2 w-full h-[1px] border-t border-dashed border-gold-dark" />
                <div className="flex justify-between relative">
                  {[
                    { year: "1993", text: "30 años de investigación" },
                    { year: "2012", text: "Diagnóstico grave — no se rindió" },
                    { year: "2024", text: "La Botica Casera Olvidada" }
                  ].map((pt, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                       <div className="w-4 h-4 rounded-full bg-gold-mid border-4 border-black-deep z-10" />
                       <div className="font-mono text-[10px] text-text-secondary text-center max-w-[120px]">
                         <div>[{pt.year}]</div>
                         <div className="mt-1 leading-tight">{pt.text}</div>
                       </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="font-body italic text-[20px] text-text-highlight leading-[2] text-center max-w-xl mx-auto mb-8">
                <p>Después de enfrentar un diagnóstico grave... Decidió no rendirse. Aplicó todo lo que sabía sobre plantas medicinales... Y logró recuperar su calidad de vida de forma natural. Hoy comparte ese conocimiento contigo.</p>
              </div>

              <div className="font-mono text-[11px] text-red-alert text-center border-t border-gold-dark/20 pt-4 opacity-80">
                ⚠ Este conocimiento fue ignorado por la industria convencional.
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 07. CONTEÚDO DO LIVRO */}
        <section className="bg-black-void texture-crt py-24 md:py-32 px-4 relative">
           <ScrollReveal className="max-w-6xl mx-auto">
             <div className="text-center mb-16">
               <div className="font-mono text-[11px] text-red-alert uppercase inline-block mb-4 tracking-widest border-b border-red-alert/30 pb-1">
                 [ CONTENIDO CLASIFICADO — ACCESO INCLUIDO ]
               </div>
               <h2 className="font-heading text-3xl md:text-[36px] text-gold-bright">
                 ¿Qué encontrarás dentro del archivo?
               </h2>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { num: "01", icon: <HeartPulse />, title: "DOLOR Y INFLAMACIÓN", desc: "Remedios milenarios para aliviar el dolor sin efectos secundarios." },
                  { num: "02", icon: <Clock />, title: "ANSIEDAD Y SUEÑO", desc: "Preparaciones naturales para recuperar el descanso perdido." },
                  { num: "03", icon: <Shield />, title: "INFECCIONES NATURALES", desc: "Soluciones que funcionaban antes de los antibióticos — y siguen funcionando." },
                  { num: "04", icon: <Sparkles />, title: "SISTEMA INMUNOLÓGICO", desc: "Fortalece tus defensas con ingredientes que ya tienes en casa." },
                  { num: "05", icon: <AlertTriangle />, title: "PREPARACIONES RÁPIDAS", desc: "Recetas simples listas en minutos. Sin laboratorio, sin equipos." },
                  { num: "06", icon: <Home />, title: "INGREDIENTES ACCESIBLES", desc: "Todo disponible en tu cocina o en cualquier mercado local." },
                ].map((card) => (
                  <div key={card.num} className="group bg-black-card border border-gold-dark/50 border-dashed p-8 relative overflow-hidden transition-all duration-300 hover:border-green-core hover:border-solid hover:bg-black-hover hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(0,255,136,0.05)]">
                     <div className="absolute top-2 right-4 font-heading text-[64px] text-gold-dark/20 group-hover:text-gold-dark/40 transition-colors pointer-events-none select-none z-0">
                       {card.num}
                     </div>
                     <div className="relative z-10">
                       <div className="text-green-core mb-6 transform group-hover:scale-110 transition-transform origin-left">
                         {card.icon}
                       </div>
                       <h3 className="font-subheading text-[18px] text-green-core mb-3">{card.title}</h3>
                       <p className="font-body text-[16px] text-text-secondary leading-relaxed">
                         {card.desc}
                       </p>
                     </div>
                  </div>
                ))}
             </div>

             <div className="mt-16 font-typewriter text-xl md:text-[22px] text-text-highlight text-center py-8 border-y border-gold-dark/50 border-dashed bg-gradient-to-r from-transparent via-gold-dark/5 to-transparent">
               Todo explicado paso a paso. Sin jerga médica. Sin complicaciones.
             </div>
           </ScrollReveal>
        </section>

        {/* 08. BÔNUS */}
        <section className="bg-black-surface py-24 md:py-32 px-4 relative z-10 border-t border-gold-mid/10">
          <ScrollReveal className="max-w-5xl mx-auto">
             <div className="flex flex-col items-center mb-16 text-center">
                <div className="font-mono text-[11px] text-white bg-red-alert px-4 py-1 uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(255,59,59,0.3)]">
                  [ ACCESO RESTRINGIDO — DESBLOQUEADO PARA TI ]
                </div>
                <h2 className="font-heading text-3xl md:text-[36px] text-gold-bright">
                  Archivos Adicionales Liberados
                </h2>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
               {[
                 { topColor: "border-green-core", title: "Guía de Habilidades Olvidadas", desc: "Técnicas ancestrales que fueron reemplazadas por la modernidad." },
                 { topColor: "border-gold-mid", title: "Remedios con Ingredientes de tu Despensa", desc: "Lo que ya tienes en casa puede curar más de lo que imaginas." },
                 { topColor: "border-green-core", title: "Proyectos para Situaciones de Crisis", desc: "Prepárate para cuando el sistema falle. Conocimiento de emergencia." },
                 { topColor: "border-gold-mid", title: "Videos Paso a Paso", desc: "Guías visuales para preparar cada remedio sin errores." }
               ].map((bonus, i) => (
                 <div key={i} className={`bg-black-card border-t-[3px] ${bonus.topColor} p-6 md:p-8 flex items-start gap-6 relative shadow-lg`}>
                   <div className="absolute top-4 right-4 bg-green-dim text-green-core font-mono text-[10px] px-2 py-0.5 rounded-sm border border-green-core/50 shadow-[0_0_10px_rgba(0,255,136,0.1)]">
                     DESBLOQUEADO ✓
                   </div>
                   <div className="text-gold-mid shrink-0 opacity-80 pt-1">
                     <FolderOpen size={36} strokeWidth={1} />
                   </div>
                   <div>
                     <h3 className="font-subheading text-lg md:text-[18px] text-text-highlight mb-2 pr-20 leading-tight">{bonus.title}</h3>
                     <p className="font-body text-[15px] text-text-secondary leading-relaxed">{bonus.desc}</p>
                   </div>
                 </div>
               ))}
             </div>

             <div className="text-center font-subheading text-[20px] bg-black-card border border-gold-dark/30 py-6 px-4">
               Valor total: <span className="line-through text-red-alert opacity-70 mx-2">$197</span> <span className="text-text-muted">→</span> Hoy incluido: <span className="text-green-core font-bold tracking-widest ml-2 animate-pulse-glow inline-block px-3 py-1 border border-green-core/30">GRATIS</span>
             </div>
          </ScrollReveal>
        </section>

        {/* 09. SOCIAL PROOF */}
        <section className="bg-black-deep py-24 px-4 border-y border-gold-dark/10">
          <ScrollReveal className="max-w-5xl mx-auto">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {[
                 { name: "María G.", loc: "Buenos Aires", text: "Tenía años con dolor crónico. Probé el remedio del capítulo 4 y en tres semanas era otra persona." },
                 { name: "Carlos R.", loc: "México DF", text: "Gasto 80% menos en farmacia desde que conseguí este libro. No puedo creer que esto haya estado oculto tanto tiempo." },
                 { name: "Ana L.", loc: "Lima", text: "La doctora Nicole me salvó la vida. Este libro debería ser obligatorio en todas las casas." }
               ].map((review, i) => (
                 <div key={i} className="bg-black-card border border-gold-dark/30 border-l-[3px] border-l-green-core p-6 relative">
                    <div className="flex gap-1 mb-4">
                      {[1,2,3,4,5].map(s => <Star key={s} size={14} className="text-gold-bright fill-gold-bright" />)}
                    </div>
                    <p className="font-body italic text-[17px] text-text-primary mb-6 leading-relaxed">"{review.text}"</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-black-hover flex items-center justify-center font-heading text-gold-mid border border-gold-dark/30">
                        {review.name.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-subheading text-[15px] text-text-highlight">{review.name}</span>
                        <span className="font-mono text-[10px] text-text-muted uppercase">{review.loc}</span>
                      </div>
                    </div>
                 </div>
               ))}
             </div>
          </ScrollReveal>
        </section>

        {/* PREÇO / ANCORAGEM */}
        <section className="bg-black-surface texture-paper py-24 md:py-32 px-4 relative z-10 border-t border-gold-dark/20">
          <ScrollReveal className="max-w-4xl mx-auto flex flex-col items-center">
             
             <div className="font-mono text-[11px] text-red-alert uppercase border border-red-alert/40 px-3 py-1 inline-block mb-6 shadow-[0_0_10px_rgba(255,59,59,0.1)]">
               [ ANÁLISIS DE COSTOS — CLASIFICADO ]
             </div>

             <h2 className="font-heading text-3xl md:text-[42px] text-gold-bright text-center mb-12">
               ¿Cuánto te cuesta la ignorancia?
             </h2>

             <div className="flex flex-col md:flex-row gap-8 w-full mb-12 justify-center pt-4">
               
               {/* Costo del Sistema */}
               <div className="flex-1 bg-black-void border border-red-dark/30 p-8 flex flex-col opacity-80 relative">
                 <div className="absolute top-0 left-0 w-full h-[2px] bg-red-dark/50" />
                 <h3 className="font-subheading text-[18px] text-text-secondary uppercase tracking-widest mb-6 text-center">El precio del sistema</h3>
                 <ul className="space-y-4 font-body text-[16px] text-text-muted mb-6">
                   <li className="flex justify-between border-b border-white/5 pb-2"><span>Consultas médicas al año</span> <span className="text-red-alert">$150+</span></li>
                   <li className="flex justify-between border-b border-white/5 pb-2"><span>Pastillas recetadas (promedio)</span> <span className="text-red-alert">$200+</span></li>
                   <li className="flex justify-between border-b border-white/5 pb-2"><span>Remedios de venta libre</span> <span className="text-red-alert">$80+</span></li>
                 </ul>
                 <div className="mt-auto font-typewriter text-xl text-red-alert text-center border-t border-red-dark/20 pt-4">
                   TOTAL: $430+ / año
                 </div>
               </div>

               {/* Costo del Archivo */}
               <div className="flex-1 bg-black-card border border-gold-mid p-8 flex flex-col relative shadow-[0_0_30px_rgba(201,168,76,0.1)] transform md:-translate-y-4">
                 <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-green-dim text-green-core font-mono text-[11px] px-4 py-1 border border-green-core/50 uppercase whitespace-nowrap shadow-[0_0_15px_rgba(0,255,136,0.2)]">
                   ACCESO VITALICIO
                 </div>
                 <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-gold-dark via-gold-bright to-gold-dark" />
                 <h3 className="font-subheading text-[22px] text-gold-bright uppercase tracking-widest mb-6 text-center mt-2">La Botica Casera</h3>
                 
                 <div className="flex flex-col items-center justify-center my-auto">
                   <div className="font-mono text-[14px] text-text-muted line-through mb-1">Precio regular: $49.00</div>
                   <div className="font-heading text-[64px] text-green-core leading-none animate-pulse-glow drop-shadow-[0_0_20px_rgba(0,255,136,0.5)]">
                     <span className="text-3xl relative -top-6">$</span>9<span className="text-4xl">.90</span>
                   </div>
                   <div className="font-mono text-[11px] text-text-secondary mt-5 bg-black-void py-1.5 px-3 border border-gold-dark/20">Pago único, acceso inmediato</div>
                 </div>
               </div>

             </div>

             <div className="font-body italic text-[20px] md:text-[24px] text-text-highlight text-center max-w-2xl mb-10 leading-relaxed">
               Menos de lo que cuesta el envío de tu próxima receta, a cambio de <span className="text-green-core font-semibold">250 soluciones naturales</span> preparadas para toda la vida.
             </div>

             <a href="https://pay.hotmart.com/C105456824R" className="group relative inline-block w-full sm:w-auto">
              <div className="absolute inset-0 bg-green-core blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300 pointer-events-none" />
              <button className="w-full relative bg-green-core px-8 md:px-[60px] py-5 md:py-[22px] rounded-sm font-subheading text-black-void font-bold text-base md:text-[18px] uppercase tracking-[0.15em] hover:bg-green-dark hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 shadow-[0_0_40px_rgba(0,255,136,0.3)]">
                [ ▶ DESBLOQUEAR ARCHIVO POR $9.90 ]
              </button>
            </a>

          </ScrollReveal>
        </section>

        {/* 10. URGÊNCIA MÁXIMA */}
        <section className="bg-red-dim border-y-2 border-red-alert py-24 px-4 texture-vignette relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,59,59,0.05)_0%,transparent_60%)] pointer-events-none" />
          <ScrollReveal className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
            
            <AlertTriangle size={48} className="text-red-alert animate-pulse-glow mb-8 drop-shadow-[0_0_15px_#ff3b3b]" />
            
            <h2 className="font-typewriter text-3xl md:text-[32px] text-red-alert mb-12">
              ⚠ ADVERTENCIA IMPORTANTE ⚠
            </h2>

            <div className="flex flex-col gap-4 font-mono text-xs md:text-[13px] text-white uppercase tracking-widest max-w-2xl mb-12 w-full">
              <div className="border border-red-alert/40 bg-red-dark/20 p-3 shadow-sm">&gt; ALTA DEMANDA — Copias agotándose</div>
              <div className="border border-red-alert/40 bg-red-dark/20 p-3 shadow-sm">&gt; DESCUENTO EXCLUSIVO — Solo por tiempo limitado</div>
              <div className="border border-red-alert/40 bg-red-dark/20 p-3 shadow-sm">&gt; ACCESO PUEDE SER RESTRINGIDO — En cualquier momento</div>
            </div>

            <p className="font-body italic text-xl md:text-[22px] text-text-highlight mb-10 max-w-xl leading-relaxed">
              Miles de personas ya están recuperando este conocimiento...<br/>
              La pregunta es: ¿vas a ser uno de ellos?
            </p>

            <a href="https://pay.hotmart.com/C105456824R" className="group relative inline-block">
              <div className="absolute inset-0 bg-green-core blur-md opacity-20 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />
              <button className="relative bg-green-core px-10 py-5 rounded-sm font-subheading text-black-void font-bold text-base uppercase tracking-[0.15em] animate-pulse-glow hover:bg-green-dark hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-[0_0_20px_rgba(0,255,136,0.2)]">
                [ ▶ ACCEDER ANTES DEL CIERRE ]
              </button>
            </a>
          </ScrollReveal>
        </section>

        {/* 11. GARANTIA */}
        <section className="bg-black-surface py-24 px-4 border-b border-gold-dark/20">
          <ScrollReveal className="max-w-[600px] mx-auto">
            <div className="bg-black-card border-2 border-gold-mid p-8 md:p-12 flex flex-col items-center text-center relative overflow-hidden shadow-[0_0_40px_rgba(201,168,76,0.05)]">
               
               {/* Moldura circular vazada estilo SVG - usando css puro para simplicidade */}
               <div className="absolute top-0 left-0 w-full h-full border-[8px] border-gold-mid/5 rounded-full scale-[1.5] pointer-events-none" />
               <div className="absolute top-0 left-0 w-full h-full border-[2px] border-dashed border-gold-mid/10 rounded-full scale-[1.3] pointer-events-none" />

               <div className="w-20 h-20 bg-green-dim/30 rounded-full flex items-center justify-center mb-6 border border-green-core/30 shadow-[0_0_20px_rgba(0,255,136,0.15)] z-10 relative">
                 <Shield size={40} className="text-green-core relative z-10" />
               </div>

               <h2 className="font-heading text-2xl md:text-[28px] text-gold-bright mb-6 relative z-10">
                 Garantía Total de 60 Días
               </h2>

               <p className="font-body text-lg md:text-[18px] text-text-primary mb-8 relative z-10 leading-relaxed max-w-md">
                 Pruébalo sin riesgo. Si no estás completamente satisfecho, te devolvemos cada centavo.<br/><br/>
                 <span className="text-gold-mid font-semibold italic">Sin preguntas. Sin formularios. Sin burocracia.</span>
               </p>

               <div className="w-full bg-black-void border border-gold-dark/30 py-3 px-4 font-mono text-[10px] md:text-[11px] text-text-secondary uppercase tracking-widest relative z-10 flex items-center justify-center gap-2 flex-wrap">
                 <Lock size={12}/> Pago 100% Seguro · SSL Certificado · Reembolso Garantizado
               </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 12. FINAL CTA */}
        <section className="bg-black-void py-32 md:py-40 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,255,136,0.05)_0%,transparent_60%)] pointer-events-none" />
          
          <ScrollReveal className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
             
             <h2 className={`font-heading text-4xl md:text-[48px] text-gold-bright mb-6 leading-tight animate-gold-shimmer ${glitchActive ? 'animate-glitch-active' : ''}`}>
               Este conocimiento estuvo <span className="text-red-alert drop-shadow-[0_0_10px_rgba(255,59,59,0.5)]">oculto</span> durante años.
             </h2>

             <h3 className="font-body italic text-2xl md:text-[26px] text-text-secondary mb-12">
               Y ahora está disponible nuevamente.<br/>Por tiempo limitado.
             </h3>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-12 font-subheading text-[16px] text-text-primary text-left bg-black-card/50 p-8 border border-gold-dark/30 mb-12">
                {[
                  "Más de 250 remedios naturales",
                  "Historia comprobada de resultados",
                  "4 archivos de bonus incluidos",
                  "Garantía de 60 días sin preguntas"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-green-core text-xl shrink-0">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
             </div>

             <a href="https://pay.hotmart.com/C105456824R" className="group relative inline-block mb-10 w-full sm:w-auto">
              <div className="absolute inset-0 bg-green-core blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300 pointer-events-none" />
              <button className="w-full relative bg-green-core px-8 md:px-[60px] py-5 md:py-[22px] rounded-sm font-subheading text-black-void font-bold text-base md:text-[18px] uppercase tracking-[0.15em] hover:bg-green-dark hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 shadow-[0_0_40px_rgba(0,255,136,0.3)]">
                [ ▶ QUIERO MI COPIA AHORA — ACCESO INMEDIATO ]
              </button>
            </a>

            <p className="font-body italic text-lg md:text-[18px] text-text-secondary max-w-lg leading-relaxed">
              No esperes a perder tu salud para empezar a cuidarla. Haz clic ahora y consigue tu copia antes de que se agote.
            </p>

          </ScrollReveal>
        </section>

        {/* 13. FOOTER */}
        <footer className="bg-[#020202] py-12 px-4 border-t border-gold-dark/20 text-center">
           <div className="max-w-4xl mx-auto">
             <div className="font-subheading text-[16px] text-gold-dark mb-8 tracking-widest uppercase">
               La Botica Casera Olvidada
             </div>
             
             <div className="font-mono text-[10px] md:text-[11px] text-text-muted leading-relaxed max-w-3xl mx-auto space-y-2 mb-8 opacity-60">
               <p>Este sitio no está afiliado con ninguna institución médica oficial.</p>
               <p>El contenido tiene fines educativos e informativos y no sustituye el consejo médico profesional. Consulte siempre a un especialista antes de iniciar cualquier tratamiento natural, especialmente si tiene condiciones de salud preexistentes.</p>
               <p>Los resultados pueden variar según cada persona. La historia detallada en esta página tiene propósitos ilustrativos basados en los principios descritos en el manual.</p>
             </div>

             <div className="font-mono text-[10px] text-text-muted/40 uppercase tracking-widest">
               © 2024 La Botica Casera Olvidada — Todos los derechos reservados
             </div>
           </div>
        </footer>

      </div>
    </>
  );
}
