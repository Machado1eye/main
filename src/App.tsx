/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Volume2, 
  VolumeX, 
  ChevronDown, 
  CheckCircle2, 
  Sparkles, 
  Lock, 
  Key, 
  Bookmark, 
  BookOpen, 
  HelpCircle,
  TrendingUp,
  Award,
  Download,
  AlertTriangle,
  ArrowRight
} from "lucide-react";
import { soundscape } from "./audio";
import { CHAMBERS } from "./data";
import ChambersExplorer from "./components/ChambersExplorer";
import TopicsIndex from "./components/TopicsIndex";
import KeyForgePortal from "./components/KeyForgePortal";

// Variable to set the Hero Background Video. Supports YouTube links or direct MP4 urls/files (e.g., hero-templo-vermelho.mp4)
const HERO_VIDEO_URL = "https://www.youtube.com/watch?v=jMQuVNUSOHY";

function getYoutubeId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

export default function App() {
  const [audioActive, setAudioActive] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [audioVolume, setAudioVolume] = useState(20); // 0 to 100, default 20%
  const [showVideo, setShowVideo] = useState(false);
  
  const audioActiveRef = useRef(audioActive);
  
  useEffect(() => {
    audioActiveRef.current = audioActive;
  }, [audioActive]);
  
  // Interactive Affinity Checklist State
  const [checklist, setChecklist] = useState({
    fontes: false,
    profundo: false,
    simbolos: false,
    dificil: false,
    compromisso: false
  });

  const affinityScore = Object.values(checklist).filter(Boolean).length * 20;

  // Track scroll position to fade in background layout or trigger nav states
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Sync initial volume
    soundscape.setVolume(audioVolume / 100);
    
    // Auto-play ambient audio and fade-in video after 5 seconds of user presence if still active
    const timer = setTimeout(() => {
      if (audioActiveRef.current) {
        soundscape.start();
      }
      setShowVideo(true);
    }, 5000);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  // Handle ambient audio toggle safely
  const toggleAudio = () => {
    if (audioActive) {
      soundscape.stop();
      setAudioActive(false);
    } else {
      soundscape.start();
      setAudioActive(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setAudioVolume(val);
    soundscape.setVolume(val / 100);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-stone-300 font-sans selection:bg-red-950 selection:text-red-300 overflow-x-hidden relative">
      
      {/* Dynamic Ambient Background Elements */}
      <div className="absolute top-0 left-[10%] w-[80vw] h-[600px] bg-radial from-red-950/10 via-transparent to-transparent pointer-events-none z-0"></div>
      <div className="ambient-glow top-[1500px] left-[-200px]"></div>
      <div className="ambient-glow top-[3200px] right-[-200px]"></div>
      <div className="ambient-glow top-[4800px] left-[10%]"></div>
      
      {/* Decorative starry particles / noise texture overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,18,18,0.1)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none z-0"></div>

      {/* FIXED HEADER */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? "bg-black/95 backdrop-blur-md border-b border-[#1a1a1a] py-4 shadow-lg" : "bg-transparent py-6"
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="w-8 h-8 rounded-none bg-red-950/40 border border-red-900/60 flex items-center justify-center">
              <span className="font-serif font-black text-red-500 text-lg leading-none">B</span>
            </div>
            <span className="font-serif tracking-widest text-sm text-stone-100 uppercase font-semibold">
              BIBLIOTECA DO DIABO
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Simple volume controller & Som button */}
            <div className="flex items-center gap-2.5 bg-neutral-900/40 border border-stone-850/40 px-3 py-1.5 rounded-none">
              <button
                onClick={toggleAudio}
                className={`flex items-center gap-1.5 text-xs font-mono transition-colors cursor-pointer ${
                  audioActive ? "text-red-400 font-bold" : "text-stone-500 hover:text-stone-300"
                }`}
              >
                {audioActive ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5 text-stone-600" />}
                <span>Som</span>
              </button>
              <div className="w-px h-3.5 bg-stone-850"></div>
              <div className="flex items-center gap-1.5">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={audioVolume}
                  onChange={handleVolumeChange}
                  className="w-14 h-1 bg-zinc-900 appearance-none rounded-none accent-red-700 cursor-pointer"
                  title="Volume"
                />
                <span className="font-mono text-[9px] text-stone-500 w-6 text-right">{audioVolume}%</span>
              </div>
            </div>

            {/* Quick CTA */}
            <a
              href="https://pay.cakto.com.br/3bgkqwg_974477"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex px-4 py-1.5 bg-red-950/20 hover:bg-red-900/30 border border-red-800/60 text-stone-200 text-xs tracking-wider font-display rounded-none transition-all duration-200 items-center justify-center text-center font-semibold"
            >
              RECEBER MINHA CHAVE
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-[95vh] flex flex-col justify-center items-center px-4 pt-24 text-center overflow-hidden bg-black" id="hero-section">
        
        {/* Background Video Handler */}
        {(() => {
          const youtubeId = getYoutubeId(HERO_VIDEO_URL);
          return (
            <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
              {/* Raw Video Source (YouTube embed or direct local MP4 file fallback) */}
              <div 
                className="absolute inset-0 w-full h-full transition-opacity duration-[1500ms] ease-in-out"
                style={{ opacity: showVideo ? 1 : 0 }}
              >
                {youtubeId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${youtubeId}&playsinline=1&enablejsapi=1&showinfo=0&rel=0&iv_load_policy=3&disablekb=1&fs=0`}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-[120%] min-h-[120%] w-[135vw] h-[135vh] pointer-events-none scale-[1.35]"
                    style={{
                      aspectRatio: "16/9",
                      filter: "brightness(1.05) contrast(1.2) saturate(1.1) sepia(0.25) hue-rotate(320deg)",
                      opacity: 0.82 // Increased video visibility
                    }}
                    allow="autoplay; encrypted-media"
                  />
                ) : (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                    style={{
                      filter: "brightness(1.05) contrast(1.2) saturate(1.1) sepia(0.25) hue-rotate(320deg)",
                      opacity: 0.82 // Increased video visibility
                    }}
                  >
                    <source src={HERO_VIDEO_URL} type="video/mp4" />
                  </video>
                )}
              </div>

              {/* TRATAMENTO VISUAL DO VÍDEO */}
              {/* 1. Filtro vermelho translúcido com opacity suave */}
              <div 
                className="absolute inset-0 bg-[#3a0303] mix-blend-color" 
                style={{ opacity: 0.18 }}
              />

              {/* Camada adicional de enriquecimento de cor vermelha profunda de baixa intensidade */}
              <div 
                className="absolute inset-0 bg-[#4c0505] mix-blend-multiply" 
                style={{ opacity: 0.14 }}
              />

              {/* 2. Camada de overlay preto por cima com opacidade sutil */}
              <div 
                className="absolute inset-0 bg-black" 
                style={{ opacity: 0.28 }}
              />

              {/* 3. Camada de gradiente vermelho escuro muito sutil */}
              <div 
                className="absolute inset-0 bg-gradient-to-t from-[#050505] via-red-950/10 to-[#050505]"
              />

              {/* 4. Vinheta escura nas bordas para contraste cinematográfico */}
              <div 
                className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.95)]"
              />
            </div>
          );
        })()}

        {/* Subtle glowing ring ornament */}
        <div className="absolute w-[450px] h-[450px] border border-stone-900/50 rounded-full flex items-center justify-center opacity-40 select-none pointer-events-none z-10">
          <div className="w-[410px] h-[410px] border border-stone-900/40 rounded-full border-dashed animate-spin" style={{ animationDuration: "120s" }}></div>
          <div className="w-[360px] h-[360px] border border-red-950/10 rounded-full absolute"></div>
        </div>

        {/* Hero content aligned in strict requested hierarchy */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="max-w-4xl space-y-6 relative z-10 px-6 py-8 sm:py-12 rounded-2xl bg-black/35 backdrop-blur-[1px] border border-red-950/10 shadow-[0_0_60px_rgba(0,0,0,0.9)]"
        >
          {/* HIERARQUIA 1: Subtítulo (now correctly back at the top) */}
          <span className="text-[11px] tracking-[0.4em] text-red-600 font-sans font-bold uppercase mb-2 block drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
            Volume I — O Acervo Subterrâneo
          </span>

          {/* HIERARQUIA 2: Título "BIBLIOTECA DO DIABO" */}
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl font-black text-white leading-none tracking-tighter uppercase select-none glow-red drop-shadow-[0_4px_12px_rgba(0,0,0,0.95)]">
            Biblioteca<br/>
            <span className="text-red-700 uppercase">
              do Diabo
            </span>
          </h1>

          {/* HIERARQUIA 3: Frase de impacto */}
          <p className="font-serif text-lg sm:text-xl md:text-2xl text-zinc-200 max-w-3xl mx-auto italic leading-relaxed pt-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
            &ldquo;Existe um conhecimento que nunca pertenceu às vitrines. Ele atravessou os séculos em manuscritos raros e tradições que sobreviveram longe dos olhos comuns.&rdquo;
          </p>

          <div className="w-24 h-px bg-red-800/60 mx-auto"></div>

          <p className="text-[10px] font-sans font-bold tracking-[0.2em] text-zinc-400 uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">
            32GB de livros em PDF &bull; Acesso Vitalício Permanente
          </p>

          {/* HIERARQUIA 4: Botão "Receber minha chave" */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <a
              href="https://pay.cakto.com.br/3bgkqwg_974477"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 border border-red-900 bg-red-950/20 text-white font-sans text-xs tracking-widest uppercase hover:bg-red-800 transition-colors cursor-pointer rounded-none font-semibold shadow-lg shadow-red-950/20 flex items-center justify-center gap-2 text-center"
            >
              <Key className="w-3.5 h-3.5 text-red-500" />
              <span>Receber minha chave</span>
            </a>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer text-stone-600 hover:text-stone-400 transition-colors z-20" onClick={() => scrollToSection("philosophy-section")}>
          <span className="font-mono text-[9px] tracking-widest uppercase">DESCER AO SUBTERRÂNEO</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </section>

      {/* SECTION: PHILOSOPHY */}
      <section className="py-24 border-t border-[#1a1a1a] bg-neutral-950/20 relative z-10" id="philosophy-section">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <span className="font-mono text-xs text-red-500 tracking-widest uppercase block">O CAMINHO MAIS DIFÍCIL</span>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-white tracking-wider uppercase">
            UMA BIBLIOTECA PARA QUEM NÃO ACEITA A SUPERFÍCIE
          </h2>
          <div className="w-20 h-[1px] bg-red-900/60 mx-auto"></div>
          
          <div className="font-serif text-zinc-300 text-lg space-y-4 leading-relaxed text-left max-w-2xl mx-auto">
            <p>
              A maior parte das pessoas passa a vida consumindo espiritualidade domesticada, frases bonitas de autoajuda e símbolos comerciais vazios.
            </p>
            <p>
              A <a href="https://pay.cakto.com.br/3bgkqwg_974477" target="_blank" rel="noopener noreferrer" className="hover:underline"><strong className="text-red-500">Biblioteca do Diabo</strong></a> foi criada para outro tipo de buscador. Aquele que deseja estudar as fontes. Aquele que quer atravessar os textos densos e misteriosos de grimórios, tratados rituais, ordens secretas e sistemas herméticos medievais.
            </p>
            <p className="italic text-zinc-400 border-l-2 border-red-900/50 pl-4 py-1">
              Este não é um acervo para curiosos apressados. É uma biblioteca subterrânea para quem sabe que todo conhecimento verdadeiro cobra sua travessia.
            </p>
          </div>

          <div className="pt-4 flex justify-center">
            <a
              href="https://pay.cakto.com.br/3bgkqwg_974477"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-red-500 hover:text-red-400 tracking-widest flex items-center gap-2 group cursor-pointer uppercase font-bold"
            >
              <span>OBTER MINHA CHAVE DIGITAL AGORA</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform text-red-700" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION: WHAT YOU RECEIVE */}
      <section className="py-24 bg-neutral-950/40 relative z-10 border-t border-stone-900" id="what-you-receive">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-mono text-xs text-red-500 tracking-widest uppercase">PROVISÃO COMPLETA</span>
            <h2 className="font-display text-3xl md:text-5xl text-stone-100 tracking-wider mt-2 mb-4">
              O QUE VOCÊ RECEBE
            </h2>
            <div className="w-24 h-[1px] bg-red-950/60 mx-auto mb-4"></div>
            <p className="font-serif text-lg text-stone-400 max-w-3xl mx-auto leading-relaxed">
              Ao adquirir sua chave, você recebe acesso permanente e vitalício ao acervo digital da <strong className="text-stone-200">Biblioteca do Diabo</strong>, reunido em câmaras temáticas de estudo.
            </p>
          </div>

          {/* Quick Metrics display */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
            <a 
              href="https://pay.cakto.com.br/3bgkqwg_974477"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black border border-[#1a1a1a] hover:border-red-800 rounded-none p-6 text-center space-y-2 block transition-all duration-300 hover:scale-[1.02] cursor-pointer"
            >
              <span className="font-serif text-4xl text-red-700 font-extrabold block">32GB</span>
              <span className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase block">Livros em PDF</span>
            </a>
            <a 
              href="https://pay.cakto.com.br/3bgkqwg_974477"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black border border-[#1a1a1a] hover:border-red-800 rounded-none p-6 text-center space-y-2 block transition-all duration-300 hover:scale-[1.02] cursor-pointer"
            >
              <span className="font-serif text-4xl text-red-700 font-extrabold block">VITALÍCIO</span>
              <span className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase block">Acesso permanente</span>
            </a>
            <a 
              href="https://pay.cakto.com.br/3bgkqwg_974477"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black border border-[#1a1a1a] hover:border-red-800 rounded-none p-6 text-center space-y-2 block transition-all duration-300 hover:scale-[1.02] cursor-pointer"
            >
              <span className="font-serif text-4xl text-zinc-300 font-extrabold block">SEM TAXAS</span>
              <span className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase block">Sem mensalidade</span>
            </a>
          </div>

          {/* Interactive Searchable Catalog of Topics */}
          <TopicsIndex />
        </div>
      </section>

      {/* SECTION: CHAMBERS */}
      <section className="py-24 bg-[#080808] border-t border-stone-900 relative z-10">
        <ChambersExplorer onGetKeyClick={() => scrollToSection("key-portal-section")} />
      </section>

      {/* SECTION: AFFINITY QUIZ (ARE YOU A TRUE SEEKER?) */}
      <section className="py-24 bg-[#080808] border-t border-[#1a1a1a] relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <HelpCircle className="w-6 h-6 text-red-800 mx-auto mb-2" />
            <h3 className="font-serif text-2xl font-bold text-white tracking-widest uppercase">
              A BIBLIOTECA É PARA VOCÊ?
            </h3>
            <p className="font-serif text-sm text-zinc-400 max-w-xl mx-auto mt-2 leading-relaxed">
              Responda com honestidade intelectual a esta breve autoavaliação esotérica para calcular seu índice de compatibilidade com o acervo.
            </p>
          </div>

          <div className="bg-[#080808] border border-[#1a1a1a] rounded-none p-6 md:p-8 space-y-5">
            {/* Checklist elements */}
            <div className="space-y-4">
              <label className="flex items-start gap-4 p-4 bg-black border border-[#151515] hover:border-red-900/40 rounded-none cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={checklist.fontes}
                  onChange={(e) => setChecklist({ ...checklist, fontes: e.target.checked })}
                  className="mt-1 accent-red-700 w-4 h-4 shrink-0 rounded-none"
                />
                <div className="space-y-0.5">
                  <span className="font-serif text-sm text-zinc-200 block">Desejo estudar as fontes originais e textos históricos sem traduções superficiais ou censuras.</span>
                  <span className="font-mono text-[9px] tracking-widest text-zinc-500 block uppercase">Rigores de Investigação</span>
                </div>
              </label>

              <label className="flex items-start gap-4 p-4 bg-black border border-[#151515] hover:border-red-900/40 rounded-none cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={checklist.profundo}
                  onChange={(e) => setChecklist({ ...checklist, profundo: e.target.checked })}
                  className="mt-1 accent-red-700 w-4 h-4 shrink-0 rounded-none"
                />
                <div className="space-y-0.5">
                  <span className="font-serif text-sm text-zinc-200 block">Compreendo que nomes, ritos, mitos e doutrinas carregam camadas profundas que requerem dedicação.</span>
                  <span className="font-mono text-[9px] tracking-widest text-zinc-500 block uppercase">Discernimento Simbólico</span>
                </div>
              </label>

              <label className="flex items-start gap-4 p-4 bg-black border border-[#151515] hover:border-red-900/40 rounded-none cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={checklist.simbolos}
                  onChange={(e) => setChecklist({ ...checklist, simbolos: e.target.checked })}
                  className="mt-1 accent-red-700 w-4 h-4 shrink-0 rounded-none"
                />
                <div className="space-y-0.5">
                  <span className="font-serif text-sm text-zinc-200 block">Já percebi que os símbolos e grimórios antigos não são apenas decoração gótica, mas ferramentas psicológicas ou energéticas.</span>
                  <span className="font-mono text-[9px] tracking-widest text-zinc-500 block uppercase">Respeito Hermético</span>
                </div>
              </label>

              <label className="flex items-start gap-4 p-4 bg-black border border-[#151515] hover:border-red-900/40 rounded-none cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={checklist.dificil}
                  onChange={(e) => setChecklist({ ...checklist, dificil: e.target.checked })}
                  className="mt-1 accent-red-700 w-4 h-4 shrink-0 rounded-none"
                />
                <div className="space-y-0.5">
                  <span className="font-serif text-sm text-zinc-200 block">Prefiro uma biblioteca complexa e difícil de ler a explicações simplistas mastigadas para consumo rápido.</span>
                  <span className="font-mono text-[9px] tracking-widest text-zinc-500 block uppercase">Fome de Conhecimento</span>
                </div>
              </label>

              <label className="flex items-start gap-4 p-4 bg-black border border-[#151515] hover:border-red-900/40 rounded-none cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={checklist.compromisso}
                  onChange={(e) => setChecklist({ ...checklist, compromisso: e.target.checked })}
                  className="mt-1 accent-red-700 w-4 h-4 shrink-0 rounded-none"
                />
                <div className="space-y-0.5">
                  <span className="font-serif text-sm text-zinc-200 block">Entendo que o acervo levará anos para ser plenamente assimilado e estou disposto a investigar no meu ritmo.</span>
                  <span className="font-mono text-[9px] tracking-widest text-zinc-500 block uppercase">Tempo de Investigação</span>
                </div>
              </label>
            </div>

            {/* Affinity Gauge */}
            <div className="pt-6 border-t border-zinc-900 space-y-3">
              <div className="flex justify-between items-center font-mono text-[10px] tracking-wider">
                <span className="text-zinc-500 uppercase">Índice de Afinidade com o Oculto</span>
                <span className={`font-bold uppercase ${affinityScore >= 60 ? "text-red-700 font-sans" : "text-zinc-500"}`}>
                  {affinityScore}% Compatível
                </span>
              </div>
              <div className="w-full h-1.5 bg-[#151515] rounded-none overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 bg-red-700`}
                  style={{ width: `${affinityScore}%` }}
                ></div>
              </div>

              {/* Dynamic Assessment Text */}
              <div className="text-center pt-2">
                {affinityScore === 0 ? (
                  <p className="font-serif text-xs text-zinc-600 italic">Responda às sentenças acima para verificar se deve prosseguir.</p>
                ) : affinityScore < 60 ? (
                  <p className="font-serif text-xs text-zinc-400 italic">Você demonstra curiosidade, mas pode achar os textos excessivamente densos. Se busca entretenimento leve, talvez este acervo seja excessivo.</p>
                ) : (
                  <div className="space-y-6">
                    <p className="font-serif text-xs text-red-500 italic font-bold">Compatibilidade confirmada. Você demonstra as qualidades de um verdadeiro buscador. O portal subterrâneo está aberto para seus estudos.</p>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="bg-red-950/10 border border-red-900/40 p-6 text-center space-y-4 shadow-lg shadow-red-950/10 rounded-none max-w-xl mx-auto"
                    >
                      <span className="font-mono text-[9px] text-red-500 tracking-widest uppercase block animate-pulse font-semibold">
                        ❖ ACESSO AUTORIZADO ❖
                      </span>
                      <p className="font-serif text-xs text-stone-300 max-w-sm mx-auto leading-relaxed">
                        Reivindique sua credencial de acesso ao portal e inicie suas pesquisas hoje mesmo.
                      </p>
                      <div className="pt-2 flex justify-center">
                        <a
                          href="https://pay.cakto.com.br/3bgkqwg_974477"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full sm:w-auto px-8 py-3.5 border border-red-700 bg-red-900/40 hover:bg-red-900 text-white font-sans text-xs tracking-widest uppercase transition-all duration-300 font-bold shadow-lg shadow-red-950/40 hover:scale-[1.03] active:scale-95 text-center items-center justify-center gap-2 rounded-none"
                        >
                          <Key className="w-3.5 h-3.5 text-red-400 animate-pulse" />
                          <span>Receber minha chave vitalícia</span>
                        </a>
                      </div>
                    </motion.div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: WHY NOW & DIFFERENCE */}
      <section className="py-24 bg-black border-t border-[#1a1a1a] relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Why Now */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-red-700">
                <TrendingUp className="w-4 h-4 shrink-0" />
                <h4 className="font-sans text-[10px] font-bold tracking-widest uppercase">POR QUE ENTRAR AGORA?</h4>
              </div>
              <h3 className="font-serif text-xl font-bold text-white tracking-wider">
                FASE DE FUNDAÇÃO
              </h3>
              <div className="w-16 h-[1px] bg-red-950"></div>
              <p className="font-serif text-zinc-400 leading-relaxed text-[15px]">
                A <strong>Biblioteca do Diabo</strong> está em sua fase de fundação. Isso significa que os primeiros portadores da chave entram enquanto o projeto está sendo ativamente expandido, catalogado e robustecido.
              </p>
              <p className="font-serif text-zinc-400 leading-relaxed text-[15px]">
                Quem adquire o acesso agora recebe <strong>garantia vitalícia permanente</strong> à estrutura atual do acervo e poderá acompanhar todas as futuras adições de grimórios e digitalizações raras sem cobranças posteriores.
              </p>
            </div>

            {/* Why different */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-red-700">
                <Award className="w-4 h-4 shrink-0" />
                <h4 className="font-sans text-[10px] font-bold tracking-widest uppercase">O QUE NOS TORNA DIFERENTES?</h4>
              </div>
              <h3 className="font-serif text-xl font-bold text-white tracking-wider">
                CURADORIA SÉRIA E ORGANIZADA
              </h3>
              <div className="w-16 h-[1px] bg-red-950"></div>
              <p className="font-serif text-zinc-400 leading-relaxed text-[15px]">
                Não se trata apenas do acervo de 32GB de livros em PDF. O grande valor reside na organização sistemática.
              </p>
              <p className="font-serif text-zinc-400 leading-relaxed text-[15px]">
                Você não precisará gastar anos procurando por arquivos dispersos em grupos abandonados do Telegram, fóruns russos offline, links corrompidos ou pastas ocultas de terceiros. A chave reúne toda a jornada em um único canal seguro de download.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* RITUAL PORTAL (KEY FORGING) SECTION */}
      <section className="py-24 bg-neutral-950/50 border-t border-stone-900 relative z-10">
        <div className="max-w-4xl mx-auto px-6 text-center mb-12">
          <span className="font-mono text-xs text-red-500 tracking-widest uppercase block">O RITO FINAL</span>
          <h2 className="font-display text-3xl md:text-5xl text-stone-100 tracking-wider mt-2 mb-4">
            <a href="https://pay.cakto.com.br/3bgkqwg_974477" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 hover:underline transition-colors duration-200">
              RECEBA SUA CHAVE
            </a>
          </h2>
          <div className="w-20 h-[1px] bg-red-900/60 mx-auto mb-4"></div>
          <p className="font-serif text-lg text-stone-400 max-w-2xl mx-auto leading-relaxed">
            A Biblioteca do Diabo não promete salvação fácil nem atalhos simplórios. Ela oferece acesso cru às fontes históricas. O que você fará com ele depende inteiramente da sua coragem, disciplina e fome de sabedoria.
          </p>
        </div>

        <KeyForgePortal />
      </section>

      {/* LANDING PAGE DISCLAIMER BANNER */}
      <section className="py-12 bg-neutral-950 border-t border-stone-900 relative z-10 text-center">
        <div className="max-w-3xl mx-auto px-6 flex flex-col items-center gap-3">
          <AlertTriangle className="w-6 h-6 text-red-800" />
          <span className="font-mono text-[9px] tracking-widest text-stone-600 uppercase">INFORMAÇÃO DE SEGURANÇA</span>
          <p className="font-serif text-xs text-stone-500 leading-relaxed max-w-2xl italic">
            &ldquo;Nem toda porta que está entreaberta deve ser atravessada sem preparo. Respeite o acervo, guarde seu acesso individual e estude sob discernimento.&rdquo;
          </p>
        </div>
      </section>

      {/* HUMBLE ELEGANT FOOTER */}
      <footer className="py-16 bg-black border-t border-zinc-900 relative z-10 text-stone-600">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 pt-4">
            <div className="max-w-md">
              <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-zinc-500 leading-relaxed mb-4">
                Aviso: O acesso é destinado a estudo e preservação cultural. A responsabilidade pela interpretação é exclusiva do portador da chave.
              </p>
              <div className="flex items-center gap-2.5 text-zinc-400">
                <span className="font-serif tracking-widest text-xs uppercase font-medium">
                  BIBLIOTECA DO DIABO &copy; 2026
                </span>
              </div>
            </div>

            <div className="text-left md:text-right flex flex-col md:flex-row items-start md:items-end gap-8">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-zinc-600 mb-1 font-mono">Status do Portal</div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse"></div>
                  <a href="https://pay.cakto.com.br/3bgkqwg_974477" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 hover:underline transition-all">
                    <span className="text-[10px] font-sans text-zinc-300 uppercase tracking-widest cursor-pointer">Acesso Vitalício Ativo</span>
                  </a>
                </div>
              </div>
              <span className="text-4xl font-black text-zinc-800 select-none tracking-widest font-serif">MMXXVI</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
